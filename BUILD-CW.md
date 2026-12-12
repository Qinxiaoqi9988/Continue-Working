# Continue Working 3.0.0 构建记录

基于 jlcodes99/cockpit-tools 的 v1.5.10 标签，使用其 React、Vite、Tauri 2、Rust 桌面程序和命令行工具，实际改编并编译。保留原项目文档便于核对来源。原作安装器、更新地址、CI 与其他平台分发方法不适用于此 Windows 构建。授权及改动见 NOTICE-CW.txt。

## Windows x64 本地构建

准备 Node.js 24、npm、Rust MSVC 1.100.1、MSVC x64 14.44、Windows SDK 10.0.26100、CMake、Ninja 和 WebView2。在 x64 开发人员 PowerShell 里进入源码根目录。若本机没有依赖缓存，首次安装和编译需要联网。使用干净的 Cargo 目标目录。

```powershell
$ErrorActionPreference = 'Stop'
$env:AWS_LC_SYS_PREBUILT_NASM = '1'
$env:CMAKE_GENERATOR = 'Ninja'
$env:RUST_MIN_STACK = '16777216'
$env:CARGO_TARGET_DIR = Join-Path $PWD 'target'
npm ci --ignore-scripts --no-audit --no-fund
if ($LASTEXITCODE) {throw 'npm ci'}
npm run build
if ($LASTEXITCODE) {throw 'vite'}
cargo build --locked --profile ci -p cockpit-cli
if ($LASTEXITCODE) {throw 'cli'}
cargo build --locked --profile ci -p continue-working --features tauri/custom-protocol
if ($LASTEXITCODE) {throw 'desktop'}
$dest = Join-Path $PWD 'portable'
[IO.Directory]::CreateDirectory($dest) | Out-Null
Copy-Item -LiteralPath 'target/ci/continue-working.exe' -Destination "$dest/Continue Working.exe"
Copy-Item -LiteralPath 'target/ci/cockpit-cli.exe' -Destination "$dest/cw-cli-bundled.exe"
$spec = Get-Content 'src-tauri/tauri.conf.json' -Raw | ConvertFrom-Json
foreach ($entry in $spec.bundle.resources.PSObject.Properties) {
  $target = Join-Path $dest $entry.Value
  [IO.Directory]::CreateDirectory([IO.Path]::GetDirectoryName($target)) | Out-Null
  Copy-Item -LiteralPath (Join-Path 'src-tauri' $entry.Name) -Destination $target
}
Copy-Item -LiteralPath 'NOTICE-CW.txt','BUILD-CW.md','使用说明.md' -Destination $dest
```

本机的 Cargo 构建使用已缓存并锁定的依赖及 --offline。程序使用上游的 ci 配置，关闭调试断言，不做优化，不含开发服务器。入口页面和静态资源由 Tauri 嵌入可执行文件。便携包未签名。构建过程有上游未使用项等编译警告。未进行全量测试、第三方平台实号认证、软件安全审计或签名认证。

## 平台配置

公开版移除了上游内置的第三方客户端凭据。需要这些入口的开发者须自行取得平台授权，确认登录回调地址和权限符合其应用配置。未配置时相关流程会返回配置提示。Codex 和其他平台不需要下表中的设置。

| 登录路径 | 程序启动时读取的环境变量 |
| --- | --- |
| Antigravity OAuth 及对应的 T3 Code、Orca 配置写入 | `CW_ANTIGRAVITY_CLIENT_ID` 和 `CW_ANTIGRAVITY_CLIENT_SECRET` |
| Gemini Desktop OAuth | `CW_GEMINI_CLIENT_ID` 和 `CW_GEMINI_CLIENT_SECRET` |
| GitHub Copilot OAuth | `CW_COPILOT_CLIENT_ID` 和 `CW_COPILOT_CLIENT_SECRET` |
| Windsurf 的 Firebase 密码登录 | `CW_WINDSURF_FIREBASE_KEY` |

这些变量用于应用级的客户端配置。不要填写个人密码、会话 Cookie、个人访问令牌或第三方应用的密钥。请仅在可信环境设置，注意子进程可能继承环境变量，部分平台集成会写入本地实例配置。不要将具体值提交到版本库、公开日志或构建产物。未验证自有 OAuth 应用能否被各平台接受。

## 独立标识

- 主程序标识为 com.continueworking.desktop，独立命令行程序为 cw-cli-bundled.exe。
- 主数据目录为 .continue_working，可由 CONTINUE_WORKING_DATA_DIR 指定。命令行服务默认在本机回环地址 127.0.0.1 的 29638 端口启动。客户端连接由当前数据目录中的服务信息定位。
- 源码压缩包保留构建源文件、锁文件、上游文档及资源，省略 .github、.vscode、Casks、编译缓存和用户数据。原项目的部分脚本和测试仍使用原工程名，以上述命令构建。
