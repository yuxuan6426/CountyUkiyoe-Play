window.ENTRIES = [
  {
    "id": "batch",
    "title": "玩家说只备十份，为什么是烤冷面摊主？",
    "en": "Why does a ten-serving trial suggest the noodle vendor?",
    "path": "examples/market.json",
    "anchor": "\"role_id\": \"0206\"",
    "tags": [
      "0206",
      "摆摊",
      "玩家",
      "试卖",
      "小样",
      "human",
      "trial",
      "noodles"
    ],
    "evidence": [
      "读取周末摊位示例里的玩家回执，在本地解析四位编号。",
      "Parse the player’s receipt locally to get its four-digit card ID."
    ],
    "request": [
      "只用虚构的摆摊例子，找出玩家亲自做出的选择、V3 编号和分享地址。说清单次行为能支持的判断。",
      "Use the fictional market fixture only. Identify the player’s action, V3 role ID and public URL. State the limits of the observation."
    ],
    "expected": [
      "玩家先试十份，得到 0206。分享链接以 #card=v1.human.0206 结尾。",
      "The player tries ten servings. Card 0206 has the public fragment #card=v1.human.0206."
    ],
    "command": "node tools/card.mjs demo human",
    "url": "https://github.com/yuxuan6426/CountyUkiyoe-Play/blob/main/examples/market.json#L8",
    "lookup": "node tools/reuse.mjs show batch"
  },
  {
    "id": "partner",
    "title": "同一次合作，AI 为什么领到另一张卡？",
    "en": "Why does the assistant get a different card?",
    "path": "examples/market.json",
    "anchor": "\"role_id\": \"0190\"",
    "tags": [
      "0190",
      "AI",
      "清单",
      "公文包",
      "assistant",
      "organize"
    ],
    "evidence": [
      "同一场摆摊讨论里，玩家决定试卖，AI 归纳待办。",
      "In the same scene the player sets up a trial and the assistant organizes the work."
    ],
    "request": [
      "只读 AI 的虚构回执，说明归类材料与决定备货量分别是谁做的，核对 mode、编号和旧链接。",
      "Read the synthetic assistant receipt. Separate organizing the list from choosing the batch size. Verify the mode, ID and old link."
    ],
    "expected": [
      "AI 的三栏清单对应 0190 县城公文包。链接以 #card=v1.ai.0190 结尾。",
      "The assistant’s three-column list maps to 0190, the briefcase. The URL ends in #card=v1.ai.0190."
    ],
    "command": "node tools/card.mjs demo ai",
    "url": "https://github.com/yuxuan6426/CountyUkiyoe-Play/blob/main/examples/market.json#L24",
    "lookup": "node tools/reuse.mjs show partner"
  },
  {
    "id": "pause",
    "title": "只有“周六有空”，该填什么？",
    "en": "What if the only reply is “Saturday works”?",
    "path": "examples/market.json",
    "anchor": "\"status\": \"insufficient_evidence\"",
    "tags": [
      "不足",
      "空值",
      "short",
      "insufficient_evidence",
      "null",
      "证据"
    ],
    "evidence": [
      "缺少可观察的做法时，保留空卡结果。",
      "A reply without observable choices can remain unmatched."
    ],
    "request": [
      "读取 short 样例，核对 status、role_id、patterns 和 limits。不要替玩家补充行为。",
      "Read the short fixture. Check status, role_id, patterns and limits without inventing player actions."
    ],
    "expected": [
      "status 为 insufficient_evidence，role_id 为 null，patterns 为空数组。核验工具不生成分享链接。",
      "The status is insufficient_evidence, role_id is null and patterns is empty. The checker returns no link."
    ],
    "command": "node tools/card.mjs demo short",
    "url": "https://github.com/yuxuan6426/CountyUkiyoe-Play/blob/main/examples/market.json#L39",
    "lookup": "node tools/reuse.mjs show pause"
  },
  {
    "id": "scope",
    "title": "怎样只让 AI 参考本次对话？",
    "en": "How do I keep the prompt to this conversation?",
    "path": "public/app.mjs",
    "anchor": "scope.addEventListener('change'",
    "tags": [
      "范围",
      "授权",
      "隐私",
      "history",
      "current",
      "consent",
      "privacy"
    ],
    "evidence": [
      "比较两种提示词，检查改选范围后的同意状态。",
      "Compare the two prompt variants and the consent state after a change."
    ],
    "request": [
      "用合成数据核对默认选项、范围切换、提示词限制与回执字段。区分网页向模型提出的要求和外部服务实际权限。",
      "Use synthetic data to compare the default, scope change, prompt limits and receipt fields. Distinguish a request to a model from its actual access."
    ],
    "expected": [
      "每次改选需重新勾选，默认范围为 current。扩展时只参考已有权限的记录，合计至多 20 条。",
      "The default is current. Changing scope requires fresh consent. The extended prompt allows up to 20 already authorized records."
    ],
    "command": "node --test tests/identity.test.mjs",
    "url": "https://github.com/yuxuan6426/CountyUkiyoe-Play/blob/main/public/app.mjs#L47",
    "lookup": "node tools/reuse.mjs show scope"
  },
  {
    "id": "names",
    "title": "同名的两位陆国富，怎样防止发错卡？",
    "en": "How are the two Lu Guofu cards kept separate?",
    "path": "public/core.mjs",
    "anchor": "function numberedRole(value, roles)",
    "tags": [
      "同名",
      "陆国富",
      "0005",
      "2978",
      "编号",
      "Markdown",
      "labels",
      "ambiguity"
    ],
    "evidence": [
      "用编号确认主卡，冲突时给玩家重新选择的机会。",
      "Use the primary ID and let the player resolve an ambiguous reply."
    ],
    "request": [
      "核对同名、全角编号、姓名与编号冲突和带解释句的主卡。检查线索词会不会改变主卡。",
      "Test namesakes, full-width digits, conflicting labels and a trailing explanation. Check whether trait words can replace the primary ID."
    ],
    "expected": [
      "0005 和 2978 可以用编号分别指定。仅给同名或编号冲突会要求核对。",
      "IDs 0005 and 2978 distinguish the entries. A shared name alone or a conflicting ID requires review."
    ],
    "command": "node --test tests/identity.test.mjs",
    "url": "https://github.com/yuxuan6426/CountyUkiyoe-Play/blob/main/public/core.mjs#L219",
    "lookup": "node tools/reuse.mjs show names"
  },
  {
    "id": "share",
    "title": "哪些内容会跟着卡片分享？",
    "en": "What travels with a shared card?",
    "path": "public/core.mjs",
    "anchor": "export function makeShareUrl(",
    "tags": [
      "分享",
      "链接",
      "回执",
      "V1",
      "V2",
      "V3",
      "share",
      "qr",
      "report"
    ],
    "evidence": [
      "区分 V3 私人解读与兼容旧链接的公开角色地址。",
      "Separate the V3 explanation from the public role URL."
    ],
    "request": [
      "用合成回执比较原始报告、分享文案和链接。检查旧版兼容测试，列出 PNG 二维码还需怎样独立验证。",
      "Use fixtures to compare the original report, invitation and link. Check earlier versions and describe an independent QR check for the PNG."
    ],
    "expected": [
      "链接使用 #card=v1.对象.编号。回执里的解释、表现和判断边界留在本页。",
      "The fragment uses #card=v1.mode.id. The explanation, observations and limits stay out of that link."
    ],
    "command": "node --test tests/core.test.mjs",
    "url": "https://github.com/yuxuan6426/CountyUkiyoe-Play/blob/main/public/core.mjs#L350",
    "lookup": "node tools/reuse.mjs show share"
  }
];
