# 🤖 小智AI对话网页

一个现代化、科技感十足的AI对话界面，集成DeepSeek AI，提供智能对话服务。

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## ✨ 特性

- 🎨 **科技感深色主题** - 渐变色设计，发光效果，流畅动画
- 💬 **智能对话** - 集成 DeepSeek AI，提供智能回复
- ⚡ **实时响应** - 打字动画效果，模拟真实对话体验
- 📱 **响应式设计** - 完美适配桌面和移动设备
- 💾 **历史记录** - 自动保存对话历史到本地
- 🔗 **官网跳转** - 一键跳转到小智控制官网
- 🚀 **纯静态网页** - 无需后端服务器，易于部署

## 🖼️ 预览

网页包含以下主要部分：
- 顶部导航栏（Logo + 官网跳转按钮）
- 智能对话区域（支持滚动查看历史消息）
- 底部输入框（支持多行输入，Enter发送）

## 📋 前置要求

- 现代浏览器（Chrome、Firefox、Safari、Edge 等）
- DeepSeek API 密钥（[获取地址](https://platform.deepseek.com/)）

## 🚀 快速开始

### 1. 下载项目

克隆或下载本项目到本地：

```bash
git clone https://github.com/yourusername/XiaoZhi_web.git
cd XiaoZhi_web
```

或直接下载 ZIP 文件并解压。

### 2. 配置 API 密钥

打开 `js/api.js` 文件，找到以下部分并填写您的 DeepSeek API 密钥：

```javascript
const API_CONFIG = {
    // ⚠️ 请在此处填写您的 DeepSeek API 密钥
    apiKey: 'YOUR_DEEPSEEK_API_KEY_HERE', // 替换为您的实际 API 密钥
    
    // 其他配置...
};
```

#### 如何获取 DeepSeek API 密钥：

1. 访问 [DeepSeek 平台](https://platform.deepseek.com/)
2. 注册账号并登录
3. 在控制台中找到 API Keys 页面
4. 创建新的 API Key 并复制
5. 粘贴到 `js/api.js` 文件中

### 3. 配置官网地址

打开 `js/main.js` 文件，找到以下部分并填写您的官网地址：

```javascript
const CONFIG = {
    // 用户可以在这里填写官网地址
    officialWebUrl: 'https://xiaozhi.me/', // 请修改为您的小智控制官网地址
    
    // 其他配置...
};
```

### 4. 运行项目

#### 方法一：直接打开（推荐用于测试）

直接双击 `index.html` 文件在浏览器中打开。

⚠️ 注意：某些浏览器可能会限制本地文件的网络请求，建议使用本地服务器。

#### 方法二：使用本地服务器（推荐）

**使用 Python：**

```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

然后访问：`http://localhost:8000`

**使用 Node.js：**

```bash
# 安装 http-server
npm install -g http-server

# 运行
http-server -p 8000
```

然后访问：`http://localhost:8000`

**使用 VS Code：**

安装 "Live Server" 扩展，右键点击 `index.html` 选择 "Open with Live Server"。

## 🌐 部署到互联网

### 部署到 GitHub Pages（免费）

1. 将项目推送到 GitHub 仓库
2. 进入仓库的 Settings → Pages
3. 选择 main 分支作为源
4. 点击 Save，等待几分钟
5. 访问 `https://yourusername.github.io/XiaoZhi_web`

⚠️ **重要安全提示**：不要在公开的 GitHub 仓库中提交包含 API 密钥的代码！建议：
- 使用环境变量或配置文件
- 将 `js/api.js` 添加到 `.gitignore`
- 或者在部署后再手动配置 API 密钥

### 部署到 Vercel（免费，推荐）

1. 访问 [Vercel](https://vercel.com/)
2. 注册/登录账号
3. 点击 "New Project"
4. 导入您的 GitHub 仓库
5. 点击 "Deploy"
6. 完成！获得一个形如 `https://xiaozhi.vercel.app` 的网址

### 部署到 Netlify（免费）

1. 访问 [Netlify](https://www.netlify.com/)
2. 注册/登录账号
3. 将项目文件夹拖放到 Netlify 的部署区域
4. 或连接 GitHub 仓库实现自动部署
5. 完成！获得一个网址

### 部署到自己的服务器

1. 使用 FTP 或 SSH 上传所有文件到服务器
2. 配置 Nginx 或 Apache 指向项目目录
3. 确保服务器支持 HTTPS（API 调用需要）

示例 Nginx 配置：

```nginx
server {
    listen 80;
    server_name yourdomain.com;
    root /path/to/XiaoZhi_web;
    index index.html;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

## 📁 项目结构

```
XiaoZhi_web/
├── index.html          # 主页面
├── css/
│   └── style.css       # 样式文件（科技感深色主题）
├── js/
│   ├── main.js         # 主要交互逻辑
│   └── api.js          # DeepSeek API 接口
├── assets/             # 资源文件（Logo等，可选）
│   └── logo.png
├── README.md           # 项目说明文档
└── .gitignore          # Git 忽略文件配置
```

## ⚙️ 配置选项

### API 配置 (`js/api.js`)

```javascript
const API_CONFIG = {
    apiKey: 'YOUR_API_KEY',           // API 密钥
    model: 'deepseek-chat',            // 模型名称
    temperature: 0.7,                  // 随机性 (0-2)
    max_tokens: 2000,                  // 最大生成长度
    top_p: 0.9,                        // 核采样参数
    frequency_penalty: 0,              // 频率惩罚
    presence_penalty: 0,               // 存在惩罚
    timeout: 30000                     // 超时时间（毫秒）
};
```

### 界面配置 (`js/main.js`)

```javascript
const CONFIG = {
    officialWebUrl: 'https://xiaozhi.me/',  // 官网地址
    maxMessageLength: 2000,                  // 最大消息长度
    typingSpeed: 30,                         // 打字速度（毫秒/字符）
    saveHistory: true,                       // 是否保存历史
    maxHistoryMessages: 50                   // 最大历史消息数
};
```

## 🎨 自定义主题

如需修改颜色主题，编辑 `css/style.css` 中的 CSS 变量：

```css
:root {
    --bg-primary: #0a0e27;       /* 主背景色 */
    --bg-secondary: #1a1f3a;     /* 次背景色 */
    --accent-blue: #4facfe;      /* 强调色 */
    --accent-purple: #667eea;    /* 紫色 */
    /* 更多颜色配置... */
}
```

## 🔧 高级功能

### 流式响应

如需启用实时流式回复，可以使用 `js/api.js` 中的 `sendMessageToAIStream` 函数。

### 上下文对话

使用 `ConversationManager` 类实现带上下文的连续对话：

```javascript
const manager = new ConversationManager();
const response1 = await manager.sendMessage("我叫小明");
const response2 = await manager.sendMessage("我叫什么名字？"); // AI 会记得是"小明"
```

## 🐛 常见问题

### API 调用失败

1. **检查 API 密钥**：确保已正确配置且有效
2. **检查网络**：确保能访问 DeepSeek API 服务
3. **检查配额**：查看 API 使用额度是否充足
4. **CORS 问题**：如果本地测试，使用本地服务器而非直接打开文件

### 样式显示异常

1. **清除缓存**：按 Ctrl+F5 强制刷新
2. **检查文件路径**：确保 CSS 和 JS 文件路径正确
3. **浏览器兼容性**：使用现代浏览器

### 历史记录不保存

1. **检查浏览器设置**：确保允许本地存储
2. **隐私模式**：隐私/无痕模式下可能无法保存
3. **存储空间**：确保浏览器有足够的本地存储空间

## 📝 开发计划

- [ ] 支持 Markdown 格式渲染
- [ ] 添加代码高亮显示
- [ ] 支持图片上传和识别
- [ ] 添加语音输入功能
- [ ] 多语言支持
- [ ] 主题切换功能
- [ ] 导出对话记录

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License

## 💬 联系方式

如有问题或建议，请访问：
- 官网：[配置在 CONFIG.officialWebUrl]
- GitHub：[您的仓库地址]

## 🙏 致谢

- [DeepSeek](https://www.deepseek.com/) - AI 模型提供
- 设计灵感来自现代 AI 对话界面

---

**⭐ 如果这个项目对您有帮助，请给个 Star！**


