<div align="center">
  <img src="icon.svg" alt="模型星枢 · Model Hub" width="80" height="80">

# dsh-model-hub

**模型星枢 · Stellar Model Hub**

<strong>在 DSH 输入框浮窗中一站式切换模型与供应商，看清用量费用与实时配额。</strong><br>
为 <a href="https://github.com/deepseek-ai/deepseek-harness">DeepSeek Harness (DSH)</a> 打造的零依赖、无构建步骤聚合模型选择器插件。

<p>
  <a href="#-安装"><img src="https://img.shields.io/badge/DSH-Desktop%20%2F%20Web-2563eb?style=flat-square" alt="DSH Desktop / Web"></a>
  <a href="https://github.com/gqjason/dsh-model-hub/releases/tag/v1.2.0"><img src="https://img.shields.io/badge/version-v1.2.0-64748b?style=flat-square" alt="version v1.2.0"></a>
  <a href="https://github.com/gqjason/dsh-model-hub/stargazers"><img src="https://img.shields.io/github/stars/gqjason/dsh-model-hub?style=flat-square&logo=github&color=f59e0b" alt="GitHub stars"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-22c55e?style=flat-square" alt="MIT License"></a>
  <img src="https://img.shields.io/badge/node-%3E%3D22-339933?style=flat-square" alt="Node >= 22">
  <img src="https://img.shields.io/badge/dependencies-zero-4b6fff?style=flat-square" alt="Zero Dependencies">
</p>

<p>
  <a href="docs/DETAIL.zh.md">中文说明</a> ·
  <a href="docs/DETAIL.md">English</a> ·
  <a href="#-核心特性">核心特性</a> ·
  <a href="#-更新日志">更新日志</a> ·
  <a href="#-安装">安装</a> ·
  <a href="#-已适配的数据源">适配渠道</a> ·
  <a href="#-本地验证">本地验证</a> ·
  <a href="https://github.com/gqjason/dsh-model-hub/issues">反馈问题</a>
</p>

</div>

---

## v1.2.0 新界面

<p align="center">
  <a href="docs/preview-details.png"><img src="docs/preview-details.png" alt="新版实机：Gemini 彩色标志、7 天 Token 图与逐模型 Token 和费用详情" width="820"></a>
  <br>
  <sub>详情视图：按总 Token 量降序列出当前供应商的模型，同时显示费用（英文 / USD）。</sub>
</p>

<p align="center">
  <a href="docs/preview.png"><img src="docs/preview.png" alt="新版实机：同一供应商内的 Claude、MiniMax 和 Qwen 品牌图标与配额余额" width="820"></a>
  <br>
  <sub>配额视图：同一接入供应商下显示不同生产商的标志，右下方可刷新余额或切换到详情。</sub>
</p>

<p align="center">
  <a href="docs/preview-cost.png"><img src="docs/preview-cost.png" alt="新版实机：GPT 模型标志、7 天费用图和剩余订阅配额" width="820"></a>
  <br>
  <sub>费用视图：7 天费用按输入未命中、缓存命中与输出分组，图表下方显示剩余订阅配额（中文 / CNY）。</sub>
</p>

---

## ✨ 核心特性

| 模块 | 能力说明 |
| --- | --- |
| **供应商 + 模型双栏联动** | 左栏按通道展示各模型供应商（带当前生效标记与模型数量），中栏支持按名称或 ID 实时搜索；浏览其他供应商时仅预览，点击模型或调节推理强度后立即生效。 |
| **实时单价展示与供应商优先定价** | 每个模型名称下方以轻量小字展示每百万 Token 单价（**未命中 / 命中 / 输出**）；按「**当前供应商自定义价格 > 当前供应商实际报价 > 模型官方参考价 > 内置备用价格**」优先级解析，同一模型在不同供应商下可独立计价；DeepSeek 分时峰谷价（`峰` / `谷`）分两行清晰呈现。 |
| **顶栏快捷控制与价格编辑器** | 顶栏内置 **CNY / USD 实时汇率切换**、**ZH / EN 双语切换**、**价格编辑弹窗**（可按「供应商 + 模型」覆盖输入/命中/输出与峰谷价，并同步写入 `dsh.ui-usage-billing.prices`）及强制刷新按钮。 |
| **五档粒子流光推理滑条** | 在 `Low / Medium / High / Max / Ultra` 五档轨道上融入流动星点粒子特效；拖动经过任意档位时滑块与轨道同步过渡变色，松手精准吸附到当前模型支持的最近档位；额外档位（如 `Off`、`XHigh`）独立展示。 |
| **用量与费用趋势柱状图** | 右上角提供 **今天 / 7天 / 30天** 与 **Token / 费用** 两组平滑左右切换控件；配有左侧 Y 轴刻度、水平参考线与底部时间轴，按 **输入（未命中）/ 输入（缓存命中）/ 输出** 分层堆叠，支持按实时汇率换算币种并悬停显示明细卡片。 |
| **模型生产商标志** | 在模型名左侧展示生产商 Logo，同一接入供应商下的 Grok、Gemini、Claude 等仍分别显示对应品牌；无法识别时使用通用标志。 |
| **逐模型用量详情** | 点击右下方「配额 / 详情」查看 `模型名称　Token 量 / 费用`。跟随图表的「今天 / 7天 / 30天」，按当前供应商内的总 Token 量从高到低排序。 |
| **多平台配额与重置时间** | 右下方同屏显示 `5 小时额度`、`每周额度`、`每月额度` 进度条、标签旁下次刷新时间、积分与多币种余额；支持后台预热、并发请求与多级缓存，切换供应商秒级呈现。 |
| **深浅主题适配 & 零依赖恢复** | 全面使用 DSH 语义主题变量（`--dsw-alias-*`），自动适配深色与浅色外观；纯 ESM 单包挂载、零第三方运行时依赖，停用插件后无损恢复原生选择器。 |

---

## 📝 更新日志

### v1.2.0
- **配额 / 详情**：右侧下半区提供「刷新余额」与视图切换。详情按当前供应商和图表选中的时间范围，逐模型展示 Token 量与费用，并按 Token 用量降序排列。
- **生产商 Logo**：模型名称前展示真实品牌标志，覆盖 41 家（32 个原彩、9 个单色），包含 Grok 专用标志；未知品牌使用通用图标。图标在本地包内，不发起外部请求。[素材来源与许可](docs/model-vendor-logos.md)
- **切换与空态**：切换配额与详情不重建标题栏或上方图表，无配额及无用量时，已经打开的侧栏仍可来回切换。

### v1.1.0
- **供应商优先实时定价（`host/pricing.js`）**：新增 `dsh-model-hub/pricing` 宿主 RPC，自动抓取实时汇率（USD/CNY）与公开模型报价；优先匹配当前供应商报价，未提供时再回退模型官方参考价与内置备用价格。
- **模型单价展示与峰谷分两行**：模型列表新增轻量单价行（`未命中` / `命中` / `输出`），DeepSeek 峰谷分时价格分两行显示（`峰` / `谷`），非分时平台保持单行官方价。
- **顶栏 `CNY/USD`、`ZH/EN` 与价格编辑器**：支持一键切换计价币种与界面语言，并可直接在浮窗内按「当前供应商 + 模型」自定义/重置价格。
- **配额刷新时间与深色主题优化**：各配额标签旁直接显示下次重置时间，并将浮窗面板表面与边框统一对齐 DSH 原生深浅色主题 token。

### v1.0.0
- 首个正式版本：三栏聚合模型选择器、五档粒子流光推理滑条、24h/7d/30d 堆叠 Token 与费用柱状图、多平台配额适配器与 `dsh-market` 规范打包。

---

## 📦 安装

本插件已按标准 DSH 插件规范打包（含 `cordis.patch.yml`、`locale/*.json` 与完整 `exports` 声明），无需任何本地构建步骤。

### 方式一：DSH Desktop 图形界面安装（推荐）

1. 在 DSH Desktop 主界面左侧栏进入 **插件 → 添加插件**；
2. 在 **包名或地址** 输入框中粘贴以下安装源并点击 **安装**：
   ```text
   github:gqjason/dsh-model-hub
   ```
   *(若已发布至 GitHub Releases 或自建 npm 包，也可直接填入对应的 `.tgz` 下载链接或 npm 包名)*
3. 安装完成后点击 **启用**，按提示刷新页面（`Ctrl + R`）即可在聊天输入框上方看到新的模型选择器。

### 方式二：通过插件市场（`dsh-market`）安装

- 若你已安装社区插件市场 [`dshmarket`](https://github.com/dsh-market/dsh-market)，本仓库已符合 [awesome-dsh-plugin](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin) 清单规范；收录上架后，直接在 **插件 → 插件市场** 搜索 **`模型星枢`** 或 **`dsh-model-hub`** 即可一键安装与检查更新。

### 方式三：命令行安装（`dsh web` / 指定 Profile）

```bash
dsh plugin --profile web add github:gqjason/dsh-model-hub
```

> ⚠️ **DSH Desktop 用户提示**：如果在安装了 DSH Desktop 的机器上执行 `dsh plugin --profile web add ...`，插件会装进 `profiles/web` 而不会出现在桌面端中。桌面端请优先使用界面上的 **插件 → 添加插件**（或将 `--profile` 替换为桌面端实际的 profile 名称）。

### 方式四：本地源码链接（开发调试）

```bash
git clone https://github.com/gqjason/dsh-model-hub.git
```

在 DSH Profile 的 `package.json` 中以 `link:` 引用本地目录，并将 `"dsh-model-hub"` 加入 `dsh.profile.bundles`：

```json
{
  "dependencies": {
    "dsh-model-hub": "link:/path/to/dsh-model-hub"
  }
}
```

### 方式五：通过 DSH 原生「发现」安装和检查更新

1. 在 DSH 的 **插件 → 实验性插件** 启用 **自定义插件索引**。
2. 在 **插件 → 发现 → 添加索引源**（已有索引时从左上角的下拉菜单打开 **管理索引源…**）粘贴以下地址：
   ```text
   https://raw.githubusercontent.com/gqjason/dsh-model-hub/main/docs/index.json
   ```
3. 在该索引中找到 **模型星枢 · Model Hub**，确认后安装。索引按已发布版本固定 Git 提交；后续新版加入索引后，可在「发现」检查更新。已有 `.tgz`、本地链接或未固定提交的 Git 安装不会因此转换为原生索引更新来源。

维护者发版时同步更新 [索引](docs/index.json) 的版本、Git 提交和 Unix 发布时间，以便「发现」列出新版；社区市场的安装源独立维护。

### 卸载与恢复

- 在 **插件** 页面关闭或卸载 `dsh-model-hub` 后，DSH 会自动恢复原有的模型选择器及相关扩展插件，不会修改会话记录或模型配置。

---

## 🔌 已适配的数据源

| 类别 | 支持渠道 |
| --- | --- |
| **内置 / 官方账号** | DeepSeek、OpenAI Codex（ChatGPT 订阅）、OpenCode Go、Google Antigravity（Gemini）、WorkBuddy、Anthropic、Kimi Coding、Moonshot、MiniMax、智谱 Z.AI、Qwen Token Plan、硅基流动（SiliconFlow）、StepFun、OpenRouter、xAI、GitHub Copilot、TokenDance、CommandCode、Channel Pack |
| **自定义与中转站** | 按 `baseURL` 自动识别官方站点，并自动探测 Sub2API / New API / One API / VoAPI 等中转站额度；与计费/统计插件（`dsh-ui-usage-billing`、`dsh-usage-stats`）共存时，自动复用其实时汇率、目录价表与聚合额度作为兜底 |

---

## 📁 目录结构

```text
dsh-model-hub/
├── index.js               # 宿主插件入口，注册配额、用量与定价 RPC
├── client.js              # 前端槽位组件（三栏浮窗、粒子滑条、图表、配额面板、价格编辑）
├── cordis.patch.yml       # Cordis 插件挂载配置
├── icon.svg               # 插件图标
├── host/
│   ├── quota.js           # 配额调度、缓存与中转站通用适配器
│   ├── official-quotas.js # 各官方供应商配额适配器
│   ├── pricing.js         # 实时模型定价与汇率抓取（供应商报价优先、官方参考兜底）
│   ├── usage.js           # 会话日志扫描与 24h / 7d / 30d 用量聚合
│   ├── pricing.test.mjs   # 定价与汇率单元测试
│   └── quota.test.mjs     # 宿主配额单元测试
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

---

## 🧪 本地验证

需要 Node.js >= 22：

```bash
node host/quota.test.mjs
node host/pricing.test.mjs
node client/client.test.mjs
node scripts/verify.mjs
```

---

## 📄 文档与许可

- 详细功能说明：[中文文档](docs/DETAIL.zh.md) · [English Documentation](docs/DETAIL.md)
- 开源协议：[MIT License](LICENSE)
