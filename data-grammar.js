/**
 * ===================================================================
 * @file data-grammar.js
 * @description 文法 570 題生成引擎 (38大考點：原 30 考點 + 閱讀 P1&P2 新增 8 考點)
 * ===================================================================
 */

function generate500GrammarQuestions() {
  const times = ["6:30 a.m.", "7:15 a.m.", "8:45 p.m.", "9:00 a.m.", "12:15 p.m.", "5:45 p.m.", "half past eight", "noon"];
  const vehicles = ["The express train", "The school bus", "The MRT", "The city bus"];
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const seasons = ["spring", "summer", "autumn", "winter"];
  const months = ["January", "April", "July", "October", "December"];
  
  const singlePeople = [
    { name: "My brother", pron: "He", obj: "him" },
    { name: "Susan", pron: "She", obj: "her" },
    { name: "Frank", pron: "He", obj: "him" },
    { name: "Maggie", pron: "She", obj: "her" },
    { name: "Tina", pron: "She", obj: "her" },
    { name: "Henry", pron: "He", obj: "him" }
  ];

  const pluralPeople = [
    { name: "The boys", pron: "They", obj: "them" },
    { name: "My parents", pron: "They", obj: "them" },
    { name: "Lucy and Frank", pron: "They", obj: "them" },
    { name: "The students", pron: "They", obj: "them" }
  ];

  // 擴充進行式單數主詞與動作池 (4種情境)
  const dynamicProgressiveSingularPool = [
    { subject: "The baby", actIng: "crying", actS: "cries", actBase: "cry", label: "嬰兒正在哭泣", after: "Let's go and see." },
    { subject: "The puppy", actIng: "barking", actS: "barks", actBase: "bark", label: "小狗正在吠叫", after: "Please shut the door." },
    { subject: "The singer", actIng: "singing", actS: "sings", actBase: "sing", label: "歌手正在唱歌", after: "She sings very well." },
    { subject: "The phone", actIng: "ringing", actS: "rings", actBase: "ring", label: "電話正在響", after: "Please answer it." }
  ];

  // 否定祈使句場景池
  const dynamicImperativePool = [
    { promptSuffix: "loud noise here. People are studying inside.", verb: "make", verbS: "Makes", toVerb: "To make", correct: "Don't make", hint: "勸阻製造噪音" },
    { promptSuffix: "in the hallway! It is very dangerous.", verb: "run", verbS: "Runs", toVerb: "To run", correct: "Don't run", hint: "勸阻在走廊奔跑" },
    { promptSuffix: "snacks during the English class.", verb: "eat", verbS: "Eats", toVerb: "To eat", correct: "Don't eat", hint: "勸阻課堂飲食" },
    { promptSuffix: "trash on the ground in the park.", verb: "throw", verbS: "Throws", toVerb: "To throw", correct: "Don't throw", hint: "勸阻亂丟垃圾" }
  ];

  const cookingUncountables = [
    { word: "sugar", hint: "糖" },
    { word: "milk", hint: "牛奶" },
    { word: "oil", hint: "食用油" },
    { word: "butter", hint: "奶油" },
    { word: "water", hint: "水" }
  ];

  const bottleUncountables = [
    { word: "milk", hint: "牛奶" },
    { word: "shampoo", hint: "洗髮精" },
    { word: "water", hint: "水" },
    { word: "juice", hint: "果汁" }
  ];

  const countables = [
    { singular: "pillow", plural: "pillows", hint: "枕頭" },
    { singular: "blanket", plural: "blankets", hint: "毛毯" },
    { singular: "hanger", plural: "hangers", hint: "衣架" },
    { singular: "cookie", plural: "cookies", hint: "餅乾" },
    { singular: "sandwich", plural: "sandwiches", hint: "三明治" },
    { singular: "marker", plural: "markers", hint: "彩色筆" }
  ];

  // 為不規則複數名詞配備各自合乎邏輯的自然語境句
  const personIrregularNouns = [
    { sing: "child", plur: "children", hint: "小孩", prompt: "There are three ______ playing happily in the park." },
    { sing: "man", plur: "men", hint: "男人", prompt: "There are two tall ______ talking in front of the bank." },
    { sing: "woman", plur: "women", hint: "女人", prompt: "Three ______ are shopping together in the supermarket." },
    { sing: "tooth", plur: "teeth", hint: "牙齒", prompt: "The cute baby has two new white ______ now." },
    { sing: "foot", plur: "feet", hint: "腳", prompt: "We stand and walk with our two ______ every day." }
  ];

  const activities = [
    { base: "clean the room", ing: "cleaning the room", s: "cleans the room", past: "cleaned the room" },
    { base: "practice English", ing: "practicing English", s: "practices English", past: "practiced English" },
    { base: "wash dishes", ing: "washing dishes", s: "washes dishes", past: "washed dishes" },
    { base: "study hard", ing: "studying hard", s: "studies hard", past: "studied hard" },
    { base: "play basketball", ing: "playing basketball", s: "plays basketball", past: "played basketball" },
    { base: "listen to music", ing: "listening to music", s: "listens to music", past: "listened to music" }
  ];

  // can 能力題專用：取自 Practice 2 Frank 與 Maggie 的短文
  const abilities = [
    { base: "play the piano", s: "plays the piano", ing: "playing the piano", past: "played the piano" },
    { base: "play the guitar", s: "plays the guitar", ing: "playing the guitar", past: "played the guitar" },
    { base: "ride a bicycle", s: "rides a bicycle", ing: "riding a bicycle", past: "rode a bicycle" },
    { base: "sing", s: "sings", ing: "singing", past: "sang" },
    { base: "dance", s: "dances", ing: "dancing", past: "danced" },
    { base: "swim", s: "swims", ing: "swimming", past: "swam" }
  ];

  // 現在進行式（複數）專用：看得出「正在做」的動作
  const visibleActivities = activities.filter(a =>
    ["clean the room", "wash dishes", "play basketball", "listen to music"].includes(a.base));

  // 主詞出現在句中時，My brother 要改小寫
  const midName = n => n.startsWith("My ") ? "my " + n.slice(3) : n;

  const pick = arr => arr[Math.floor(Math.random() * arr.length)];

  const streetPlaces = [
    "the supermarket", "the library", "the hospital", "the bakery", 
    "the post office", "the bank", "the bookstore", "the park"
  ];

  const generated = [];

  for (let i = 0; i < 570; i++) {
    const type = i % 38;
    const k = Math.floor(i / 38);

    const vhc = pick(vehicles);
    const tm = pick(times);
    const dy = pick(days);
    const sea = pick(seasons);
    const mo = pick(months);
    const sp = pick(singlePeople);
    const pp = pick(pluralPeople);
    const cookUncnt = pick(cookingUncountables);
    const btlUncnt = pick(bottleUncountables);
    const cnt = pick(countables);
    const irr = pick(personIrregularNouns);
    const act = pick(activities);
    const progSing = pick(dynamicProgressiveSingularPool);
    const imper = pick(dynamicImperativePool);
    const p1 = pick(streetPlaces);
    const otherPlaces = localShuffle(streetPlaces.filter(p => p !== p1));
    const p2 = otherPlaces[0];
    const p3 = otherPlaces[1];
    const visAct = pick(visibleActivities);
    const abl = pick(abilities);

    let item = { typeTag: type, module: "grammar", dynamicTips: {} };

    switch (type) {
      case 0:
        item.part = "時間介系詞：具體鐘點 (at)";
        item.prompt = `${vhc} usually arrives at the station ______ ${tm}${tm.endsWith('.') ? '' : '.'}`;
        item.options = ["at", "on", "in", "for"];
        item.ans = 0;
        item.dynamicTips = {
          "on": "on 通常用於『特定日期或星期』，不可用於具體時間點。",
          "in": "in 通常用於『月份、季節、年份』或長時段。",
          "for": "for 後方接『一段時間長度』（如 for two hours）。"
        };
        item.tip = `💡【鐘點時刻】具體幾點幾分（如 ${tm}）前面必須搭配介系詞 at。`;
        break;

      case 1:
        item.part = "時間介系詞：特定星期與早中晚 (on)";
        item.prompt = `Our school will have an English contest ______ ${dy} morning.`;
        item.options = ["on", "at", "in", "with"];
        item.ans = 0;
        item.dynamicTips = {
          "at": "at 只用於具體時刻（at 8:00）或特定短暫時間（at night/noon）。",
          "in": `若單純寫 in the morning 可用 in，但前面冠上特定星期（${dy} morning）必須改用 on！`,
          "with": "with 表示『伴隨』或『使用工具』，不可當作時間介系詞。"
        };
        item.tip = `💡【特定日子】特定星期或某一天的早晨/下午（如 ${dy} morning），一律用 on。`;
        break;

      case 2:
        item.part = "時間介系詞：月份與季節 (in)";
        item.prompt = `Many families love to travel abroad ______ ${sea}.`;
        item.options = ["in", "at", "on", "to"];
        item.ans = 0;
        item.dynamicTips = {
          "at": "at 只用於特定鐘點，不能用於較長的時間區間（季節或月份）。",
          "on": "on 用於具體特定某一天（如 on July 4th），單純季節不可用 on。",
          "to": "to 表示方向或到達點，不能當作季節的時間介系詞。"
        };
        item.tip = `💡【月份季節】在某個季節（如 ${sea}）或月份（in ${mo}），使用介系詞 in。`;
        break;

      case 3:
        item.part = "現在進行式：提示詞與正在發生 (is + V-ing)";
        item.prompt = `Listen! ${progSing.subject} ______ in the room. ${progSing.after}`;
        item.options = [`is ${progSing.actIng}`, progSing.actS, progSing.actIng, progSing.actBase];
        item.ans = 0;
        item.dynamicTips = {
          [progSing.actS]: `${progSing.actS} 是現在簡單式（表常態習慣），但 Listen! 代表此時此刻正在發生！`,
          [progSing.actIng]: "現在進行式必須包含 be 動詞，缺少 is 不能單獨使用 V-ing。",
          [progSing.actBase]: "原形動詞不能直接作第三人稱單數主詞的謂語，且無法表達進行中。"
        };
        item.tip = `💡【現在進行式】以 Look! 或 Listen! 開頭代表當前正在發生，單數主詞搭配 is + V-ing（${progSing.label}）。`;
        break;

      case 4:
        item.part = "現在進行式：複數主詞 (are + V-ing)";
        item.prompt = `Look over there! ${pp.name} ______ right now.`;
        item.options = [`are ${visAct.ing}`, `is ${visAct.ing}`, visAct.s, visAct.base];
        item.ans = 0;
        item.dynamicTips = {
          [`is ${visAct.ing}`]: `主詞 ${pp.name} 是複數代名詞（They），be 動詞必須用 are，不能用單數 is！`,
          [visAct.s]: "句尾有 right now 表示正在進行，不可使用現在簡單式第三人稱單數形。",
          [visAct.base]: "進行式必須搭配 be 動詞 + V-ing，不能直接使用原形動詞。"
        };
        item.tip = `💡【複數進行式】主詞 ${pp.name} 是複數，現在進行式必須搭配 are + V-ing。`;
        break;

      case 5:
        item.part = "不可數名詞數量疑問詞 (How much)";
        item.prompt = `How ______ ${cookUncnt.word} does ${midName(sp.name)} need for cooking?`;
        item.options = ["much", "many", "any", "little"];
        item.ans = 0;
        item.dynamicTips = {
          "many": `${cookUncnt.word}（${cookUncnt.hint}）是不可數名詞，詢問數量不可用 many。`,
          "any": "any 不能與 How 組成詢問數量的特殊疑問詞片語。",
          "little": "How little 是強調『有多麼少』，不符合一般詢問需要多少的語意，應用 How much。"
        };
        item.tip = `💡【不可數名詞】${cookUncnt.word}（${cookUncnt.hint}）為不可數名詞，詢問數量一律用 How much。`;
        break;

      case 6:
        item.part = "可數名詞數量疑問詞 (How many)";
        item.prompt = `How ______ ${cnt.plural} can you see on the table?`;
        item.options = ["many", "much", "any", "little"];
        item.ans = 0;
        item.dynamicTips = {
          "much": `${cnt.plural} 是可數名詞複數，How much 只能修飾不可數名詞。`,
          "any": "any 不能接在 How 後面詢問數量。",
          "little": "little 用於修飾不可數名詞，且不能接在 How 後面問數量。"
        };
        item.tip = `💡【可數複數名詞】${cnt.plural}（${cnt.hint}）是可數名詞複數，詢問數量使用 How many。`;
        break;

      case 7:
        item.part = "助動詞問句：還原原形動詞 (Does ... V)";
        item.prompt = `Does ${midName(sp.name)} ______ every day after school?`;
        item.options = [act.base, act.s, act.ing, act.past];
        item.ans = 0;
        item.dynamicTips = {
          [act.s]: "問句句首已經有助動詞 Does 承擔第三人稱單數變化，後方動詞必須還原為原形！",
          [act.ing]: "本句為 Does 開頭的現在簡單式問句，非進行式，不可加 ing。",
          [act.past]: "問句開頭為現在式助動詞 Does，動詞不可使用過去式。"
        };
        item.tip = "💡【助動詞還原】問句開頭已有助動詞 Does，後方動詞必須還原為原形動詞。";
        break;

      case 8:
        item.part = "現在簡單式：第三人稱單數動詞加 s/es";
        item.prompt = `${sp.name} always ______ on weekends.`;
        item.options = [act.s, act.base, act.ing, `is ${act.ing}`];
        item.ans = 0;
        item.dynamicTips = {
          [act.base]: `主詞 ${sp.name} 為第三人稱單數，一般動詞現在式字尾必須加上 s 或 es。`,
          [act.ing]: "前面沒有 be 動詞，動詞不能單獨以 V-ing 形式存在。",
          [`is ${act.ing}`]: "always 表規律頻率與日常習慣，通常搭配現在簡單式，不用現在進行式。"
        };
        item.tip = `💡【三單現在式】主詞 ${sp.name} 為第三人稱單數，一般動詞必須字尾加 s 或 es。`;
        break;

      case 9:
        item.part = "頻率副詞語意：always / usually / sometimes / never";
        item.prompt = `${sp.name} is a polite student. ${sp.pron} is ______ rude to teachers.`;
        item.options = ["never", "always", "sometimes", "usually"];
        item.ans = 0;
        item.dynamicTips = {
          "always": "文意矛盾！前句已說明主角非常有禮貌（polite），不可能『總是（always）』對老師無禮。",
          "sometimes": "前句強調主角是有禮貌的學生，因此不能選『有時（sometimes）』粗魯。",
          "usually": "usually 代表『通常（80%）』，與前文『有禮貌的學生』文意直接衝突。"
        };
        item.tip = "💡【頻率副詞語意】前句說主角很有禮貌，所以他『從不（never，0%）』對老師無禮。頻率副詞放在 be 動詞之後。";
        break;

      case 10:
        item.part = "空間介系詞：在兩者之間 (between A and B)";
        item.prompt = `${p1.charAt(0).toUpperCase() + p1.slice(1)} is ______ ${p2} and ${p3}.`;
        item.options = ["between", "next to", "behind", "in front"];
        item.ans = 0;
        item.dynamicTips = {
          "next to": "next to 後面只接一個地點，不搭配 ... and ... 句型。",
          "behind": "behind（在...後面）只接單一參照物，不搭配 ... and ... 兩棟建築物。",
          "in front": "表位置應為 in front of，且同樣不搭配 ... and ... 句型。"
        };
        item.tip = "💡【空間介系詞】between ... and ... 為固定搭配，代表『在兩者之間』。";
        break;

      case 11:
        item.part = "否定祈使句：Don't + 原形動詞";
        item.prompt = `______ ${imper.promptSuffix}`;
        item.options = [imper.correct, `Not ${imper.verb}`, `Doesn't ${imper.verb}`, imper.toVerb];
        item.ans = 0;
        item.dynamicTips = {
          [`Not ${imper.verb}`]: "英文祈使句的否定形式必須使用助動詞 Don't 開頭，不能直接用 Not。",
          [`Doesn't ${imper.verb}`]: "祈使句的對象是聽話者（第二人稱 you），助動詞不可使用第三人稱單數的 Doesn't。",
          [imper.toVerb]: "不定詞 To + V 不能單獨在句首當作否定祈使句使用。"
        };
        item.tip = `💡【否定祈使句】${imper.hint}，句首使用 Don't + 原形動詞。`;
        break;

      case 12:
        item.part = "疑問詞：詢問所有權 (Whose)";
        item.prompt = `______ ${cnt.singular} is this on the sofa? It belongs to ${midName(sp.name)}.`;
        item.options = ["Whose", "Who", "Where", "Which"];
        item.ans = 0;
        item.dynamicTips = {
          "Who": "Who 是疑問代名詞『誰』，後面不能直接修飾名詞（需用所有格 Whose）。",
          "Where": "Where 詢問地點，但答句 belongs to（屬於某人）明確表示在回答所有權。",
          "Which": "Which 表示『哪一個』，但本題是在詢問物品物主是誰。"
        };
        item.tip = "💡【所有格疑問詞】詢問物品是誰的，使用 Whose + 名詞。";
        break;

      case 13:
        item.part = "情態助動詞：can 後接原形動詞";
        item.prompt = `${sp.name} can ______ very well, but ${sp.pron.toLowerCase()} cannot drive a car.`;
        item.options = [abl.base, abl.s, abl.ing, abl.past];
        item.ans = 0;
        item.dynamicTips = {
          [abl.s]: "情態助動詞 can 後方動詞一律原形，即使主詞是第三人稱單數也絕對不可加 s！",
          [abl.ing]: "can 後方不可直接接 V-ing 動名詞或分詞。",
          [abl.past]: "can 本身已是現在式助動詞，後方動詞絕對不能使用過去式。"
        };
        item.tip = "💡【情態助動詞】助動詞 can / cannot 後面一律接原形動詞。";
        break;

      case 14:
        item.part = "義務情態：第三人稱單數 have to 變化 (has to)";
        item.prompt = `${sp.name} ______ finish the homework before watching TV.`;
        item.options = ["has to", "have to", "is having", "having to"];
        item.ans = 0;
        item.dynamicTips = {
          "have to": `主詞 ${sp.name} 是第三人稱單數，have 必須變化為 has to！`,
          "is having": "have to 表『義務/必須』時為靜態情態用法，不可改為現在進行式 is having。",
          "having to": "缺少主要 be 動詞或助動詞，不能直接當作句子的主要謂語。"
        };
        item.tip = `💡【三單 has to】主詞 ${sp.name} 為單數，表示『必須』要用 has to + 原形動詞。`;
        break;

      case 15:
        item.part = "不規則名詞複數變化";
        item.prompt = irr.prompt;
        item.options = [irr.plur, irr.sing, `${irr.sing}s`, `${irr.plur}s`];
        item.ans = 0;
        item.dynamicTips = {
          [irr.sing]: `前面有複數數量詞（two / three），不可使用單數形 ${irr.sing}。`,
          [`${irr.sing}s`]: `${irr.sing} 的複數是不規則變化（${irr.plur}），絕對不能直接加 s！`,
          [`${irr.plur}s`]: `${irr.plur} 自身已經是不規則複數名詞，不可重複在字尾加 s。`
        };
        item.tip = `💡【不規則複數】${irr.sing}（${irr.hint}）的複數形是不規則變化 ${irr.plur}，不可隨便加 s。`;
        break;

      case 16:
        item.part = "量詞片語：不可數名詞計量";
        item.prompt = `Mom bought two ______ ${btlUncnt.word} from the supermarket.`;
        item.options = ["bottles of", "bottle of", "bottles", "bottle"];
        item.ans = 0;
        item.dynamicTips = {
          "bottle of": "前面數量詞是 two，容器量詞 bottle 必須加 s 變為複數 bottles of！",
          "bottles": "量詞後面連接不可數名詞時，中間缺少了介系詞 of。",
          "bottle": "數量為 two 時，單數 bottle 與缺少介系詞 of 皆屬語病。"
        };
        item.tip = `💡【不可數計量】不可數名詞前面加上量詞時，複數要加在容器量詞上（如 bottles of）。`;
        break;

      case 17:
        item.part = "過去簡單式：過去時間副詞 (yesterday / ago)";
        item.prompt = `${sp.name} ______ yesterday afternoon.`;
        item.options = [act.past, act.base, act.s, act.ing];
        item.ans = 0;
        item.dynamicTips = {
          [act.base]: "句子含有 yesterday（昨天），時態為過去式，不能使用現在式原形動詞。",
          [act.s]: "動詞字尾加 s 是現在簡單式，不符合過去時間副詞 yesterday 的情境。",
          [act.ing]: "缺少過去式 be 動詞（was），V-ing 不能單獨充當過去式述語。"
        };
        item.tip = "💡【過去簡單式】句子含有 yesterday 等過去時間副詞，動詞必須使用過去式。";
        break;

      case 18:
        item.part = "過去式助動詞問句：Did ... 原形動詞";
        item.prompt = `Did you ______ last night? Yes, I did.`;
        item.options = [act.base, act.past, act.s, act.ing];
        item.ans = 0;
        item.dynamicTips = {
          [act.past]: "問句開頭已有過去式助動詞 Did，後方主要動詞必須還原為原形動詞！",
          [act.s]: "助動詞 Did 後方一律接原形動詞，不可加 s。",
          [act.ing]: "本句為 Did 帶領的過去簡單式問句，非進行式，不能接 V-ing。"
        };
        item.tip = "💡【過去助動詞】問句有助動詞 Did，後面動詞必須還原為原形動詞。";
        break;

      case 19: {
        const objPool = [
          { s: "The teacher is talking to ______. Please listen carefully.", ans: "us", opts: ["us", "we", "our", "ours"], who: "我們" },
          { s: "Tina is my good friend. I often play with ______ after school.", ans: "her", opts: ["her", "she", "hers", "he"], who: "她（Tina）" },
          { s: "Frank and Maggie are my good friends. I like ______ very much.", ans: "them", opts: ["them", "they", "their", "theirs"], who: "他們（Frank 和 Maggie）" },
          { s: "Henry is sick today. Let's call ______ after class.", ans: "him", opts: ["him", "he", "his", "they"], who: "他（Henry）" },
          { s: "This box is too big. Can you help ______?", ans: "me", opts: ["me", "I", "my", "mine"], who: "我" },
          { s: "My parents never listen to ______. I feel sad.", ans: "me", opts: ["me", "I", "my", "mine"], who: "我" }
        ];
        const op = pick(objPool);
        item.part = "受格代名詞：置於動詞或介系詞後";
        item.prompt = op.s;
        item.options = op.opts;
        item.ans = 0;
        item.dynamicTips = {};
        const subjForms = ["we", "she", "they", "he", "I"];
        const possAdj = ["our", "their", "my", "his"];
        op.opts.slice(1).forEach(o => {
          if (subjForms.includes(o)) item.dynamicTips[o] = `${o} 是主格，用在句子開頭當主詞；放在動詞或介系詞後面要用受格 ${op.ans}。`;
          else if (possAdj.includes(o)) item.dynamicTips[o] = `${o} 是所有格（…的），後面一定要接名詞，不能單獨放在這裡。`;
          else item.dynamicTips[o] = `${o} 是所有格代名詞（…的東西），放在這裡意思不通。`;
        });
        item.tip = `💡【受格代名詞】在動詞或介系詞後面，代名詞要用受格。這裡指${op.who}，所以用 ${op.ans}。`;
        break;
      }

      case 20: {
        const therePool = [
          { s: "There ______ some milk and two apples on the kitchen table.", ans: "is", noun: "milk", kind: "不可數名詞" },
          { s: "There ______ two pillows on the bed.", ans: "are", noun: "two pillows", kind: "複數名詞" },
          { s: "There ______ a television on the table.", ans: "is", noun: "a television", kind: "單數名詞" },
          { s: "There ______ some corn on the plate.", ans: "is", noun: "corn", kind: "不可數名詞" },
          { s: "There ______ 60 seconds in a minute.", ans: "are", noun: "60 seconds", kind: "複數名詞" },
          { s: "There ______ a sofa in the bedroom.", ans: "is", noun: "a sofa", kind: "單數名詞" },
          { s: "There ______ 30 students in the classroom.", ans: "are", noun: "30 students", kind: "複數名詞" },
          { s: "There ______ some shampoo in the bathroom.", ans: "is", noun: "shampoo", kind: "不可數名詞" }
        ];
        const tp = pick(therePool);
        const wrongBe = tp.ans === "is" ? "are" : "is";
        item.part = "存在句：There is / There are";
        item.prompt = tp.s;
        item.options = [tp.ans, wrongBe, "have", "has"];
        item.ans = 0;
        item.dynamicTips = {
          [wrongBe]: `be 動詞後面的第一個名詞 ${tp.noun} 是${tp.kind}，要用 There ${tp.ans}。`,
          "have": "表示「某地方有某物」要用 There is / There are，不能用 There have。",
          "has": "There 後面不能接 has，「某地方有某物」要用 There is / There are。"
        };
        item.tip = `💡【存在句】看 be 動詞後面第一個名詞：${tp.noun} 是${tp.kind}，所以用 There ${tp.ans}。`;
        break;
      }

      case 21: {
        const anyPool = [
          { s: "There aren't ______ pictures on the bedroom wall.", noun: "pictures", kind: "複數名詞" },
          { s: "There isn't ______ shampoo in the bathroom.", noun: "shampoo", kind: "不可數名詞" },
          { s: "There aren't ______ sausages on the plate.", noun: "sausages", kind: "複數名詞" },
          { s: "There isn't ______ milk in the bottle.", noun: "milk", kind: "不可數名詞" },
          { s: "We don't have ______ homework today.", noun: "homework", kind: "不可數名詞" },
          { s: "Lucy doesn't have ______ cookies in her bag.", noun: "cookies", kind: "複數名詞" }
        ];
        const ap = pick(anyPool);
        item.part = "否定句用 any";
        item.prompt = ap.s;
        item.options = ["any", "some", "a", "one"];
        item.ans = 0;
        item.dynamicTips = {
          "some": "some 用在肯定句；否定句（not / don't / isn't / aren't）要改用 any。",
          "a": `${ap.noun} 是${ap.kind}，不能用 a（a 只接單數可數名詞）。`,
          "one": `${ap.noun} 是${ap.kind}，不能用 one（one 只接單數可數名詞）。`
        };
        item.tip = `💡【否定句 any】否定句中，${ap.kind}（${ap.noun}）前面用 any。`;
        break;
      }

      case 22: {
        const becausePool = [
          { s: "Sally is very sad ______ her parents cannot come to her birthday party.", why: "父母不能來參加生日派對" },
          { s: "Kathy is thin ______ she runs in the park every day.", why: "每天在公園跑步" },
          { s: "Helen has to run ______ the movie is about to start.", why: "電影快開始了" },
          { s: "People are trembling in their seats ______ the movie is scary.", why: "電影很恐怖" },
          { s: "Timmy is shutting his eyes ______ the movie is scary.", why: "電影很恐怖" },
          { s: "Jerry can't use the bathroom ______ his classmate uses it for a long time.", why: "室友用浴室很久" },
          { s: "Kevin can't do his homework now ______ he wants to win the game.", why: "想先贏得遊戲" }
        ];
        const bp = pick(becausePool);
        item.part = "連接詞：因果關係 (because)";
        item.prompt = bp.s;
        item.options = ["because", "so", "but", "or"];
        item.ans = 0;
        item.dynamicTips = {
          "so": `so（所以）後面接「結果」；空格後面「${bp.why}」是原因，要用 because。`,
          "but": "but（但是）表示前後相反，這裡後半句是前半句的原因，不是相反。",
          "or": "or（或者）用在兩個選擇之間，這裡是在說原因。"
        };
        item.tip = `💡【because】空格後面是原因（${bp.why}），用 because（因為）。`;
        break;
      }

      case 23: {
        const butPool = [
          { s: "Frank can play the guitar, ______ he cannot drive a car.", pair: "會彈吉他／不會開車" },
          { s: "Kathy's favorite food is hamburgers, ______ she is not fat.", pair: "愛吃漢堡／卻不胖" },
          { s: "I can play the piano, ______ I can't play the violin.", pair: "會彈鋼琴／不會拉小提琴" },
          { s: "Henry likes to study English, ______ his spoken English is not good.", pair: "喜歡學英文／口說不好" },
          { s: "My brother also lives here, ______ I don't want to live with him.", pair: "哥哥住這裡／不想跟他住" },
          { s: "I like to take a shower in the morning, ______ my classmate often uses the bathroom.", pair: "想早上洗澡／室友常佔用浴室" }
        ];
        const tp2 = pick(butPool);
        item.part = "連接詞：前後相反 (but)";
        item.prompt = tp2.s;
        item.options = ["but", "so", "because", "or"];
        item.ans = 0;
        item.dynamicTips = {
          "so": `前後不是因果關係（${tp2.pair}），不能用 so（所以）。`,
          "because": "後半句不是前半句的原因，不能用 because（因為）。",
          "or": "or（或者）用在兩個選擇之間，這裡前後意思相反，要用 but。"
        };
        item.tip = `💡【but】前後意思相反（${tp2.pair}），用 but（但是）。`;
        break;
      }

      case 24: {
        const toPool = [
          { s: "Please give that storybook ______ me.", v: "give" },
          { s: "Can you lend some money ______ me?", v: "lend" },
          { s: "Tina gave a new pencil case ______ her classmate.", v: "give" },
          { s: "Please pass the sugar ______ Mom.", v: "pass" },
          { s: "Henry showed his new bicycle ______ his friends.", v: "show" },
          { s: "I will send a birthday card ______ Lucy.", v: "send" }
        ];
        const gp = pick(toPool);
        item.part = "授與動詞：給某人某物 (… to someone)";
        item.prompt = gp.s;
        item.options = ["to", "for", "with", "at"];
        item.ans = 0;
        item.dynamicTips = {
          "for": `${gp.v} 把東西交到某人手上，要用 to；for 是搭配 buy、make 這類「替某人做」的動詞。`,
          "with": "with 是「和…一起」，不能表示把東西交給某人。",
          "at": "at 表示地點或時間，不能表示把東西交給某人。"
        };
        item.tip = `💡【授與動詞】${gp.v} + 物品 + to + 人，表示把東西交給某人。`;
        break;
      }

      case 25: {
        const likePool = [
          { s: "Henry really likes ______ in the swimming pool in summer.", ing: "swimming", s3: "swims", past: "swam", bad: "swimmed", badTip: "swim 的過去式是 swam，沒有 swimmed 這個字。" },
          { s: "Kathy likes ______ books in her free time.", ing: "reading", s3: "reads", past: "read", bad: "to reads", badTip: "to 後面要接原形動詞 read，不能加 s。" },
          { s: "Maggie likes ______ and dancing.", ing: "singing", s3: "sings", past: "sang", bad: "singed", badTip: "sing 的過去式是 sang，沒有 singed 這個字。" },
          { s: "The speaker likes ______ movies at home.", ing: "watching", s3: "watches", past: "watched", bad: "watchs", badTip: "watch 加 s 要寫成 watches，而且 like 後面要用 watching。" },
          { s: "Kevin likes ______ video games after dinner.", ing: "playing", s3: "plays", past: "played", bad: "to plays", badTip: "to 後面要接原形動詞 play，不能加 s。" },
          { s: "Lucy likes ______ her friends to her birthday party.", ing: "inviting", s3: "invites", past: "invited", bad: "inviteing", badTip: "invite 去 e 再加 ing，正確拼法是 inviting。" }
        ];
        const lp = pick(likePool);
        item.part = "喜好動詞後接動名詞 (like + V-ing)";
        item.prompt = lp.s;
        item.options = [lp.ing, lp.s3, lp.past, lp.bad];
        item.ans = 0;
        item.dynamicTips = {
          [lp.s3]: `like 後面的動詞要用 V-ing（${lp.ing}），不能用加 s 的 ${lp.s3}。`,
          [lp.past]: `like 後面不能接過去式 ${lp.past}，要用 ${lp.ing}。`,
          [lp.bad]: lp.badTip
        };
        item.tip = `💡【動名詞】like 後面接動詞時用 V-ing，例如 likes ${lp.ing}。`;
        break;
      }

      case 26: {
        const oftenPool = [
          { s: "______ do you practice the piano? Twice a week.", a: "Twice a week" },
          { s: "______ does Kathy run in the park? Every day.", a: "Every day" },
          { s: "______ does Maggie practice kung fu? Once a week, on Mondays.", a: "Once a week" },
          { s: "______ do you play video games? Every evening after dinner.", a: "Every evening" },
          { s: "______ does Andy play the guitar? Once a year.", a: "Once a year" },
          { s: "______ do you go to the library? Three times a month.", a: "Three times a month" }
        ];
        const fp = pick(oftenPool);
        item.part = "疑問詞：詢問頻率 (How often)";
        item.prompt = fp.s;
        item.options = ["How often", "How many", "How much", "How long"];
        item.ans = 0;
        item.dynamicTips = {
          "How many": "How many 問「數量有幾個」，後面要接可數名詞，例如 How many books。",
          "How much": "How much 問「價錢多少」或「不可數名詞有多少」。",
          "How long": `How long 問「多久時間」（例如 two hours）；回答 ${fp.a} 是「多常一次」，要用 How often。`
        };
        item.tip = `💡【How often】回答是 ${fp.a}（多常做一次），所以問句用 How often。`;
        break;
      }

      case 27: {
        const impPool = [
          { s: "______ the door quietly. The baby is sleeping.", v: "Shut", vs: "Shuts", ving: "Shutting" },
          { s: "______ your teeth before you go to bed.", v: "Brush", vs: "Brushes", ving: "Brushing" },
          { s: "______ your hands before dinner.", v: "Wash", vs: "Washes", ving: "Washing" },
          { s: "______ to me carefully, please.", v: "Listen", vs: "Listens", ving: "Listening" },
          { s: "______ your homework before dinner.", v: "Do", vs: "Does", ving: "Doing" },
          { s: "______ your parents about your plan.", v: "Tell", vs: "Tells", ving: "Telling" }
        ];
        const ip = pick(impPool);
        const toV = "To " + ip.v.toLowerCase();
        item.part = "肯定祈使句：原形動詞開頭";
        item.prompt = ip.s;
        item.options = [ip.v, ip.vs, ip.ving, toV];
        item.ans = 0;
        item.dynamicTips = {
          [ip.vs]: `叫別人做事（祈使句），句首直接用原形動詞 ${ip.v}，不能加 s。`,
          [ip.ving]: `V-ing 不能放在句首下指令，要用原形動詞 ${ip.v}。`,
          [toV]: `To + 動詞不能放在句首下指令，要直接用原形動詞 ${ip.v}。`
        };
        item.tip = `💡【祈使句】叫別人做事時，句首直接用原形動詞（${ip.v}）。`;
        break;
      }

      case 28: {
        const numWords = ["twelve", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
        const h = Math.floor(Math.random() * 11) + 1;
        const kind = pick(["half", "past", "to"]);
        let shown, say, correct, explain;
        if (kind === "half") {
          shown = `${h}:30`; say = numWords[h]; correct = "half past"; explain = `${h}:30 是 ${h} 點過了半小時`;
        } else if (kind === "past") {
          shown = `${h}:15`; say = numWords[h]; correct = "a quarter past"; explain = `${h}:15 是 ${h} 點過了一刻鐘（15 分）`;
        } else {
          shown = `${h}:45`; say = numWords[h + 1]; correct = "a quarter to"; explain = `${h}:45 是差一刻鐘（15 分）到 ${h + 1} 點`;
        }
        const timeTips = {
          "half past": "half past 是「過了半小時」（30 分）。",
          "a quarter past": "a quarter past 是「過了一刻鐘」（15 分）。",
          "a quarter to": "a quarter to 是「差一刻鐘到下一個整點」（45 分）。",
          "twenty to": "twenty to 是「差 20 分到下一個整點」（40 分）。"
        };
        item.part = "時間讀法：half past / a quarter past / a quarter to";
        item.prompt = `It's ${shown}. In English, we say it is ______ ${say}.`;
        item.options = [correct].concat(["half past", "a quarter past", "a quarter to", "twenty to"].filter(o => o !== correct));
        item.ans = 0;
        item.dynamicTips = {};
        item.options.slice(1).forEach(o => { item.dynamicTips[o] = timeTips[o] + `題目是 ${shown}。`; });
        item.tip = `💡【時間讀法】${explain}，英文說 ${correct} ${say}。`;
        break;
      }

      case 29: {
        const shortPool = [
          { s: "Do you have to go to school on time? No, I ______.", opts: ["don't", "haven't", "can't", "am not"], lead: "Do", tipWrong: "have to 是一般動詞片語，Do 開頭的問句要用 don't 回答。" },
          { s: "Does Kevin have to do his homework? Yes, he ______.", opts: ["does", "has", "is", "do"], lead: "Does", tipWrong: "Does 開頭的問句，簡答也要用 does。" },
          { s: "Do Paul and Helen see the movie together? No, they ______.", opts: ["don't", "aren't", "doesn't", "can't"], lead: "Do", tipWrong: "Do 開頭、主詞是 they，簡答用 don't。" },
          { s: "Can Tony do kung fu? Yes, he ______.", opts: ["can", "does", "is", "do"], lead: "Can", tipWrong: "Can 開頭的問句，簡答也要用 can。" },
          { s: "Is there any shampoo? Yes, there ______.", opts: ["is", "are", "has", "does"], lead: "Is there", tipWrong: "Is there 開頭的問句，簡答用 there is。" },
          { s: "Are you listening to me? Yes, I ______.", opts: ["am", "are", "do", "is"], lead: "Are you", tipWrong: "Are you 開頭，回答時主詞變成 I，要用 I am。" },
          { s: "Are Mike and Jason washing their cars? No, they ______.", opts: ["aren't", "isn't", "don't", "doesn't"], lead: "Are", tipWrong: "Are 開頭、主詞是 they，簡答用 aren't。" }
        ];
        const sp2 = pick(shortPool);
        item.part = "簡答一致：問句用什麼開頭，簡答就用什麼";
        item.prompt = sp2.s;
        item.options = sp2.opts;
        item.ans = 0;
        item.dynamicTips = {};
        sp2.opts.slice(1).forEach(o => { item.dynamicTips[o] = `${sp2.tipWrong}（不是 ${o}）`; });
        item.tip = `💡【簡答一致】問句用 ${sp2.lead} 開頭，簡答就用 ${sp2.opts[0]}。`;
        break;
      }

      case 30: {
        // 固定片語與介系詞 (P1 Q53, 60-61, 84-85; P2 Q60-62, 69-70, 72, 79)
        const phrasePool = [
          { s: "We have to be in the classroom ______ time.", ans: "on", opts: ["on", "for", "to", "at"], explain: "on time 為固定片語，表示「準時」。" },
          { s: "Time is very important ______ everyone.", ans: "for", opts: ["for", "in", "at", "on"], explain: "be important for someone 表示「對某人而言很重要」。" },
          { s: "There is a nice house ______ sale near the school.", ans: "for", opts: ["for", "at", "in", "on"], explain: "for sale 為固定片語，表示「出售中／待售」。" },
          { s: "I have a fever. I have to go to ______ doctor.", ans: "the", opts: ["the", "a", "an", "X (不填字)"], explain: "「去看醫生」在英文中慣用 go to the doctor。" },
          { s: "The basketball court is ______ the corner of the park.", ans: "on", opts: ["on", "of", "across from", "to"], explain: "on the corner 為固定片語，表示「在轉角處」。" },
          { s: "Next ______ the basketball court, people can play ping-pong.", ans: "to", opts: ["to", "behind", "in front of", "on"], explain: "next to 為固定片語，表示「緊鄰／在…旁邊」。" },
          { s: "Every morning, Teddy wakes up and takes ______ his pajamas.", ans: "off", opts: ["off", "on", "in", "at"], explain: "take off 表示「脫下（衣物／睡衣）」，與 put on（穿上）相對。" },
          { s: "After breakfast, I go ______ the classroom early.", ans: "into", opts: ["into", "on", "to be", "for"], explain: "go into 表示「走進（教室裡面）」。" },
          { s: "Teddy always goes ______ school at seven o'clock.", ans: "to", opts: ["to", "at", "of", "in"], explain: "go to school 為固定片語，表示「去上學」。" }
        ];
        const ph = pick(phrasePool);
        item.part = "固定片語與介系詞 (閱讀 P1&P2 強化)";
        item.prompt = ph.s;
        item.options = ph.opts;
        item.ans = 0;
        item.dynamicTips = {};
        ph.opts.slice(1).forEach(o => { item.dynamicTips[o] = `${o} 不是這裡的正確搭配。${ph.explain}`; });
        item.tip = `💡【固定片語與介系詞】${ph.explain}`;
        break;
      }

      case 31: {
        // 序數用法：the + 序數 + 名詞 (P1 Q55; P2 Q59)
        const ordPool = [
          { s: "Amy is the ______ person in the line.", ans: "sixth", opts: ["sixth", "nine", "one", "twice"], hint: "第六位" },
          { s: "My grandparents live on the ______ floor.", ans: "first", opts: ["first", "one", "once", "two"], hint: "一樓（第一層）" },
          { s: "This is my ______ time visiting Taipei.", ans: "second", opts: ["second", "two", "twice", "three"], hint: "第二次" },
          { s: "March is the ______ month of the year.", ans: "third", opts: ["third", "three", "twice", "four"], hint: "第三個月" },
          { s: "Today is my brother's ______ birthday.", ans: "ninth", opts: ["ninth", "nine", "one", "twice"], hint: "九歲（第九個）生日" }
        ];
        const ord = pick(ordPool);
        item.part = "序數用法：the + 序數 + 名詞";
        item.prompt = ord.s;
        item.options = ord.opts;
        item.ans = 0;
        item.dynamicTips = {};
        ord.opts.slice(1).forEach(o => {
          if (["twice", "once"].includes(o)) item.dynamicTips[o] = `${o} 是頻率次數（一次／兩次），不能用來表示順序（${ord.hint}）。`;
          else item.dynamicTips[o] = `${o} 是基數（數量），定冠詞 the 或所有格後表達順序「${ord.hint}」要使用序數 ${ord.ans}。`;
        });
        item.tip = `💡【序數用法】表達第幾個／順序（${ord.hint}）時，名詞前要使用序數 ${ord.ans}。`;
        break;
      }

      case 32: {
        // 所有格形容詞：名詞前用所有格 (P1 Q64; P2 Q53, 78)
        const possPool = [
          { s: "We are doing ______ homework together.", ans: "our", opts: ["our", "us", "we", "ours"], who: "我們的" },
          { s: "I get up early and wash ______ face every morning.", ans: "my", opts: ["my", "me", "I", "your"], who: "我的" },
          { s: "My mother is fixing ______ bike in the yard.", ans: "her", opts: ["her", "she", "hers", "his"], who: "她的" },
          { s: "When Amy arrives, her classmates are checking ______ homework.", ans: "their", opts: ["their", "them", "they", "theirs"], who: "他們的" },
          { s: "Teddy wakes up and takes off ______ pajamas.", ans: "his", opts: ["his", "he", "him", "her"], who: "他的" }
        ];
        const po = pick(possPool);
        item.part = "所有格形容詞：置於名詞前";
        item.prompt = po.s;
        item.options = po.opts;
        item.ans = 0;
        item.dynamicTips = {};
        po.opts.slice(1).forEach(o => {
          if (["we", "I", "she", "they", "he"].includes(o)) item.dynamicTips[o] = `${o} 是主格，只能當主詞，不能放在名詞前當「${po.who}」。`;
          else if (["us", "me", "them", "him"].includes(o)) item.dynamicTips[o] = `${o} 是受格，後面不能直接接名詞，需改用所有格 ${po.ans}。`;
          else if (["ours", "hers", "theirs"].includes(o)) item.dynamicTips[o] = `${o} 是所有格代名詞，後面不能再接名詞，需用所有格 ${po.ans}。`;
          else item.dynamicTips[o] = `請核對主詞人稱與性別，這裡應該用「${po.who}」(${po.ans})。`;
        });
        item.tip = `💡【所有格】名詞前面用來表達「誰的」，必須使用所有格形容詞（此處為 ${po.ans}，${po.who}）。`;
        break;
      }

      case 33: {
        // 不規則複數名詞搭配動詞與進行式 (P1 Q57, 59; P2 Q55, 65)
        const irrProgPool = [
          { s: "The children ______ in the park now.", ans: "are playing", opts: ["are playing", "is playing", "is play", "plays"], subj: "children" },
          { s: "Look! The men ______ in front of the bank.", ans: "are talking", opts: ["are talking", "is talking", "is talk", "talks"], subj: "men" },
          { s: "Three women ______ together in the supermarket right now.", ans: "are shopping", opts: ["are shopping", "is shopping", "is shop", "shops"], subj: "women" },
          { s: "What ______ Jessie and her friend doing?", ans: "are", opts: ["are", "is", "am", "do"], subj: "Jessie and her friend" }
        ];
        const ip = pick(irrProgPool);
        item.part = "複數主詞與進行式一致 (children / A and B)";
        item.prompt = ip.s;
        item.options = ip.opts;
        item.ans = 0;
        item.dynamicTips = {};
        ip.opts.slice(1).forEach(o => {
          if (o.startsWith("is ") && o.endsWith("ing")) item.dynamicTips[o] = `${ip.subj} 是複數主詞，進行式 be 動詞必須用 are，不能用單數 is！`;
          else if (o === "is") item.dynamicTips[o] = `${ip.subj} 代表兩個人（複數），be 動詞要用 are，不能用 is。`;
          else if (o === "am") item.dynamicTips[o] = "am 只能搭配第一人稱單數 I。";
          else if (o === "do") item.dynamicTips[o] = "句尾有 V-ing（doing），進行式問句要搭配 be 動詞 are，不能用助動詞 do。";
          else item.dynamicTips[o] = `現在進行式需要複數 be 動詞 are + V-ing（${ip.ans}）。`;
        });
        item.tip = `💡【複數進行式】${ip.subj} 為複數主詞，搭配 now / doing 須使用 ${ip.ans}。`;
        break;
      }

      case 34: {
        // 三單動詞拼字變化：-es / -ies (P1 Q51, 81-83; P2 Q56, 81-85)
        const spellPool = [
          { s: "Amy likes English very much. She ______ English every day.", ans: "studies", opts: ["studies", "studys", "study", "studying"], rule: "字尾為「子音 + y」，三單須去 y 加 ies。" },
          { s: "Every morning when the alarm clock ______ off, Teddy wakes up.", ans: "goes", opts: ["goes", "go", "went", "going"], rule: "go 字尾為 o，三單須加 es 變為 goes。" },
          { s: "He washes his face and ______ his teeth every morning.", ans: "brushes", opts: ["brushes", "brushs", "brush", "brushed"], rule: "brush 字尾為 sh，三單須加 es 變為 brushes。" },
          { s: "Mr. Brown always ______ English in class.", ans: "speaks", opts: ["speaks", "speak", "is speaking", "speaking"], rule: "always 表常態習慣，三單動詞字尾加 s（speaks）。" },
          { s: "Peggy ______ the newspaper every morning.", ans: "reads", opts: ["reads", "read", "reading", "look"], rule: "「看報紙」用 read，三單加 s 變為 reads。" },
          { s: "Right now, Mr. Brown ______ the students a new song.", ans: "is teaching", opts: ["is teaching", "teaches", "teach", "teaching"], rule: "Right now 代表此時此刻正在發生，須用現在進行式 is teaching。" }
        ];
        const sp3 = pick(spellPool);
        item.part = "三單動詞拼字變化與時態提示詞 (-es / -ies)";
        item.prompt = sp3.s;
        item.options = sp3.opts;
        item.ans = 0;
        item.dynamicTips = {};
        sp3.opts.slice(1).forEach(o => { item.dynamicTips[o] = `選項 ${o} 不符合本句的主詞變化或時態。${sp3.rule}`; });
        item.tip = `💡【三單變化與時態】${sp3.rule}`;
        break;
      }

      case 35: {
        // 對等動詞時態一致 (P1 Q82-83)
        const parPool = [
          { s: "He yawns, ______, and gets out of bed every morning.", ans: "stretches", opts: ["stretches", "stretch", "stretched", "stretching"], ref: "yawns / gets" },
          { s: "Teddy washes his face and ______ his teeth before school.", ans: "brushes", opts: ["brushes", "brush", "brushed", "brushing"], ref: "washes" },
          { s: "My sister opens the door and ______ the light.", ans: "turns on", opts: ["turns on", "turn on", "turned on", "turning on"], ref: "opens" },
          { s: "Every night, Ben reads a book and ______ to music.", ans: "listens", opts: ["listens", "listen", "listened", "listening"], ref: "reads" }
        ];
        const pr = pick(parPool);
        item.part = "對等動詞時態一致 (A and B)";
        item.prompt = pr.s;
        item.options = pr.opts;
        item.ans = 0;
        item.dynamicTips = {};
        pr.opts.slice(1).forEach(o => { item.dynamicTips[o] = `同一句的平行動詞 ${pr.ref} 為三單現在式，因此這裡的動詞也要保持一致（${pr.ans}）。`; });
        item.tip = `💡【對等動詞一致】前後動作由 and 連接，時態須與 ${pr.ref} 一致，故選 ${pr.ans}。`;
        break;
      }

      case 36: {
        // 疑問詞辨析：When / Where / What (P1 Q62; P2 Q64)
        const whPool = [
          { s: "______ do you have P.E. class? I have P.E. class at ten o'clock.", ans: "When", opts: ["When", "Where", "What", "Who"], cue: "at ten o'clock（時間）" },
          { s: "______ is the library? It is next to the school.", ans: "Where", opts: ["Where", "When", "What", "How"], cue: "next to the school（地點）" },
          { s: "______ does Helen buy every month? She buys two comic books.", ans: "What", opts: ["What", "When", "Where", "Why"], cue: "two comic books（物品）" },
          { s: "______ does Amy watch English videos? On Fridays.", ans: "When", opts: ["When", "Where", "What", "Who"], cue: "On Fridays（星期／時間）" }
        ];
        const wh = pick(whPool);
        item.part = "疑問詞辨析：When / Where / What";
        item.prompt = wh.s;
        item.options = wh.opts;
        item.ans = 0;
        item.dynamicTips = {};
        wh.opts.slice(1).forEach(o => { item.dynamicTips[o] = `答句回答的是 ${wh.cue}，不適合用 ${o} 提問，應使用 ${wh.ans}。`; });
        item.tip = `💡【疑問詞】答句關鍵資訊為 ${wh.cue}，故問句使用 ${wh.ans}。`;
        break;
      }

      case 37:
      default: {
        // 不可數修飾詞與存在句單複數 (P1 Q65, 67, 70; P2 Q57, 71, 80)
        const qtyPool = [
          { s: "In the country, I can have ______ time for breakfast.", ans: "much", opts: ["much", "many", "too", "a"], explain: "time（時間）是不可數名詞，肯定句表「充裕的時間」用 much。" },
          { s: "Suddenly, there ______ some noises outside the classroom.", ans: "are", opts: ["are", "is", "am", "be"], explain: "some noises 字尾有 s（複數名詞），存在句必須用 There are。" },
          { s: "There ______ no class in the afternoon, so I can play.", ans: "is", opts: ["is", "are", "am", "do"], explain: "no class 為單數名詞，存在句必須使用 There is。" },
          { s: "______ there three bedrooms upstairs?", ans: "Are", opts: ["Are", "Is", "Do", "Am"], explain: "three bedrooms 為複數名詞，疑問句存在句開頭用 Are there。" }
        ];
        const qt = pick(qtyPool);
        item.part = "不可數修飾詞與存在句進階 (much / There is/are)";
        item.prompt = qt.s;
        item.options = qt.opts;
        item.ans = 0;
        item.dynamicTips = {};
        qt.opts.slice(1).forEach(o => { item.dynamicTips[o] = `選項 ${o} 不正確。${qt.explain}`; });
        item.tip = `💡【文法強化】${qt.explain}`;
        break;
      }
    }

    item.qId = generateQuestionHash("g570_v12_" + i + "_" + item.prompt);
    generated.push(item);
  }

  return generated;
}

window.rawGrammarQuestions = generate500GrammarQuestions();

window.getDiverseGrammarQuiz = function(count = 25) {
  const pool = window.rawGrammarQuestions || generate500GrammarQuestions();
  const buckets = {};
  pool.forEach(q => {
    if (!buckets[q.typeTag]) buckets[q.typeTag] = [];
    buckets[q.typeTag].push(q);
  });

  const availableTags = Object.keys(buckets);
  const shuffledTags = localShuffle(availableTags);
  const selectedQuiz = [];

  for (let i = 0; i < count && i < shuffledTags.length; i++) {
    const tag = shuffledTags[i];
    const candidateList = buckets[tag];
    selectedQuiz.push(candidateList[Math.floor(Math.random() * candidateList.length)]);
  }

  return localShuffle(selectedQuiz);
};
