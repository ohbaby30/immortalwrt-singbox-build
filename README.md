# ImmortalWrt SingBox GitHub Actions 自动编译

![Build R4S](https://github.com/ohbaby30/immortalwrt-singbox-build/actions/workflows/build-r4s.yml/badge.svg)
![Build x86_64](https://github.com/ohbaby30/immortalwrt-singbox-build/actions/workflows/build-x86_64.yml/badge.svg)

本仓库使用 GitHub Actions 自动编译 ImmortalWrt `master` 固件，支持 x86_64 和 FriendlyARM NanoPi R4S 两个目标平台，集成 SingBox + Passwall2。

## 构建目标

| 平台 | 配置文件 | 自定义文件 | 首次启动 LAN IP | 固件文件名 |
|------|----------|------------|-----------------|------------|
| x86_64 | `configs/x86_64.config` | `files-x86_64/` | `10.10.10.123/24` | `immortalwrt-x86-64-generic-squashfs-combined-efi.img.gz` |
| R4S | `configs/r4s.config` | `files-r4s/` | `192.168.50.254/24` | `immortalwrt-rockchip-armv8-friendlyarm_nanopi-r4s-squashfs-sysupgrade.img.gz` |

两个目标的软件包配置一致，Passwall2 仅使用 SingBox 基础核心。

## ⚠️ 安全警告

固件首次启动时 **root 密码为空**（无密码），方便调试但存在安全风险。

**刷入固件后，请立即通过 SSH 或 LuCI 设置 root 密码：**

```sh
passwd root
```

请勿在设置密码前将设备暴露在公网或不受信任的网络中。

## 使用方法

1. 将本仓库内容（不含外层目录）上传到一个 GitHub 仓库根目录
2. 打开 `Actions` 页面，选择对应的 x86_64 或 R4S 工作流
3. 点击 `Run workflow`，选择本仓库默认分支，手动触发编译

每周日按北京时间自动编译，R4S 计划于 02:19 启动，x86_64 计划于 02:23 启动。

## 构建产物

构建产物分开发布到 GitHub Releases：

- 固件发布：对应平台的固件镜像（`.img.gz`）和 `SHA256SUMS` 校验文件。
- 插件发布：一套通用 PassWall2 APK 和中文包，供手动安装及在线更新使用。

发布前，工作流会核对本仓库的构建提交、默认分支最新提交和已有同名标签。若默认分支在编译期间有新提交，发布会停止。请从最新默认分支再次点击 `Run workflow`。固件标签固定到构建提交，发布后会再次核对。

Sing-box 仓库在新版发布并验证在线更新清单后，按构建版本号保留最新三版，每版包含主包和中文包。第四版及更早的插件 Release、附件和对应标签会自动删除，旧下载链接随之失效。需要长期留存的版本请提前下载两个 APK。

## PassWall2 在线更新

本仓库固件中的 PassWall2 点击“更新”或“强制更新”时，下载并安装的是本仓库编译发布的 APK 和对应中文包，不使用官方仓库的 APK。

版本显示为“构建日期-当天构建序号 · 上游 官方版本”，例如 `26.10.20-1 · 上游 26.10.1-2`，保留页面原有的单行括号布局。

## 🙏特别感谢

本项目源自于 [ImmortalWrt](https://github.com/immortalwrt/immortalwrt) 和 [PassWall2](https://github.com/Openwrt-Passwall/openwrt-passwall2)。

感谢 [ImmortalWrt](https://github.com/immortalwrt/immortalwrt) 和 [PassWall2](https://github.com/Openwrt-Passwall/openwrt-passwall2) 等项目以及所有插件作者对开源路由所作的贡献。
