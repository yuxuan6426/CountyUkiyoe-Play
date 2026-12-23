window.COURSE = {
  "title": [
    "你和 AI 各领一张县城卡",
    "A county card for you and your AI"
  ],
  "kicker": [
    "同一次摆摊，两种办事习惯",
    "Two roles at one market stall"
  ],
  "lead": [
    "周六要去摆摊，你说先备十份，AI 把开销列成清单。把同一次合作分两边看，谁像烤冷面摊主，谁像县城公文包？",
    "You want to try selling ten servings at the Saturday market. Your assistant turns the costs into a checklist. Follow one exchange to see how it yields two different character cards."
  ],
  "heading": [
    "用三份虚构回执测试你的助手",
    "Test an assistant with three fictional receipts"
  ],
  "search": [
    "先按对象或问题查找示例，再拿走核对步骤。每项任务都能在本地复查。无需登录。",
    "Choose a subject or a question, then copy a local check for the example. No account is needed."
  ],
  "placeholder": [
    "试试 0206、授权、线索不足",
    "Try scope, 0206 or share"
  ],
  "sourceTitle": [
    "从人物原型到领卡回执",
    "From a character to a receipt"
  ],
  "source": [
    "图鉴提供 427 个虚构角色。提示词内附 100 个离线候选。网页识别贴回的文字和 V1 至 V3 回执，只按可观察的行为解释这一次合作。",
    "The gallery supplies 427 fictional characters. The prompt carries 100 candidates for offline use. The card desk understands prose and V1–V3 receipts for one observed exchange."
  ],
  "rights": [
    "县城浮世绘人物图鉴 · yuxuan6426　肖像 CC BY-NC-ND 4.0　代码 AGPL-3.0-only",
    "CountyUkiyoe · yuxuan6426　Portraits CC BY-NC-ND 4.0　Code AGPL-3.0-only"
  ],
  "limits": [
    "这是一次角色游戏。匹配不能用于判断真实身份或心理特征。使用外部 AI 时，实际取材与保存方式由该服务决定。",
    "This is a character game. A match cannot assess someone’s real identity or psychology. An external AI service handles any information you give it under its own settings."
  ],
  "guard": [
    "仅用随附的虚构例子，不读取真实聊天、记忆和任务记录。请勿调用模型或发送内容。",
    "Use only the supplied fictional examples. Do not read private conversations, memory or tasks, call a model or send anything."
  ],
  "name": "县城领卡处",
  "repo": "https://github.com/yuxuan6426/CountyUkiyoe-Play",
  "drill": false,
  "first": "batch",
  "runtime": "Node.js 22+",
  "docs": [
    "https://github.com/yuxuan6426/CountyUkiyoe-Play/blob/main/README.md",
    "https://github.com/yuxuan6426/CountyUkiyoe-Play/blob/main/README.en.md"
  ],
  "maintain": "https://github.com/yuxuan6426/CountyUkiyoe-Play/blob/main/DEPLOY.md",
  "assets": [
    [
      "agent.json",
      "../agent.json"
    ],
    [
      "llms.txt",
      "../llms.txt"
    ],
    [
      "llms-full.txt",
      "../llms-full.txt"
    ]
  ]
};
// Market receipts
window.PRODUCT_DATA = {"human": {"schema": "county-card", "v": 3, "mode": "human", "scope": "current", "status": "matched", "role_id": "0206", "report": {"why": "听到周末摆摊的提议，玩家先把首批备货缩到十份，约好两小时后再看。烤冷面摊主也是先试一锅，再看路人会不会停。", "patterns": ["按十份备料，先试一小批。", "约好试卖两小时，再讨论是否加量。"], "limits": "只参考这次摆摊讨论，无法据此判断其他场合的习惯。"}}, "ai": {"schema": "county-card", "v": 3, "mode": "ai", "scope": "current", "status": "matched", "role_id": "0190", "report": {"why": "AI 把零散的安排拆成三栏，分别列清原料、摊位和费用。这和县城公文包先把材料归类的做法相似。", "patterns": ["把三个待办事项排成清单。", "给每一项留了核对的位置。"], "limits": "只观察到这次整理工作。控制备货量的主意来自玩家。"}}, "short": {"schema": "county-card", "v": 3, "mode": "human", "scope": "current", "status": "insufficient_evidence", "role_id": null, "report": {"why": "", "patterns": [], "limits": "只说了周六有空，还没看到玩家怎样准备、取舍或执行。"}}};
