/**
 * ===================================================================
 * @file data-reading.js
 * @description GRAM English Proficiency Test B Practice TEST 1 閱讀測驗 (Q51 - Q100 共 50 題 + 專屬錯因診斷)
 * ===================================================================
 */

const readingText66_70 = "I am from the country. School life is fun to me. In the country, class usually __66.__ at 9. I can have __67.__ time for breakfast. I __68.__ go to school at 8:50. I am never late. After morning classes, I go home for __69.__. Then I sleep for a while. There __70.__ no class in the afternoon, so I can have fun with my friends.";

const readingText71_75 = "This is a picture of my family. Look. My father and my mother __71.__ cooking. My brother, Henry, __72.__ talking on the phone. My sisters __73.__ playing with toys on the sofa. Our little cat __74.__ sleeping on the floor. And I __75.__ doing my homework.";

const readingText76_80 = "My father loves rules. For example, he says that we __76.__ stay up too late. When we are __77.__, we are not allowed to talk. If we talk, my father will ask __78.__ to be quiet. If we __79.__ listen, he will be angry. When he __80.__ angry, we are afraid of him.";

const readingText81_85 = "Teddy lives in Singapore. He lives on Maple Street. Every morning when the alarm clock __81.__ off, Teddy wakes up. He yawns, __82.__ and gets out of bed. He washes his face and __83.__ his teeth. He takes __84.__ his pajamas. He puts on his clothes. He goes __85.__ school at seven o'clock.";

const readingText86_90 = "It is Sunday afternoon. We are all at home. My father is washing the car and my mother is fixing her bike in the yard. My brother, Kenny, is playing with his toys. My sister, Ruby, is drawing pictures. I am making a model airplane. Everyone is so happy. We like Sundays because we can do our favorite hobbies.";

window.buildDynamicReadingTest = function(stage = "all") {
  const readingRaw = [
    // =================================================================
    // READING PART 1: 句子填空 (Questions 51 to 65)
    // =================================================================
    {
      part: "Reading Part 1",
      prompt: "Question 51: Peggy ______ the newspaper every morning.",
      options: ["look", "reading", "reads"],
      ans: 2,
      dynamicTips: {
        "look": "主詞 Peggy 是第三人稱單數（她），現在簡單式動詞字尾必須加 s，且「看報紙」英文慣用 read。",
        "reading": "句中沒有 be 動詞（is），動詞不能單獨使用 V-ing 形式，且 every morning 表每天習慣應用現在簡單式。"
      },
      tip: "💡【現在簡單式】every morning 表示每天的習慣，主詞 Peggy 為第三人稱單數，動詞需加 s（reads）。"
    },
    {
      part: "Reading Part 1",
      prompt: "Question 52: They are ______ under the tree.",
      options: ["sitting", "sits", "sit"],
      ans: 0,
      dynamicTips: {
        "sits": "前面已經有 be 動詞 are，不能再接現在簡單式的第三人稱單數動詞 sits。",
        "sit": "be 動詞 are 後方不能直接接原形動詞 sit，表達「正在坐著」必須將字尾 t 重複再加 ing（sitting）。"
      },
      tip: "💡【現在進行式】be 動詞 are 後方接 V-ing 表示正在進行的動作（sitting）。"
    },
    {
      part: "Reading Part 1",
      prompt: "Question 53: I have to go to ______ doctor.",
      options: ["X (不填字)", "the", "an"],
      ans: 1,
      dynamicTips: {
        "X (不填字)": "doctor 是單數可數名詞，前面不能不加冠詞；「去看醫生」固定說 go to the doctor。",
        "an": "doctor 的字首 d 發子音，不能用母音開頭專用的 an，且慣用語為 go to the doctor。"
      },
      tip: "💡【固定片語】「去看醫生」在英文中慣用 go to the doctor。"
    },
    {
      part: "Reading Part 1",
      prompt: "Question 54: Can you help ______ ?",
      options: ["he", "I", "me"],
      ans: 2,
      dynamicTips: {
        "he": "he 是主格代名詞，只能放在句首當主詞；放在動詞 help 後面必須改用受格（him 或 me）。",
        "I": "I 是主格代名詞，不能放在動詞 help 後面當受詞，必須改用受格 me。"
      },
      tip: "💡【受格代名詞】動詞 help 後方必須接受格代名詞，故選 me。"
    },
    {
      part: "Reading Part 1",
      prompt: "Question 55: Amy is the ______ person in the line.",
      options: ["twice", "nine", "sixth"],
      ans: 2,
      dynamicTips: {
        "twice": "twice 的意思是「兩次」（頻率次數），不能放在 the 后面表示排隊的名次順序。",
        "nine": "nine 是基數「九」（數量），後面應接複數名詞；定冠詞 the 後方表達「第幾個人」要用序數 sixth。"
      },
      tip: "💡【序數用法】定冠詞 the 後方搭配序數表示「第幾位」，sixth 為「第六個」。"
    },
    {
      part: "Reading Part 1",
      prompt: "Question 56: What are ______ doing in the classroom?",
      options: ["I", "they", "He"],
      ans: 1,
      dynamicTips: {
        "I": "第一人稱單數 I 搭配的 be 動詞是 am，不能搭配複數的 are。",
        "He": "第三人稱單數 He 搭配的 be 動詞是 is，不能搭配複數的 are。"
      },
      tip: "💡【主詞與 be 動詞一致】be 動詞為複數 are，主詞必須搭配複數代名詞 they。"
    },
    {
      part: "Reading Part 1",
      prompt: "Question 57: The children ______ in the park now.",
      options: ["is play", "is playing", "are playing"],
      ans: 2,
      dynamicTips: {
        "is play": "children 是「小孩們」（複數），be 動詞不能用單數 is，且 be 動詞後不能直接接原形動詞 play。",
        "is playing": "children 是 child 的不規則複數形，代表「許多小孩」，be 動詞必須用複數 are，不能用 is。"
      },
      tip: "💡【不規則複數與進行式】children 是 child 的複數形，搭配 now 需用複數進行式 are playing。"
    },
    {
      part: "Reading Part 1",
      prompt: "Question 58: How ______ tables do you have?",
      options: ["many", "much", "are"],
      ans: 0,
      dynamicTips: {
        "much": "How much 用於詢問不可數名詞（如水、錢）或價錢；tables（桌子）是可數複數名詞，要用 How many。",
        "are": "後方已經有助動詞 do 構成問句（do you have），不能再用 How are 詢問數量。"
      },
      tip: "💡【可數名詞數量】tables（桌子）為可數名詞複數，詢問數量使用 How many。"
    },
    {
      part: "Reading Part 1",
      prompt: "Question 59: What ______ Jessie and her friend doing?",
      options: ["are", "is", "am"],
      ans: 0,
      dynamicTips: {
        "is": "Jessie and her friend 是「Jessie 和她的朋友」兩個人（複數主詞），be 動詞必須用 are，不能用單數 is。",
        "am": "am 只能搭配第一人稱單數主詞 I，不能用於 Jessie and her friend。"
      },
      tip: "💡【複數主詞】Jessie and her friend 為兩個人（複數），be 動詞使用 are。"
    },
    {
      part: "Reading Part 1",
      prompt: "Question 60: We have to be in the classroom ______ time.",
      options: ["for", "on", "to"],
      ans: 1,
      dynamicTips: {
        "for": "for time 不是表達「準時」的片語，英文中「準時到校／進教室」固定用 on time。",
        "to": "to time 沒有「準時」的意思，正確固定介系詞片語為 on time。"
      },
      tip: "💡【介系詞片語】on time 為固定片語，表示「準時」。"
    },
    {
      part: "Reading Part 1",
      prompt: "Question 61: Time is very important ______ everyone.",
      options: ["for", "in", "at"],
      ans: 0,
      dynamicTips: {
        "in": "in 通常表示「在…裡面」或季節月份，不能搭配 important 說明對象。",
        "at": "at 用於具體時間點或小地點，表示「對某人而言很重要」應使用 important for / to someone。"
      },
      tip: "💡【介系詞搭配】be important for someone 表示「對某人而言很重要」。"
    },
    {
      part: "Reading Part 1",
      prompt: "Question 62: ______ do you have P.E. class? I have P.E. class at ten o'clock.",
      options: ["Where", "What", "When"],
      ans: 2,
      dynamicTips: {
        "Where": "Where 是詢問「地點（在哪裡）」，但答句回答的是時間 at ten o'clock（在十點鐘）。",
        "What": "What 單獨使用時是問「什麼事物」，要問時間必須用 When 或 What time。"
      },
      tip: "💡【時間疑問詞】答句回答具體時間 at ten o'clock，選項中只有 When（何時）可詢問時間。"
    },
    {
      part: "Reading Part 1",
      prompt: "Question 63: What does Helen ______ every month?",
      options: ["buy", "buys", "is buy"],
      ans: 0,
      dynamicTips: {
        "buys": "問句中已經有助動詞 does 表現第三人稱單數了，後方的動詞必須還原為原形動詞 buy，不能再加 s。",
        "is buy": "句中已經有助動詞 does，不能再加入 be 動詞 is。"
      },
      tip: "💡【助動詞後接原形】問句中已有助動詞 does，後方動詞必須還原為原形動詞 buy。"
    },
    {
      part: "Reading Part 1",
      prompt: "Question 64: We are doing ______ homework together.",
      options: ["us", "we", "our"],
      ans: 2,
      dynamicTips: {
        "us": "us 是受格代名詞（我們），後面不能直接接名詞 homework，必須使用所有格 our（我們的）。",
        "we": "we 是主格代名詞，只能當主詞，修飾名詞 homework 必須用所有格 our。"
      },
      tip: "💡【所有格】名詞 homework（功課）前面需使用所有格 our（我們的）。"
    },
    {
      part: "Reading Part 1",
      prompt: "Question 65: ______ there three bedrooms upstairs?",
      options: ["Do", "Is", "Are"],
      ans: 2,
      dynamicTips: {
        "Do": "存在句「某處有某物」必須使用 be 動詞（Is / Are there），不能使用助動詞 Do。",
        "Is": "後方的名詞是 three bedrooms（三間臥室，複數），存在句開頭必須用複數的 Are。"
      },
      tip: "💡【存在句疑問】後方名詞 three bedrooms 為複數，存在句開頭使用 Are there。"
    },

    // =================================================================
    // READING PART 2: 短文填空 (Questions 66 to 85)
    // =================================================================
    {
      part: "Reading Part 2",
      passage: readingText66_70,
      prompt: "Question 66: 請選出最適合填入第 66 格的字詞：",
      options: ["over", "start", "starts"],
      ans: 2,
      dynamicTips: {
        "over": "over 是副詞或介系詞（結束），句中缺少一般動詞，且「9 點開始上課」語意才通順。",
        "start": "主詞 class（課程）是單數名詞，配合頻率副詞 usually，現在簡單式動詞必須加 s（starts）。"
      },
      tip: "💡【三單現在式】主詞 class 為單數名詞，配合頻率副詞 usually，動詞需加 s（starts）。"
    },
    {
      part: "Reading Part 2",
      passage: readingText66_70,
      prompt: "Question 67: 請選出最適合填入第 67 格的字詞：",
      options: ["too", "many", "much"],
      ans: 2,
      dynamicTips: {
        "too": "too 單獨使用時意為「太…」（如 too late 太晚），不能直接放在不可數名詞 time 前面表示「很多時間」。",
        "many": "many 只能修飾「可數複數名詞」（如 many books），time（時間）是不可數名詞，必須用 much。"
      },
      tip: "💡【不可數名詞修飾】time（時間）為不可數名詞，肯定句中表示「充裕的時間」用 much。"
    },
    {
      part: "Reading Part 2",
      passage: readingText66_70,
      prompt: "Question 68: 請選出最適合填入第 68 格的字詞：",
      options: ["rarely", "never", "always"],
      ans: 2,
      dynamicTips: {
        "rarely": "rarely 是「很少（10%）」，若 9 點上課卻很少 8:50 到校，就與下一句 I am never late（我從不遲到）矛盾。",
        "never": "never 是「從未（0%）」，若從未 8:50 上學就無法解釋為何他從不遲到。"
      },
      tip: "💡【上下文邏輯】後句提到 I am never late（我從不遲到），可見他「總是（always）」8:50 到校。"
    },
    {
      part: "Reading Part 2",
      passage: readingText66_70,
      prompt: "Question 69: 請選出最適合填入第 69 格的字詞：",
      options: ["breakfast", "lunch", "dinner"],
      ans: 1,
      dynamicTips: {
        "breakfast": "breakfast 是「早餐」，但前一句已經說完早餐且上完早上的課（After morning classes）了。",
        "dinner": "dinner 是「晚餐」，剛上完早上的課（中午時段）回家吃的是午餐（lunch）。"
      },
      tip: "💡【情境理解】After morning classes（早上課程結束後），回家吃的是「午餐（lunch）」。"
    },
    {
      part: "Reading Part 2",
      passage: readingText66_70,
      prompt: "Question 70: 請選出最適合填入第 70 格的字詞：",
      options: ["is", "am", "are"],
      ans: 0,
      dynamicTips: {
        "am": "am 只能搭配主詞 I，不能用於 There is / There are 存在句。",
        "are": "後方的名詞 no class（沒有課）是單數形式，因此存在句必須搭配單數 be 動詞 is。"
      },
      tip: "💡【存在句單複數】後方名詞 no class 為單數，故使用 There is。"
    },
    {
      part: "Reading Part 2",
      passage: readingText71_75,
      prompt: "Question 71: 請選出最適合填入第 71 格的字詞：",
      options: ["am", "is", "are"],
      ans: 2,
      dynamicTips: {
        "am": "am 只能搭配第一人稱單數 I，不能用於 My father and my mother。",
        "is": "My father and my mother 是「爸爸和媽媽」兩個人（複數），be 動詞必須用 are，不能用單數 is。"
      },
      tip: "💡【複數主詞】My father and my mother 為兩個人（複數），現在進行式搭配 are。"
    },
    {
      part: "Reading Part 2",
      passage: readingText71_75,
      prompt: "Question 72: 請選出最適合填入第 72 格的字詞：",
      options: ["are", "is", "am"],
      ans: 1,
      dynamicTips: {
        "are": "My brother, Henry 只有一個人（第三人稱單數），be 動詞要用 is，不能用複數 are。",
        "am": "am 只能搭配第一人稱單數 I，不能用於第三人稱單數 Henry。"
      },
      tip: "💡【單數主詞】My brother, Henry 為第三人稱單數，be 動詞使用 is。"
    },
    {
      part: "Reading Part 2",
      passage: readingText71_75,
      prompt: "Question 73: 請選出最適合填入第 73 格的字詞：",
      options: ["is", "are", "am"],
      ans: 1,
      dynamicTips: {
        "is": "My sisters 字尾有 s，代表「姊妹們」（複數），be 動詞必須用 are，不能用單數 is。",
        "am": "am 只能搭配第一人稱單數 I，不能用於複數名詞 My sisters。"
      },
      tip: "💡【複數主詞】My sisters 字尾有 s（複數），be 動詞使用 are。"
    },
    {
      part: "Reading Part 2",
      passage: readingText71_75,
      prompt: "Question 74: 請選出最適合填入第 74 格的字詞：",
      options: ["are", "am", "is"],
      ans: 2,
      dynamicTips: {
        "are": "Our little cat（我們的小貓）只有一隻（單數），be 動詞要用 is，不能用複數 are。",
        "am": "am 只能搭配第一人稱單數 I，不能用於動物單數名詞 cat。"
      },
      tip: "💡【單數主詞】Our little cat（一隻小貓）為單數，be 動詞使用 is。"
    },
    {
      part: "Reading Part 2",
      passage: readingText71_75,
      prompt: "Question 75: 請選出最適合填入第 75 格的字詞：",
      options: ["am", "are", "is"],
      ans: 0,
      dynamicTips: {
        "are": "主詞是第一人稱單數 I（我），be 動詞必須搭配 am，不能用 are。",
        "is": "is 用於第三人稱單數（he / she / it），主詞 I 必須搭配 am。"
      },
      tip: "💡【第一人稱單數】主詞為 I，現在進行式搭配 am。"
    },
    {
      part: "Reading Part 2",
      passage: readingText76_80,
      prompt: "Question 76: 請選出最適合填入第 76 格的字詞：",
      options: ["aren't", "can't", "don't"],
      ans: 1,
      dynamicTips: {
        "aren't": "後方接的是原形動詞 stay（熬夜），be 動詞 aren't 不能直接接原形動詞。",
        "don't": "文章開頭強調 My father loves rules（爸爸很愛訂家規），表示「不可以／不能（can't）」太晚睡，比單純事實陳述 don't 更符合規定語氣。"
      },
      tip: "💡【規定與禁令】爸爸立下的家規表示「不能（can't）」太晚睡，後方接原形動詞 stay。"
    },
    {
      part: "Reading Part 2",
      passage: readingText76_80,
      prompt: "Question 77: 請選出最適合填入第 77 格的字詞：",
      options: ["eat", "eats", "eating"],
      ans: 2,
      dynamicTips: {
        "eat": "前面有 be 動詞 are，不能直接接原形動詞 eat，必須改為 V-ing（eating）構成進行式。",
        "eats": "前面有 be 動詞 are，且主詞是複數 we，不能使用三單動詞 eats。"
      },
      tip: "💡【現在進行式】be 動詞 are 後方接 V-ing（eating），表示「當我們正在吃飯時」。"
    },
    {
      part: "Reading Part 2",
      passage: readingText76_80,
      prompt: "Question 78: 請選出最適合填入第 78 格的字詞：",
      options: ["our", "us", "we"],
      ans: 1,
      dynamicTips: {
        "our": "our 是所有格（我們的），後面必須接名詞，單獨放在動詞 ask 後面當受詞要改用 us。",
        "we": "we 是主格代名詞，只能放在句首當主詞；放在動詞 ask 後面必須改用受格 us。"
      },
      tip: "💡【受格代名詞】動詞 ask 後方須接受格，we 的受格為 us。"
    },
    {
      part: "Reading Part 2",
      passage: readingText76_80,
      prompt: "Question 79: 請選出最適合填入第 79 格的字詞：",
      options: ["doesn't", "don't", "aren't"],
      ans: 1,
      dynamicTips: {
        "doesn't": "doesn't 只用於第三人稱單數主詞（he / she / it），主詞 we 是複數，必須用 don't。",
        "aren't": "後方有一般原形動詞 listen（聽話），否定一般動詞必須用助動詞 don't，不能用 be 動詞 aren't。"
      },
      tip: "💡【現在簡單式否定】主詞 we 搭配一般原形動詞 listen，否定助動詞用 don't。"
    },
    {
      part: "Reading Part 2",
      passage: readingText76_80,
      prompt: "Question 80: 請選出最適合填入第 80 格的字詞：",
      options: ["get", "gets", "getting"],
      ans: 1,
      dynamicTips: {
        "get": "主詞 he 是第三人稱單數，現在簡單式動詞字尾必須加 s 變為 gets。",
        "getting": "句中沒有 be 動詞（is），動詞不能單獨使用 V-ing 形式。"
      },
      tip: "💡【三單動詞變化】主詞 he 為第三人稱單數，動詞 get 需加 s 變為 gets（生氣）。"
    },
    {
      part: "Reading Part 2",
      passage: readingText81_85,
      prompt: "Question 81: 請選出最適合填入第 81 格的字詞：",
      options: ["went", "goes", "go"],
      ans: 1,
      dynamicTips: {
        "went": "went 是過去式，但開頭 Every morning（每天早上）說明這是每天的日常習慣，應用現在簡單式。",
        "go": "主詞 the alarm clock（鬧鐘）是第三人稱單數，現在式動詞字尾必須加 es（goes）。"
      },
      tip: "💡【日常習慣與三單】Every morning 表每天例行公事，the alarm clock（鬧鐘）為單數，用 goes off（響起）。"
    },
    {
      part: "Reading Part 2",
      passage: readingText81_85,
      prompt: "Question 82: 請選出最適合填入第 82 格的字詞：",
      options: ["stretch", "stretched", "stretches"],
      ans: 2,
      dynamicTips: {
        "stretch": "主詞 He 是第三人稱單數，且前後的 yawns 與 gets 都加了 s，因此 stretch 字尾也必須加 es（stretches）。",
        "stretched": "stretched 是過去式，與同一句現在式的 yawns、gets 時態不一致。"
      },
      tip: "💡【對等動詞時態】前後動詞 yawns 與 gets 皆為三單現在式，中間的「伸懶腰」也須用 stretches。"
    },
    {
      part: "Reading Part 2",
      passage: readingText81_85,
      prompt: "Question 83: 請選出最適合填入第 83 格的字詞：",
      options: ["brushes", "brushed", "brush"],
      ans: 0,
      dynamicTips: {
        "brushed": "brushed 是過去式，與前面同一句的現在式 washes（洗臉）時態不對等。",
        "brush": "主詞 He 是第三人稱單數，現在式動詞字尾為 sh 時必須加 es（brushes）。"
      },
      tip: "💡【對等動詞時態】與前面的 washes 平行，第三人稱單數 brush 字尾加 es（brushes）。"
    },
    {
      part: "Reading Part 2",
      passage: readingText81_85,
      prompt: "Question 84: 請選出最適合填入第 84 格的字詞：",
      options: ["off", "on", "in"],
      ans: 0,
      dynamicTips: {
        "on": "take on 是「承擔／呈現」，且下一句才說 puts on his clothes（穿上衣服），這裡起床後應先「脫下（take off）」睡衣。",
        "in": "take in 是「吸收／收留」，無法表達脫下睡衣的動作。"
      },
      tip: "💡【片語辨析】take off 為「脫下（睡衣）」，與下一句 puts on（穿上衣服）相對。"
    },
    {
      part: "Reading Part 2",
      passage: readingText81_85,
      prompt: "Question 85: 請選出最適合填入第 85 格的字詞：",
      options: ["at", "to", "of"],
      ans: 1,
      dynamicTips: {
        "at": "at 表示「在學校（at school）」，但前面動詞是帶有移動方向的 goes，必須搭配介系詞 to（go to school）。",
        "of": "of 表示「…的」，不能搭配動詞 go 表示前往某地。"
      },
      tip: "💡【固定片語】「去上學」固定表達為 go to school。"
    },

    // =================================================================
    // READING PART 3: 閱讀理解與圖表判讀 (Questions 86 to 100)
    // =================================================================
    {
      part: "Reading Part 3",
      passage: readingText86_90,
      prompt: "Question 86: What day is today?",
      options: ["It's Sunday.", "It's Saturday.", "It's Kenny's birthday."],
      ans: 0,
      dynamicTips: {
        "It's Saturday.": "文章第一句清楚寫著 It is Sunday afternoon.（今天是星期日下午），不是星期六（Saturday）。",
        "It's Kenny's birthday.": "文中只提到 Kenny 正在玩玩具，並沒有提到今天是他的生日。"
      },
      tip: "💡【細節抓取】文章第一句即寫明：It is Sunday afternoon.（今天是星期日下午）。"
    },
    {
      part: "Reading Part 3",
      passage: readingText86_90,
      prompt: "Question 87: Who is fixing the bike in the yard?",
      options: ["Mother is cooking in the kitchen.", "Mother is fixing the bike in the yard.", "I don't like fixing my bike."],
      ans: 1,
      dynamicTips: {
        "Mother is cooking in the kitchen.": "與文章內容不符，文中寫的是 my mother is fixing her bike in the yard（媽媽正在院子裡修腳踏車）。",
        "I don't like fixing my bike.": "這句話答非所問，題目問的是「誰（Who）」在院子裡修腳踏車。"
      },
      tip: "💡【人物動作】第二句提到 my mother is fixing her bike in the yard（媽媽在院子修腳踏車）。"
    },
    {
      part: "Reading Part 3",
      passage: readingText86_90,
      prompt: "Question 88: How many people are there in this family?",
      options: ["There are four people in this family.", "There are five people in this family.", "There are six people in this family."],
      ans: 1,
      dynamicTips: {
        "There are four people in this family.": "漏算了說話的作者自己（I am making a model airplane）！爸爸、媽媽、Kenny、Ruby 加上作者一共是 5 個人。",
        "There are six people in this family.": "文中只出現爸爸、媽媽、哥哥 Kenny、妹妹 Ruby 與作者共 5 人，沒有第 6 個人。"
      },
      tip: "💡【人數清點】文中出現爸爸、媽媽、哥哥 Kenny、妹妹 Ruby，加上作者自己（I），共有 5 個人。"
    },
    {
      part: "Reading Part 3",
      passage: readingText86_90,
      prompt: "Question 89: Is Ruby Kenny's sister?",
      options: ["Yes, she does.", "Yes, she is.", "No, she isn't."],
      ans: 1,
      dynamicTips: {
        "Yes, she does.": "題目開頭是 be 動詞 Is（Is Ruby...），簡答也必須用 be 動詞 is（Yes, she is），不能用助動詞 does。",
        "No, she isn't.": "文中提到 Kenny 是作者的兄弟、Ruby 是作者的姊妹，因此 Ruby 確實是 Kenny 的姊妹（Yes, she is）。"
      },
      tip: "💡【簡答一致】題目用 Is Ruby... 開頭，肯定簡答必須用 Yes, she is（不能用 does）。"
    },
    {
      part: "Reading Part 3",
      passage: readingText86_90,
      prompt: "Question 90: What is the writer doing?",
      options: ["What is the writer doing.", "He is playing with his toys.", "He is making a model airplane."],
      ans: 2,
      dynamicTips: {
        "What is the writer doing.": "這只是重複題目問句本身，並不是回答問題。",
        "He is playing with his toys.": "玩玩具的是哥哥 Kenny（My brother, Kenny, is playing with his toys），作者（I）正在做模型飛機。"
      },
      tip: "💡【主角動作】作者說 I am making a model airplane.（正在做模型飛機）。"
    },
    {
      part: "Reading Part 3",
      svgData: window.readingSvgImages.q91_94,
      prompt: "Question 91: What is the picture?",
      options: ["It is a movie poster.", "It is a movie book.", "It is a movie magazine."],
      ans: 0,
      dynamicTips: {
        "It is a movie book.": "圖片是單張宣傳海報格式，印有主演演員與上映日期（IN THEATER JANUARY 9th），不是書本。",
        "It is a movie magazine.": "圖片下方有大型片名 ROIEP 與戲院上映日期，屬於電影海報（movie poster），而非雜誌。"
      },
      tip: "💡【圖表類型】圖上有主角姓名、片名與上映日期（IN THEATER JANUARY 9th），是一張電影海報（movie poster）。"
    },
    {
      part: "Reading Part 3",
      svgData: window.readingSvgImages.q91_94,
      prompt: "Question 92: What kind of movie is it?",
      options: ["It is a horror movie.", "It is a cartoon movie.", "It is a science fiction movie."],
      ans: 2,
      dynamicTips: {
        "It is a horror movie.": "海報畫面呈現未來科技高樓與空中飛行器，並非鬼怪驚悚的恐怖片（horror movie）。",
        "It is a cartoon movie.": "海報為寫實科幻電影風格，並非卡通動畫片（cartoon movie）。"
      },
      tip: "💡【類型判斷】海報背景為未來科幻城市與飛行載具，屬於科幻電影（science fiction movie）。"
    },
    {
      part: "Reading Part 3",
      svgData: window.readingSvgImages.q91_94,
      prompt: "Question 93: When can people watch the movie?",
      options: ["October.", "November.", "In winter."],
      ans: 2,
      dynamicTips: {
        "October.": "October 是十月，但海報上清楚寫著 JANUARY 9th（一月九日）。",
        "November.": "November 是十一月，與海報上的 JANUARY（一月）不符；一月屬於冬天（In winter）。"
      },
      tip: "💡【季節推理】海報寫著 IN THEATER JANUARY 9th（1 月 9 日上映），一月屬於冬天（In winter）。"
    },
    {
      part: "Reading Part 3",
      svgData: window.readingSvgImages.q91_94,
      prompt: "Question 94: Who is the main actor?",
      options: ["John.", "ROIEP.", "We don't know."],
      ans: 0,
      dynamicTips: {
        "ROIEP.": "ROIEP 印在海報最下方大字位置，是這部電影的「片名」，不是男主角的名字。",
        "We don't know.": "海報最上方清楚印著主演演員的名字 JOHN SMITH，因此可以知道主角是 John。"
      },
      tip: "💡【海報資訊】海報最上方印有領銜主演演員的名字 JOHN SMITH，故選 John。"
    },
    {
      part: "Reading Part 3",
      svgData: window.readingSvgImages.q95_97,
      prompt: "Question 95: What room is it?",
      options: ["It is a living room.", "It is a bedroom.", "It is a kitchen."],
      ans: 1,
      dynamicTips: {
        "It is a living room.": "圖中正中央擺放著一張大床與枕頭，這是臥室（bedroom），不是客廳（living room）。",
        "It is a kitchen.": "圖中沒有瓦斯爐、流理台或餐具，而是床鋪與檯燈，屬於臥室（bedroom）。"
      },
      tip: "💡【房間辨識】圖中有一張大床與枕頭，這是臥室（bedroom）。"
    },
    {
      part: "Reading Part 3",
      svgData: window.readingSvgImages.q95_97,
      prompt: "Question 96: How many balls can you see?",
      options: ["1.", "6.", "5."],
      ans: 0,
      dynamicTips: {
        "6.": "請仔細觀察床邊地板，畫面上只有 1 顆足球，沒有 6 顆球。",
        "5.": "畫面上只有床旁地板上的 1 顆足球，沒有 5 顆球。"
      },
      tip: "💡【數量觀察】床邊地板上只有 1 顆足球（1）。"
    },
    {
      part: "Reading Part 3",
      svgData: window.readingSvgImages.q95_97,
      prompt: "Question 97: Where is the lamp?",
      options: ["It is in the box.", "It is on the bed.", "It is on the table."],
      ans: 2,
      dynamicTips: {
        "It is in the box.": "箱子在畫面最右側，檯燈（lamp）是擺在床邊的小圓桌上面，不在箱子裡。",
        "It is on the bed.": "床上放的是枕頭，檯燈是擺在旁邊的小圓桌上（on the table）。"
      },
      tip: "💡【位置觀察】檯燈擺放在床邊的小圓桌上（It is on the table）。"
    },
    {
      part: "Reading Part 3",
      svgData: window.readingSvgImages.q98_100,
      prompt: "Question 98: What is the picture about?",
      options: ["What to do and not do.", "What to do and not do in the living room.", "What to do and not do in the bedroom."],
      ans: 0,
      dynamicTips: {
        "What to do and not do in the living room.": "圖中提到洗手（dry your hands）與沖馬桶（flush the toilet），這是浴室廁所規範，不是客廳（living room）。",
        "What to do and not do in the bedroom.": "圖示內容為馬桶與水龍頭的使用規則，與臥室（bedroom）無關。"
      },
      tip: "💡【告示主題】圖示內容為廁所禮儀規範，說明「該做與不該做的事（What to do and not do）」，並非客廳或臥室。"
    },
    {
      part: "Reading Part 3",
      svgData: window.readingSvgImages.q98_100,
      prompt: "Question 99: How many do's and don'ts does the picture talk about?",
      options: ["2.", "3.", "4."],
      ans: 2,
      dynamicTips: {
        "2.": "2 項只是 \"Do\" 的數量，題目問的是 do's and don'ts（該做與不該做的總數），2 + 2 一共是 4 項。",
        "3.": "告示牌共有 4 個方格（2 項 Do + 2 項 Don't），總數是 4 項而非 3 項。"
      },
      tip: "💡【總數計算】告示包含 2 項 \"Do\" 與 2 項 \"Don't\"，合起來總共 4 項規範。"
    },
    {
      part: "Reading Part 3",
      svgData: window.readingSvgImages.q98_100,
      prompt: "Question 100: What do we do after washing our hands?",
      options: ["We dry our face.", "We dry our feet.", "We dry our hands."],
      ans: 2,
      dynamicTips: {
        "We dry our face.": "告示第一格寫的是 \"Do\" dry your hands（擦乾雙手），不是擦臉（face）。",
        "We dry our feet.": "洗完手之後應該擦乾雙手（dry our hands），不是擦腳（feet）。"
      },
      tip: "💡【告示細節】第一格標示 \"Do\" dry your hands（洗完手後請擦乾雙手）。"
    }
  ];

  let filtered = readingRaw;
  if (stage === "part1") filtered = readingRaw.filter(q => q.part === "Reading Part 1");
  else if (stage === "part2") filtered = readingRaw.filter(q => q.part === "Reading Part 2");
  else if (stage === "part3") filtered = readingRaw.filter(q => q.part === "Reading Part 3");

  return filtered.map((item, idx) => Object.assign({}, item, {
    module: "reading",
    qId: generateQuestionHash("reading_p1_" + stage + "_" + idx + "_" + item.prompt)
  }));
};

window.rawReadingTest = window.buildDynamicReadingTest("all");