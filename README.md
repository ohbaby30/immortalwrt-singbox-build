# ImmortalWrt 自动编译（Sing-box 版）

![Build R4S](https://github.com/ohbaby30/immortalwrt-singbox-build/actions/workflows/build-r4s.yml/badge.svg)
![Build x86_64](https://github.com/ohbaby30/immortalwrt-singbox-build/actions/workflows/build-x86_64.yml/badge.svg)

基于 GitHub Actions 自动构建的 ImmortalWrt `master` 固件仓库，面向 **x86_64（EFI）** 与 **FriendlyARM NanoPi R4S** 两个目标平台，预集成 **PassWall2 + Sing-box 基础核心**，并提供独立的 PassWall2 在线更新源与多版本回退支持。

如需使用 **Xray 核心** 方案，请前往关联仓库：[ohbaby30/immortalwrt-Build](https://github.com/ohbaby30/immortalwrt-Build)（目标平台、默认网络配置与发布校验机制与本仓库保持一致）。PassWall2 升级后如需安全同步新版默认配置并保留个人设置，可配合使用配套工具：[ohbaby30/pw2-sync](https://github.com/ohbaby30/pw2-sync)。

## 构建目标

| 平台 | 配置文件 | 自定义文件 | 首次启动 LAN IP | 固件文件名 |
|---|---|---|---|---|
| x86_64 | `configs/x86_64.config` | `files-x86_64/` | `10.10.10.123/24` | `immortalwrt-x86-64-generic-squashfs-combined-efi.img.gz` |
| NanoPi R4S | `configs/r4s.config` | `files-r4s/` | `192.168.50.254/24` | `immortalwrt-rockchip-armv8-friendlyarm_nanopi-r4s-squashfs-sysupgrade.img.gz` |

两个目标平台的软件包配置完全一致，PassWall2 仅集成 Sing-box 基础核心，根分区容量均为 `300 MiB`。

## 预装组件与默认配置

- **代理与核心**：`luci-app-passwall2`（Sing-box 基础核心、Nftables 透明代理、HAProxy、Simple-Obfs、V2ray-Plugin）、`sing-box`
- **管理界面与中文支持**：`luci`、`luci-ssl`、`luci-theme-material`，以及 `base`、`firewall`、`passwall2`、`ramfree`、`wol` 简体中文语言包
- **常用系统工具**：`luci-app-ramfree`（内存释放）、`luci-app-wol` / `etherwake`（网络唤醒）、`nano`、`openssh-sftp-server`、`snmpd-nossl`
- **初始化边界**：`99-custom-defaults` 仅在全新刷入时生效（写入默认 LAN IP、主机名及空 `root` 密码）；保留配置升级时自动跳过，不覆盖现有密码与配置。

## ⚠️ 安全警告

固件首次全新启动时 **`root` 密码为空**，仅用于初始接入与调试。刷入固件后，请立即通过 SSH 或 LuCI 设置强密码：

```sh
passwd root
```

完成密码设置前，请勿将设备接入公网或不可信网络环境。

## 使用方法

### 1. 直接下载并刷入固件

1. 前往本仓库 **Releases** 页面，下载对应平台的固件镜像（`.img.gz`）与 `SHA256SUMS` 文件。
2. 刷入前校验镜像完整性，并备份设备当前配置与已知可用的回退固件：
   ```sh
   shasum -a 256 <固件文件名>
   ```
3. 通过设备恢复方式或 LuCI 固件更新页面刷入镜像。全新刷入后按上表 LAN IP 访问管理界面并立即执行 `passwd root`；保留配置升级则沿用设备既有网络配置与密码。

### 2. 自行触发或复用云编译

1. 将本仓库根目录内容部署至个人 GitHub 仓库。
2. 打开 `Actions` 页面，选择 `x86_64` 或 `R4S` 工作流，点击 `Run workflow` 并选择默认分支触发编译。

自动定时构建于每周日按北京时间运行：R4S 计划于 `02:19` 启动，x86_64 计划于 `02:23` 启动。

## 构建产物与发布校验

构建产物按用途分开发布至 GitHub Releases：

- **固件发布**：包含对应平台固件镜像（`.img.gz`）与 `SHA256SUMS` 校验文件。
- **插件发布**：包含通用 PassWall2 主包 APK 与对应简体中文语言包 APK，供手动安装与固件内在线更新使用。

发布前，工作流会自动核对本次构建提交、默认分支最新提交及已有同名标签。若构建期间默认分支产生新提交或存在标签冲突，发布流程将自动中止，需基于最新默认分支重新执行 `Run workflow`。固件标签与构建提交严格绑定，发布完成后会再次核验。

## PassWall2 在线更新与版本保留

本仓库固件中的 PassWall2 执行“更新”或“强制更新”时，将拉取并安装本仓库编译发布的 APK 及对应中文包，不使用上游官方源。

- **三版保留策略**：新版发布并验证在线更新清单后，按构建版本号保留最新三版（每版含主包与中文包）；第四版及更早的插件 Release、附件与对应标签会自动清理，旧下载链接随之失效。如需长期归档，请提前下载保存两个 APK。
- **版本显示格式**：采用“构建日期-当天构建序号 · 上游 官方版本”格式（例如 `26.10.20-1 · 上游 26.10.1-2`），保持页面原有单行括号布局。
- **升级后配置同步**：PassWall2 更新后如需同步新版默认配置并保留节点、订阅、分流与全局设置，可使用配套单文件同步脚本 [ohbaby30/pw2-sync](https://github.com/ohbaby30/pw2-sync)（支持三方合并、变更预览与失败自动回滚）。

## 致谢

本项目基于 [ImmortalWrt](https://github.com/immortalwrt/immortalwrt) 与 [PassWall2](https://github.com/Openwrt-Passwall/openwrt-passwall2) 构建。感谢上述上游项目及各位插件作者对开源路由生态的贡献。
