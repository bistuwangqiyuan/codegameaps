// 数据库初始化脚本
const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

// Supabase 配置
const supabaseUrl = 'https://uekevmbejvmiziqccwsh.supabase.co';
const supabaseServiceKey =
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVla2V2bWJlanZtaXppcWNjd3NoIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTczNzAxNzI5NCwiZXhwIjoyMDUyNTkzMjk0fQ.W-vCGTmvkSMLPuKWa-s8Jq-DVs6cCKzVqEXGh-yDTNM';

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
    auth: {
        autoRefreshToken: false,
        persistSession: false
    }
});

async function executeSQL(sqlContent, description) {
    console.log(`\n📝 执行: ${description}...`);

    try {
        const { data, error } = await supabase.rpc('exec_sql', {
            sql_query: sqlContent
        });

        if (error) {
            console.error(`❌ 错误:`, error.message);
            throw error;
        }

        console.log(`✅ 成功: ${description}`);
        return data;
    } catch (err) {
        console.error(`❌ 执行失败:`, err.message);
        throw err;
    }
}

async function initializeDatabase() {
    console.log('🚀 开始初始化 GameCode Lab 数据库...\n');

    try {
        // 读取 SQL 文件
        const schemaPath = path.join(__dirname, '..', 'supabase', 'schema.sql');
        const initDataPath = path.join(__dirname, 'init-database.sql');

        const schemaSql = fs.readFileSync(schemaPath, 'utf-8');
        const initDataSql = fs.readFileSync(initDataPath, 'utf-8');

        console.log('✅ SQL 文件读取成功');

        // 由于 Supabase 可能没有 exec_sql RPC，我们使用 PostgreSQL REST API
        console.log('\n⚠️  请手动执行以下步骤：');
        console.log('\n1. 访问 Supabase SQL Editor:');
        console.log('   https://supabase.com/dashboard/project/uekevmbejvmiziqccwsh/sql/new\n');
        console.log('2. 复制并执行 supabase/schema.sql 的内容');
        console.log('3. 复制并执行 scripts/init-database.sql 的内容');
        console.log('\n或者使用以下命令通过 psql 直接执行：');
        console.log(
            '\npsql "postgresql://postgres.uekevmbejvmiziqccwsh:YOUR_PASSWORD@aws-0-ap-southeast-1.pooler.supabase.com:6543/postgres" -f supabase/schema.sql'
        );
        console.log(
            'psql "postgresql://postgres.uekevmbejvmiziqccwsh:YOUR_PASSWORD@aws-0-ap-southeast-1.pooler.supabase.com:6543/postgres" -f scripts/init-database.sql'
        );

        console.log('\n✅ 数据库初始化说明已显示');
    } catch (error) {
        console.error('\n❌ 初始化失败:', error.message);
        process.exit(1);
    }
}

// 运行初始化
initializeDatabase();
