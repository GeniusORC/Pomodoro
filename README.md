# 番茄时间应用 - PWA转APK指南

这个项目是一个功能完整的番茄时间管理应用，采用PWA（Progressive Web App）技术开发。本指南将帮助您将此PWA应用转换为可在Android设备上安装的APK文件。

## 功能特性

- 工作模式、短休息模式和长休息模式（每4个番茄后）
- 自定义工作时间、短休息时间和长休息时间
- 开始、暂停和重置计时功能
- 计时完成提醒（声音和振动）
- 统计功能：已完成番茄数、今日专注时间、连续使用天数
- 响应式设计，完美适配各种Android屏幕
- 离线使用支持
- 本地数据存储

## 将PWA转换为APK的步骤

我们将使用[PWA Builder](https://www.pwabuilder.com/)工具来将PWA转换为APK。这是一个免费的在线工具，专门用于将PWA应用包装为原生移动应用。

### 步骤1：准备PWA文件

确保您已拥有以下文件：
- `index.html` - 应用的主要HTML文件
- `manifest.json` - PWA配置文件
- `service-worker.js` - 实现离线功能的Service Worker
- `images/` 目录 - 包含所有必要的图标文件

### 步骤2：部署PWA文件到Web服务器

PWA Builder需要访问已部署的PWA应用来生成APK。您可以：

1. 使用GitHub Pages、Netlify、Vercel等免费托管服务
2. 使用您自己的Web服务器

### 步骤3：使用PWA Builder生成APK

1. 访问 [PWA Builder](https://www.pwabuilder.com/)
2. 在输入框中粘贴您的PWA应用URL，然后点击"Start"按钮
3. PWA Builder会分析您的应用，检查PWA的完整性
4. 点击"Build My PWA"按钮
5. 在可用平台中选择"Android"
6. 点击"Download"按钮下载生成的APK文件

### 步骤4：使用Android Studio（可选但推荐）

如果您想进一步自定义或签名APK，可以使用Android Studio：

1. 下载并安装 [Android Studio](https://developer.android.com/studio)
2. 从PWA Builder下载Android项目（而不仅仅是APK）
3. 在Android Studio中打开该项目
4. 进行任何必要的自定义
5. 构建并签名APK

## 手动安装APK到Android设备

1. 在Android设备上，进入"设置" > "安全与隐私" > "更多安全设置" > "安装未知应用"
2. 允许您使用的文件管理器或浏览器安装未知来源的应用
3. 将生成的APK文件传输到您的Android设备
4. 使用文件管理器找到并点击APK文件开始安装
5. 按照屏幕上的提示完成安装

## 使用Cordova（替代方法）

如果您想使用Cordova将HTML5应用转换为APK：

1. 安装Node.js和npm
2. 安装Cordova：`npm install -g cordova`
3. 创建新项目：`cordova create PomodoroApp com.example.pomodoro PomodoroApp`
4. 添加Android平台：`cd PomodoroApp && cordova platform add android`
5. 将本项目的所有文件复制到`www`目录
6. 构建APK：`cordova build android`

## 注意事项

- 确保您的PWA有正确的`manifest.json`和`service-worker.js`文件
- 所有图标文件都应该放在`images`目录中
- 为了获得最佳效果，请确保您的应用在移动设备上测试过
- 生成的APK可能需要签名才能发布到应用商店

## 技术栈

- HTML5
- CSS (Tailwind CSS)
- JavaScript
- PWA技术

祝您使用愉快！