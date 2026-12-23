# tailremote-manager
基于tailremote建立桌面版连接信息管理插件。
> 跨平台桌面连接簿，支持手工维护名称、TailRemote 链接和备注，并可用系统默认浏览器打开，或在独立的内部窗口加载。

## 开发运行

```bash
npm install
npm start
```

## 打包

```bash
npm run dist
```

在 Windows 上生成 NSIS 安装包，在 macOS 上生成 DMG。连接数据保存在 Electron 的用户数据目录，升级应用不会丢失。
