# 番茄时间应用 - PWA Builder 使用指南

## 为什么选择PWA Builder？

由于您的系统中缺少Android SDK环境，而安装完整的Android开发环境需要较多时间和资源，我们可以使用**PWA Builder**作为更简单的替代方案。PWA Builder是一个在线工具，可以将任何PWA（渐进式Web应用）转换为可安装的移动应用，无需本地配置复杂的开发环境。

## 使用PWA Builder的步骤

### 1. 准备PWA文件

我们已经创建了一个完整的PWA应用，包含以下必要文件：

- `index.html` - 应用主页面
- `manifest.json` - PWA配置文件
- `service-worker.js` - 离线功能支持
- `images/tomato-icon.png` - 应用图标

### 2. 托管PWA文件

要使用PWA Builder，您需要先将PWA文件托管到一个可公开访问的服务器上。您有以下选项：

#### 选项A：使用GitHub Pages（推荐）

1. 创建一个新的GitHub仓库
2. 上传所有位于`g:/番茄App/html_artifact`的文件和文件夹
3. 在仓库设置中启用GitHub Pages
4. 获取您的GitHub Pages URL（通常为 `https://yourusername.github.io/your-repository-name/`）

#### 选项B：使用Netlify

1. 访问 [Netlify.com](https://www.netlify.com/) 并登录
2. 点击 "New site from Git"
3. 连接您的GitHub仓库或直接拖放`g:/番茄App/html_artifact`文件夹
4. 部署后获取生成的URL

#### 选项C：使用本地服务器（临时测试）

如果您只需要临时测试，可以使用简单的本地服务器：

```bash
cd g:/番茄App/html_artifact
npx http-server -p 8080
```

然后使用ngrok等工具将本地服务器暴露到公网：

```bash
npx ngrok http 8080
```

### 3. 使用PWA Builder生成APK

1. 访问 [PWA Builder](https://www.pwabuilder.com/)
2. 在输入框中粘贴您托管的PWA URL，然后点击 "Start"
3. PWA Builder将分析您的PWA并显示结果
4. 滚动到"Platforms"部分，找到并点击"Android"
5. 选择"Generate App Package"
6. 根据提示配置应用信息（如应用名称、图标等）
7. 点击"Build"
8. 等待构建完成，然后下载生成的APK文件

### 4. 安装APK到Android设备

1. 将下载的APK文件传输到您的Android设备（通过USB、电子邮件或云存储）
2. 在Android设备上，打开设置 > 安全 > 允许安装来自未知来源的应用
3. 使用文件管理器找到并点击APK文件
4. 按照屏幕提示完成安装
5. 安装完成后，您可以在应用抽屉中找到并打开"番茄时间应用"

## 验证PWA配置

在使用PWA Builder之前，请确保您的PWA配置正确。以下是我们已经配置好的关键部分：

### manifest.json 检查

您的manifest.json应包含以下关键信息：

```json
{
  "name": "番茄时间应用",
  "short_name": "番茄钟",
  "description": "高效的番茄工作法计时器应用",
  "start_url": ".",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#ff6b6b",
  "icons": [
    {
      "src": "images/tomato-icon.png",
      "sizes": "192x192",
      "type": "image/png",
      "purpose": "any maskable"
    },
    {
      "src": "images/tomato-icon.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "any maskable"
    }
  ]
}
```

### 验证服务工作线程

确保service-worker.js正确实现了缓存策略，以支持离线功能。

## 故障排除

### PWA Builder报告错误

- **缺少manifest.json**：确保manifest.json在根目录且正确链接到index.html
- **图标尺寸不匹配**：确保提供的图标尺寸符合PWA Builder的要求
- **安全连接问题**：确保您的PWA托管在HTTPS连接上

### 生成的APK无法安装

- 确保您的Android设备允许安装来自未知来源的应用
- 检查APK文件是否完整下载
- 尝试重新生成APK

## 替代方案

如果您仍然希望使用Cordova构建，可以参考我们提供的`CORDOVA_BUILD_GUIDE.md`文件，其中包含了详细的Android SDK安装和配置指南。