[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [العربية](README.ar.md) · [Kurmancî](README.ku.md) · [Español](README.es.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md)

> **集中式前端工作区：** NextLife 应用页面位于 `platform/src`，共享外壳和 Theme Studio 位于 `src`，复用样式位于 `packages`，独立原生前端位于 `native`。构建并发布一次，即可更新所有使用方。参见 [发布配置](docs/FRONTEND-RELEASE.md)。

# NextDesign — NextLife 共享 Angular 主题与界面模板

[工作流程与算法（英文）](docs/WORKFLOW.md)

> **状态：** 本地 Angular 原型及共享主题包 (`@hcc/nextdesign-theme`)。尚未合并到 `human-centered-computing/nextdesign` 或 `human-centered-computing/nextlife`。本地 `NextConfig` 所列规划模块为文档脚手架，并非运行中的后端服务。

## 用途

NextDesign 提供统一、以人为中心的视觉基础和可复用的 Angular 应用外壳模板，让 **NextLife** 的独立模块共享主题、无障碍保障、键盘操作流程和多语言／从右向左布局。

## 主要功能

- **共享主题包 (`packages/theme/`)：** 规范 CSS 自定义属性 `--nd-*`，兼容旧版 `--nl-*` 别名；四套机构品牌预设 `nextlife`、`anatolia`、`civic`、`cobalt`；三种颜色对比模式 `light`、`dark`、`high-contrast`（WCAG AAA）；两种密度 `comfortable` 和 `compact`。
- **升级的 Angular 外壳 (`src/app/nextdesign/layout/`)：** 可折叠桌面图标栏、移动侧栏、固定或收藏模块、带实时面包屑的固定磨砂顶栏、覆盖目录中 46 个模块的 `Ctrl+K` 快速命令面板及活动抽屉。
- **多语言与 RTL：** 外部 JSON 翻译资源（`en`、`tr`、`de`、`ar`），英语回退，并使用 CSS 逻辑属性自动镜像阿拉伯文从右向左布局 (`dir="rtl"`)。
- **模块参考模板 (`src/app/pages/`)：** 门户主页 (`/home`)、Theme Studio (`/nextdesign`)、NextVoice 反馈 (`/nextvoice`)、NextOrg 机构目录 (`/nextorg`)、NextDeveloper 12 角色流程 (`/nextdeveloper`) 和标准模块路由 `/:moduleId`。

## 本地运行

```bash
npm install
npm start
```

## 使用 Docker 运行

```bash
docker compose up -d --build
```

## 测试与构建验证

```bash
npm test -- --watch=false
npm run build
```

## 许可证

采用 **GNU AGPL-3.0** 许可证。参见 [LICENSE](LICENSE)。

## NextLife 集成：本地试点

NextLife 通过共享外壳和四语界面在 `/nextshield` 提供该模块。浏览器请求使用 NextID RS256 访问令牌，受众是 `nextshield-api`，包含已配置的 `institution_id` 和准确的 `nextshield.view` 角色。需设置 `NEXTSHIELD_ISSUER`、`NEXTSHIELD_JWKS_URL` 与 `NEXTSHIELD_INSTITUTION_ID`。服务令牌仅供受信任的 NextAI 调用。会话绑定已认证的所有者，涵盖编码复用、解码和删除；其他用户或服务即使持有能力凭证也不能恢复他人的会话。服务密钥不会发往 NextLife 浏览器。固定版本的部署见 [NextConfig](https://github.com/human-centered-computing/nextconfig/tree/main/harran.edu.tr/NextShield)。这仍是不完整的文本检测试点，不表示已批准上线。

PII-Shield 交互审查启发了 TXT/CSV/TSV/MD 导入、选择文本手动遮盖、所有者专用私有令牌字典和三步流程。适配是独立编写的，未复制上游代码或素材。[参考修订版](https://github.com/human-centered-computing/pii-shield/tree/23e10f7275a1f0491b7ec5aecc97c40d1456e709)。PDF/DOCX/UDF/OCR 与 NER 仍处于规划阶段。界面不会持久保存字典，也不会发给外部模型。

## API 文档门户与隐私政策

模块 API 和指南快照位于 `/nextdeveloper/<module-id>`，例如 `/nextdeveloper/nextai`；`/nextdeveloper/docs` 列出机构所有模块。NextRoadmap 链接各模块资料。门户显示已提交的源码版本、原语言回退、本地下载及未发布 API 契约的明确通知。它不会执行示例或授予 API 权限。NextAI 外部遮盖为强制，本机构内部遮盖可由管理设置。暂停、外部访问与大小控制同样适用于旧版辅助。见 [API 使用](https://github.com/human-centered-computing/nextai/blob/main/docs/API-USAGE.md)。

### NextSupport 在线试点

`/nextsupport?help=new` 打开基于文档的 AI 在线支持。共享页脚或指南通过 `module=<id>` 传递选中模块。列表包含已配置的全部 49 个模块，并在服务端按用户权限筛选。已有 NextAI `support-ai` 代理从获授权且版本固定的指南摘录回答；无获准指南的模块明确提示证据不足。即使不能生成答复，仍可读取摘要。经所有者授权退役的工单系统不再出现于界面。

将 `NEXTSUPPORT_API_URL` 指向唯一 Java NextSupport API (`http://hcc-nextsupport-api:8197`)。全部 `/api/nextsupport/` 请求使用 Java。Python 服务、数据库／工作进程依赖、工单表单和工单 API 客户端均已退役。旧链接打开在线帮助并提示退役；退役 API 的授权读写返回 410。使用 Node 26 构建。见 [NextSupport 运行](https://github.com/human-centered-computing/nextsupport/blob/main/docs/JAVA-ONLY.md)。
