# 🚀 快速启动指南

这是一个 3 分钟快速上手指南，帮助您立即开始使用小智AI对话网页。

## 第一步：配置 API 密钥（2分钟）

1. 打开文件 `js/api.js`
2. 找到第 17 行左右的配置：
```javascript
apiKey: 'YOUR_DEEPSEEK_API_KEY_HERE',
```
3. 将 `YOUR_DEEPSEEK_API_KEY_HERE` 替换为您的 DeepSeek API 密钥
4. 保存文件

### 如何获取 API 密钥？
- 访问：https://platform.deepseek.com/
- 注册并登录
- 找到 API Keys 页面
- 创建并复制密钥

## 第二步：配置官网地址（30秒）

1. 打开文件 `js/main.js`
2. 找到第 12 行左右的配置：
```javascript
officialWebUrl: 'https://xiaozhi.me/',
```
3. 修改为您的实际官网地址
4. 保存文件

## 第三步：运行网页（30秒）

### 方式A：本地服务器（推荐）

**使用 Python：**
```bash
python -m http.server 8000
```
然后打开浏览器访问：`http://localhost:8000`

**使用 VS Code：**
- 安装 "Live Server" 扩展
- 右键点击 `index.html`
- 选择 "Open with Live Server"

### 方式B：直接打开（简单但可能有限制）
直接双击 `index.html` 文件

## 第四步：测试对话

1. 在输入框输入任何问题，比如："你好"
2. 点击发送按钮或按 Enter 键
3. 等待 AI 回复

## ✅ 完成！

现在您可以：
- 💬 与 AI 进行智能对话
- 🔗 点击右上角按钮跳转到官网
- 📱 在手机上打开体验移动版

## 🌐 部署到互联网

如果想让其他人访问，最简单的方法是：

1. 注册 [Vercel](https://vercel.com/)（免费）
2. 拖放项目文件夹到 Vercel
3. 获得一个公开网址，如：`https://xiaozhi.vercel.app`

详细部署说明请查看 `README.md`

## ⚠️ 注意事项

- API 密钥请妥善保管，不要分享给他人
- 如果部署到公开网站，不要将 API 密钥提交到代码仓库
- 定期检查 API 使用额度

## 🆘 遇到问题？

### API 调用失败
- 检查 API 密钥是否正确
- 检查网络连接
- 查看浏览器控制台（F12）的错误信息

### 样式显示不正常
- 确保所有文件都在正确的文件夹中
- 清除浏览器缓存（Ctrl+F5）

更多问题请查看 `README.md` 中的"常见问题"部分。

---

**祝您使用愉快！** 🎉

