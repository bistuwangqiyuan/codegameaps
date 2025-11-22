// Course Data - 课程和关卡数据
export const coursesData = {
  modules: [
    {
      id: 'html5-basics',
      title: 'HTML5 基础',
      description: '学习 HTML5 的基本标签和结构，构建你的第一个网页',
      icon: '📄',
      category: 'html5',
      difficulty: 'beginner',
      order_index: 1,
      required_level: 1,
      lessons: [
        {
          id: 'html5-1',
          title: '第一个 HTML 页面',
          description: '创建你的第一个 HTML 文档，了解基本结构',
          order_index: 1,
          task_type: 'code',
          content: {
            instructions: '创建一个简单的 HTML 页面，包含标题和段落。使用 <h1> 标签创建主标题 "欢迎来到 GameCode Lab"，使用 <p> 标签创建一段介绍。',
            hints: [
              'HTML 文档以 <!DOCTYPE html> 开始',
              '使用 <h1> 标签表示最重要的标题',
              '使用 <p> 标签表示段落',
            ],
          },
          starter_code_html: `<!-- 在这里编写你的 HTML 代码 -->
`,
          solution_code_html: `<h1>欢迎来到 GameCode Lab</h1>
<p>这是我的第一个网页！我正在学习 HTML5 编程。</p>`,
          xp_reward: 50,
          coin_reward: 10,
          estimated_time: 10,
        },
        {
          id: 'html5-2',
          title: 'HTML 列表',
          description: '学习创建有序列表和无序列表',
          order_index: 2,
          task_type: 'code',
          content: {
            instructions: '创建一个"我的爱好"列表。使用 <h2> 标题，然后用 <ul> 和 <li> 创建至少 3 个爱好项目。',
            hints: [
              '<ul> 表示无序列表（带圆点）',
              '<li> 表示列表项',
              '<ol> 表示有序列表（带数字）',
            ],
          },
          starter_code_html: `<h2>我的爱好</h2>
<!-- 在这里添加列表 -->
`,
          solution_code_html: `<h2>我的爱好</h2>
<ul>
  <li>编程</li>
  <li>游戏</li>
  <li>阅读</li>
  <li>运动</li>
</ul>`,
          xp_reward: 60,
          coin_reward: 12,
          estimated_time: 15,
        },
        {
          id: 'html5-3',
          title: 'HTML 链接和图片',
          description: '学习添加超链接和图片',
          order_index: 3,
          task_type: 'code',
          content: {
            instructions: '创建一个简单的个人主页，包含：1) 标题 "我的主页" 2) 一张图片（使用占位符） 3) 一个指向你最喜欢网站的链接',
            hints: [
              '<a href="网址">链接文字</a> 创建链接',
              '<img src="图片地址" alt="描述"> 添加图片',
              'target="_blank" 可以在新标签页打开链接',
            ],
          },
          starter_code_html: `<h1>我的主页</h1>
<!-- 添加图片和链接 -->
`,
          solution_code_html: `<h1>我的主页</h1>
<img src="https://via.placeholder.com/300x200" alt="我的照片">
<p>欢迎来到我的主页！</p>
<p>访问我最喜欢的网站：<a href="https://github.com" target="_blank">GitHub</a></p>`,
          xp_reward: 70,
          coin_reward: 15,
          estimated_time: 20,
        },
      ],
    },
    {
      id: 'css-styling',
      title: 'CSS 样式',
      description: '用 CSS 美化你的网页，学习颜色、字体和布局',
      icon: '🎨',
      category: 'css',
      difficulty: 'beginner',
      order_index: 2,
      required_level: 2,
      lessons: [
        {
          id: 'css-1',
          title: 'CSS 颜色和文字',
          description: '学习使用 CSS 改变颜色和文字样式',
          order_index: 1,
          task_type: 'code',
          content: {
            instructions: '为标题添加蓝色，为段落添加灰色文字，并将所有文字居中对齐。',
            hints: [
              'color 属性改变文字颜色',
              'text-align: center 居中对齐',
              'font-size 改变字体大小',
            ],
          },
          starter_code_html: `<h1>我的彩色网页</h1>
<p>这是一个有样式的段落。</p>`,
          starter_code_css: `/* 在这里编写 CSS */
`,
          solution_code_css: `h1 {
  color: blue;
  text-align: center;
}

p {
  color: gray;
  text-align: center;
}`,
          xp_reward: 80,
          coin_reward: 16,
          estimated_time: 15,
        },
        {
          id: 'css-2',
          title: 'CSS 盒子模型',
          description: '理解 padding、margin 和 border',
          order_index: 2,
          task_type: 'code',
          content: {
            instructions: '创建一个卡片样式的 div，包含内边距 20px、外边距 10px、圆角边框 10px，背景色为浅蓝色。',
            hints: [
              'padding 是内边距',
              'margin 是外边距',
              'border-radius 创建圆角',
              'background-color 设置背景色',
            ],
          },
          starter_code_html: `<div class="card">
  <h2>我的卡片</h2>
  <p>这是一个漂亮的卡片！</p>
</div>`,
          starter_code_css: `/* 设计 .card 样式 */
`,
          solution_code_css: `.card {
  background-color: lightblue;
  padding: 20px;
  margin: 10px;
  border-radius: 10px;
  border: 2px solid blue;
}`,
          xp_reward: 90,
          coin_reward: 18,
          estimated_time: 20,
        },
        {
          id: 'css-3',
          title: 'Flexbox 布局',
          description: '使用 Flexbox 创建灵活的布局',
          order_index: 3,
          task_type: 'code',
          content: {
            instructions: '使用 Flexbox 将三个盒子水平排列，并在它们之间平均分配空间。',
            hints: [
              'display: flex 启用 Flexbox',
              'justify-content: space-around 平均分配空间',
              'align-items: center 垂直居中',
            ],
          },
          starter_code_html: `<div class="container">
  <div class="box">盒子 1</div>
  <div class="box">盒子 2</div>
  <div class="box">盒子 3</div>
</div>`,
          starter_code_css: `/* 使用 Flexbox 布局 */
.box {
  width: 100px;
  height: 100px;
  background-color: coral;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}
`,
          solution_code_css: `.container {
  display: flex;
  justify-content: space-around;
  align-items: center;
  padding: 20px;
}

.box {
  width: 100px;
  height: 100px;
  background-color: coral;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
}`,
          xp_reward: 100,
          coin_reward: 20,
          estimated_time: 25,
        },
      ],
    },
    {
      id: 'js-basics',
      title: 'JavaScript 基础',
      description: '为网页添加交互性，学习变量、函数和事件',
      icon: '⚡',
      category: 'javascript',
      difficulty: 'intermediate',
      order_index: 3,
      required_level: 3,
      lessons: [
        {
          id: 'js-1',
          title: '变量和输出',
          description: '学习 JavaScript 变量和 console.log',
          order_index: 1,
          task_type: 'code',
          content: {
            instructions: '创建两个变量 name 和 age，然后在控制台输出一句问候语。',
            hints: [
              'let 或 const 声明变量',
              'console.log() 在控制台输出',
              '使用模板字符串 `${变量}` 插入变量',
            ],
          },
          starter_code_html: `<h1>打开浏览器控制台查看输出</h1>`,
          starter_code_js: `// 在这里编写 JavaScript
`,
          solution_code_js: `const name = "小明";
const age = 15;

console.log(\`你好，我叫\${name}，今年\${age}岁！\`);`,
          xp_reward: 100,
          coin_reward: 20,
          estimated_time: 15,
        },
        {
          id: 'js-2',
          title: '按钮点击事件',
          description: '学习处理用户点击事件',
          order_index: 2,
          task_type: 'code',
          content: {
            instructions: '创建一个按钮，点击时弹出 "Hello World!" 提示框。',
            hints: [
              'document.querySelector() 选择元素',
              'addEventListener("click", function) 添加点击事件',
              'alert() 显示提示框',
            ],
          },
          starter_code_html: `<button id="myButton">点击我</button>`,
          starter_code_js: `// 给按钮添加点击事件
`,
          solution_code_js: `const button = document.querySelector('#myButton');

button.addEventListener('click', function() {
  alert('Hello World!');
});`,
          xp_reward: 120,
          coin_reward: 24,
          estimated_time: 20,
        },
        {
          id: 'js-3',
          title: '计数器',
          description: '创建一个简单的计数器',
          order_index: 3,
          task_type: 'code',
          content: {
            instructions: '创建一个计数器，有 +1 和 -1 两个按钮，以及显示当前数字的区域。',
            hints: [
              '使用变量保存计数',
              'textContent 或 innerHTML 更新页面内容',
              '两个按钮分别增加和减少计数',
            ],
          },
          starter_code_html: `<div id="counter">0</div>
<button id="increase">+1</button>
<button id="decrease">-1</button>`,
          starter_code_js: `// 实现计数器功能
`,
          solution_code_js: `let count = 0;

const counterDisplay = document.querySelector('#counter');
const increaseBtn = document.querySelector('#increase');
const decreaseBtn = document.querySelector('#decrease');

increaseBtn.addEventListener('click', function() {
  count++;
  counterDisplay.textContent = count;
});

decreaseBtn.addEventListener('click', function() {
  count--;
  counterDisplay.textContent = count;
});`,
          xp_reward: 150,
          coin_reward: 30,
          estimated_time: 30,
        },
      ],
    },
    {
      id: 'dom-manipulation',
      title: 'DOM 操作',
      description: '动态创建和修改网页元素',
      icon: '🔧',
      category: 'dom',
      difficulty: 'intermediate',
      order_index: 4,
      required_level: 5,
      lessons: [
        {
          id: 'dom-1',
          title: '动态创建元素',
          description: '使用 JavaScript 创建新的 HTML 元素',
          order_index: 1,
          task_type: 'code',
          content: {
            instructions: '创建一个输入框和按钮，点击按钮后将输入的文字作为新段落添加到页面中。',
            hints: [
              'document.createElement() 创建元素',
              'element.appendChild() 添加子元素',
              'input.value 获取输入框的值',
            ],
          },
          starter_code_html: `<input type="text" id="textInput" placeholder="输入文字">
<button id="addBtn">添加</button>
<div id="output"></div>`,
          starter_code_js: `// 实现动态添加段落
`,
          solution_code_js: `const input = document.querySelector('#textInput');
const addBtn = document.querySelector('#addBtn');
const output = document.querySelector('#output');

addBtn.addEventListener('click', function() {
  const text = input.value;
  if (text) {
    const p = document.createElement('p');
    p.textContent = text;
    output.appendChild(p);
    input.value = '';
  }
});`,
          xp_reward: 180,
          coin_reward: 36,
          estimated_time: 35,
        },
      ],
    },
    {
      id: 'mini-projects',
      title: '迷你项目',
      description: '综合运用所学知识完成实战项目',
      icon: '🎮',
      category: 'project',
      difficulty: 'advanced',
      order_index: 5,
      required_level: 8,
      lessons: [
        {
          id: 'project-1',
          title: '待办事项列表',
          description: '创建一个功能完整的 Todo List',
          order_index: 1,
          task_type: 'challenge',
          content: {
            instructions: `创建一个待办事项应用，需要实现：
1. 输入框和添加按钮
2. 显示待办列表
3. 每个事项有删除按钮
4. 可以标记事项为完成（划线）`,
            hints: [
              '使用数组存储待办事项',
              '使用 CSS 的 text-decoration: line-through 显示完成状态',
              '考虑使用 localStorage 保存数据',
            ],
          },
          starter_code_html: `<div class="todo-app">
  <h1>我的待办</h1>
  <!-- 在这里构建你的待办应用 -->
</div>`,
          starter_code_css: `body {
  font-family: Arial, sans-serif;
  max-width: 500px;
  margin: 50px auto;
  padding: 20px;
}

.todo-app {
  background: white;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  padding: 20px;
}
`,
          solution_code_html: `<div class="todo-app">
  <h1>我的待办</h1>
  <div class="input-group">
    <input type="text" id="todoInput" placeholder="输入待办事项">
    <button id="addBtn">添加</button>
  </div>
  <ul id="todoList"></ul>
</div>`,
          xp_reward: 300,
          coin_reward: 60,
          estimated_time: 60,
        },
      ],
    },
  ],
  
  achievements: [
    {
      title: '初次尝试',
      description: '完成第一个编程任务',
      icon: '🎯',
      achievement_type: 'first_lesson',
      xp_reward: 50,
      coin_reward: 10,
      rarity: 'common',
    },
    {
      title: '连续学习者',
      description: '连续 7 天学习编程',
      icon: '🔥',
      achievement_type: 'streak',
      xp_reward: 200,
      coin_reward: 40,
      rarity: 'rare',
    },
    {
      title: '完美主义',
      description: '以满分完成 10 个关卡',
      icon: '⭐',
      achievement_type: 'perfect_score',
      xp_reward: 300,
      coin_reward: 60,
      rarity: 'epic',
    },
    {
      title: '闪电侠',
      description: '在 5 分钟内完成一个关卡',
      icon: '⚡',
      achievement_type: 'speed',
      xp_reward: 150,
      coin_reward: 30,
      rarity: 'rare',
    },
    {
      title: '探索者',
      description: '完成所有基础课程模块',
      icon: '🗺️',
      achievement_type: 'explorer',
      xp_reward: 500,
      coin_reward: 100,
      rarity: 'epic',
    },
    {
      title: '编程大师',
      description: '达到 10 级',
      icon: '👑',
      achievement_type: 'master',
      xp_reward: 1000,
      coin_reward: 200,
      rarity: 'legendary',
    },
  ],
};

