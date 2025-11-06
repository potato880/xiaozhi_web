# 配置示例

本文档提供了所有配置选项的详细说明和示例。

## 📝 必需配置

### 1. DeepSeek API 配置

**文件位置：** `js/api.js` (第 17-30 行)

```javascript
const API_CONFIG = {
    // ⚠️ 必需：您的 DeepSeek API 密钥
    apiKey: 'sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
    
    // API 端点（通常不需要修改）
    apiEndpoint: 'https://api.deepseek.com/v1/chat/completions',
    
    // 模型选择
    model: 'deepseek-chat',        // 通用对话模型
    // model: 'deepseek-coder',    // 代码专用模型
    
    // 生成参数
    temperature: 0.7,               // 回复的随机性 (0=确定, 2=非常随机)
    max_tokens: 2000,               // 最大回复长度
    top_p: 0.9,                     // 核采样参数 (0.1-1.0)
    frequency_penalty: 0,           // 重复惩罚 (-2.0 到 2.0)
    presence_penalty: 0,            // 话题惩罚 (-2.0 到 2.0)
    
    // 超时设置
    timeout: 30000                  // 30秒超时
};
```

**参数说明：**

| 参数 | 范围 | 说明 | 推荐值 |
|------|------|------|--------|
| `temperature` | 0-2 | 控制回复的创造性和随机性 | 0.7 (平衡) |
| `max_tokens` | 1-4096 | 最大生成的 token 数 | 2000 |
| `top_p` | 0-1 | 核采样，与 temperature 协同 | 0.9 |
| `frequency_penalty` | -2 到 2 | 降低重复词汇的概率 | 0 |
| `presence_penalty` | -2 到 2 | 鼓励谈论新话题 | 0 |

**不同场景的推荐配置：**

```javascript
// 场景1: 创意写作（高随机性）
temperature: 1.2,
max_tokens: 3000,
top_p: 0.95,

// 场景2: 精确回答（低随机性）
temperature: 0.3,
max_tokens: 1500,
top_p: 0.8,

// 场景3: 代码生成
model: 'deepseek-coder',
temperature: 0.5,
max_tokens: 2000,
```

### 2. 官网跳转配置

**文件位置：** `js/main.js` (第 9-16 行)

```javascript
const CONFIG = {
    // ⚠️ 必需：您的官网地址
    officialWebUrl: 'https://xiaozhi.me/',
    
    // 可选配置
    maxMessageLength: 2000,         // 最大输入字符数
    typingSpeed: 30,                // 打字动画速度（毫秒/字符）
    saveHistory: true,              // 是否保存聊天历史
    maxHistoryMessages: 50          // 最多保存的历史消息数
};
```

**配置说明：**

- `officialWebUrl`: 点击"前往官网"按钮时跳转的地址
- `maxMessageLength`: 限制用户输入的最大长度
- `typingSpeed`: 越小越快，建议 20-50
- `saveHistory`: 关闭则不保存到浏览器本地
- `maxHistoryMessages`: 避免存储过多数据

## 🎨 主题自定义

### 修改颜色方案

**文件位置：** `css/style.css` (第 10-38 行)

```css
:root {
    /* 深色主题色彩 */
    --bg-primary: #0a0e27;          /* 主背景色 */
    --bg-secondary: #1a1f3a;        /* 次背景色 */
    --bg-tertiary: #252b4a;         /* 第三背景色 */
    --bg-hover: #2d3558;            /* 悬停背景色 */
    
    /* 科技感渐变色 */
    --gradient-primary: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    --gradient-secondary: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
    --gradient-accent: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
    
    /* 文字颜色 */
    --text-primary: #ffffff;        /* 主文字 */
    --text-secondary: #b8c1ec;      /* 次要文字 */
    --text-muted: #6b7299;          /* 弱化文字 */
    
    /* 强调色 */
    --accent-blue: #4facfe;         /* 蓝色强调 */
    --accent-purple: #667eea;       /* 紫色强调 */
    --accent-pink: #f093fb;         /* 粉色强调 */
}
```

**主题示例：**

```css
/* 示例1: 绿色科技主题 */
:root {
    --gradient-primary: linear-gradient(135deg, #00b894 0%, #00cec9 100%);
    --accent-blue: #00cec9;
    --accent-purple: #00b894;
}

/* 示例2: 暖色调主题 */
:root {
    --gradient-primary: linear-gradient(135deg, #ff7675 0%, #fd79a8 100%);
    --accent-blue: #ff7675;
    --accent-purple: #fd79a8;
}

/* 示例3: 极简黑白主题 */
:root {
    --bg-primary: #000000;
    --bg-secondary: #1a1a1a;
    --gradient-primary: linear-gradient(135deg, #333 0%, #666 100%);
}
```

## 🤖 AI 行为自定义

### 修改系统提示词

**文件位置：** `js/api.js` (第 36-42 行)

```javascript
const SYSTEM_PROMPT = `你是小智AI，一个友好、专业的智能助手。你的任务是：
1. 以友善、专业的态度回答用户的问题
2. 提供准确、有帮助的信息
3. 如果不确定答案，请诚实告知用户
4. 保持回答简洁明了，避免冗长
5. 使用中文与用户交流`;
```

**不同角色示例：**

```javascript
// 示例1: 编程助手
const SYSTEM_PROMPT = `你是小智AI，一个专业的编程助手。
- 提供清晰的代码示例和解释
- 遵循最佳实践和编码规范
- 优先考虑代码的可读性和性能
- 使用中文解释，代码使用英文`;

// 示例2: 客服助手
const SYSTEM_PROMPT = `你是小智客服，负责回答产品相关问题。
- 态度友好、耐心
- 提供准确的产品信息
- 主动询问是否需要进一步帮助
- 遇到无法回答的问题，引导用户联系人工客服`;

// 示例3: 学习助手
const SYSTEM_PROMPT = `你是小智学习助手，帮助用户学习新知识。
- 使用简单易懂的语言
- 提供例子帮助理解
- 鼓励用户思考和提问
- 循序渐进地讲解复杂概念`;
```

## 📱 界面自定义

### 修改欢迎消息

**文件位置：** `index.html` (第 37-46 行)

```html
<div class="message-text">
    <h2>欢迎使用小智AI对话</h2>
    <p>您好！我是小智，您的智能助手。有什么我可以帮助您的吗？</p>
    <div class="feature-tags">
        <span class="tag">智能对话</span>
        <span class="tag">实时响应</span>
        <span class="tag">DeepSeek驱动</span>
    </div>
</div>
```

### 修改 Logo

将 emoji 替换为图片：

```html
<!-- 在 index.html 中找到这一行 -->
<div class="logo-icon">🤖</div>

<!-- 替换为 -->
<div class="logo-icon">
    <img src="assets/logo.png" alt="小智AI" style="width: 40px; height: 40px; border-radius: 8px;">
</div>
```

### 添加自定义按钮

在导航栏添加更多按钮：

```html
<nav class="nav-links">
    <button id="officialWebBtn" class="official-btn">
        <span>前往官网</span>
    </button>
    <!-- 添加新按钮 -->
    <button id="helpBtn" class="official-btn" style="margin-left: 10px;">
        <span>帮助文档</span>
    </button>
</nav>
```

然后在 `js/main.js` 中添加事件监听：

```javascript
const helpBtn = document.getElementById('helpBtn');
helpBtn.addEventListener('click', () => {
    window.open('https://help.xiaozhi.me/', '_blank');
});
```

## 🔒 安全配置建议

### 生产环境 API 密钥管理

**方法1: 使用环境变量（推荐）**

创建 `js/config.js`:
```javascript
// 不要提交到 Git
const CONFIG = {
    apiKey: process.env.DEEPSEEK_API_KEY || 'YOUR_API_KEY'
};
```

**方法2: 使用后端代理**

创建一个后端 API 来代理 DeepSeek 请求，前端不直接暴露密钥。

**方法3: 限制 API 密钥权限**

在 DeepSeek 控制台：
- 设置 IP 白名单
- 设置调用频率限制
- 设置每日额度上限

## 📊 监控配置

### 添加使用统计

```javascript
// 在 js/main.js 中添加
function trackUsage(action, data) {
    // 发送到您的分析服务
    console.log('Usage:', action, data);
    
    // 例如发送到 Google Analytics
    // gtag('event', action, data);
}

// 在发送消息时调用
trackUsage('message_sent', {
    message_length: message.length
});
```

---

## 🔄 配置更新建议

1. **定期检查**: 每月检查一次配置是否需要优化
2. **备份配置**: 修改前先备份原配置
3. **测试修改**: 在本地测试后再部署
4. **文档记录**: 记录每次重要配置变更

---

如有其他配置需求，请查看源代码中的注释或提交 Issue。

