# 模型生产商图标来源与许可

模型选择列表的品牌覆盖从 **24 家单色**增至 **41 家**：**32 家使用原彩（含渐变），9 家保留真实单色**。这里统计的是有可核验标记的生产商，不是某个账户里的模型总数。未知生产商继续显示通用图标，但模型本身仍可显示和选择。

[客户端](../client.js)中的 `VENDOR_BRAND_MARKS` 与下方素材表一一对应。

## 素材来源

| 项目 | 值 |
|---|---|
| 图标库 | [lobe-icons](https://github.com/lobehub/lobe-icons) |
| npm 包 | `@lobehub/icons-static-svg` |
| 版本 | [`1.107.0`](https://www.npmjs.com/package/@lobehub/icons-static-svg/v/1.107.0)，npm `gitHead` 为 `979a584b5e04a0354532c3ec296092ce57d9a9c9` |
| 许可 | npm 标为 MIT（原仓库 `LICENSE`：Copyright (c) 2023 LobeHub） |
| 包内路径 | `icons/<slug>.svg` 或 `icons/<slug>-color.svg` |
| 核验方式 | [固定版本 tarball](https://registry.npmjs.org/@lobehub/icons-static-svg/-/icons-static-svg-1.107.0.tgz)，SHA-1 `898a14d4cb24ddb49a1217e3983d33b536dab38d`；表中逐文件记录 SHA-256 前 16 位 |

MIT 许可全文取自[该发布对应的固定提交](https://github.com/lobehub/lobe-icons/blob/979a584b5e04a0354532c3ec296092ce57d9a9c9/LICENSE)（npm tarball 未内附 `LICENSE`）。
使用 MIT 素材需保留版权与许可声明，故在此列出：

> Copyright (c) 2023 LobeHub
>
> Permission is hereby granted, free of charge, to any person obtaining a copy
> of this software and associated documentation files (the "Software"), to deal
> in the Software without restriction, including without limitation the rights
> to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
> copies of the Software, and to permit persons to whom the Software is
> furnished to do so, subject to the following conditions:
>
> The above copyright notice and this permission notice shall be included in all
> copies or substantial portions of the Software.
>
> THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
> IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
> FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
> AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
> LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
> OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
> SOFTWARE.

## 逐品牌记录

全部素材采用原视窗 `0 0 24 24`。标题保留源文件拼法（包括 `Upsate`）；“字节”和 SHA-256 指纹均针对原始 SVG，不是 React 运行时输出。

| 生产商 id | 源文件 | 源文件 `<title>` | 版本类型 | 字节 | SHA-256 前 16 位 |
|---|---|---|---|---:|---|
| `openai` | `openai.svg` | OpenAI | 单色 | 1687 | `a595df6b423920c6` |
| `anthropic` | `claude-color.svg` | Claude | 原彩 | 1696 | `a3101f3047a119aa` |
| `google` | `gemini-color.svg` | Gemini | 原彩／渐变 | 2836 | `8ab0a9bafec11f7e` |
| `deepseek` | `deepseek-color.svg` | DeepSeek | 原彩 | 2164 | `deba5f98a5c1796e` |
| `meta` | `meta-color.svg` | Meta | 原彩／渐变 | 6022 | `adf9f2c1a646ccd3` |
| `mistral` | `mistral-color.svg` | Mistral | 原彩 | 655 | `722f74b289d95486` |
| `xai` | [`grok.svg`](https://lobehub.com/icons/grok) | Grok | 单色 | 756 | `9175fc90c2265516` |
| `qwen` | `qwen-color.svg` | Qwen | 原彩 | 1016 | `a158a0e3ed5b541e` |
| `zhipu` | `zhipu-color.svg` | Zhipu | 原彩 | 3597 | `8174e65ff71647d5` |
| `moonshot` | `kimi-color.svg` | Kimi | 原彩 | 781 | `0bdb95375d7c6e90` |
| `minimax` | `minimax-color.svg` | Minimax | 原彩／渐变 | 1570 | `7f7187fa6d9b341a` |
| `bytedance` | `bytedance-color.svg` | ByteDance | 原彩 | 953 | `3d37647be262c79b` |
| `tencent` | `hunyuan-color.svg` | Hunyuan | 原彩 | 1115 | `510e7bb438506b5a` |
| `stepfun` | `stepfun-color.svg` | Stepfun | 原彩／渐变 | 676 | `f55afc0e6004c885` |
| `cohere` | `cohere-color.svg` | Cohere | 原彩 | 769 | `84d0ee3cbe66f030` |
| `perplexity` | `perplexity-color.svg` | Perplexity | 原彩 | 603 | `8353f3ab20822f1a` |
| `amazon` | `aws-color.svg` | AWS | 原彩 | 3242 | `b23f044479fe5c80` |
| `microsoft` | `microsoft-color.svg` | Azure | 原彩 | 399 | `5cfb0ffa3231313c` |
| `nvidia` | `nvidia-color.svg` | Nvidia | 原彩 | 1025 | `8c941e4eb8b782ec` |
| `baidu` | `baidu-color.svg` | Baidu | 原彩 | 1384 | `1059750a2069aec6` |
| `ai21` | `ai21.svg` | AI21 | 单色 | 1235 | `6c80f2c0d8b11d1b` |
| `xiaomi` | `xiaomimimo.svg` | XiaomiMiMo | 单色 | 2544 | `b04ad7dad52af221` |
| `iflytek` | `iflytekcloud-color.svg` | iFlyTekCloud | 原彩 | 1149 | `0012c7c24cf8d987` |
| `sensenova` | `sensenova-color.svg` | SenseNova | 原彩 | 1559 | `bd2e0f8e310ff6a5` |
| `meituan` | `longcat-color.svg` | LongCat | 原彩 | 819 | `227f808520d700bc` |
| `inclusionai` | `ling-color.svg` | Ling | 原彩 | 1140 | `312e3603256b1fe1` |
| `arcee` | `arcee-color.svg` | Arcee | 原彩 | 377 | `41a8ed8278ec89d6` |
| `reflection` | `reflection-color.svg` | Reflection | 原彩 | 365 | `f4bdde62f6961de4` |
| `perceptron` | `perceptron.svg` | Perceptron | 单色 | 1427 | `a4e8b5f06318c902` |
| `liquid` | `liquid.svg` | Liquid | 单色 | 524 | `4727b1cbd33bd256` |
| `upstage` | `upstage-color.svg` | Upsate | 原彩／渐变 | 946 | `206e23f9143cd308` |
| `reka` | `reka.svg` | Reka | 单色 | 2866 | `533ae212f32db47f` |
| `ibm` | `ibm.svg` | IBM | 单色 | 1651 | `62c37af8c3f19157` |
| `allenai` | `ai2-color.svg` | Ai2 | 原彩 | 575 | `78a7258e6b0b182f` |
| `tii` | `tii-color.svg` | Technology Innovation Institute | 原彩 | 640 | `9d44157df5d74cbc` |
| `zeroone` | `zeroone-color.svg` | 01.AI | 原彩 | 789 | `d28b873a212c497e` |
| `baichuan` | `baichuan-color.svg` | Baichuan | 原彩／渐变 | 571 | `7d49311206402734` |
| `huggingface` | `huggingface-color.svg` | HuggingFace | 原彩 | 3768 | `5d39d66bb6c9b026` |
| `internlm` | `internlm-color.svg` | InternLM | 原彩 | 8151 | `0e84741d3fb76e65` |
| `kwaipilot` | `kwaipilot-color.svg` | Kwaipilot | 原彩／渐变 | 1145 | `e7efea61732c878f` |
| `bfl` | `bfl.svg` | Black Forest Labs | 单色 | 387 | `c08f545c77c40f24` |

## 使用方式与品牌条款

- **不仿画、不染色**：采用原始几何、填充规则、颜色、渐变坐标及 stops。Claude（Anthropic）、Gemini（Google）、Kimi（月之暗面）、混元（腾讯）、LongCat（美团）和 Ling（蚂蚁 inclusionAI）使用相应产品家族的源标记，不另造公司标志。固定库无可确认的对应原彩时使用单色，如 OpenAI、Grok、AI21、小米 MiMo、Perceptron、Liquid AI、Reka、IBM、Black Forest Labs。
- **仅本地内联**：在 [客户端](../client.js) 存为静态 SVG 节点数据，不注入 SVG 字符串、样式或脚本，不引用外部资源。各行渐变只绑定同一 SVG 实例的 `url(#本地-id)`，重复模型的渐变 ID 不交叉。源码中的 `currentColor`、透明度等绘制属性按原定义保留。
- **14×14 与主题**：彩色图标保留原色；单色图标和原彩源文件内的 `currentColor` 部位使用宿主的 `--dsw-alias-label-secondary`，未知占位图标使用 `--dsw-alias-label-tertiary`。图标与文字、价格及选中状态分离，不参与焦点，也不是唯一信息载体。
- **素材许可与商标分别处理**：MIT 用于核对所取 SVG 的分发许可，不等同于取得商标权或合作背书。标记归各权利人所有，只用于标注所列模型的出品方，不用于本插件自己的名称、标志或宣传；仍以权利人的使用条件为准（例如 [OpenAI 品牌指南](https://openai.com/brand/)）。权利人要求撤下、条款有疑义或不能核实时，不新增对应素材；移除 [客户端](../client.js) 对应条目，使模型保留通用图标。

## 新增生产商与关系核对

先核对宿主用于查价的公开目录 [Models.dev](https://models.dev/api.json) 和 [OpenRouter](https://openrouter.ai/api/v1/models)，再用发布者模型卡、官方文档或目录的作者页核对示例。优先补齐 OpenCode Go / OpenCode 当前目录缺口（LongCat、Ling/Ring、Trinity），以及未带生产商前缀的 Step、Seed、Command、Sonar 等已有生产商家族；未读取用户私有目录或 API 密钥。

| 新增生产商 | 能核对的模型家族示例 |
|---|---|
| 美团 | [LongCat](https://www.meituan.com/news/NN260706216009547)，包括 [OpenCode Go](https://models.dev/providers/opencode-go/) 的 `longcat-2.5-preview-free` |
| 蚂蚁 / inclusionAI | [Ling](https://huggingface.co/inclusionAI/Ling-2.5-1T)、[Ring](https://huggingface.co/inclusionAI/Ring-2.5-1T)（模型目录中的 LingSante 也用同一发布者） |
| Arcee AI | [Trinity](https://openrouter.ai/arcee-ai)，如 `trinity-large-preview-free` |
| Reflection AI | [Beam 1.0](https://reflection.ai/blog/introducing-beam) |
| Perceptron | [Perceptron Mk1.5](https://docs.perceptron.inc/perceptron-mk1.5/changelog) |
| Liquid AI | [LFM](https://huggingface.co/LiquidAI/LFM2.5-1.2B-Instruct) |
| Upstage | [Solar Pro / Mini](https://console.upstage.ai/docs/capabilities/generate/chat.md) |
| Reka AI | [Reka Flash](https://huggingface.co/RekaAI/reka-flash-3) |
| IBM | [Granite](https://www.ibm.com/granite) |
| Allen Institute for AI | [OLMo](https://huggingface.co/allenai/OLMo-2-1124-7B-Instruct)、[Molmo](https://huggingface.co/allenai/Molmo-7B-D-0924) |
| Technology Innovation Institute | [Falcon](https://huggingface.co/tiiuae/Falcon-H1-Tiny-Multilingual-100M-Base) |
| 零一万物 | [Yi](https://huggingface.co/01-ai/Yi-1.5-34B-Chat) |
| 百川智能 | [Baichuan](https://huggingface.co/baichuan-inc/Baichuan-M3-235B) |
| Hugging Face | [SmolLM](https://huggingface.co/HuggingFaceTB/SmolLM2-135M)、[SmolVLM](https://huggingface.co/HuggingFaceTB/SmolVLM-Instruct)；仅识别其自研家族，不按托管站点归属 |
| 上海人工智能实验室 | [InternLM / InternVL / Intern-S1](https://github.com/InternLM/) |
| 快手 / KwaiKAT | [KAT-Coder](https://openrouter.ai/kwaipilot) |
| Black Forest Labs | [FLUX](https://huggingface.co/black-forest-labs/FLUX.1-dev) |

## 未覆盖与回退

- Thinking Machines Lab 的 [Inkling](https://thinkingmachines.ai/model-card/inkling/) 和 OpenBMB 的 [MiniCPM](https://huggingface.co/openbmb) 虽能确认生产商，固定库中未找到可核验且适合小尺寸分发的标记，继续使用通用图标。
- OpenRouter Auto、Sakana Fugu、Aion 3.5 等是自动选模或多模型编排产品，不从路由商标反推底层生产商；含义不明确的 `ring-buffer`、`solar-panel` 或渠道自定义别名也不猜。
- 只看模型 ID 的最后一段、显示名称及可信的生产商元数据。不使用接入供应商字段和 ID 前缀推断品牌；对兼有托管业务的品牌，`owned_by` 等模糊字段不能单独确立归属。例如通过 OpenCode Go、Azure 或 Bedrock 接入的第三方模型仍显示实际生产商，未知模型沿用通用图标。

[客户端回归](../client/client.test.mjs)覆盖 41 个品牌的样本、原彩填充及渐变、重复图标的独立引用、单色和未知回退、渠道隔离，以及模型名称、价格、选中标记和配额详情。
