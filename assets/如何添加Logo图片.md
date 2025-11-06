# 如何添加自定义 Logo 图片

## 📁 第一步：准备图片

1. 准备您的 Logo 图片
   - **推荐格式**：PNG（支持透明背景）、SVG、JPG
   - **推荐尺寸**：256x256 像素或 512x512 像素
   - **文件大小**：建议小于 500KB

2. 将图片放入此文件夹（assets）
   - 例如：`assets/logo.png`
   - 或：`assets/xiaozhi-logo.png`

## ✏️第二步：修改 HTML

打开 `index.html` 文件，找到第 15 行：

**原代码：**
```html
<div class="logo-icon">🤖</div>
```

**修改为：**
```html
<div class="logo-icon">
    <img src="assets/logo.png" alt="小智AI Logo" class="logo-image">
</div>
```

💡 **注意**：如果您的图片名称不是 `logo.png`，请修改 `src="assets/您的图片名称.png"`

## 🎨 第三步：添加样式（可选）

打开 `css/style.css` 文件，在 `.logo-icon` 样式后（约第 73 行）添加：

### 样式方案 A：圆角方形 Logo

```css
.logo-image {
    width: 40px;
    height: 40px;
    object-fit: contain;
    border-radius: 8px;
    background: transparent;
}
```

### 样式方案 B：圆形 Logo

```css
.logo-image {
    width: 40px;
    height: 40px;
    object-fit: cover;
    border-radius: 50%;
    box-shadow: 0 0 15px rgba(102, 126, 234, 0.4);
}
```

### 样式方案 C：大尺寸带边框

```css
.logo-image {
    width: 50px;
    height: 50px;
    object-fit: contain;
    border-radius: 10px;
    border: 2px solid rgba(102, 126, 234, 0.3);
    padding: 4px;
    background: rgba(26, 31, 58, 0.5);
}
```

### 样式方案 D：保持动画效果

如果您想保持浮动动画，确保 `.logo-icon` 保留 `animation` 属性：

```css
.logo-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    animation: float 3s ease-in-out infinite;
}

.logo-image {
    width: 40px;
    height: 40px;
    object-fit: contain;
    border-radius: 8px;
    filter: drop-shadow(0 0 10px rgba(102, 126, 234, 0.5));
}
```

## 📱 响应式设计（可选）

如果希望在移动端显示不同大小，在 `css/style.css` 的响应式部分添加：

```css
@media (max-width: 768px) {
    .logo-image {
        width: 32px;
        height: 32px;
    }
}

@media (max-width: 480px) {
    .logo-image {
        width: 28px;
        height: 28px;
    }
}
```

## 🖼️ 支持的图片格式

| 格式 | 是否支持 | 推荐场景 |
|------|---------|---------|
| PNG | ✅ | 需要透明背景 |
| SVG | ✅ | 矢量图，任意缩放 |
| JPG | ✅ | 照片类 Logo |
| GIF | ✅ | 动画 Logo |
| WebP | ✅ | 高压缩比 |

## 🎯 完整示例

### 示例 1：使用 PNG 图片

文件位置：`assets/logo.png`

**index.html (第 15 行)：**
```html
<div class="logo-icon">
    <img src="assets/logo.png" alt="小智AI" class="logo-image">
</div>
```

**css/style.css (添加在 .logo-icon 后)：**
```css
.logo-image {
    width: 40px;
    height: 40px;
    object-fit: contain;
    border-radius: 8px;
}
```

### 示例 2：使用 SVG 矢量图

文件位置：`assets/logo.svg`

**index.html：**
```html
<div class="logo-icon">
    <img src="assets/logo.svg" alt="小智AI" class="logo-image">
</div>
```

**css/style.css：**
```css
.logo-image {
    width: 40px;
    height: 40px;
}
```

### 示例 3：使用在线图片链接

如果图片托管在其他地方：

**index.html：**
```html
<div class="logo-icon">
    <img src="https://yourdomain.com/logo.png" alt="小智AI" class="logo-image">
</div>
```

## ⚠️ 常见问题

### 图片不显示？

1. **检查文件路径**：确保图片在 `assets` 文件夹中
2. **检查文件名**：确保 HTML 中的文件名与实际文件名一致（注意大小写）
3. **检查浏览器控制台**：按 F12 查看是否有错误信息
4. **刷新缓存**：按 Ctrl+F5 强制刷新

### 图片变形？

使用 `object-fit: contain;` 保持比例，或 `object-fit: cover;` 填充容器

### 图片太模糊？

使用更高分辨率的图片（建议至少 256x256 像素）

### 想要 Favicon（浏览器标签图标）？

在 `index.html` 的 `<head>` 部分添加：

```html
<link rel="icon" type="image/png" href="assets/logo.png">
```

## 🎨 设计建议

1. **使用透明背景**：PNG 格式，与深色主题更协调
2. **简洁明了**：Logo 尺寸较小，避免过于复杂的设计
3. **高对比度**：确保在深色背景上清晰可见
4. **统一风格**：与整体科技感主题保持一致

## ✅ 完成后

1. 保存所有修改的文件
2. 刷新浏览器（Ctrl+F5）
3. 查看 Logo 是否正确显示

---

**需要帮助？** 查看 `README.md` 或 `QUICKSTART.md` 获取更多信息。

