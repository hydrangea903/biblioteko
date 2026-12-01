const COUNTRIES = [
  { id: "france", name: "フランス", en: "FRANCE" },
  { id: "england", name: "イギリス", en: "ENGLAND" },
  { id: "usa", name: "アメリカ", en: "UNITED STATES" },
  { id: "russia", name: "ロシア", en: "RUSSIA" },
  { id: "germany", name: "ドイツ", en: "GERMANY" }
];

const AUTHORS = [
  {
    id: "maupassant",
    name: "ギ・ド・モーパッサン",
    origName: "Guy de Maupassant",
    countryId: "france",
    lifespan: "1850–1893"
  },
  {
    id: "poe",
    name: "エドガー・アラン・ポー",
    origName: "Edgar Allan Poe",
    countryId: "usa",
    lifespan: "1809–1849"
  }
];

/*
  本文の書き方ルール：
  - ルビ：｜漢字《かんじ》
  - 章見出し（目次に自動登録）：行頭に ## 見出しテキスト
  - 段落区切り：改行（\n）
*/
const WORKS = [
  {
    id: "necklace",
    title: "｜首飾《くびかざり》",
    originalTitle: "La Parure",
    authorId: "maupassant",
    countryId: "france",
    addedAt: "2026-05-01",
    modes: {
      jp: "./texts/necklace_jp.txt",
      orig: "./texts/necklace_fr.txt",
      bilingual: "./texts/necklace_bi.txt"
    }
  }
];
,
  {
    id: "poe-the-raven",
    title: "大鴉",
    originalTitle: "The Raven",
    authorId: "poe",
    countryId: "usa",
    addedAt: "2026-11-28",
    body: `## 第一連
｜陰鬱《いんうつ》な｜真夜中《まよなか》の｜頃《ころ》、｜疲《つか》れ果てて｜弱《よわ》りきったまま、｜古《ふる》びた｜秘伝書《ひでんしょ》の｜上《うえ》に｜思《おも》いを｜巡《めぐ》らせていたとき、
｜忘却《ぼうきゃく》の｜眠《ねむ》りに｜落《お》ちかけていると、｜唐突《とうとつ》に｜戸口《とぐち》を｜叩《たた》く｜音《おと》がした、｜軽《かる》く｜誰《だれ》かが｜打《う》つような、｜扉《とびら》を｜叩《たた》く｜音《おと》がした。
「｜客《きゃく》だろう」と｜呟《つぶや》いた、「｜部屋《へや》の｜扉《とびら》を｜叩《たた》いている――ただそれだけのことさ、｜他《ほか》には｜何《なに》もない」`
  }
];
