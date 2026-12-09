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
  },
  {
    id: "villiers",
    countryId: "france",
    name: "ヴィリエ・ド・リラダン",
    origName: "Auguste Villiers de l'Isle-Adam",
    lifespan: "1838–1889"
  },
  {
    id: "barbey",
    countryId: "france",
    name: "バルベー・ドールヴィイ",
    origName: "Jules-Amédée Barbey d'Aurevilly",
    lifespan: "1808–1889"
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
    image: "./assets/necklace-vial.jpg",
    imageAlt: "古楽譜の上に置かれた、深紅の液体の入った銀の小瓶ペンダント",
    modes: {
      jp: "./texts/necklace_jp.txt",
      orig: "./texts/necklace_fr.txt"
    }
  },
    {
    id: "the_raven",
    title: "｜大鴉《おおがらす》",
    originalTitle: "The Raven",
    authorId: "poe",
    countryId: "us",
    addedAt: "2026-12-02",
    image: "./assets/piano-rose.jpg",
    imageAlt: "暗いピアノの鍵盤の上に置かれた深紅の薔薇と花びら",
    modes: {
      jp: "./texts/the_raven_jp.txt",
      orig: "./texts/the_raven_en.txt"
    }
  },
  {
    id: "contes_cruels",
    title: "｜残酷物語《ざんこくものがたり》",
    originalTitle: "Contes cruels",
    authorId: "villiers",
    countryId: "france",
    addedAt: "2026-12-02",
    image: "./assets/gate-roses.jpg",
    imageAlt: "古い石壁の前にある錬鉄の門に絡む深紅の薔薇",
    modes: {
      jp: "./texts/contes_cruels_jp.txt",
      orig: "./texts/contes_cruels_fr.txt"
    }
  },
  {
    id: "les_diaboliques",
    title: "｜悪魔《あくま》のような｜女《おんな》たち",
    originalTitle: "Les Diaboliques",
    authorId: "barbey",
    countryId: "france",
    addedAt: "2026-12-08",
    modes: {
      jp: "./texts/les_diaboliques_jp.txt",
      orig: "./texts/les_diaboliques_fr.txt"
    }
  },
  {
    id: "happy_prince",
    title: "｜幸福《こうふく》な｜王子《おうじ》",
    originalTitle: "The Happy Prince, and Other Tales",
    authorId: "wilde",
    countryId: "uk",
    addedAt: "2026-12-09",
    modes: {
      jp: "./texts/happy_prince_jp.txt",
      orig: "./texts/happy_prince_en.txt"
    }
  },
  {
    id: "pomegranates",
    title: "ざくろの｜家《いえ》",
    originalTitle: "A House of Pomegranates",
    authorId: "wilde",
    countryId: "uk",
    addedAt: "2026-12-09",
    modes: {
      jp: "./texts/pomegranates_jp.txt",
      orig: "./texts/pomegranates_en.txt"
    }
  },
  {
    id: "maison_tellier",
    title: "メゾン・テリエ",
    originalTitle: "La Maison Tellier",
    authorId: "maupassant",
    countryId: "france",
    addedAt: "2026-12-09",
    modes: {
      jp: "./texts/maison_tellier_jp.txt",
      orig: "./texts/maison_tellier_fr.txt"
    }
  },
  {
    id: "poe_tales",
    title: "ポー｜短編精選《たんぺんせいせん》",
    originalTitle: "Selected Tales",
    authorId: "poe",
    countryId: "us",
    addedAt: "2026-12-09",
    modes: {
      jp: "./texts/poe_tales_jp.txt",
      orig: "./texts/poe_tales_en.txt"
    }
  },
];
