# CountyUkiyoe-Play · 检索与复用

[English](agent.en.md) · [README](../README.md) · [Pages](https://yuxuan6426.github.io/CountyUkiyoe-Play/guide/) · [JSON](../agent.json)

图鉴提供 427 个虚构角色。提示词内附 100 个离线候选。网页识别贴回的文字和 V1 至 V3 回执，只按可观察的行为解释这一次合作。

在仓库根目录运行以下命令。检索只读取任务元数据和选中的文件，不执行示例中的命令。 Node.js 22+

```sh
node tools/reuse.mjs list
node tools/reuse.mjs search batch
node tools/reuse.mjs show batch
```

成功时返回一行 JSON，退出码 0。空搜索结果有效。未知任务或空查询返回 2，文件缺失或来源变化返回 1。错误写入标准错误流。用 `source.path` 和 `source.line` 标注本地出处。

## batch · 玩家说只备十份，为什么是烤冷面摊主？

只用虚构的摆摊例子，找出玩家亲自做出的选择、V3 编号和分享地址。说清单次行为能支持的判断。

```sh
node tools/reuse.mjs show batch
```

读取周末摊位示例里的玩家回执，在本地解析四位编号。 [`examples/market.json`](https://github.com/yuxuan6426/CountyUkiyoe-Play/blob/main/examples/market.json#L8)

玩家先试十份，得到 0206。分享链接以 #card=v1.human.0206 结尾。

在根目录复核

```sh
node tools/card.mjs demo human
```


## partner · 同一次合作，AI 为什么领到另一张卡？

只读 AI 的虚构回执，说明归类材料与决定备货量分别是谁做的，核对 mode、编号和旧链接。

```sh
node tools/reuse.mjs show partner
```

同一场摆摊讨论里，玩家决定试卖，AI 归纳待办。 [`examples/market.json`](https://github.com/yuxuan6426/CountyUkiyoe-Play/blob/main/examples/market.json#L24)

AI 的三栏清单对应 0190 县城公文包。链接以 #card=v1.ai.0190 结尾。

在根目录复核

```sh
node tools/card.mjs demo ai
```


## pause · 只有“周六有空”，该填什么？

读取 short 样例，核对 status、role_id、patterns 和 limits。不要替玩家补充行为。

```sh
node tools/reuse.mjs show pause
```

缺少可观察的做法时，保留空卡结果。 [`examples/market.json`](https://github.com/yuxuan6426/CountyUkiyoe-Play/blob/main/examples/market.json#L39)

status 为 insufficient_evidence，role_id 为 null，patterns 为空数组。核验工具不生成分享链接。

在根目录复核

```sh
node tools/card.mjs demo short
```


## scope · 怎样只让 AI 参考本次对话？

用合成数据核对默认选项、范围切换、提示词限制与回执字段。区分网页向模型提出的要求和外部服务实际权限。

```sh
node tools/reuse.mjs show scope
```

比较两种提示词，检查改选范围后的同意状态。 [`public/app.mjs`](https://github.com/yuxuan6426/CountyUkiyoe-Play/blob/main/public/app.mjs#L47)

每次改选需重新勾选，默认范围为 current。扩展时只参考已有权限的记录，合计至多 20 条。

在根目录复核

```sh
node --test tests/identity.test.mjs
```


## names · 同名的两位陆国富，怎样防止发错卡？

核对同名、全角编号、姓名与编号冲突和带解释句的主卡。检查线索词会不会改变主卡。

```sh
node tools/reuse.mjs show names
```

用编号确认主卡，冲突时给玩家重新选择的机会。 [`public/core.mjs`](https://github.com/yuxuan6426/CountyUkiyoe-Play/blob/main/public/core.mjs#L219)

0005 和 2978 可以用编号分别指定。仅给同名或编号冲突会要求核对。

在根目录复核

```sh
node --test tests/identity.test.mjs
```


## share · 哪些内容会跟着卡片分享？

用合成回执比较原始报告、分享文案和链接。检查旧版兼容测试，列出 PNG 二维码还需怎样独立验证。

```sh
node tools/reuse.mjs show share
```

区分 V3 私人解读与兼容旧链接的公开角色地址。 [`public/core.mjs`](https://github.com/yuxuan6426/CountyUkiyoe-Play/blob/main/public/core.mjs#L350)

链接使用 #card=v1.对象.编号。回执里的解释、表现和判断边界留在本页。

在根目录复核

```sh
node --test tests/core.test.mjs
```

## 使用范围与维护

仅用随附的虚构例子，不读取真实聊天、记忆和任务记录。请勿调用模型或发送内容。 这是一次角色游戏。匹配不能用于判断真实身份或心理特征。使用外部 AI 时，实际取材与保存方式由该服务决定。

流程见 DEPLOY.md。核对两套构建、回执兼容、二维码及每张原图的摘要。整站只从独立 gh-pages 根目录发布。

县城浮世绘人物图鉴 · yuxuan6426　肖像 CC BY-NC-ND 4.0　代码 AGPL-3.0-only
