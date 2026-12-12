<div align="center">
  <img src="public/continue-working.png" width="84" alt="">
  <h1>Continue Working</h1>
  <p>在 Windows 上管理 AI 编程账号、查看额度，为同一个项目配置独立的工作实例。</p>
  <p><strong><a href="https://github.com/Qinxiaoqi9988/Continue-Working/releases/latest/download/Continue-Working-3.0.0-Windows-x64.zip">下载 Windows x64 便携版</a></strong>　·　<a href="https://github.com/Qinxiaoqi9988/Continue-Working/releases/tag/v3.0.0">版本说明与校验值</a>　·　<a href="BUILD-CW.md">从源码构建</a></p>
  <p>v3.0.0　·　简体中文　·　免安装　·　仅限非商业使用</p>
</div>

![Continue Working 仪表盘，演示环境没有添加任何账号](docs/continue-working/dashboard.png)

## 开始使用

1. 在 [Releases](https://github.com/Qinxiaoqi9988/Continue-Working/releases/latest) 下载 **Continue-Working-3.0.0-Windows-x64.zip**。GitHub 提供的 Source code 压缩包供开发者编译使用。
2. 解压整个文件夹，双击 **Continue Working.exe**。请将随附的命令行程序和资源目录保留在同一位置。需要 Windows x64 和 [Microsoft Edge WebView2 运行时](https://developer.microsoft.com/microsoft-edge/webview2/)。
3. 在侧边栏选择平台，点击账号总览中的 **＋**，按平台提示授权你有权使用的账号。第一次启动时账号库为空。
4. 添加账号后，使用刷新按钮查看平台返回的剩余额度和重置时间。不同平台可提供的信息和操作会有差异。

本版本无需安装 Cockpit Tools。程序使用独立的账号库，默认关闭自动导入和自动切换。便携包未经代码签名，下载后可用 PowerShell 的 `Get-FileHash .\Continue-Working-3.0.0-Windows-x64.zip` 与发布页的 SHA-256 比对。

### 公开版的登录范围

Codex 使用原有的授权流程。为了让下载包不包含上游的客户端凭据，本次公开构建不预置 Antigravity、Gemini Desktop 和 GitHub Copilot 的 OAuth 应用配置，也不预置 Windsurf 密码登录所需的 Firebase 配置。未单独配置时，这几种登录路径不可用。平台入口存在不代表该平台的每种登录方式都已可用。详见[公开构建说明](BUILD-CW.md#平台配置)。

## 继续同一个项目

在 **Codex → 应用多开 → 新建实例** 中选择空白实例，使用独立目录，按提示初始化并绑定已授权的账号。在新实例中打开原项目文件夹。确认上一个任务已停止写入，再继续修改。

通过 **应用多开 → 会话续跑** 选择实例和续跑目标，填写启动时发送的提示。启用前请核对目标会话，避免重复提交任务。新实例看不到原会话时，需要在新对话里补充项目进度和下一步。多个账号的订阅额度各自独立，应用无法把它们合并到一个登录身份下。

<details>
<summary>查看 Codex 账号页与会话续跑设置</summary>

![Codex 账号总览](docs/continue-working/codex.png)

![临时空白实例的续跑设置](docs/continue-working/resume.png)

</details>

## 数据和验证范围

账号数据默认保存在 `%USERPROFILE%\.continue_working`，不随下载包分发。切换默认账号可能改变对应客户端的登录状态。使用多实例前先保存工作，并遵循相关平台规则。请勿在 Issues 中附上账号文件、密钥、令牌或未经脱敏的日志。

本版本在 Windows 上验证了独立启动、界面导航、空账号库、创建空白 Codex 实例，以及重启后读取续跑设置。未逐个平台验证真实账号登录、额度刷新或跨账号任务接续。已关闭上游自动更新，请通过本仓库获取新版。

[使用说明](使用说明.md) · [构建说明](BUILD-CW.md) · [报告问题](https://github.com/Qinxiaoqi9988/Continue-Working/issues)

## 上游与许可

Continue Working 基于 **jlcodes99 及贡献者** 的 [Cockpit Tools v1.5.10](https://github.com/jlcodes99/cockpit-tools/tree/v1.5.10) 修改并重新编译，保留了核心功能和主要布局。改动涵盖名称、图标、应用标识、数据路径、命令行工具、启动行为、中文说明及更新和推广设置。此项目独立维护，未获上游或各平台背书。

按 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans) 分享。允许非商业使用与改编，须保留署名、说明改动，并按相同协议分发衍生作品。第三方依赖和图标按各自条款使用。详见 [许可全文](LICENSE)、[修改声明](NOTICE-CW.txt) 及 [上游项目说明](README.upstream.md)。
