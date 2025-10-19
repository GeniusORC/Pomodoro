# 番茄时间应用 - Cordova构建指南

## 项目准备状态

我已经为您完成了以下步骤：

1. ✅ 安装了Node.js和npm
2. ✅ 全局安装了Cordova
3. ✅ 在 `g:/番茄App` 创建了PomodoroApp项目
4. ✅ 添加了Android平台支持
5. ✅ 创建了images目录并复制了番茄图标
6. ✅ 复制了核心应用文件（index.html, manifest.json, service-worker.js）到Cordova项目的www目录

## 下一步：完成构建

由于系统中缺少Android SDK环境，您需要按照以下步骤完成APK构建：

### 1. 安装Android开发环境

您需要安装以下工具：

- **JDK 8或更高版本**：Cordova需要Java开发工具包
- **Android Studio**：包含Android SDK和所有必要工具
- **设置环境变量**：
  - `JAVA_HOME`：指向JDK安装目录
  - `ANDROID_HOME`：指向Android SDK安装目录
  - 将Android SDK的`platform-tools`和`tools`目录添加到`PATH`环境变量

### 2. 修复config.xml文件

编辑 `g:/番茄App/PomodoroApp/config.xml` 文件，确保其包含以下内容：

```xml
<?xml version='1.0' encoding='utf-8'?>
<widget id="com.example.pomodoro" version="1.0.0" xmlns="http://www.w3.org/ns/widgets" xmlns:cdv="http://cordova.apache.org/ns/1.0">
    <name>番茄时间应用</name>
    <description>高效的番茄工作法计时器应用</description>
    <author email="dev@example.com" href="http://example.com">
        开发团队
    </author>
    <content src="index.html" />
    <access origin="*" />
    <allow-intent href="http://*/*" />
    <allow-intent href="https://*/*" />
    <platform name="android">
        <allow-intent href="market:*" />
        <icon density="ldpi" src="www/images/tomato-icon.png" />
        <icon density="mdpi" src="www/images/tomato-icon.png" />
        <icon density="hdpi" src="www/images/tomato-icon.png" />
        <icon density="xhdpi" src="www/images/tomato-icon.png" />
        <icon density="xxhdpi" src="www/images/tomato-icon.png" />
        <icon density="xxxhdpi" src="www/images/tomato-icon.png" />
    </platform>
    <preference name="SplashScreenDelay" value="0" />
    <preference name="DisallowOverscroll" value="true" />
    <preference name="BackgroundColor" value="#ffffff" />
</widget>
```

### 3. 安装振动插件（可选）

为了支持振动功能，运行以下命令：

```bash
cd g:/番茄App/PomodoroApp
cordova plugin add cordova-plugin-vibration
```

### 4. 构建APK

完成以上步骤后，运行构建命令：

```bash
cd g:/番茄App/PomodoroApp
cordova build android --release
```

### 5. 查找生成的APK文件

成功构建后，APK文件将位于以下位置：

```
g:/番茄App/PomodoroApp/platforms/android/app/build/outputs/apk/release/
```

文件名通常为 `app-release-unsigned.apk`

### 6. 签名APK（可选但推荐）

为了在Google Play商店发布或避免安装警告，您需要签名APK：

1. 创建密钥库：
   ```bash
   keytool -genkey -v -keystore pomodoro-key.keystore -alias pomodoro -keyalg RSA -keysize 2048 -validity 10000
   ```

2. 签名APK：
   ```bash
   jarsigner -verbose -sigalg SHA1withRSA -digestalg SHA1 -keystore pomodoro-key.keystore platforms/android/app/build/outputs/apk/release/app-release-unsigned.apk pomodoro
   ```

3. 优化APK（使用zipalign工具，位于Android SDK的build-tools目录）：
   ```bash
   zipalign -v 4 platforms/android/app/build/outputs/apk/release/app-release-unsigned.apk 番茄时间应用.apk
   ```

## 故障排除

### 常见错误及解决方案

1. **找不到Android SDK**
   - 确保正确设置了`ANDROID_HOME`环境变量
   - 确保Android SDK已安装并且包含必要的平台版本

2. **Gradle错误**
   - 尝试运行 `cordova clean` 然后再次构建
   - 检查您的网络连接，Gradle可能需要下载依赖项

3. **权限问题**
   - 确保您有足够的权限访问所有相关目录

## 替代方案

如果您不想安装完整的Android开发环境，您还可以：

1. **使用PWA Builder**：访问 [https://PW并输入托管的PWA URL，在线生成APK
2. **使用PhoneGap Build**：上传您的Cordova项目，在线构建APK
3. **使用Docker**：使用预配置的Android开发环境Docker镜像

## 后续步骤

成功构建APK后，您可以：

1. 将APK文件传输到Android设备
2. 允许安装来自未知来源的应用
3. 点击APK文件进行安装
4. 开始使用您的番茄时间应用！