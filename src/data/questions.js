export const questions = [
  {
    dimension: "边界感 / Boundary",
    prompt: "第一次认真约会时，对方突然说想把节奏放慢一点，你更可能怎么回应？",
    options: [
      { label: "A", text: "尊重对方节奏，先把安全感建立起来再说。", scores: { S: 2, E: 1 } },
      { label: "B", text: "表面说没关系，但心里会想知道真正原因。", scores: { N: 2, R: 1 } },
      { label: "C", text: "会试着用一点主动表达让气氛继续升温。", scores: { P: 2, I: 1 } },
      { label: "D", text: "干脆直接聊清楚规则，越明确越安心。", scores: { T: 2, R: 1 } }
    ]
  },
  {
    dimension: "表达方式 / Expression",
    prompt: "对你来说，最有吸引力的互动方式更接近哪一种？",
    options: [
      { label: "A", text: "不必轰轰烈烈，但要持续、稳定、真实。", scores: { S: 2, R: 1 } },
      { label: "B", text: "嘴上试探、眼神拉扯，暧昧感越强越上头。", scores: { N: 2, I: 1 } },
      { label: "C", text: "气氛一到位，果断推进会让我更心动。", scores: { P: 2, T: 1 } },
      { label: "D", text: "最好既有温柔安抚，也有明确态度。", scores: { E: 2, T: 1 } }
    ]
  },
  {
    dimension: "掌控倾向 / Tempo",
    prompt: "在亲密关系里，你更舒服的位置通常是？",
    options: [
      { label: "A", text: "顺着感觉来，谁主导并不是最重要的。", scores: { S: 1, E: 2 } },
      { label: "B", text: "我更享受被坚定地引导和照顾。", scores: { N: 2, E: 1 } },
      { label: "C", text: "我常常会自然地接过节奏和方向。", scores: { P: 2, T: 1 } },
      { label: "D", text: "可以切换，但一定要建立在清楚沟通上。", scores: { R: 2, T: 1 } }
    ]
  },
  {
    dimension: "情绪链接 / Emotion",
    prompt: "当你感到强烈心动时，通常先出现的感觉是什么？",
    options: [
      { label: "A", text: "安心，像终于遇到能理解我的人。", scores: { S: 2, E: 1 } },
      { label: "B", text: "紧张，想靠近又怕太快暴露自己。", scores: { N: 2, R: 1 } },
      { label: "C", text: "兴奋，想马上把那种电流感推高。", scores: { P: 2, I: 1 } },
      { label: "D", text: "好奇，我会先观察双方能不能接住彼此。", scores: { T: 2, R: 1 } }
    ]
  },
  {
    dimension: "边界感 / Boundary",
    prompt: "如果对方很会撒娇，你的第一反应更接近？",
    options: [
      { label: "A", text: "会心软，但我更在意那份真实依赖。", scores: { E: 2, S: 1 } },
      { label: "B", text: "嘴硬一下，实际上会被这种拉扯感吸引。", scores: { N: 2, I: 1 } },
      { label: "C", text: "想逗回去，让互动变得更有来有回。", scores: { P: 2, I: 1 } },
      { label: "D", text: "先看场合和分寸，过界会让我退后。", scores: { R: 2, T: 1 } }
    ]
  },
  {
    dimension: "表达方式 / Expression",
    prompt: "哪种夸奖最能击中你？",
    options: [
      { label: "A", text: "“和你待在一起让我特别安心。”", scores: { S: 2, E: 1 } },
      { label: "B", text: "“你这种若即若离真的很会。”", scores: { N: 2, I: 1 } },
      { label: "C", text: "“你一认真起来，气场真的很强。”", scores: { P: 2, T: 1 } },
      { label: "D", text: "“你很会把握距离，让人想更靠近。”", scores: { R: 2, T: 1 } }
    ]
  },
  {
    dimension: "掌控倾向 / Tempo",
    prompt: "当气氛逐渐升温时，你更希望对方怎么做？",
    options: [
      { label: "A", text: "给我足够确认感，再自然地推进。", scores: { E: 2, S: 1 } },
      { label: "B", text: "保留一点神秘感，让我持续被吊着。", scores: { N: 2, I: 1 } },
      { label: "C", text: "态度明确一点，别总让我猜。", scores: { P: 2, T: 1 } },
      { label: "D", text: "先问问我的感受，尊重边界最重要。", scores: { R: 2, S: 1 } }
    ]
  },
  {
    dimension: "情绪链接 / Emotion",
    prompt: "关系里最让你上头的，不是行为本身，而更可能是？",
    options: [
      { label: "A", text: "被坚定选择、被放在心上的感觉。", scores: { E: 2, S: 1 } },
      { label: "B", text: "言语里的试探和情绪上的博弈。", scores: { N: 2, I: 1 } },
      { label: "C", text: "彼此拉扯后突然同步的那一下。", scores: { P: 2, N: 1 } },
      { label: "D", text: "信任建立后，深度交流带来的放松。", scores: { R: 2, T: 1 } }
    ]
  },
  {
    dimension: "边界感 / Boundary",
    prompt: "如果双方想法不一致，你更偏向怎么处理？",
    options: [
      { label: "A", text: "先把感受安抚好，再找共同点。", scores: { E: 2, S: 1 } },
      { label: "B", text: "会闷一下，等对方来发现我的情绪。", scores: { N: 2, E: 1 } },
      { label: "C", text: "更愿意先把问题摊开，然后直接解决。", scores: { T: 2, P: 1 } },
      { label: "D", text: "看情况切换，但底线和规则必须清楚。", scores: { R: 2, T: 1 } }
    ]
  },
  {
    dimension: "表达方式 / Expression",
    prompt: "你更容易对哪类人持续心动？",
    options: [
      { label: "A", text: "温柔稳定、情绪可靠的人。", scores: { S: 2, E: 1 } },
      { label: "B", text: "有点危险气质、但懂拿捏分寸的人。", scores: { N: 2, I: 1 } },
      { label: "C", text: "态度鲜明、气场强、会推进局面的人。", scores: { P: 2, T: 1 } },
      { label: "D", text: "聪明克制、又能深聊边界的人。", scores: { R: 2, T: 1 } }
    ]
  },
  {
    dimension: "掌控倾向 / Tempo",
    prompt: "在关系进入稳定期后，你最希望保留什么？",
    options: [
      { label: "A", text: "日常里的偏爱和可依赖感。", scores: { E: 2, S: 1 } },
      { label: "B", text: "偶尔的拉扯和让人心跳加速的不确定性。", scores: { N: 2, I: 1 } },
      { label: "C", text: "彼此都能明确表达想要什么。", scores: { P: 2, T: 1 } },
      { label: "D", text: "稳定之上仍然保有尊重和留白。", scores: { R: 2, S: 1 } }
    ]
  },
  {
    dimension: "情绪链接 / Emotion",
    prompt: "你更认可哪句关系宣言？",
    options: [
      { label: "A", text: "“被懂得，比被迷住更珍贵。”", scores: { S: 2, R: 1 } },
      { label: "B", text: "“暧昧里的张力，本身就是吸引力。”", scores: { N: 2, I: 1 } },
      { label: "C", text: "“喜欢就给信号，不必永远停留在猜。”", scores: { P: 2, T: 1 } },
      { label: "D", text: "“真正高级的靠近，是有分寸的。”", scores: { R: 2, E: 1 } }
    ]
  },
  {
    dimension: "边界感 / Boundary",
    prompt: "哪种约会氛围最适合你？",
    options: [
      { label: "A", text: "安静散步、慢慢聊生活和习惯。", scores: { S: 2, R: 1 } },
      { label: "B", text: "有点试探意味的小玩笑和眼神互动。", scores: { N: 2, I: 1 } },
      { label: "C", text: "节奏干脆，想去哪里就一起去哪里。", scores: { P: 2, T: 1 } },
      { label: "D", text: "高质量相处，但不会过快压缩私人空间。", scores: { R: 2, S: 1 } }
    ]
  },
  {
    dimension: "表达方式 / Expression",
    prompt: "收到一条意味深长的深夜消息，你通常会？",
    options: [
      { label: "A", text: "认真回复，想知道对方是不是在示弱。", scores: { E: 2, S: 1 } },
      { label: "B", text: "会晾一小会儿，让张力继续发酵。", scores: { N: 2, I: 1 } },
      { label: "C", text: "直接接球，把话题带向更明确的方向。", scores: { P: 2, T: 1 } },
      { label: "D", text: "先观察语境，再决定回应到什么程度。", scores: { R: 2, T: 1 } }
    ]
  },
  {
    dimension: "掌控倾向 / Tempo",
    prompt: "你更容易在什么时刻确认自己真的喜欢上了？",
    options: [
      { label: "A", text: "发现自己开始依赖对方的存在。", scores: { E: 2, S: 1 } },
      { label: "B", text: "对方不出现时，我反而更想靠近。", scores: { N: 2, I: 1 } },
      { label: "C", text: "我愿意主动推进关系、不再只观察。", scores: { P: 2, T: 1 } },
      { label: "D", text: "双方已经能坦诚聊界限和期待。", scores: { R: 2, S: 1 } }
    ]
  },
  {
    dimension: "情绪链接 / Emotion",
    prompt: "如果只能选一个关键词描述理想关系，你会选？",
    options: [
      { label: "A", text: "安定", scores: { S: 2, E: 1 } },
      { label: "B", text: "张力", scores: { N: 2, I: 1 } },
      { label: "C", text: "推进", scores: { P: 2, T: 1 } },
      { label: "D", text: "共识", scores: { R: 2, S: 1 } }
    ]
  },
  {
    dimension: "边界感 / Boundary",
    prompt: "你更欣赏哪种魅力？",
    options: [
      { label: "A", text: "能接住情绪，也愿意表达偏爱。", scores: { E: 2, S: 1 } },
      { label: "B", text: "不轻易示弱，但偶尔露出破绽。", scores: { N: 2, I: 1 } },
      { label: "C", text: "决定感强，不拖泥带水。", scores: { P: 2, T: 1 } },
      { label: "D", text: "克制清醒，懂得尊重边界。", scores: { R: 2, S: 1 } }
    ]
  },
  {
    dimension: "表达方式 / Expression",
    prompt: "在被喜欢这件事上，你更怕什么？",
    options: [
      { label: "A", text: "怕对方只是一时上头，不够稳定。", scores: { S: 2, R: 1 } },
      { label: "B", text: "怕太快说透后，吸引力反而消失。", scores: { N: 2, I: 1 } },
      { label: "C", text: "怕一直绕圈子，耽误真正推进。", scores: { P: 2, T: 1 } },
      { label: "D", text: "怕边界模糊后，关系开始失衡。", scores: { R: 2, E: 1 } }
    ]
  },
  {
    dimension: "掌控倾向 / Tempo",
    prompt: "更符合你恋爱风格的一句是？",
    options: [
      { label: "A", text: "慢一点没关系，关键是足够真。", scores: { S: 2, E: 1 } },
      { label: "B", text: "适当留白，才会一直有感觉。", scores: { N: 2, R: 1 } },
      { label: "C", text: "喜欢就行动，不想总停在试探。", scores: { P: 2, T: 1 } },
      { label: "D", text: "先有规则，才能拥有真正放松。", scores: { R: 2, S: 1 } }
    ]
  },
  {
    dimension: "情绪链接 / Emotion",
    prompt: "测试来到最后一题，你希望拿到的结果更像？",
    options: [
      { label: "A", text: "一个能说明我为什么重视安全感的画像。", scores: { S: 2, E: 1 } },
      { label: "B", text: "一个能解释我为何偏爱拉扯氛围的标签。", scores: { N: 2, I: 1 } },
      { label: "C", text: "一个能体现我主动、直接和气场的类型。", scores: { P: 2, T: 1 } },
      { label: "D", text: "一个能表达我重视共识与边界的结果。", scores: { R: 2, T: 1 } }
    ]
  }
];

export const archetypes = {
  SENR: {
    title: "现实感驱动的情绪依赖者",
    traits: ["走心", "现实", "克制", "情绪依赖"],
    percentage: "3.4%",
    summary:
      "你重视的是可信赖的连接感。你不一定追求最戏剧化的刺激，但会非常在意对方是否稳定、真诚、能长期接住你的情绪。你通常不会轻易交出内心，一旦确认安全，就会表现出很深的投入。",
    slogan: "你真正迷恋的，是被认真对待后的放心沦陷。",
    match: ["适合慢热但真诚的关系节奏。", "偏爱有回应、有照顾感的互动。", "遇到情绪稳定且表达清晰的人会迅速升温。"],
    advice: ["别把“懂分寸”变成“总在克制”。", "适当表达真实需求，会让关系更轻松。", "当你感到安全时，可以主动释放更多偏爱信号。"]
  },
  NEPI: {
    title: "张力至上的暧昧博弈者",
    traits: ["拉扯", "神秘", "试探", "氛围控"],
    percentage: "6.8%",
    summary:
      "你会被未说透的情绪和若即若离的节奏强烈吸引。对你来说，真正的心动往往来自氛围和张力，而不是直白表达。你擅长感受暗流，也容易沉迷于那种“差一点就说破”的互动电流。",
    slogan: "比起答案，你更容易爱上快要揭晓答案的过程。",
    match: ["适配会给回应、但不会失去分寸的人。", "需要足够聪明的对手感来维持吸引。", "暧昧、眼神、停顿和留白都是你的高光场景。"],
    advice: ["张力很迷人，但不要把误会当成魅力。", "当你真的在意时，明确表达反而更能留下关系。", "试探可以有，长期失衡会让你越来越疲惫。"]
  },
  PETR: {
    title: "节奏掌控型的明确推进者",
    traits: ["直接", "果断", "有气场", "清晰表达"],
    percentage: "8.1%",
    summary:
      "你在关系里最有魅力的部分，是能把模糊感变成明确推进。你不喜欢长期原地打转，更倾向于在确认方向后主动创造氛围、推动关系向前。你会欣赏反应真诚、态度明确的对象。",
    slogan: "你不是没有耐心，而是更懂得何时该让关系向前一步。",
    match: ["适合能接住你行动力的人。", "需要双方都具备一定沟通能力。", "一旦建立信任，会非常有带动感和安全感。"],
    advice: ["推进关系时，也别忽略对方的节奏。", "坚定并不等于压迫，留出反馈空间更高级。", "当你学会慢一点观察，关系质量会更高。"]
  },
  RSTE: {
    title: "边界清晰的高共识亲密派",
    traits: ["共识", "分寸", "尊重", "深度交流"],
    percentage: "5.2%",
    summary:
      "你最看重的是边界被理解后的自在感。比起情绪冲动，你更容易因为成熟、可靠、愿意沟通的人而心动。你并不冷淡，只是希望所有靠近都建立在双方都舒服的基础上。",
    slogan: "真正让你放松的，从来不是冒进，而是被认真尊重。",
    match: ["适合能深聊期待与规则的关系。", "越成熟稳定的互动，越能激活你的投入。", "你欣赏的是可持续而不是瞬时上头。"],
    advice: ["你可以继续重视边界，但也别把自己藏得太深。", "让对方知道你的舒适区，会减少很多误判。", "当关系值得信任时，试着允许一点自发性。"]
  }
};
