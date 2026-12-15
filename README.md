# 模型星枢 · Model Hub (`dsh-model-hub`)

> **Stellar Model Hub** — 为 [DeepSeek Harness (DSH)](https://github.com/deepseek-ai/deepseek-harness) 打造的聚合模型选择器插件：将多渠道供应商切换、即时搜索、五档粒子流光推理强度滑条、用量与费用趋势柱状图，以及多平台实时配额余额整合在同一浮窗中。

![模型星枢 · Model Hub 实机效果图（供应商与模型选择、流光粒子滑条、7天用量柱状图与悬停明细、配额余额）](docs/preview.png)

![模型星枢 30 天费用统计与多币种余额实机效果图](docs/preview-cost.png)

---

## 核心特性

- **供应商 + 模型双栏联动**：左栏按渠道展示各模型供应商（带当前生效标记与模型数量），中栏支持按名称或 ID 实时搜索；浏览不同供应商时仅预览，点击模型或调节推理强度后立即生效。
- **五档粒子流光推理滑条**：在 `Low / Medium / High / Max / Ultra` 五档轨道上融入流动星点粒子特效；拖动经过任意档位时滑块与轨道同步过渡变色，松手精准吸附到当前模型支持的最近档位；额外声明档位（如 `Off`、`XHigh`）以彩色胶囊独立展示。
- **用量与费用趋势柱状图（右上）**：
  - 支持 **今天 / 7天 / 30天** 与 **Token / 费用** 两组平滑左右切换按钮；
  - 柱状图配有左侧 Y 轴刻度、水平参考线与底部时间轴，按 **输入（缓存未命中）/ 输入（缓存命中）/ 输出** 分层堆叠；
  - 鼠标悬停柱子即时弹出明细卡片，展示该时段的总量、三段构成及对应费用/Token。
- **多平台配额与余额（右下）**：同屏显示 `5 小时额度`、`每周额度`、`每月额度` 进度条、重置时间、积分与多币种余额；支持后台预热、并发请求与多级缓存，切换供应商秒级呈现。
- **无损恢复**：在插件管理中停用本插件后，将自动恢复 DSH 原生模型选择器及其它扩展功能。

## 已预适配的数据源

- **内置 / 官方账号**：DeepSeek、OpenAI Codex（ChatGPT 订阅）、OpenCode Go、Google Antigravity（Gemini）、WorkBuddy、Anthropic、Kimi Coding、Moonshot、MiniMax、智谱 Z.AI、Qwen Token Plan、硅基流动（SiliconFlow）、StepFun、OpenRouter、xAI、GitHub Copilot、TokenDance、CommandCode、Channel Pack。
- **自定义与中转站**：按 `baseURL` 自动识别官方站点，并支持 Sub2API / New API / One API / VoAPI 等中转站额度自动探测；当与计费/统计插件（如 `dsh-ui-usage-billing`、`dsh-usage-stats`）共存时，自动复用其实时汇率、目录价表与聚合额度作为兜底。

## 安装与使用

### 方式一：通过 Git 仓库安装（DSH Profile）

在你的 DSH Profile 目录（例如 `~/.dsh/profiles/desktop/package.json`）的 `dependencies` 中添加：

```json
{
  "dependencies": {
    "dsh-model-hub": "git+https://github.com/gqjason/dsh-model-hub.git"
  }
}
```

### 方式二：本地源码链接（开发调试）

```bash
git clone https://github.com/gqjason/dsh-model-hub.git
```

在 DSH Profile `package.json` 中使用 `link:` 引用本地目录，并在 `dsh.profile.bundles` 中加入 `"dsh-model-hub"`：

```json
{
  "dependencies": {
    "dsh-model-hub": "link:/path/to/dsh-model-hub"
  }
}
```

## 目录结构

```text
dsh-model-hub/
├── index.js               # 宿主插件入口，注册配额与用量 RPC
├── client.js              # 前端槽位组件（三栏浮窗、粒子滑条、图表、配额面板）
├── cordis.patch.yml       # Cordis 插件挂载配置
├── icon.svg               # 插件图标
├── host/
│   ├── quota.js           # 配额调度、缓存与中转站通用适配器
│   ├── official-quotas.js # 各官方供应商配额适配器
│   ├── usage.js           # 会话日志扫描与 24h / 7d / 30d 用量聚合
│   └── quota.test.mjs     # 宿主单元测试
├── client/
│   └── client.test.mjs    # 前端组件与图表单元测试
├── locale/
│   ├── zh.json            # 中文插件元信息
│   └── en.json            # 英文插件元信息
├── docs/
│   ├── DETAIL.zh.md       # 中文详情页
│   ├── DETAIL.md          # 英文详情页
│   ├── preview.png        # 实机效果图（7天 Token 与悬停详情）
│   ├── preview-cost.png   # 实机效果图（30天费用与余额视图）
│   └── preview.svg        # 矢量示意图
└── scripts/
    └── verify.mjs         # 清单、语言包、文档与语法完整性校验
```

## 本地验证

需要 Node.js >= 22：

```bash
node host/quota.test.mjs
node client/client.test.mjs
node scripts/verify.mjs
```

## 详细文档

- [中文说明](docs/DETAIL.zh.md)
- [English Documentation](docs/DETAIL.md)

## License

[MIT](LICENSE)
