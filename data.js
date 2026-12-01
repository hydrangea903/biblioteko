const COUNTRIES = [
  { id: "france", name: "フランス", en: "FRANCE" },
  { id: "uk", name: "イギリス", en: "UNITED KINGDOM" },
  { id: "us", name: "アメリカ", en: "UNITED STATES" },
  { id: "germany", name: "ドイツ", en: "GERMANY" },
  { id: "russia", name: "ロシア", en: "RUSSIA" }
];

const AUTHORS = [
  {
    id: "maupassant",
    countryId: "france",
    name: "モーパッサン",
    origName: "Guy de Maupassant",
    lifespan: "1850–1893"
  },
  {
    id: "poe",
    countryId: "us",
    name: "エドガー・アラン・ポー",
    origName: "Edgar Allan Poe",
    lifespan: "1809–1849"
  },
  {
    id: "wilde",
    countryId: "uk",
    name: "オスカー・ワイルド",
    origName: "Oscar Wilde",
    lifespan: "1854–1900"
  }
];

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
