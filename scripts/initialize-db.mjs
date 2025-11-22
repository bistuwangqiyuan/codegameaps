// 数据库初始化脚本 (ES Module)
import pg from 'pg';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const { Client } = pg;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Supabase PostgreSQL 连接配置
const connectionString = 'postgresql://postgres.uekevmbejvmiziqccwsh:Zlf6a.MK,xPD6nz@aws-0-ap-southeast-1.pooler.supabase.com:6543/postgres';

async function executeSQL(client, sqlContent, description) {
    console.log(`\n📝 执行: ${description}...`);

    try {
        await client.query(sqlContent);
        console.log(`✅ 成功: ${description}`);
    } catch (err) {
        console.error(`❌ 执行失败:`, err.message);
        throw err;
    }
}

async function initializeDatabase() {
    console.log('🚀 开始初始化 GameCode Lab 数据库...\n');

    const client = new Client({
        connectionString: connectionString,
        ssl: {
            rejectUnauthorized: false
        }
    });

    try {
        // 连接数据库
        console.log('🔌 连接到 Supabase 数据库...');
        await client.connect();
        console.log('✅ 数据库连接成功\n');

        // 读取 SQL 文件
        const schemaPath = path.join(__dirname, '..', 'supabase', 'schema.sql');
        const initDataPath = path.join(__dirname, 'init-database.sql');

        console.log('📖 读取 SQL 文件...');
        const schemaSql = fs.readFileSync(schemaPath, 'utf-8');
        const initDataSql = fs.readFileSync(initDataPath, 'utf-8');
        console.log('✅ SQL 文件读取成功');

        // 执行数据库架构创建
        await executeSQL(client, schemaSql, '创建数据库表结构和索引');

        // 执行初始数据插入
        await executeSQL(client, initDataSql, '插入初始课程和成就数据');

        console.log('\n🎉 数据库初始化完成！\n');
        console.log('📊 已创建的内容：');
        console.log('   ✅ 用户系统表');
        console.log('   ✅ 课程和关卡表');
        console.log('   ✅ 成就系统表');
        console.log('   ✅ 作品展示表');
        console.log('   ✅ AI 对话历史表');
        console.log('   ✅ 排行榜视图');
        console.log('   ✅ 12 个预设成就');
        console.log('   ✅ 5 个课程模块\n');
        console.log('🌐 您的网站已准备就绪: https://codegameaps.netlify.app\n');
    } catch (error) {
        console.error('\n❌ 初始化失败:', error.message);
        console.error('\n详细错误信息:');
        console.error(error);
        process.exit(1);
    } finally {
        await client.end();
        console.log('🔌 数据库连接已关闭');
    }
}

// 运行初始化
initializeDatabase();
