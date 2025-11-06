# 🚀 GitHub Pages 部署详细教程

本教程将手把手教您如何将小智AI对话网页部署到 GitHub Pages，让全世界都能访问您的网站！

## 📋 前置准备

### 1. 注册 GitHub 账号
- 访问 [GitHub](https://github.com/)
- 点击 "Sign up" 注册账号
- 验证邮箱

### 2. 安装 Git（如果还没有）

**Windows:**
- 下载 [Git for Windows](https://git-scm.com/download/win)
- 安装时全部选择默认选项即可

**Mac:**
```bash
# 使用 Homebrew 安装
brew install git
```

**Linux:**
```bash
# Ubuntu/Debian
sudo apt-get install git

# CentOS/Fedora
sudo yum install git
```

### 3. 配置 Git（首次使用）

打开命令行（Windows: Git Bash，Mac/Linux: Terminal），输入：

```bash
# 设置用户名（替换为您的 GitHub 用户名）
git config --global user.name "您的用户名"

# 设置邮箱（替换为您的 GitHub 邮箱）
git config --global user.email "your.email@example.com"
```

## 🎯 部署步骤

### 步骤 1：在 GitHub 创建仓库

1. 登录 GitHub
2. 点击右上角的 **+** 号，选择 **New repository**
3. 填写仓库信息：
   - **Repository name**: `XiaoZhi_web` （或您喜欢的名称）
   - **Description**: "小智AI对话网页"（可选）
   - **Public** / Private: 选择 **Public**（公开仓库才能使用 GitHub Pages）
   - ❌ **不要勾选** "Add a README file"
   - ❌ **不要添加** .gitignore 或 license（我们已经有了）
4. 点击 **Create repository**

### 步骤 2：准备项目文件

在您的项目文件夹中（`XiaoZhi_web`），打开命令行：

**Windows:**
- 在文件夹中右键，选择 "Git Bash Here"

**Mac/Linux:**
- 打开 Terminal，使用 `cd` 命令进入项目文件夹
```bash
cd /path/to/XiaoZhi_web
```

### 步骤 3：初始化 Git 仓库

在项目文件夹中执行以下命令：

```bash
# 1. 初始化 Git 仓库
git init

# 2. 添加所有文件到暂存区
git add .

# 3. 提交文件
git commit -m "Initial commit: 小智AI对话网页"

# 4. 重命名分支为 main（GitHub 默认使用 main）
git branch -M main

# 5. 添加远程仓库地址（替换 YOUR_USERNAME 为您的 GitHub 用户名）
git remote add origin https://github.com/YOUR_USERNAME/XiaoZhi_web.git

# 6. 推送到 GitHub
git push -u origin main
```

💡 **提示**：
- 如果推送时要求输入用户名和密码，输入您的 GitHub 用户名
- 密码部分需要使用 **Personal Access Token**（不是 GitHub 登录密码）

#### 如何创建 Personal Access Token：

1. 访问 GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. 点击 **Generate new token (classic)**
3. 设置：
   - Note: `XiaoZhi_web deploy`
   - Expiration: 选择有效期（建议 90 days）
   - 勾选 **repo** 权限
4. 点击 **Generate token**
5. **立即复制并保存** token（只显示一次！）
6. 在 Git 推送时，用这个 token 作为密码

### 步骤 4：启用 GitHub Pages

1. 在 GitHub 仓库页面，点击 **Settings**（设置）
2. 在左侧菜单找到 **Pages**
3. 在 "Build and deployment" 部分：
   - **Source**: 选择 **Deploy from a branch**
   - **Branch**: 选择 **main** 分支，文件夹选择 **/ (root)**
   - 点击 **Save**
4. 等待 1-2 分钟，页面会显示您的网站地址：
   ```
   https://YOUR_USERNAME.github.io/XiaoZhi_web/
   ```

### 步骤 5：访问您的网站

打开浏览器，访问：
```
https://YOUR_USERNAME.github.io/XiaoZhi_web/
```

🎉 **恭喜！您的网站已经上线了！**

## 🔄 更新网站内容

当您修改了代码，想要更新网站时：

```bash
# 1. 查看修改的文件
git status

# 2. 添加修改的文件
git add .

# 3. 提交修改
git commit -m "描述您的修改内容"

# 4. 推送到 GitHub
git push
```

等待 1-2 分钟，网站会自动更新！

## 🎨 自定义域名（可选）

如果您有自己的域名（如 `xiaozhi.com`），可以绑定到 GitHub Pages：

### 1. 在项目根目录创建 CNAME 文件

创建一个名为 `CNAME` 的文件（无扩展名），内容为您的域名：

```
xiaozhi.com
```

### 2. 配置 DNS

在您的域名服务商（如阿里云、腾讯云）添加 DNS 记录：

**方式 A：使用 A 记录**
```
类型: A
主机记录: @
记录值: 185.199.108.153
```
```
类型: A
主机记录: @
记录值: 185.199.109.153
```
```
类型: A
主机记录: @
记录值: 185.199.110.153
```
```
类型: A
主机记录: @
记录值: 185.199.111.153
```

**方式 B：使用 CNAME 记录（推荐）**
```
类型: CNAME
主机记录: www
记录值: YOUR_USERNAME.github.io
```

### 3. 在 GitHub Pages 设置中配置

1. GitHub 仓库 → Settings → Pages
2. 在 "Custom domain" 输入您的域名
3. 勾选 "Enforce HTTPS"
4. 保存

等待 DNS 生效（可能需要几小时），然后就可以通过您的域名访问了！

## ❓ 常见问题

### 1. 推送时提示 "Permission denied"

**原因**：没有权限访问仓库

**解决**：
- 检查仓库地址是否正确
- 确保使用了正确的 Personal Access Token
- 或使用 SSH 方式（需要配置 SSH 密钥）

### 2. 网站显示 404 错误

**可能原因**：
- GitHub Pages 还在构建中（等待 1-2 分钟）
- 分支选择错误（确保选择了 main 分支）
- 文件路径问题

**解决**：
1. 检查 Settings → Pages 是否显示绿色的成功提示
2. 确认 `index.html` 在项目根目录
3. 检查 Actions 标签页，查看部署状态

### 3. 网站样式或图片不显示

**原因**：资源路径问题

**解决**：
- 确保所有资源使用相对路径（如 `assets/logo.png` 而不是 `/assets/logo.png`）
- 检查文件名大小写是否一致
- 清除浏览器缓存（Ctrl+F5）

### 4. API 调用失败

**原因**：HTTPS 混合内容问题

**解决**：
- 确保 API 端点使用 HTTPS（DeepSeek API 已经是 HTTPS）
- 检查浏览器控制台的错误信息

### 5. 如何删除仓库？

1. GitHub 仓库页面 → Settings
2. 滚动到最底部 "Danger Zone"
3. 点击 "Delete this repository"
4. 输入仓库名称确认

### 6. 推送很慢或失败

**原因**：网络问题

**解决**：
- 使用国内 Git 镜像加速
- 或使用 VPN
- 或使用 Gitee（国内替代方案）

## 🔐 安全提示

### ✅ 已经安全的设置

- ✅ API 密钥不在代码中
- ✅ 用户自行配置密钥
- ✅ 密钥保存在用户浏览器本地

### ⚠️ 注意事项

1. **不要提交包含密钥的文件**
   - 检查 `.gitignore` 是否正确配置
   - 如果不小心提交了密钥，立即删除并重新生成

2. **检查提交历史**
   ```bash
   # 查看提交历史
   git log
   
   # 查看某次提交的内容
   git show COMMIT_ID
   ```

3. **如果泄露了密钥**
   - 立即在 DeepSeek 平台删除该密钥
   - 生成新密钥
   - 清理 Git 历史（高级操作，谨慎使用）

## 📊 监控和分析

### 查看网站访问情况

GitHub Pages 本身不提供访问统计，但您可以：

1. **使用 Google Analytics**
   - 在 `index.html` 的 `<head>` 中添加 GA 代码

2. **使用 Cloudflare**
   - 通过 Cloudflare 代理您的域名
   - 获得详细的访问统计

3. **使用 Vercel Analytics**
   - 部署到 Vercel 可以获得免费的访问统计

## 🚀 进阶技巧

### 1. 使用 GitHub Actions 自动部署

创建 `.github/workflows/deploy.yml`：

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./
```

### 2. 添加自定义 404 页面

创建 `404.html`：

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <title>页面未找到 - 小智AI</title>
</head>
<body>
    <h1>404 - 页面未找到</h1>
    <p><a href="/">返回首页</a></p>
</body>
</html>
```

### 3. 启用 HTTPS（自动）

GitHub Pages 自动为所有网站提供免费的 HTTPS：
- 在 Settings → Pages 勾选 "Enforce HTTPS"

## 📱 分享您的网站

网站上线后，您可以：

1. **分享链接**
   ```
   https://YOUR_USERNAME.github.io/XiaoZhi_web/
   ```

2. **生成二维码**
   - 使用在线工具生成网站二维码
   - 方便手机扫码访问

3. **添加到简历或作品集**
   - 展示您的开发能力

4. **社交媒体分享**
   - 微信、微博、朋友圈等

## 🎓 学习资源

- [GitHub Pages 官方文档](https://docs.github.com/pages)
- [Git 教程](https://git-scm.com/book/zh/v2)
- [Markdown 语法](https://www.markdownguide.org/)

## 💡 下一步

部署成功后，您可以：

1. ✅ 配置 API 密钥开始使用
2. ✅ 自定义网站内容和样式
3. ✅ 添加更多功能
4. ✅ 邀请朋友使用
5. ✅ 收集反馈并改进

---

**祝您部署顺利！** 🎉

如有问题，欢迎查看 README.md 或提交 Issue。

