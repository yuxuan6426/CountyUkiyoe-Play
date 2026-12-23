[English](README.en.md) · [产品与用法](https://yuxuan6426.github.io/CountyUkiyoe-Play/guide/) · [检索与复用](docs/agent.md) · [Agent](AGENTS.md)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/reuse/cover-zh-dark.svg">
  <img src="docs/reuse/cover-zh-light.svg" width="100%" alt="县城浮世绘 · 领卡处 · 0206   /   0190">
</picture>

# 你和 AI 各领一张县城卡

周六要去摆摊，你说先备十份，AI 把开销列成清单。把同一次合作分两边看，谁像烤冷面摊主，谁像县城公文包？

[直接领卡](https://yuxuan6426.github.io/CountyUkiyoe-Play/) · [试试摆摊例子](https://yuxuan6426.github.io/CountyUkiyoe-Play/guide/) · [比较你和 AI](https://yuxuan6426.github.io/CountyUkiyoe-Play/guide/?sample=ai#pass) · [查看虚构回执](examples/market.json)

## 玩一次，只用一段合作经历

1. 在领卡处选“只看本次对话”，确认后复制提示词。把它交给常用 AI，请它只看这一段合作。想改看 AI 的做法就点“测我的 AI”。
2. 把回复贴回网页。浏览器会翻出一张人物卡，显示选择依据和局限。只有“周六有空”这句话时，没有足够线索，先别发卡。
3. 复制邀请或保存带二维码的图卡。朋友看到的是角色和领卡对象，原文和解读留在当前页面。使用外部 AI 前，先检查该服务的隐私设置。

不想发起模型请求也能试。把[示例](examples/market.json)里的一个完整对象贴回领卡处，或在仓库根目录运行以下命令。

```sh
node tools/card.mjs demo human
node tools/card.mjs demo ai
node tools/card.mjs demo short
```

三次结果依次为 [0206 烤冷面摊主](https://yuxuan6426.github.io/CountyUkiyoe-Play/#card=v1.human.0206)、[0190 县城公文包](https://yuxuan6426.github.io/CountyUkiyoe-Play/#card=v1.ai.0190) 和线索不足。最后一个结果没有分享地址。

## 交给 AI 助手

> 使用 https://github.com/yuxuan6426/CountyUkiyoe-Play 的本地副本。先读 AGENTS.md，保留已有改动。在仓库根目录运行 `node tools/reuse.mjs show batch`。只用虚构的摆摊例子，找出玩家亲自做出的选择、V3 编号和分享地址。说清单次行为能支持的判断。附上命令、源文件和行号，标明未核实项。仅用随附的虚构例子，不读取真实聊天、记忆和任务记录。请勿调用模型或发送内容。

本地检索仅需 Node.js 22+，无需联网。

```sh
node tools/reuse.mjs list
node tools/reuse.mjs show batch
node tools/card.mjs demo human
```

玩家先试十份，得到 0206。分享链接以 #card=v1.human.0206 结尾。 [查看源文件](https://github.com/yuxuan6426/CountyUkiyoe-Play/blob/main/examples/market.json#L8)

[agent.json](agent.json) · [llms.txt](llms.txt) · [llms-full.txt](llms-full.txt) · [任务与验证](docs/agent.md)

## 用自己的程序领卡

[回执字段](docs/agent-guide.md)和[完整候选目录](https://yuxuan6426.github.io/CountyUkiyoe-Play/matching-catalog.json)可以给其他助手复用。目录中有 427 位，提示词自带 100 位离线候选。按四位编号区分同名人物。只用实际发生的办事行为，给玩家和 AI 各算一张，避免把双方的功劳混在一起。

网页接受 V1 至 V3 回执、部分普通中文与 Markdown。默认提示词只请求本次对话。选择扩展范围并重新确认后，才会请求参考已有权限的记录。网页不自动联系模型。

```sh
node tools/card.mjs example ai | node tools/card.mjs check
```

命令从标准输入读一份回执，只输出角色摘要和分享地址。默认使用随仓库提供的 8 张旧卡。完整构建后加 `--full` 覆盖 427 张卡。分享图采用固定版本肖像，图鉴链接打开当前版人物档案，造像可能有所不同。肖像须署名、非商业、原样分享。

## 本地预览

按[部署说明](DEPLOY.md)准备固定版本的公开图鉴，默认放在 `.gallery-source`。已有同版本导出时，可将其根目录传给 `--gallery-source`。

```sh
python build.py
python -m http.server 8104 --bind 127.0.0.1 --directory dist
```

若本机把 `.mjs` 作为普通文本发送，可用下面这条命令指定 JavaScript MIME 类型。

```sh
python -c 'import http.server as h; from functools import partial; h.SimpleHTTPRequestHandler.extensions_map[".mjs"] = "text/javascript"; h.ThreadingHTTPServer(("127.0.0.1", 8104), partial(h.SimpleHTTPRequestHandler, directory="dist")).serve_forever()'
```

打开 [本地领卡处](http://127.0.0.1:8104/)。运行 `node --test tests/core.test.mjs` 校验回执、匹配和分享链接。打包或换用服务器时见 [部署说明](DEPLOY.md)。肖像来自 [县城浮世绘人物图鉴](https://github.com/yuxuan6426/CountyUkiyoe)。[肖像许可](ASSET-LICENSE.md)

## 相关站点

| 站点 | GitHub Pages | 独立域名 |
| --- | --- | --- |
| 县城浮世绘人物图鉴 | [Pages](https://yuxuan6426.github.io/CountyUkiyoe/) | [Wiki](https://xian.yuxuan.wiki/) |
| 县城隐藏属性测试 | [Pages](https://yuxuan6426.github.io/CountyUkiyoe-Quiz/) | [Wiki](https://quiz.yuxuan.wiki/) |
| 县城浮世绘 AI 领卡处 | [Pages](https://yuxuan6426.github.io/CountyUkiyoe-Play/) | [Wiki](https://card.yuxuan.wiki/) |

## 目录与维护

```text
public/           页面的 HTML、CSS、脚本和配置
examples/         周末摊位的三份虚构回执
tools/            离线核对、任务查询和发布目录组装
tests/            回执、匹配、构建与分享回归
docs/             AI 回执指南与开发记录
dist/             构建输出
```

```sh
node --test tests/*.test.mjs
python -m unittest discover -s tests -p "test_*.py" -v
node tools/card.mjs verify
```

核对全部角色前先构建 dist。两套站点分别构建，GitHub Pages 仅从独立的 `gh-pages` 根目录发布。代码遵循 [代码许可](LICENSE)，图鉴原创资产适用[图文许可](ASSET-LICENSE.md)。另见 [维护代理指引](AGENTS.md)、[AI 使用指引](docs/agent-guide.md)及[安全政策](SECURITY.md)。
