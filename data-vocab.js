/**
 * ===================================================================
 * @file data-vocab.js
 * @description 題庫共用工具函式與官方核心單字母庫 (已整合 Practice 1 & 2 聽力/閱讀核心字彙)
 * ===================================================================
 */

function generateQuestionHash(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return "q_" + Math.abs(hash).toString(36);
}

function localShuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = a[i];
    a[i] = a[j];
    a[j] = temp;
  }
  return a;
}

window.bLevelVocabMasterPool = [
  { word: "closet", meaning: "衣櫥 / 衣櫃", category: "house", kk: "[ˋklɑzɪt]", tip: "closet (衣櫥 / 衣櫃) KK: [ˋklɑzɪt]" },
  { word: "pillow", meaning: "枕頭", category: "house", kk: "[ˋpɪlo]", tip: "pillow (枕頭) KK: [ˋpɪlo]" },
  { word: "blanket", meaning: "毛毯 / 被子", category: "house", kk: "[ˋblæŋkɪt]", tip: "blanket (毛毯 / 被子) KK: [ˋblæŋkɪt]" },
  { word: "hanger", meaning: "衣架", category: "house", kk: "[ˋhæŋɚ]", tip: "hanger (衣架) KK: [ˋhæŋɚ]" },
  { word: "drawer", meaning: "抽屜", category: "house", kk: "[drɔr]", tip: "drawer (抽屜) KK: [drɔr]" },
  { word: "shelf", meaning: "架子", category: "house", kk: "[ʃɛlf]", tip: "shelf (架子) KK: [ʃɛlf]" },
  { word: "sofa", meaning: "沙發", category: "house", kk: "[ˋsofə]", tip: "sofa (沙發) KK: [ˋsofə]" },
  { word: "lamp", meaning: "檯燈", category: "house", kk: "[læmp]", tip: "lamp (檯燈) KK: [læmp]" },
  { word: "vase", meaning: "花瓶", category: "house", kk: "[ves]", tip: "vase (花瓶) KK: [ves]" },
  { word: "towel", meaning: "毛巾", category: "house", kk: "[ˋtaʊəl]", tip: "towel (毛巾) KK: [ˋtaʊəl]" },
  { word: "soap", meaning: "肥皂", category: "house", kk: "[sop]", tip: "soap (肥皂) KK: [sop]" },
  { word: "shampoo", meaning: "洗髮精", category: "house", kk: "[ʃæmˋpu]", tip: "shampoo (洗髮精) KK: [ʃæmˋpu]" },
  { word: "clock", meaning: "時鐘", category: "house", kk: "[klɑk]", tip: "clock (時鐘) KK: [klɑk]" },
  { word: "watch", meaning: "手錶", category: "house", kk: "[wɑtʃ]", tip: "watch (手錶) KK: [wɑtʃ]" },
  { word: "alarm clock", meaning: "鬧鐘", category: "house", kk: "[əˋlɑrm klɑk]", tip: "alarm clock (鬧鐘) KK: [əˋlɑrm klɑk]" },
  { word: "mirror", meaning: "鏡子", category: "house", kk: "[ˋmɪrɚ]", tip: "mirror (鏡子) KK: [ˋmɪrɚ]" },
  { word: "curtain", meaning: "窗簾", category: "house", kk: "[ˋkɝtn]", tip: "curtain (窗簾) KK: [ˋkɝtn]" },
  { word: "fan", meaning: "電風扇", category: "house", kk: "[fæn]", tip: "fan (電風扇) KK: [fæn]" },
  { word: "radio", meaning: "收音機", category: "house", kk: "[ˋredɪo]", tip: "radio (收音機) KK: [ˋredɪo]" },
  { word: "toilet", meaning: "馬桶", category: "house", kk: "[ˋtɔɪlɪt]", tip: "toilet (馬桶) KK: [ˋtɔɪlɪt]" },
  { word: "pajamas", meaning: "睡衣", category: "house", kk: "[pəˋdʒɑməz]", tip: "pajamas (睡衣) KK: [pəˋdʒɑməz]" },
  { word: "clothes", meaning: "衣服", category: "house", kk: "[kloz]", tip: "clothes (衣服) KK: [kloz]" },
  { word: "newspaper", meaning: "報紙", category: "house", kk: "[ˋnuz͵pepɚ]", tip: "newspaper (報紙) KK: [ˋnuz͵pepɚ]" },
  { word: "comic book", meaning: "漫畫書", category: "house", kk: "[ˋkɑmɪk bʊk]", tip: "comic book (漫畫書) KK: [ˋkɑmɪk bʊk]" },
  { word: "doll", meaning: "洋娃娃", category: "house", kk: "[dɑl]", tip: "doll (洋娃娃) KK: [dɑl]" },
  { word: "toy", meaning: "玩具", category: "house", kk: "[tɔɪ]", tip: "toy (玩具) KK: [tɔɪ]" },
  { word: "computer", meaning: "電腦", category: "house", kk: "[kəmˋpjutɚ]", tip: "computer (電腦) KK: [kəmˋpjutɚ]" },
  { word: "coffee table", meaning: "咖啡桌 / 茶幾", category: "house", kk: "[ˋkɔfɪ ͵tebḷ]", tip: "coffee table (咖啡桌 / 茶幾) KK: [ˋkɔfɪ ͵tebḷ]" },
  { word: "plate", meaning: "盤子", category: "food", kk: "[plet]", tip: "plate (盤子) KK: [plet]" },
  { word: "bowl", meaning: "碗", category: "food", kk: "[bol]", tip: "bowl (碗) KK: [bol]" },
  { word: "fork", meaning: "叉子", category: "food", kk: "[fɔrk]", tip: "fork (叉子) KK: [fɔrk]" },
  { word: "spoon", meaning: "湯匙", category: "food", kk: "[spun]", tip: "spoon (湯匙) KK: [spun]" },
  { word: "sausages", meaning: "香腸", category: "food", kk: "[ˋsɔsɪdʒɪz]", tip: "sausages (香腸) KK: [ˋsɔsɪdʒɪz]" },
  { word: "sandwiches", meaning: "三明治", category: "food", kk: "[ˋsændwɪtʃɪz]", tip: "sandwiches (三明治) KK: [ˋsændwɪtʃɪz]" },
  { word: "cookies", meaning: "餅乾", category: "food", kk: "[ˋkʊkɪz]", tip: "cookies (餅乾) KK: [ˋkʊkɪz]" },
  { word: "noodles", meaning: "麵條", category: "food", kk: "[ˋnudḷz]", tip: "noodles (麵條) KK: [ˋnudḷz]" },
  { word: "hamburgers", meaning: "漢堡", category: "food", kk: "[ˋhæmbɚgɚz]", tip: "hamburgers (漢堡) KK: [ˋhæmbɚgɚz]" },
  { word: "vegetables", meaning: "蔬菜", category: "food", kk: "[ˋvɛdʒətəbḷz]", tip: "vegetables (蔬菜) KK: [ˋvɛdʒətəbḷz]" },
  { word: "strawberries", meaning: "草莓", category: "food", kk: "[ˋstrɔ͵bɛrɪz]", tip: "strawberries (草莓) KK: [ˋstrɔ͵bɛrɪz]" },
  { word: "sugar", meaning: "糖", category: "food", kk: "[ˋʃʊgɚ]", tip: "sugar (糖) KK: [ˋʃʊgɚ]" },
  { word: "corn", meaning: "玉米", category: "food", kk: "[kɔrn]", tip: "corn (玉米) KK: [kɔrn]" },
  { word: "butter", meaning: "奶油", category: "food", kk: "[ˋbʌtɚ]", tip: "butter (奶油) KK: [ˋbʌtɚ]" },
  { word: "cheese", meaning: "起司", category: "food", kk: "[tʃiz]", tip: "cheese (起司) KK: [tʃiz]" },
  { word: "snack", meaning: "點心", category: "food", kk: "[snæk]", tip: "snack (點心) KK: [snæk]" },
  { word: "oil", meaning: "食用油", category: "food", kk: "[ɔɪl]", tip: "oil (食用油) KK: [ɔɪl]" },
  { word: "popcorn", meaning: "爆米花", category: "food", kk: "[ˋpɑp͵kɔrn]", tip: "popcorn (爆米花) KK: [ˋpɑp͵kɔrn]" },
  { word: "juice", meaning: "果汁", category: "food", kk: "[dʒus]", tip: "juice (果汁) KK: [dʒus]" },
  { word: "soup", meaning: "湯", category: "food", kk: "[sup]", tip: "soup (湯) KK: [sup]" },
  { word: "bread", meaning: "麵包", category: "food", kk: "[brɛd]", tip: "bread (麵包) KK: [brɛd]" },
  { word: "rice", meaning: "米飯", category: "food", kk: "[raɪs]", tip: "rice (米飯) KK: [raɪs]" },
  { word: "meat", meaning: "肉類", category: "food", kk: "[mit]", tip: "meat (肉類) KK: [mit]" },
  { word: "fruit", meaning: "水果", category: "food", kk: "[frut]", tip: "fruit (水果) KK: [frut]" },
  { word: "candy", meaning: "糖果", category: "food", kk: "[ˋkændɪ]", tip: "candy (糖果) KK: [ˋkændɪ]" },
  { word: "cake", meaning: "蛋糕", category: "food", kk: "[kek]", tip: "cake (蛋糕) KK: [kek]" },
  { word: "breakfast", meaning: "早餐", category: "food", kk: "[ˋbrɛkfəst]", tip: "breakfast (早餐) KK: [ˋbrɛkfəst]" },
  { word: "lunch", meaning: "午餐", category: "food", kk: "[lʌntʃ]", tip: "lunch (午餐) KK: [lʌntʃ]" },
  { word: "dinner", meaning: "晚餐", category: "food", kk: "[ˋdɪnɚ]", tip: "dinner (晚餐) KK: [ˋdɪnɚ]" },
  { word: "tremble", meaning: "發抖 / 顫抖", category: "action", kk: "[ˋtrɛmbḷ]", tip: "tremble (發抖 / 顫抖) KK: [ˋtrɛmbḷ]" },
  { word: "yawn", meaning: "打哈欠", category: "action", kk: "[jɔn]", tip: "yawn (打哈欠) KK: [jɔn]" },
  { word: "stretch", meaning: "伸展 / 伸懶腰", category: "action", kk: "[strɛtʃ]", tip: "stretch (伸展 / 伸懶腰) KK: [strɛtʃ]" },
  { word: "shut", meaning: "閉上 / 關閉", category: "action", kk: "[ʃʌt]", tip: "shut (閉上 / 關閉) KK: [ʃʌt]" },
  { word: "brush", meaning: "刷 (牙/毛)", category: "action", kk: "[brʌʃ]", tip: "brush (刷 (牙/毛)) KK: [brʌʃ]" },
  { word: "wash", meaning: "清洗", category: "action", kk: "[wɑʃ]", tip: "wash (清洗) KK: [wɑʃ]" },
  { word: "borrow", meaning: "借入", category: "action", kk: "[ˋbɑro]", tip: "borrow (借入) KK: [ˋbɑro]" },
  { word: "lend", meaning: "借出", category: "action", kk: "[lɛnd]", tip: "lend (借出) KK: [lɛnd]" },
  { word: "prepare", meaning: "準備", category: "action", kk: "[prɪˋpɛr]", tip: "prepare (準備) KK: [prɪˋpɛr]" },
  { word: "celebrate", meaning: "慶祝", category: "action", kk: "[ˋsɛlə͵bret]", tip: "celebrate (慶祝) KK: [ˋsɛlə͵bret]" },
  { word: "invite", meaning: "邀請", category: "action", kk: "[ɪnˋvaɪt]", tip: "invite (邀請) KK: [ɪnˋvaɪt]" },
  { word: "touch", meaning: "碰觸", category: "action", kk: "[tʌtʃ]", tip: "touch (碰觸) KK: [tʌtʃ]" },
  { word: "smoke", meaning: "抽菸", category: "action", kk: "[smok]", tip: "smoke (抽菸) KK: [smok]" },
  { word: "draw", meaning: "畫畫", category: "action", kk: "[drɔ]", tip: "draw (畫畫) KK: [drɔ]" },
  { word: "paint", meaning: "油漆 / 彩繪", category: "action", kk: "[pent]", tip: "paint (油漆 / 彩繪) KK: [pent]" },
  { word: "fix", meaning: "修理 / 固定", category: "action", kk: "[fɪks]", tip: "fix (修理 / 固定) KK: [fɪks]" },
  { word: "repair", meaning: "維修", category: "action", kk: "[rɪˋpɛr]", tip: "repair (維修) KK: [rɪˋpɛr]" },
  { word: "flush", meaning: "沖水 (馬桶)", category: "action", kk: "[flʌʃ]", tip: "flush (沖水 (馬桶)) KK: [flʌʃ]" },
  { word: "dry", meaning: "擦乾 / 弄乾", category: "action", kk: "[draɪ]", tip: "dry (擦乾 / 弄乾) KK: [draɪ]" },
  { word: "relax", meaning: "放鬆", category: "action", kk: "[rɪˋlæks]", tip: "relax (放鬆) KK: [rɪˋlæks]" },
  { word: "remember", meaning: "記得", category: "action", kk: "[rɪˋmɛmbɚ]", tip: "remember (記得) KK: [rɪˋmɛmbɚ]" },
  { word: "arrive", meaning: "抵達", category: "action", kk: "[əˋraɪv]", tip: "arrive (抵達) KK: [əˋraɪv]" },
  { word: "join", meaning: "加入", category: "action", kk: "[dʒɔɪn]", tip: "join (加入) KK: [dʒɔɪn]" },
  { word: "stay up", meaning: "熬夜", category: "action", kk: "[ste ʌp]", tip: "stay up (熬夜) KK: [ste ʌp]" },
  { word: "take off", meaning: "脫下", category: "action", kk: "[tek ɔf]", tip: "take off (脫下) KK: [tek ɔf]" },
  { word: "put on", meaning: "穿上", category: "action", kk: "[pʊt ɑn]", tip: "put on (穿上) KK: [pʊt ɑn]" },
  { word: "wake up", meaning: "醒來", category: "action", kk: "[wek ʌp]", tip: "wake up (醒來) KK: [wek ʌp]" },
  { word: "take a shower", meaning: "淋浴 / 洗澡", category: "action", kk: "[tek ə ˋʃaʊɚ]", tip: "take a shower (淋浴 / 洗澡) KK: [tek ə ˋʃaʊɚ]" },
  { word: "wait in line", meaning: "排隊等待", category: "action", kk: "[wet ɪn laɪn]", tip: "wait in line (排隊等待) KK: [wet ɪn laɪn]" },
  { word: "fly a kite", meaning: "放風箏", category: "action", kk: "[flaɪ ə kaɪt]", tip: "fly a kite (放風箏) KK: [flaɪ ə kaɪt]" },
  { word: "help", meaning: "幫忙", category: "action", kk: "[hɛlp]", tip: "help (幫忙) KK: [hɛlp]" },
  { word: "buy", meaning: "購買", category: "action", kk: "[baɪ]", tip: "buy (購買) KK: [baɪ]" },
  { word: "win", meaning: "贏得", category: "action", kk: "[wɪn]", tip: "win (贏得) KK: [wɪn]" },
  { word: "badminton", meaning: "羽毛球", category: "sports", kk: "[ˋbædmɪntən]", tip: "badminton (羽毛球) KK: [ˋbædmɪntən]" },
  { word: "bowling", meaning: "保齡球", category: "sports", kk: "[ˋbolɪŋ]", tip: "bowling (保齡球) KK: [ˋbolɪŋ]" },
  { word: "basketball", meaning: "籃球", category: "sports", kk: "[ˋbæskɪt͵bɔl]", tip: "basketball (籃球) KK: [ˋbæskɪt͵bɔl]" },
  { word: "baseball", meaning: "棒球", category: "sports", kk: "[ˋbes͵bɔl]", tip: "baseball (棒球) KK: [ˋbes͵bɔl]" },
  { word: "golf", meaning: "高爾夫球", category: "sports", kk: "[gɑlf]", tip: "golf (高爾夫球) KK: [gɑlf]" },
  { word: "soccer", meaning: "足球", category: "sports", kk: "[ˋsɑkɚ]", tip: "soccer (足球) KK: [ˋsɑkɚ]" },
  { word: "ping-pong", meaning: "桌球", category: "sports", kk: "[ˋpɪŋ͵pɑŋ]", tip: "ping-pong (桌球) KK: [ˋpɪŋ͵pɑŋ]" },
  { word: "tennis", meaning: "網球", category: "sports", kk: "[ˋtɛnɪs]", tip: "tennis (網球) KK: [ˋtɛnɪs]" },
  { word: "guitar", meaning: "吉他", category: "hobby", kk: "[gɪˋtɑr]", tip: "guitar (吉他) KK: [gɪˋtɑr]" },
  { word: "piano", meaning: "鋼琴", category: "hobby", kk: "[pɪˋæno]", tip: "piano (鋼琴) KK: [pɪˋæno]" },
  { word: "violin", meaning: "小提琴", category: "hobby", kk: "[͵vaɪəˋlɪn]", tip: "violin (小提琴) KK: [͵vaɪəˋlɪn]" },
  { word: "bicycle", meaning: "腳踏車", category: "hobby", kk: "[ˋbaɪsɪkḷ]", tip: "bicycle (腳踏車) KK: [ˋbaɪsɪkḷ]" },
  { word: "kung fu", meaning: "功夫", category: "hobby", kk: "[ˋkʊŋ ˋfu]", tip: "kung fu (功夫) KK: [ˋkʊŋ ˋfu]" },
  { word: "video game", meaning: "電玩遊戲", category: "hobby", kk: "[ˋvɪdɪo gem]", tip: "video game (電玩遊戲) KK: [ˋvɪdɪo gem]" },
  { word: "comedy movie", meaning: "喜劇電影", category: "hobby", kk: "[ˋkɑmədɪ ˋmuvɪ]", tip: "comedy movie (喜劇電影) KK: [ˋkɑmədɪ ˋmuvɪ]" },
  { word: "horror movie", meaning: "恐怖電影", category: "hobby", kk: "[ˋhɔrɚ ˋmuvɪ]", tip: "horror movie (恐怖電影) KK: [ˋhɔrɚ ˋmuvɪ]" },
  { word: "science fiction", meaning: "科幻 (小說/電影)", category: "hobby", kk: "[ˋsaɪəns ˋfɪkʃən]", tip: "science fiction (科幻 (小說/電影)) KK: [ˋsaɪəns ˋfɪkʃən]" },
  { word: "cartoon", meaning: "卡通", category: "hobby", kk: "[kɑrˋtun]", tip: "cartoon (卡通) KK: [kɑrˋtun]" },
  { word: "movie poster", meaning: "電影海報", category: "hobby", kk: "[ˋmuvɪ ˋpostɚ]", tip: "movie poster (電影海報) KK: [ˋmuvɪ ˋpostɚ]" },
  { word: "model airplane", meaning: "模型飛機", category: "hobby", kk: "[ˋmɑdḷ ˋɛr͵plen]", tip: "model airplane (模型飛機) KK: [ˋmɑdḷ ˋɛr͵plen]" },
  { word: "kitchen", meaning: "廚房", category: "places", kk: "[ˋkɪtʃɪn]", tip: "kitchen (廚房) KK: [ˋkɪtʃɪn]" },
  { word: "bedroom", meaning: "臥室", category: "places", kk: "[ˋbɛd͵rum]", tip: "bedroom (臥室) KK: [ˋbɛd͵rum]" },
  { word: "bathroom", meaning: "浴室", category: "places", kk: "[ˋbæθ͵rum]", tip: "bathroom (浴室) KK: [ˋbæθ͵rum]" },
  { word: "living room", meaning: "客廳", category: "places", kk: "[ˋlɪvɪŋ ͵rum]", tip: "living room (客廳) KK: [ˋlɪvɪŋ ͵rum]" },
  { word: "dining room", meaning: "飯廳", category: "places", kk: "[ˋdaɪnɪŋ ͵rum]", tip: "dining room (飯廳) KK: [ˋdaɪnɪŋ ͵rum]" },
  { word: "garage", meaning: "車庫", category: "places", kk: "[gəˋrɑʒ]", tip: "garage (車庫) KK: [gəˋrɑʒ]" },
  { word: "yard", meaning: "院子", category: "places", kk: "[jɑrd]", tip: "yard (院子) KK: [jɑrd]" },
  { word: "garden", meaning: "花園", category: "places", kk: "[ˋgɑrdṇ]", tip: "garden (花園) KK: [ˋgɑrdṇ]" },
  { word: "supermarket", meaning: "超級市場", category: "places", kk: "[ˋsupɚ͵mɑrkɪt]", tip: "supermarket (超級市場) KK: [ˋsupɚ͵mɑrkɪt]" },
  { word: "hospital", meaning: "醫院", category: "places", kk: "[ˋhɑspɪtḷ]", tip: "hospital (醫院) KK: [ˋhɑspɪtḷ]" },
  { word: "restaurant", meaning: "餐廳", category: "places", kk: "[ˋrɛstərənt]", tip: "restaurant (餐廳) KK: [ˋrɛstərənt]" },
  { word: "post office", meaning: "郵局", category: "places", kk: "[post ˋɔfɪs]", tip: "post office (郵局) KK: [post ˋɔfɪs]" },
  { word: "library", meaning: "圖書館", category: "places", kk: "[ˋlaɪbrɛrɪ]", tip: "library (圖書館) KK: [ˋlaɪbrɛrɪ]" },
  { word: "bakery", meaning: "麵包店", category: "places", kk: "[ˋbekərɪ]", tip: "bakery (麵包店) KK: [ˋbekərɪ]" },
  { word: "bank", meaning: "銀行", category: "places", kk: "[bæŋk]", tip: "bank (銀行) KK: [bæŋk]" },
  { word: "hotel", meaning: "旅館", category: "places", kk: "[hoˋtɛl]", tip: "hotel (旅館) KK: [hoˋtɛl]" },
  { word: "cafe", meaning: "咖啡廳", category: "places", kk: "[kəˋfe]", tip: "cafe (咖啡廳) KK: [kəˋfe]" },
  { word: "theater", meaning: "戲院 / 電影院", category: "places", kk: "[ˋθɪətɚ]", tip: "theater (戲院 / 電影院) KK: [ˋθɪətɚ]" },
  { word: "playground", meaning: "操場 / 遊樂場", category: "places", kk: "[ˋple͵graʊnd]", tip: "playground (操場 / 遊樂場) KK: [ˋple͵graʊnd]" },
  { word: "country", meaning: "鄉下 / 國家", category: "places", kk: "[ˋkʌntrɪ]", tip: "country (鄉下 / 國家) KK: [ˋkʌntrɪ]" },
  { word: "corner", meaning: "轉角 / 角落", category: "places", kk: "[ˋkɔrnɚ]", tip: "corner (轉角 / 角落) KK: [ˋkɔrnɚ]" },
  { word: "ticket counter", meaning: "售票櫃檯", category: "places", kk: "[ˋtɪkɪt ˋkaʊntɚ]", tip: "ticket counter (售票櫃檯) KK: [ˋtɪkɪt ˋkaʊntɚ]" },
  { word: "classmate", meaning: "同學", category: "school", kk: "[ˋklæs͵met]", tip: "classmate (同學) KK: [ˋklæs͵met]" },
  { word: "homework", meaning: "家庭作業", category: "school", kk: "[ˋhom͵wɝk]", tip: "homework (家庭作業) KK: [ˋhom͵wɝk]" },
  { word: "notebook", meaning: "筆記本", category: "school", kk: "[ˋnot͵bʊk]", tip: "notebook (筆記本) KK: [ˋnot͵bʊk]" },
  { word: "pencil", meaning: "鉛筆", category: "school", kk: "[ˋpɛnsḷ]", tip: "pencil (鉛筆) KK: [ˋpɛnsḷ]" },
  { word: "eraser", meaning: "橡皮擦", category: "school", kk: "[ɪˋresɚ]", tip: "eraser (橡皮擦) KK: [ɪˋresɚ]" },
  { word: "ruler", meaning: "尺", category: "school", kk: "[ˋrulɚ]", tip: "ruler (尺) KK: [ˋrulɚ]" },
  { word: "marker", meaning: "彩色筆", category: "school", kk: "[ˋmɑrkɚ]", tip: "marker (彩色筆) KK: [ˋmɑrkɚ]" },
  { word: "pencil case", meaning: "鉛筆盒", category: "school", kk: "[ˋpɛnsḷ kes]", tip: "pencil case (鉛筆盒) KK: [ˋpɛnsḷ kes]" },
  { word: "English", meaning: "英語", category: "school", kk: "[ˋɪŋglɪʃ]", tip: "English (英語) KK: [ˋɪŋglɪʃ]" },
  { word: "math", meaning: "數學", category: "school", kk: "[mæθ]", tip: "math (數學) KK: [mæθ]" },
  { word: "art class", meaning: "美術課", category: "school", kk: "[ɑrt klæs]", tip: "art class (美術課) KK: [ɑrt klæs]" },
  { word: "P.E. class", meaning: "體育課", category: "school", kk: "[͵piˋi klæs]", tip: "P.E. class (體育課) KK: [͵piˋi klæs]" },
  { word: "schedule", meaning: "時刻表 / 課表", category: "school", kk: "[ˋskɛdʒʊl]", tip: "schedule (時刻表 / 課表) KK: [ˋskɛdʒʊl]" },
  { word: "rule", meaning: "規則", category: "school", kk: "[rul]", tip: "rule (規則) KK: [rul]" },
  { word: "test", meaning: "測驗 / 考試", category: "school", kk: "[tɛst]", tip: "test (測驗 / 考試) KK: [tɛst]" },
  { word: "parents", meaning: "父母親", category: "people", kk: "[ˋpɛrənts]", tip: "parents (父母親) KK: [ˋpɛrənts]" },
  { word: "grandparents", meaning: "祖父母", category: "people", kk: "[ˋgrænd͵pɛrənts]", tip: "grandparents (祖父母) KK: [ˋgrænd͵pɛrənts]" },
  { word: "neighbor", meaning: "鄰居", category: "people", kk: "[ˋnebɚ]", tip: "neighbor (鄰居) KK: [ˋnebɚ]" },
  { word: "police officer", meaning: "警察", category: "people", kk: "[pəˋlis ͵ɔfɪsɚ]", tip: "police officer (警察) KK: [pəˋlis ͵ɔfɪsɚ]" },
  { word: "doctor", meaning: "醫生", category: "people", kk: "[ˋdɑktɚ]", tip: "doctor (醫生) KK: [ˋdɑktɚ]" },
  { word: "nurse", meaning: "護理師", category: "people", kk: "[nɝs]", tip: "nurse (護理師) KK: [nɝs]" },
  { word: "driver", meaning: "司機", category: "people", kk: "[ˋdraɪvɚ]", tip: "driver (司機) KK: [ˋdraɪvɚ]" },
  { word: "teacher", meaning: "老師", category: "people", kk: "[ˋtitʃɚ]", tip: "teacher (老師) KK: [ˋtitʃɚ]" },
  { word: "actor", meaning: "演員", category: "people", kk: "[ˋæktɚ]", tip: "actor (演員) KK: [ˋæktɚ]" },
  { word: "superhero", meaning: "超級英雄", category: "people", kk: "[ˋsupɚ͵hɪro]", tip: "superhero (超級英雄) KK: [ˋsupɚ͵hɪro]" },
  { word: "writer", meaning: "作家 / 作者", category: "people", kk: "[ˋraɪtɚ]", tip: "writer (作家 / 作者) KK: [ˋraɪtɚ]" },
  { word: "children", meaning: "小孩們 (child複數)", category: "people", kk: "[ˋtʃɪldrən]", tip: "children (小孩們 (child複數)) KK: [ˋtʃɪldrən]" },
  { word: "college student", meaning: "大學生", category: "people", kk: "[ˋkɑlɪdʒ ˋstudṇt]", tip: "college student (大學生) KK: [ˋkɑlɪdʒ ˋstudṇt]" },
  { word: "scary", meaning: "恐怖的", category: "adjectives", kk: "[ˋskɛrɪ]", tip: "scary (恐怖的) KK: [ˋskɛrɪ]" },
  { word: "funny", meaning: "有趣的 / 好笑的", category: "adjectives", kk: "[ˋfʌnɪ]", tip: "funny (有趣的 / 好笑的) KK: [ˋfʌnɪ]" },
  { word: "thin", meaning: "瘦的 / 薄的", category: "adjectives", kk: "[θɪn]", tip: "thin (瘦的 / 薄的) KK: [θɪn]" },
  { word: "talented", meaning: "有天賦的", category: "adjectives", kk: "[ˋtæləntɪd]", tip: "talented (有天賦的) KK: [ˋtæləntɪd]" },
  { word: "difficult", meaning: "困難的", category: "adjectives", kk: "[ˋdɪfəkḷt]", tip: "difficult (困難的) KK: [ˋdɪfəkḷt]" },
  { word: "friendly", meaning: "友善的", category: "adjectives", kk: "[ˋfrɛndlɪ]", tip: "friendly (友善的) KK: [ˋfrɛndlɪ]" },
  { word: "polite", meaning: "有禮貌的", category: "adjectives", kk: "[pəˋlaɪt]", tip: "polite (有禮貌的) KK: [pəˋlaɪt]" },
  { word: "quiet", meaning: "安靜的", category: "adjectives", kk: "[ˋkwaɪət]", tip: "quiet (安靜的) KK: [ˋkwaɪət]" },
  { word: "loud", meaning: "大聲的", category: "adjectives", kk: "[laʊd]", tip: "loud (大聲的) KK: [laʊd]" },
  { word: "famous", meaning: "著名的", category: "adjectives", kk: "[ˋfeməs]", tip: "famous (著名的) KK: [ˋfeməs]" },
  { word: "afraid", meaning: "害怕的", category: "adjectives", kk: "[əˋfred]", tip: "afraid (害怕的) KK: [əˋfred]" },
  { word: "angry", meaning: "生氣的", category: "adjectives", kk: "[ˋæŋgrɪ]", tip: "angry (生氣的) KK: [ˋæŋgrɪ]" },
  { word: "busy", meaning: "忙碌的", category: "adjectives", kk: "[ˋbɪzɪ]", tip: "busy (忙碌的) KK: [ˋbɪzɪ]" },
  { word: "important", meaning: "重要的", category: "adjectives", kk: "[ɪmˋpɔrtṇt]", tip: "important (重要的) KK: [ɪmˋpɔrtṇt]" },
  { word: "sunny", meaning: "晴朗的", category: "adjectives", kk: "[ˋsʌnɪ]", tip: "sunny (晴朗的) KK: [ˋsʌnɪ]" },
  { word: "rainy", meaning: "下雨的", category: "adjectives", kk: "[ˋrenɪ]", tip: "rainy (下雨的) KK: [ˋrenɪ]" },
  { word: "snowy", meaning: "下雪的", category: "adjectives", kk: "[ˋsnoɪ]", tip: "snowy (下雪的) KK: [ˋsnoɪ]" },
  { word: "windy", meaning: "風大的", category: "adjectives", kk: "[ˋwɪndɪ]", tip: "windy (風大的) KK: [ˋwɪndɪ]" },
  { word: "second", meaning: "秒", category: "time", kk: "[ˋsɛkənd]", tip: "second (秒) KK: [ˋsɛkənd]" },
  { word: "minute", meaning: "分鐘", category: "time", kk: "[ˋmɪnɪt]", tip: "minute (分鐘) KK: [ˋmɪnɪt]" },
  { word: "quarter", meaning: "一刻鐘 (15分)", category: "time", kk: "[ˋkwɔrtɚ]", tip: "quarter (一刻鐘 (15分)) KK: [ˋkwɔrtɚ]" },
  { word: "half past", meaning: "過半小時 (30分)", category: "time", kk: "[hæf pæst]", tip: "half past (過半小時 (30分)) KK: [hæf pæst]" },
  { word: "noon", meaning: "中午", category: "time", kk: "[nun]", tip: "noon (中午) KK: [nun]" },
  { word: "weekend", meaning: "週末", category: "time", kk: "[ˋwik͵ɛnd]", tip: "weekend (週末) KK: [ˋwik͵ɛnd]" },
  { word: "always", meaning: "總是 (100%)", category: "time", kk: "[ˋɔlwez]", tip: "always (總是 (100%)) KK: [ˋɔlwez]" },
  { word: "usually", meaning: "通常 (80%)", category: "time", kk: "[ˋjuʒʊəlɪ]", tip: "usually (通常 (80%)) KK: [ˋjuʒʊəlɪ]" },
  { word: "often", meaning: "經常 (60%)", category: "time", kk: "[ˋɔfən]", tip: "often (經常 (60%)) KK: [ˋɔfən]" },
  { word: "rarely", meaning: "很少 (10%)", category: "time", kk: "[ˋrɛrlɪ]", tip: "rarely (很少 (10%)) KK: [ˋrɛrlɪ]" },
  { word: "never", meaning: "從未 (0%)", category: "time", kk: "[ˋnɛvɚ]", tip: "never (從未 (0%)) KK: [ˋnɛvɚ]" },
  { word: "on time", meaning: "準時", category: "time", kk: "[ɑn taɪm]", tip: "on time (準時) KK: [ɑn taɪm]" },
  { word: "January", meaning: "一月", category: "time", kk: "[ˋdʒænjʊ͵ɛrɪ]", tip: "January (一月) KK: [ˋdʒænjʊ͵ɛrɪ]" },
  { word: "winter", meaning: "冬天", category: "time", kk: "[ˋwɪntɚ]", tip: "winter (冬天) KK: [ˋwɪntɚ]" },
  { word: "Saturday", meaning: "星期六", category: "time", kk: "[ˋsætɚde]", tip: "Saturday (星期六) KK: [ˋsætɚde]" },
  { word: "Sunday", meaning: "星期日", category: "time", kk: "[ˋsʌnde]", tip: "Sunday (星期日) KK: [ˋsʌnde]" },
  { word: "between", meaning: "在…兩者之間", category: "position", kk: "[bɪˋtwin]", tip: "between (在…兩者之間) KK: [bɪˋtwin]" },
  { word: "next to", meaning: "緊鄰 / 在…旁邊", category: "position", kk: "[nɛkst tu]", tip: "next to (緊鄰 / 在…旁邊) KK: [nɛkst tu]" },
  { word: "beside", meaning: "在…旁邊", category: "position", kk: "[bɪˋsaɪd]", tip: "beside (在…旁邊) KK: [bɪˋsaɪd]" },
  { word: "behind", meaning: "在…後面", category: "position", kk: "[bɪˋhaɪnd]", tip: "behind (在…後面) KK: [bɪˋhaɪnd]" },
  { word: "in front of", meaning: "在…前面", category: "position", kk: "[ɪn frʌnt əv]", tip: "in front of (在…前面) KK: [ɪn frʌnt əv]" },
  { word: "across from", meaning: "在…對面", category: "position", kk: "[əˋkrɔs frɑm]", tip: "across from (在…對面) KK: [əˋkrɔs frɑm]" },
  { word: "near", meaning: "在…附近", category: "position", kk: "[nɪr]", tip: "near (在…附近) KK: [nɪr]" },
  { word: "under", meaning: "在…下面", category: "position", kk: "[ˋʌndɚ]", tip: "under (在…下面) KK: [ˋʌndɚ]" },
  { word: "upstairs", meaning: "在樓上", category: "position", kk: "[ʌpˋstɛrz]", tip: "upstairs (在樓上) KK: [ʌpˋstɛrz]" },
  { word: "outside", meaning: "在外面", category: "position", kk: "[ˋaʊt͵saɪd]", tip: "outside (在外面) KK: [ˋaʊt͵saɪd]" },
  { word: "inside", meaning: "在裡面", category: "position", kk: "[ɪnˋsaɪd]", tip: "inside (在裡面) KK: [ɪnˋsaɪd]" },
  { word: "for sale", meaning: "出售中 / 待售", category: "position", kk: "[fɔr sel]", tip: "for sale (出售中 / 待售) KK: [fɔr sel]" }
];

// 單字動態生成引擎 (真隨機題型 + 100% 同類別干擾項保護)
window.buildDynamicVocabQuiz = function(count, stageTitle) {
  const pool = Array.isArray(window.bLevelVocabMasterPool) && window.bLevelVocabMasterPool.length > 0 
    ? window.bLevelVocabMasterPool 
    : [];
  
  const poolShuffled = localShuffle(pool);
  const selectedTargets = poolShuffled.slice(0, Math.min(count, poolShuffled.length));

  return selectedTargets.map(function(target) {
    let sameCategoryPool = pool.filter(item => item.category === target.category && item.word !== target.word);
    if (sameCategoryPool.length < 3) {
      sameCategoryPool = pool.filter(item => item.word !== target.word);
    }
    const distractors = localShuffle(sameCategoryPool).slice(0, 3);
    const combinedOptions = localShuffle([target].concat(distractors));
    const correctIdx = combinedOptions.findIndex(item => item.word === target.word);

    const isMeaningQuestion = Math.random() > 0.5;

    if (isMeaningQuestion) {
      return {
        qId: generateQuestionHash("vocab_meaning_" + target.word),
        module: "vocab",
        isMeaningQuestion: true,
        part: stageTitle,
        prompt: `📖 請問單字【 ${target.word} 】${target.kk} 的中文意思是？`,
        word: target.word,
        meaning: target.meaning,
        options: combinedOptions.map(item => item.meaning),
        wordsList: combinedOptions.map(item => item.word),
        meanings: combinedOptions.map(item => item.meaning),
        kkList: combinedOptions.map(item => item.kk),
        ans: correctIdx,
        audioText: target.word,
        tip: `💡 【${target.word}】${target.kk} 中文為：${target.meaning}`
      };
    } else {
      return {
        qId: generateQuestionHash("vocab_audio_" + target.word),
        module: "vocab",
        isMeaningQuestion: false,
        part: stageTitle,
        prompt: "🎧 請聽發音，選出正確的單字：",
        word: target.word,
        meaning: target.meaning,
        options: combinedOptions.map(item => item.word),
        wordsList: combinedOptions.map(item => item.word),
        meanings: combinedOptions.map(item => item.meaning),
        kkList: combinedOptions.map(item => item.kk),
        ans: correctIdx,
        audioText: target.word,
        tip: `💡 【${target.word}】${target.kk} 中文為：${target.meaning}`
      };
    }
  });
};

window.rawVocabBLevel = window.buildDynamicVocabQuiz(50, "⭐ B級全範圍綜合測驗 (50題)");
