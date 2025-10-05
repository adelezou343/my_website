# 个人博客网站

这是一个使用HTML、CSS和JavaScript构建的个人博客网站。

## 如何检查GitHub Pages部署状态

您已经将网站部署到GitHub上，请按照以下步骤检查是否部署成功：

1. **查看GitHub仓库设置**
   - 访问您的GitHub仓库页面
   - 点击顶部导航栏中的"Settings"（设置）
   - 在左侧菜单中找到"Pages"（页面）选项
   - 查看"GitHub Pages"部分的状态信息
   - 如果部署成功，您会看到一个绿色的"Active"状态和一个URL地址

2. **访问部署后的网站**
   - 复制GitHub Pages提供的URL地址（通常格式为 `https://您的用户名.github.io/仓库名`）
   - 在浏览器中粘贴并访问该地址
   - 检查网站是否正常加载和显示

3. **检查常见问题**
   - 如果无法访问，请确保您部署的是正确的分支（通常是 `main` 或 `master`）
   - 确认您部署的是构建后的文件（如果使用了构建工具）
   - 检查是否有任何错误消息显示在GitHub Pages设置页面

## 本地开发

如果您想在本地修改和预览网站：

1. 安装依赖
   ```bash
   npm install
   ```

2. 启动开发服务器
   ```bash
   npm run dev
   ```

3. 构建生产版本
   ```bash
   npm run build
   ```

4. 预览生产版本
   ```bash
   npm run preview
   ```

## 目录结构

```
├── assets/           # 静态资源文件
│   └── images/       # 图片文件
├── css/              # CSS样式文件
├── js/               # JavaScript文件
├── pages/            # 页面文件
├── index.html        # 首页
└── vite.config.js    # Vite配置文件
```