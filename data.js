const COUNTRIES = [
  { id: "france", name: "フランス", en: "FRANCE" },
  { id: "uk", name: "イギリス", en: "UNITED KINGDOM" },
  { id: "us", name: "アメリカ", en: "UNITED STATES" },
  { id: "germany", name: "ドイツ", en: "GERMANY" },
  { id: "russia", name: "ロシア", en: "RUSSIA" },
  { id: "italy", name: "イタリア", en: "ITALY" },
  { id: "austria", name: "オーストリア", en: "AUSTRIA" }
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
  },
  {
    id: "huysmans",
    countryId: "france",
    name: "ユイスマンス",
    origName: "Joris-Karl Huysmans",
    lifespan: "1848–1907"
  },
  {
    id: "dannunzio",
    countryId: "italy",
    name: "ダンヌンツィオ",
    origName: "Gabriele D'Annunzio",
    lifespan: "1863–1938"
  },
  {
    id: "baudelaire",
    countryId: "france",
    name: "ボードレール",
    origName: "Charles Baudelaire",
    lifespan: "1821–1867"
  },
  {
    id: "rimbaud",
    countryId: "france",
    name: "ランボー",
    origName: "Arthur Rimbaud",
    lifespan: "1854–1891"
  },
  {
    id: "masoch",
    countryId: "austria",
    name: "ザッハー＝マゾッホ",
    origName: "Leopold von Sacher-Masoch",
    lifespan: "1836–1895"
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
    year: 1884,
    tags: ["短編", "風刺", "運命"],
    chars: 16026,
    image: "./assets/necklace-vial.jpg",
    imageAlt: "古楽譜の上に置かれた、深紅の液体の入った銀の小瓶ペンダント",
    modes: {
      jp: "./texts/necklace_jp.txt",
      orig: "./texts/necklace_fr.txt"
    }
  },
    {
    id: "raven_poems",
    title: "｜大鴉《おおがらす》とその他の詩",
    originalTitle: "The Raven and Other Poems",
    authorId: "poe",
    countryId: "us",
    addedAt: "2026-12-09",
    year: 1845,
    tags: ["詩", "怪奇", "喪失"],
    chars: 44695,
    modes: {
      jp: "./texts/raven_poems_jp.txt",
      orig: "./texts/raven_poems_en.txt"
    }
  },
  {
    id: "contes_cruels",
    title: "｜残酷物語《ざんこくものがたり》",
    originalTitle: "Contes cruels",
    authorId: "villiers",
    countryId: "france",
    addedAt: "2026-12-02",
    year: 1883,
    tags: ["短編", "残酷", "幻想", "風刺"],
    chars: 195513,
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
    year: 1874,
    tags: ["短編", "犯罪", "愛", "復讐"],
    chars: 244489,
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
    year: 1888,
    tags: ["童話", "愛", "献身"],
    chars: 37834,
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
    year: 1891,
    tags: ["童話", "美", "運命"],
    chars: 66705,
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
    year: 1881,
    tags: ["短編", "人間模様", "風刺"],
    chars: 108363,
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
    year: 1845,
    yearLabel: "1841–1849",
    tags: ["短編", "怪奇", "探偵", "恐怖"],
    chars: 68716,
    modes: {
      jp: "./texts/poe_tales_jp.txt",
      orig: "./texts/poe_tales_en.txt"
    }
  },
  {
    id: "nouveaux_contes",
    title: "｜新残酷物語《しんざんこくものがたり》とプロポ・ドードラ",
    originalTitle: "Nouveaux contes cruels et Propos d'au-delà",
    authorId: "villiers",
    countryId: "france",
    addedAt: "2026-12-09",
    year: 1888,
    tags: ["短編", "残酷", "幻想", "風刺"],
    chars: 106424,
    modes: {
      jp: "./texts/nouveaux_contes_jp.txt",
      orig: "./texts/nouveaux_contes_fr.txt"
    }
  },
  {
    id: "tribulat_bonhomet",
    title: "トリビュラ・ボノメ",
    originalTitle: "Tribulat Bonhomet",
    authorId: "villiers",
    countryId: "france",
    addedAt: "2026-12-09",
    year: 1887,
    tags: ["短編", "中編", "風刺", "幻想"],
    chars: 85843,
    modes: {
      jp: "./texts/tribulat_bonhomet_jp.txt",
      orig: "./texts/tribulat_bonhomet_fr.txt"
    }
  },
  {
    id: "ensorcelee",
    title: "｜呪われた人《のろわれたひと》",
    originalTitle: "L'Ensorcelée",
    authorId: "barbey",
    countryId: "france",
    addedAt: "2026-12-09",
    year: 1854,
    tags: ["長編", "歴史", "怪奇"],
    chars: 176255,
    modes: {
      jp: "./texts/ensorcelee_jp.txt",
      orig: "./texts/ensorcelee_fr.txt"
    }
  },
  {
    id: "eve_future",
    title: "｜未来のイヴ《みらいのイヴ》",
    originalTitle: "L'Ève future",
    authorId: "villiers",
    countryId: "france",
    addedAt: "2026-12-09",
    year: 1886,
    tags: ["長編", "SF", "幻想"],
    chars: 230360,
    modes: {
      jp: "./texts/eve_future_jp.txt",
      orig: "./texts/eve_future_fr.txt"
    }
  },
  {
    id: "poe_tales3",
    title: "ポー短編精選　第三集",
    originalTitle: "Selected Tales of Edgar Allan Poe, Vol. 3",
    authorId: "poe",
    countryId: "us",
    addedAt: "2026-12-10",
    year: 1842,
    yearLabel: "1833–44年",
    tags: ["短編集"],
    chars: 101199,
    modes: {
      jp: "./texts/poe_tales3_jp.txt",
      orig: "./texts/poe_tales3_en.txt"
    }
  },
  {
    id: "poe_tales4",
    title: "ポー短編精選　第四集",
    originalTitle: "Selected Tales of Edgar Allan Poe, Vol. 4",
    authorId: "poe",
    countryId: "us",
    addedAt: "2026-12-10",
    year: 1840,
    yearLabel: "1832–49年",
    tags: ["短編集"],
    chars: 59360,
    modes: {
      jp: "./texts/poe_tales4_jp.txt",
      orig: "./texts/poe_tales4_en.txt"
    }
  },
  {
    id: "pym",
    title: "アーサー・ゴードン・ピムの物語",
    originalTitle: "The Narrative of Arthur Gordon Pym of Nantucket",
    authorId: "poe",
    countryId: "us",
    addedAt: "2026-12-10",
    year: 1838,
    tags: ["長編"],
    chars: 150560,
    modes: {
      jp: "./texts/pym_jp.txt",
      orig: "./texts/pym_en.txt"
    }
  },
  {
    id: "eureka",
    title: "ユリイカ",
    originalTitle: "Eureka: A Prose Poem",
    authorId: "poe",
    countryId: "us",
    addedAt: "2026-12-10",
    year: 1848,
    tags: ["散文詩"],
    chars: 93240,
    modes: {
      jp: "./texts/eureka_jp.txt",
      orig: "./texts/eureka_en.txt"
    }
  },
  {
    id: "poe_poems2",
    title: "ポー詩集　補遺",
    originalTitle: "Poems of Edgar Allan Poe, Supplement",
    authorId: "poe",
    countryId: "us",
    addedAt: "2026-12-10",
    year: 1849,
    yearLabel: "1846–49年",
    tags: ["詩"],
    chars: 7915,
    modes: {
      jp: "./texts/poe_poems2_jp.txt",
      orig: "./texts/poe_poems2_en.txt"
    }
  },
  {
    id: "rodman",
    title: "ジョン・ロッドマン日誌",
    originalTitle: "The Journal of Julius Rodman",
    authorId: "poe",
    countryId: "us",
    addedAt: "2026-12-10",
    year: 1840,
    yearLabel: "未完",
    tags: ["長編"],
    chars: 60874,
    modes: {
      jp: "./texts/rodman_jp.txt",
      orig: "./texts/rodman_en.txt"
    }
  },
  {
    id: "une_vie",
    title: "女の一生",
    originalTitle: "Une vie",
    authorId: "maupassant",
    countryId: "france",
    addedAt: "2026-12-10",
    year: 1883,
    tags: ["長編"],
    chars: 168840,
    modes: {
      jp: "./texts/une_vie_jp.txt",
      orig: "./texts/une_vie_fr.txt"
    }
  },
  {
    id: "boule_de_suif",
    title: "脂肪の塊",
    originalTitle: "Boule de suif",
    authorId: "maupassant",
    countryId: "france",
    addedAt: "2026-12-10",
    year: 1880,
    tags: ["短編集"],
    chars: 89323,
    modes: {
      jp: "./texts/boule_de_suif_jp.txt",
      orig: "./texts/boule_de_suif_fr.txt"
    }
  },
  {
    id: "clair_de_lune",
    title: "月光",
    originalTitle: "Clair de lune",
    authorId: "maupassant",
    countryId: "france",
    addedAt: "2026-12-10",
    year: 1884,
    tags: ["短編集"],
    chars: 96046,
    modes: {
      jp: "./texts/clair_de_lune_jp.txt",
      orig: "./texts/clair_de_lune_fr.txt"
    }
  },
  {
    id: "miss_harriet",
    title: "ミス・ハリエット",
    originalTitle: "Miss Harriet",
    authorId: "maupassant",
    countryId: "france",
    addedAt: "2026-12-10",
    year: 1884,
    tags: ["短編集"],
    chars: 119018,
    modes: {
      jp: "./texts/miss_harriet_jp.txt",
      orig: "./texts/miss_harriet_fr.txt"
    }
  },
  {
    id: "mont_oriol",
    title: "モントリオル",
    originalTitle: "Mont-Oriol",
    authorId: "maupassant",
    countryId: "france",
    addedAt: "2026-12-10",
    year: 1887,
    tags: ["長編"],
    chars: 191658,
    modes: {
      jp: "./texts/mont_oriol_jp.txt",
      orig: "./texts/mont_oriol_fr.txt"
    }
  },
  {
    id: "le_horla",
    title: "オルラ",
    originalTitle: "Le Horla",
    authorId: "maupassant",
    countryId: "france",
    addedAt: "2026-12-10",
    year: 1887,
    tags: ["短編集"],
    chars: 98652,
    modes: {
      jp: "./texts/le_horla_jp.txt",
      orig: "./texts/le_horla_fr.txt"
    }
  },
  {
    id: "pierre_et_jean",
    title: "ピエールとジャン",
    originalTitle: "Pierre et Jean",
    authorId: "maupassant",
    countryId: "france",
    addedAt: "2026-12-10",
    year: 1888,
    tags: ["長編"],
    chars: 111363,
    modes: {
      jp: "./texts/pierre_et_jean_jp.txt",
      orig: "./texts/pierre_et_jean_fr.txt"
    }
  },
  {
    id: "fort_comme_la_mort",
    title: "死のように強く",
    originalTitle: "Fort comme la mort",
    authorId: "maupassant",
    countryId: "france",
    addedAt: "2026-12-10",
    year: 1889,
    tags: ["長編"],
    chars: 164436,
    modes: {
      jp: "./texts/fort_comme_la_mort_jp.txt",
      orig: "./texts/fort_comme_la_mort_fr.txt"
    }
  },
  {
    id: "notre_coeur",
    title: "われらの心",
    originalTitle: "Notre cœur",
    authorId: "maupassant",
    countryId: "france",
    addedAt: "2026-12-10",
    year: 1890,
    tags: ["長編"],
    chars: 136078,
    modes: {
      jp: "./texts/notre_coeur_jp.txt",
      orig: "./texts/notre_coeur_fr.txt"
    }
  },
  {
    id: "yvette",
    title: "イヴェット",
    originalTitle: "Yvette",
    authorId: "maupassant",
    countryId: "france",
    addedAt: "2026-12-10",
    year: 1884,
    tags: ["短編集"],
    chars: 95899,
    modes: {
      jp: "./texts/yvette_jp.txt",
      orig: "./texts/yvette_fr.txt"
    }
  },
  {
    id: "poe_tales5",
    title: "ポー短編精選　第五集",
    originalTitle: "Selected Tales V",
    authorId: "poe",
    countryId: "us",
    addedAt: "2026-12-10",
    year: 1835,
    yearLabel: "1832–45年",
    tags: ["短編集"],
    chars: 61496,
    modes: {
      jp: "./texts/poe_tales5_jp.txt",
      orig: "./texts/poe_tales5_en.txt"
    }
  },
  {
    id: "poe_tales6",
    title: "ポー短編精選　第六集",
    originalTitle: "Selected Tales VI",
    authorId: "poe",
    countryId: "us",
    addedAt: "2026-12-10",
    year: 1835,
    yearLabel: "1835–49年",
    tags: ["短編集"],
    chars: 104734,
    modes: {
      jp: "./texts/poe_tales6_jp.txt",
      orig: "./texts/poe_tales6_en.txt"
    }
  },
  {
    id: "poe_essays",
    title: "ポー評論集",
    originalTitle: "Essays",
    authorId: "poe",
    countryId: "us",
    addedAt: "2026-12-10",
    year: 1850,
    yearLabel: "1846–50年",
    tags: ["評論"],
    chars: 62718,
    modes: {
      jp: "./texts/poe_essays_jp.txt",
      orig: "./texts/poe_essays_en.txt"
    }
  },
  {
    id: "la_revolte",
    title: "反逆",
    originalTitle: "La Révolte",
    authorId: "villiers",
    countryId: "france",
    addedAt: "2026-12-10",
    year: 1870,
    tags: ["戯曲"],
    chars: 27737,
    modes: {
      jp: "./texts/la_revolte_jp.txt",
      orig: "./texts/la_revolte_fr.txt"
    }
  },
  {
    id: "nouveau_monde",
    title: "新世界",
    originalTitle: "Le Nouveau-Monde",
    authorId: "villiers",
    countryId: "france",
    addedAt: "2026-12-10",
    year: 1880,
    tags: ["戯曲"],
    chars: 97879,
    modes: {
      jp: "./texts/nouveau_monde_jp.txt",
      orig: "./texts/nouveau_monde_fr.txt"
    }
  },
  {
    id: "chez_les_passants",
    title: "シェ・レ・パッサン",
    originalTitle: "Chez les passants",
    authorId: "villiers",
    countryId: "france",
    addedAt: "2026-12-10",
    year: 1890,
    tags: ["評論"],
    chars: 103181,
    modes: {
      jp: "./texts/chez_les_passants_jp.txt",
      orig: "./texts/chez_les_passants_fr.txt"
    }
  },
  {
    id: "premieres_poesies",
    title: "初期詩集",
    originalTitle: "Premières Poésies",
    authorId: "villiers",
    countryId: "france",
    addedAt: "2026-12-10",
    year: 1859,
    yearLabel: "1856–58年作",
    tags: ["詩"],
    chars: 48472,
    modes: {
      jp: "./texts/premieres_poesies_jp.txt",
      orig: "./texts/premieres_poesies_fr.txt"
    }
  },
  {
    id: "musee_antiques",
    title: "骨董博物館",
    originalTitle: "Le Musée des antiques",
    authorId: "barbey",
    countryId: "france",
    addedAt: "2026-12-10",
    year: 1884,
    tags: ["評論"],
    chars: 28286,
    modes: {
      jp: "./texts/musee_antiques_jp.txt",
      orig: "./texts/musee_antiques_fr.txt"
    }
  },
  {
    id: "a_rebours",
    title: "さかしま",
    originalTitle: "À rebours",
    authorId: "huysmans",
    countryId: "france",
    addedAt: "2026-12-10",
    year: 1884,
    tags: ["長編"],
    chars: 160170,
    modes: { jp: "texts/a_rebours_jp.txt", orig: "texts/a_rebours_fr.txt" }
  },
  {
    id: "la_bas",
    title: "彼方",
    originalTitle: "Là-bas",
    authorId: "huysmans",
    countryId: "france",
    addedAt: "2026-12-10",
    year: 1891,
    tags: ["長編"],
    chars: 210579,
    modes: { jp: "texts/la_bas_jp.txt", orig: "texts/la_bas_fr.txt" }
  },
  {
    id: "la_cathedrale",
    title: "大聖堂",
    originalTitle: "La Cathédrale",
    authorId: "huysmans",
    countryId: "france",
    addedAt: "2026-12-10",
    year: 1898,
    tags: ["長編"],
    chars: 291385,
    modes: { jp: "texts/la_cathedrale_jp.txt", orig: "texts/la_cathedrale_fr.txt" }
  },
  {
    id: "soeurs_vatard",
    title: "ヴァタール姉妹",
    originalTitle: "Les Sœurs Vatard",
    authorId: "huysmans",
    countryId: "france",
    addedAt: "2026-12-10",
    year: 1879,
    tags: ["長編"],
    chars: 142805,
    modes: { jp: "texts/soeurs_vatard_jp.txt", orig: "texts/soeurs_vatard_fr.txt" }
  },
  {
    id: "en_menage",
    title: "夫婦",
    originalTitle: "En ménage",
    authorId: "huysmans",
    countryId: "france",
    addedAt: "2026-12-10",
    year: 1881,
    tags: ["長編"],
    chars: 183119,
    modes: { jp: "texts/en_menage_jp.txt", orig: "texts/en_menage_fr.txt" }
  },
  {
    id: "en_rade",
    title: "停泊地",
    originalTitle: "En rade",
    authorId: "huysmans",
    countryId: "france",
    addedAt: "2026-12-10",
    year: 1887,
    tags: ["長編"],
    chars: 111814,
    modes: { jp: "texts/en_rade_jp.txt", orig: "texts/en_rade_fr.txt" }
  },
  {
    id: "drageoir",
    title: "香料箱",
    originalTitle: "Le Drageoir aux épices",
    authorId: "huysmans",
    countryId: "france",
    addedAt: "2026-12-10",
    year: 1874,
    tags: ["散文詩"],
    chars: 44562,
    modes: { jp: "texts/drageoir_jp.txt", orig: "texts/drageoir_fr.txt" }
  },
  {
    id: "croquis_parisiens",
    title: "パリの素描",
    originalTitle: "Croquis parisiens",
    authorId: "huysmans",
    countryId: "france",
    addedAt: "2026-12-10",
    year: 1880,
    tags: ["素描"],
    chars: 52625,
    modes: { jp: "texts/croquis_parisiens_jp.txt", orig: "texts/croquis_parisiens_fr.txt" }
  },
  {
    id: "a_vau_leau",
    title: "漂流",
    originalTitle: "À vau-l'eau",
    authorId: "huysmans",
    countryId: "france",
    addedAt: "2026-12-10",
    year: 1882,
    tags: ["中編"],
    chars: 34182,
    modes: { jp: "texts/a_vau_leau_jp.txt", orig: "texts/a_vau_leau_fr.txt" },
  },
  {
    id: "un_dilemme",
    title: "ジレンマ",
    originalTitle: "Un dilemme",
    authorId: "huysmans",
    countryId: "france",
    addedAt: "2026-12-10",
    year: 1887,
    tags: ["中編"],
    chars: 40373,
    modes: { jp: "texts/un_dilemme_jp.txt", orig: "texts/un_dilemme_fr.txt" },
  },
  {
    id: "certains",
    title: "ある人々",
    originalTitle: "Certains",
    authorId: "huysmans",
    countryId: "france",
    addedAt: "2026-12-10",
    year: 1889,
    tags: ["評論"],
    chars: 73590,
    modes: { jp: "texts/certains_jp.txt", orig: "texts/certains_fr.txt" },
  },
  {
    id: "sainte_lydwine",
    title: "聖リドヴィナ",
    originalTitle: "Sainte Lydwine de Schiedam",
    authorId: "huysmans",
    countryId: "france",
    addedAt: "2026-12-10",
    year: 1901,
    tags: ["聖人伝"],
    chars: 185165,
    modes: { jp: "texts/sainte_lydwine_jp.txt", orig: "texts/sainte_lydwine_fr.txt" },
  },
  {
    id: "en_route",
    title: "帰途",
    originalTitle: "En route",
    authorId: "huysmans",
    countryId: "france",
    addedAt: "2026-12-10",
    year: 1895,
    tags: ["長編"],
    chars: 271714,
    modes: { jp: "texts/en_route_jp.txt", orig: "texts/en_route_fr.txt" },
  },
  {
    id: "foules_lourdes",
    title: "ルルドの群衆",
    originalTitle: "Les Foules de Lourdes",
    authorId: "huysmans",
    countryId: "france",
    addedAt: "2026-12-10",
    year: 1906,
    tags: ["紀行"],
    chars: 141961,
    modes: { jp: "texts/foules_lourdes_jp.txt", orig: "texts/foules_lourdes_fr.txt" },
  },
  {
    id: "la_bievre",
    title: "ビエーヴル川とサン＝セヴラン",
    originalTitle: "La Bièvre et Saint-Séverin",
    authorId: "huysmans",
    countryId: "france",
    addedAt: "2026-12-10",
    year: 1898,
    tags: ["素描"],
    chars: 53293,
    modes: { jp: "texts/la_bievre_jp.txt", orig: "texts/la_bievre_fr.txt" },
  },
  {
    id: "vieilles_actrices",
    title: "老女優たち",
    originalTitle: "Les vieilles actrices",
    authorId: "barbey",
    countryId: "france",
    addedAt: "2026-12-11",
    year: 1884,
    tags: ["評論"],
    chars: 14214,
    modes: { jp: "texts/vieilles_actrices_jp.txt", orig: "texts/vieilles_actrices_fr.txt" },
  },
  {
    id: "il_piacere",
    title: "快楽",
    originalTitle: "Il piacere",
    authorId: "dannunzio",
    countryId: "italy",
    addedAt: "2026-12-11",
    year: 1889,
    tags: ["長編"],
    chars: 256928,
    modes: { jp: "texts/il_piacere_jp.txt", orig: "texts/il_piacere_it.txt" },
  },
  {
    id: "giovanni_episcopo",
    title: "ジョヴァンニ・エピスコポ",
    originalTitle: "Giovanni Episcopo",
    authorId: "dannunzio",
    countryId: "italy",
    addedAt: "2026-12-11",
    year: 1891,
    tags: ["中編"],
    chars: 51583,
    modes: { jp: "texts/giovanni_episcopo_jp.txt", orig: "texts/giovanni_episcopo_it.txt" },
  },
  {
    id: "libro_vergini",
    title: "処女の書",
    originalTitle: "Il libro delle vergini",
    authorId: "dannunzio",
    countryId: "italy",
    addedAt: "2026-12-11",
    year: 1884,
    tags: ["短編集"],
    chars: 70945,
    modes: { jp: "texts/libro_vergini_jp.txt", orig: "texts/libro_vergini_it.txt" },
  },
  {
    id: "san_pantaleone",
    title: "サン・パンタレオーネ",
    originalTitle: "San Pantaleone",
    authorId: "dannunzio",
    countryId: "italy",
    addedAt: "2026-12-11",
    year: 1886,
    tags: ["短編集"],
    chars: 162822,
    modes: { jp: "texts/san_pantaleone_jp.txt", orig: "texts/san_pantaleone_it.txt" },
  },
  {
    id: "figlia_iorio",
    title: "ヨーリオの娘",
    originalTitle: "La figlia di Iorio",
    authorId: "dannunzio",
    countryId: "italy",
    addedAt: "2026-12-11",
    year: 1904,
    tags: ["戯曲"],
    chars: 53735,
    modes: { jp: "texts/figlia_iorio_jp.txt", orig: "texts/figlia_iorio_it.txt" },
  },
  {
    id: "elegie_romane",
    title: "ローマ悲歌",
    originalTitle: "Elegie romane",
    authorId: "dannunzio",
    countryId: "italy",
    addedAt: "2026-12-11",
    year: 1892,
    tags: ["詩"],
    chars: 18029,
    modes: { jp: "texts/elegie_romane_jp.txt", orig: "texts/elegie_romane_it.txt" },
  },
  {
    id: "poema_paradisiaco",
    title: "楽園の詩",
    originalTitle: "Poema paradisiaco",
    authorId: "dannunzio",
    countryId: "italy",
    addedAt: "2026-12-11",
    year: 1893,
    tags: ["詩"],
    chars: 39461,
    modes: { jp: "texts/poema_paradisiaco_jp.txt", orig: "texts/poema_paradisiaco_it.txt" },
  },
  {
    id: "maia",
    title: "マイア",
    originalTitle: "Maia",
    authorId: "dannunzio",
    countryId: "italy",
    addedAt: "2026-12-11",
    year: 1903,
    tags: ["詩"],
    chars: 99068,
    modes: { jp: "texts/maia_jp.txt", orig: "texts/maia_it.txt" },
  },
  {
    id: "alcyone",
    title: "アルキオーネ",
    originalTitle: "Alcyone",
    authorId: "dannunzio",
    countryId: "italy",
    addedAt: "2026-12-11",
    year: 1903,
    tags: ["詩"],
    chars: 80177,
    modes: { jp: "texts/alcyone_jp.txt", orig: "texts/alcyone_it.txt" },
  },
  {
    id: "marthe",
    title: "マルタ",
    originalTitle: "Marthe",
    authorId: "huysmans",
    countryId: "france",
    addedAt: "2026-12-11",
    year: 1876,
    tags: ["長編"],
    chars: 52903,
    modes: { jp: "texts/marthe_jp.txt", orig: "texts/marthe_fr.txt" },
  },
  {
    id: "de_tout",
    title: "何でも屋",
    originalTitle: "De tout",
    authorId: "huysmans",
    countryId: "france",
    addedAt: "2026-12-11",
    year: 1902,
    tags: ["随筆"],
    chars: 137138,
    modes: { jp: "texts/de_tout_jp.txt", orig: "texts/de_tout_fr.txt" },
  },
  {
    id: "trois_eglises",
    title: "三つの教会と三人のプリミティフ",
    originalTitle: "Trois Églises et trois Primitifs",
    authorId: "huysmans",
    countryId: "france",
    addedAt: "2026-12-11",
    year: 1908,
    tags: ["評論"],
    chars: 85459,
    modes: { jp: "texts/trois_eglises_jp.txt", orig: "texts/trois_eglises_fr.txt" },
  },
  {
    id: "pages_catholiques",
    title: "カトリックの頁",
    originalTitle: "Pages catholiques",
    authorId: "huysmans",
    countryId: "france",
    addedAt: "2026-12-11",
    year: 1899,
    tags: ["選集"],
    chars: 255571,
    modes: { jp: "texts/pages_catholiques_jp.txt", orig: "texts/pages_catholiques_fr.txt" },
  },
  {
    id: "trionfo_morte",
    title: "死の勝利",
    originalTitle: "Il trionfo della morte",
    authorId: "dannunzio",
    countryId: "italy",
    addedAt: "2026-12-11",
    year: 1894,
    tags: ["長編"],
    chars: 277071,
    modes: { jp: "texts/trionfo_morte_jp.txt", orig: "texts/trionfo_morte_it.txt" },
  },
  {
    id: "citta_morta",
    title: "死せる都",
    originalTitle: "La città morta",
    authorId: "dannunzio",
    countryId: "italy",
    addedAt: "2026-12-11",
    year: 1898,
    tags: ["戯曲"],
    chars: 74742,
    modes: { jp: "texts/citta_morta_jp.txt", orig: "texts/citta_morta_it.txt" },
  },
  {
    id: "la_gloria",
    title: "栄光",
    originalTitle: "La gloria",
    authorId: "dannunzio",
    countryId: "italy",
    addedAt: "2026-12-11",
    year: 1899,
    tags: ["戯曲"],
    chars: 58638,
    modes: { jp: "texts/la_gloria_jp.txt", orig: "texts/la_gloria_it.txt" },
  },
  {
    id: "ridicules_temps",
    title: "時代の笑い者",
    originalTitle: "Les ridicules du temps",
    authorId: "barbey",
    countryId: "france",
    addedAt: "2026-12-11",
    year: 1883,
    tags: ["評論"],
    chars: 146725,
    modes: { jp: "texts/ridicules_temps_jp.txt", orig: "texts/ridicules_temps_fr.txt" },
  },
  {
    id: "goethe_diderot",
    title: "ゲーテとディドロ",
    originalTitle: "Goethe et Diderot",
    authorId: "barbey",
    countryId: "france",
    addedAt: "2026-12-11",
    year: 1880,
    tags: ["評論"],
    chars: 121816,
    modes: { jp: "texts/goethe_diderot_jp.txt", orig: "texts/goethe_diderot_fr.txt" },
  },
  {
    id: "fleurs_du_mal",
    title: "悪の華",
    originalTitle: "Les Fleurs du mal",
    authorId: "baudelaire",
    countryId: "france",
    addedAt: "2026-12-11",
    year: 1857,
    yearLabel: "1861年版",
    tags: ["詩"],
    chars: 55266,
    modes: { jp: "texts/fleurs_du_mal_jp.txt", orig: "texts/fleurs_du_mal_fr.txt" },
  },
  {
    id: "spleen_paris",
    title: "パリの憂鬱",
    originalTitle: "Petits poèmes en prose",
    authorId: "baudelaire",
    countryId: "france",
    addedAt: "2026-12-11",
    year: 1869,
    tags: ["散文詩"],
    chars: 61682,
    modes: { jp: "texts/spleen_paris_jp.txt", orig: "texts/spleen_paris_fr.txt" },
  },
  {
    id: "paradis",
    title: "人工楽園",
    originalTitle: "Les Paradis artificiels",
    authorId: "baudelaire",
    countryId: "france",
    addedAt: "2026-12-11",
    year: 1860,
    tags: ["評論"],
    chars: 116910,
    modes: { jp: "texts/paradis_jp.txt", orig: "texts/paradis_fr.txt" },
  },
  {
    id: "fanfarlo",
    title: "ファンファルロ",
    originalTitle: "La Fanfarlo",
    authorId: "baudelaire",
    countryId: "france",
    addedAt: "2026-12-11",
    year: 1847,
    tags: ["中編"],
    chars: 25341,
    modes: { jp: "texts/fanfarlo_jp.txt", orig: "texts/fanfarlo_fr.txt" },
  },
  {
    id: "curiosites",
    title: "美的珍奇",
    originalTitle: "Curiosités esthétiques",
    authorId: "baudelaire",
    countryId: "france",
    addedAt: "2026-12-11",
    year: 1868,
    tags: ["評論"],
    chars: 238282,
    modes: { jp: "texts/curiosites_jp.txt", orig: "texts/curiosites_fr.txt" },
  },
  {
    id: "art_romantique",
    title: "ロマン派芸術",
    originalTitle: "L'Art romantique",
    authorId: "baudelaire",
    countryId: "france",
    addedAt: "2026-12-11",
    year: 1869,
    tags: ["評論"],
    chars: 238053,
    modes: { jp: "texts/art_romantique_jp.txt", orig: "texts/art_romantique_fr.txt" },
  },
  {
    id: "epaves",
    title: "残骸",
    originalTitle: "Les Épaves",
    authorId: "baudelaire",
    countryId: "france",
    addedAt: "2026-12-11",
    year: 1866,
    tags: ["詩"],
    chars: 14597,
    modes: { jp: "texts/epaves_jp.txt", orig: "texts/epaves_fr.txt" },
  },
  {
    id: "posthumes",
    title: "遺稿集",
    originalTitle: "Œuvres posthumes",
    authorId: "baudelaire",
    countryId: "france",
    addedAt: "2026-12-11",
    year: 1908,
    tags: ["日記・断片"],
    chars: 221463,
    modes: { jp: "texts/posthumes_jp.txt", orig: "texts/posthumes_fr.txt" },
  },
  {
    id: "rimbaud_poesies",
    title: "ランボー詩集",
    originalTitle: "Poésies complètes",
    authorId: "rimbaud",
    countryId: "france",
    addedAt: "2026-12-11",
    year: 1895,
    yearLabel: "1869–72年作",
    tags: ["詩"],
    chars: 34909,
    modes: { jp: "texts/rimbaud_poesies_jp.txt", orig: "texts/rimbaud_poesies_fr.txt" },
  },
  {
    id: "saison_enfer",
    title: "地獄の季節",
    originalTitle: "Une saison en enfer",
    authorId: "rimbaud",
    countryId: "france",
    addedAt: "2026-12-11",
    year: 1873,
    tags: ["散文詩"],
    chars: 19312,
    modes: { jp: "texts/saison_enfer_jp.txt", orig: "texts/saison_enfer_fr.txt" },
  },
  {
    id: "illuminations",
    title: "イルミナシオン",
    originalTitle: "Illuminations",
    authorId: "rimbaud",
    countryId: "france",
    addedAt: "2026-12-11",
    year: 1886,
    tags: ["散文詩"],
    chars: 38070,
    modes: { jp: "texts/illuminations_jp.txt", orig: "texts/illuminations_fr.txt" },
  },
  {
    id: "album_zutique",
    title: "ズティック・アルバム",
    originalTitle: "Album zutique",
    authorId: "rimbaud",
    countryId: "france",
    addedAt: "2026-12-11",
    year: 1872,
    yearLabel: "1871–72年作",
    tags: ["詩"],
    chars: 3649,
    modes: { jp: "texts/album_zutique_jp.txt", orig: "texts/album_zutique_fr.txt" },
  },
  {
    id: "dernieres_polemiques",
    title: "最後の論争",
    originalTitle: "Dernières polémiques",
    authorId: "barbey",
    countryId: "france",
    addedAt: "2026-12-11",
    year: 1891,
    tags: ["評論"],
    chars: 145046,
    modes: { jp: "texts/dernieres_polemiques_jp.txt", orig: "texts/dernieres_polemiques_fr.txt" },
  },
  {
    id: "theatre_contemporain1",
    title: "現代演劇　第一巻",
    originalTitle: "Le Théâtre contemporain I",
    authorId: "barbey",
    countryId: "france",
    addedAt: "2026-12-11",
    year: 1908,
    yearLabel: "1866–68年評",
    tags: ["評論"],
    chars: 148082,
    modes: { jp: "texts/theatre_contemporain1_jp.txt", orig: "texts/theatre_contemporain1_fr.txt" },
  },
  {
    id: "theatre_contemporain2",
    title: "現代演劇　第二巻",
    originalTitle: "Le Théâtre contemporain II",
    authorId: "barbey",
    countryId: "france",
    addedAt: "2026-12-11",
    year: 1908,
    yearLabel: "1868–69年評",
    tags: ["評論"],
    chars: 149637,
    modes: { jp: "texts/theatre_contemporain2_jp.txt", orig: "texts/theatre_contemporain2_fr.txt" },
  },
  {
    id: "theatre_contemporain3",
    title: "現代演劇　第三巻",
    originalTitle: "Le Théâtre contemporain III",
    authorId: "barbey",
    countryId: "france",
    addedAt: "2026-12-11",
    year: 1909,
    yearLabel: "1869–70年評",
    tags: ["評論"],
    chars: 158168,
    modes: { jp: "texts/theatre_contemporain3_jp.txt", orig: "texts/theatre_contemporain3_fr.txt" },
  },
  {
    id: "baudelaire_lettres",
    title: "書簡集",
    originalTitle: "Lettres 1841–1866",
    authorId: "baudelaire",
    countryId: "france",
    addedAt: "2026-12-11",
    year: 1906,
    yearLabel: "1841–66年書簡",
    tags: ["書簡"],
    chars: 294649,
    modes: { jp: "texts/baudelaire_lettres_jp.txt", orig: "texts/baudelaire_lettres_fr.txt" },
  },
  {
    id: "rimbaud_lettres",
    title: "書簡集",
    originalTitle: "Lettres de Jean-Arthur Rimbaud",
    authorId: "rimbaud",
    countryId: "france",
    addedAt: "2026-12-11",
    year: 1899,
    yearLabel: "1875–91年書簡",
    tags: ["書簡"],
    chars: 106788,
    modes: { jp: "texts/rimbaud_lettres_jp.txt", orig: "texts/rimbaud_lettres_fr.txt" },
  },
  {
    id: "memoranda",
    title: "覚書",
    originalTitle: "Memoranda",
    authorId: "barbey",
    countryId: "france",
    addedAt: "2026-12-11",
    year: 1883,
    yearLabel: "1856・58年日記",
    tags: ["日記"],
    chars: 70835,
    modes: { jp: "texts/memoranda_jp.txt", orig: "texts/memoranda_fr.txt" }
  },
  {
    id: "trebutien1",
    title: "トルブティアン宛書簡集　第一巻",
    originalTitle: "Lettres à Trebutien I",
    authorId: "barbey",
    countryId: "france",
    addedAt: "2026-12-11",
    year: 1908,
    yearLabel: "1832–52年書簡",
    tags: ["書簡"],
    chars: 219475,
    modes: { jp: "texts/trebutien1_jp.txt", orig: "texts/trebutien1_fr.txt" }
  },
  {
    id: "trebutien2",
    title: "トルブティアン宛書簡集　第二巻",
    originalTitle: "Lettres à Trebutien II",
    authorId: "barbey",
    countryId: "france",
    addedAt: "2026-12-11",
    year: 1908,
    yearLabel: "1852–56年書簡",
    tags: ["書簡"],
    chars: 199233,
    modes: { jp: "texts/trebutien2_jp.txt", orig: "texts/trebutien2_fr.txt" }
  },
  {
    id: "lettres_bloy",
    title: "レオン・ブロワ宛書簡集",
    originalTitle: "Lettres à Léon Bloy",
    authorId: "barbey",
    countryId: "france",
    addedAt: "2026-12-11",
    year: 1902,
    yearLabel: "1872–78年書簡",
    tags: ["書簡"],
    chars: 62154,
    modes: { jp: "texts/bloy_jp.txt", orig: "texts/bloy_fr.txt" }
  },
  {
    id: "litterature_etrangere",
    title: "作品と人々／外国文学",
    originalTitle: "Littérature étrangère",
    authorId: "barbey",
    countryId: "france",
    addedAt: "2026-12-11",
    year: 1891,
    tags: ["評論"],
    chars: 212925,
    modes: { jp: "texts/litterature_etrangere_jp.txt", orig: "texts/litterature_etrangere_fr.txt" }
  },
  {
    id: "litterature_epistolaire",
    title: "作品と人々／書簡文学",
    originalTitle: "Littérature épistolaire",
    authorId: "barbey",
    countryId: "france",
    addedAt: "2026-12-11",
    year: 1893,
    tags: ["評論"],
    chars: 195405,
    modes: { jp: "texts/litterature_epistolaire_jp.txt", orig: "texts/litterature_epistolaire_fr.txt" }
  },
  {
    id: "memoires_historiques",
    title: "作品と人々／歴史・文学回想録",
    originalTitle: "Mémoires historiques et littéraires",
    authorId: "barbey",
    countryId: "france",
    addedAt: "2026-12-11",
    year: 1893,
    tags: ["評論"],
    chars: 180050,
    modes: { jp: "texts/memoires_historiques_jp.txt", orig: "texts/memoires_historiques_fr.txt" }
  },
  {
    id: "journalistes_polemistes",
    title: "作品と人々／ジャーナリストと論争家",
    originalTitle: "Journalistes et polémistes",
    authorId: "barbey",
    countryId: "france",
    addedAt: "2026-12-11",
    year: 1895,
    tags: ["評論"],
    chars: 178836,
    modes: { jp: "texts/journalistes_polemistes_jp.txt", orig: "texts/journalistes_polemistes_fr.txt" }
  },
  {
    id: "portraits_politiques",
    title: "作品と人々／政治・文学肖像",
    originalTitle: "Portraits politiques et littéraires",
    authorId: "barbey",
    countryId: "france",
    addedAt: "2026-12-11",
    year: 1898,
    tags: ["評論"],
    chars: 167046,
    modes: { jp: "texts/portraits_politiques_jp.txt", orig: "texts/portraits_politiques_fr.txt" }
  },
  {
    id: "roman_contemporain",
    title: "作品と人々／現代小説",
    originalTitle: "Le Roman contemporain",
    authorId: "barbey",
    countryId: "france",
    addedAt: "2026-12-11",
    year: 1902,
    tags: ["評論"],
    chars: 152274,
    modes: { jp: "texts/roman_contemporain_jp.txt", orig: "texts/roman_contemporain_fr.txt" }
  },
  {
    id: "femmes_moralistes",
    title: "作品と人々／女性とモラリスト",
    originalTitle: "Femmes et moralistes",
    authorId: "barbey",
    countryId: "france",
    addedAt: "2026-12-11",
    year: 1906,
    tags: ["評論"],
    chars: 175750,
    modes: { jp: "texts/femmes_moralistes_jp.txt", orig: "texts/femmes_moralistes_fr.txt" }
  },
  {
    id: "poesie_poetes",
    title: "作品と人々／詩と詩人",
    originalTitle: "Poésie et poètes",
    authorId: "barbey",
    countryId: "france",
    addedAt: "2026-12-11",
    year: 1906,
    tags: ["評論"],
    chars: 166821,
    modes: { jp: "texts/poesie_poetes_jp.txt", orig: "texts/poesie_poetes_fr.txt" }
  },
  {
    id: "voyageurs_romanciers",
    title: "作品と人々／旅行者と小説家",
    originalTitle: "Voyageurs et romanciers",
    authorId: "barbey",
    countryId: "france",
    addedAt: "2026-12-11",
    year: 1908,
    tags: ["評論"],
    chars: 146057,
    modes: { jp: "texts/voyageurs_romanciers_jp.txt", orig: "texts/voyageurs_romanciers_fr.txt" }
  },
  {
    id: "critiques_diverses",
    title: "種々の批評",
    originalTitle: "Critiques diverses",
    authorId: "barbey",
    countryId: "france",
    addedAt: "2026-12-11",
    year: 1909,
    tags: ["評論"],
    chars: 176863,
    modes: { jp: "texts/critiques_diverses_jp.txt", orig: "texts/critiques_diverses_fr.txt" }
  },
  {
    id: "venus_im_pelz",
    title: "毛皮を着たヴィーナス",
    originalTitle: "Venus im Pelz",
    authorId: "masoch",
    countryId: "austria",
    addedAt: "2026-12-11",
    year: 1870,
    tags: ["中編"],
    chars: 92406,
    modes: { jp: "texts/venus_im_pelz_jp.txt", orig: "texts/venus_im_pelz_de.txt" }
  },
  {
    id: "vermaechtni_kains1",
    title: "カインの遺産　第一巻",
    originalTitle: "Das Vermächtniß Kains I",
    authorId: "masoch",
    countryId: "austria",
    addedAt: "2026-12-11",
    year: 1870,
    yearLabel: "1878年版",
    tags: ["短編集"],
    chars: 158507,
    modes: { jp: "texts/vermaechtni_kains1_jp.txt", orig: "texts/vermaechtni_kains1_de.txt" }
  },
  {
    id: "galizische_geschichten",
    title: "ガリツィア物語",
    originalTitle: "Galizische Geschichten",
    authorId: "masoch",
    countryId: "austria",
    addedAt: "2026-12-11",
    year: 1877,
    tags: ["短編集"],
    chars: 100857,
    modes: { jp: "texts/galizische_geschichten_jp.txt", orig: "texts/galizische_geschichten_de.txt" }
  },
  {
    id: "judengeschichten",
    title: "ユダヤ物語",
    originalTitle: "Judengeschichten",
    authorId: "masoch",
    countryId: "austria",
    addedAt: "2026-12-11",
    year: 1878,
    tags: ["短編集"],
    chars: 46811,
    modes: { jp: "texts/judengeschichten_jp.txt", orig: "texts/judengeschichten_de.txt" }
  },
  {
    id: "liebesgeschichten",
    title: "世紀ごとの恋物語",
    originalTitle: "Liebesgeschichten aus verschiedenen Jahrhunderten",
    authorId: "masoch",
    countryId: "austria",
    addedAt: "2026-12-11",
    year: 1877,
    tags: ["短編集"],
    chars: 205138,
    modes: { jp: "texts/liebesgeschichten_jp.txt", orig: "texts/liebesgeschichten_de.txt" }
  },
  {
    id: "wiener_hofgeschichten",
    title: "ウィーン宮廷物語",
    originalTitle: "Wiener Hofgeschichten",
    authorId: "masoch",
    countryId: "austria",
    addedAt: "2026-12-11",
    year: 1877,
    tags: ["短編集"],
    chars: 175777,
    modes: { jp: "texts/wiener_hofgeschichten_jp.txt", orig: "texts/wiener_hofgeschichten_de.txt" }
  },
  {
    id: "russische_hofgeschichten",
    title: "ロシア宮廷物語　第一・二巻",
    originalTitle: "Russische Hofgeschichten I–II",
    authorId: "masoch",
    countryId: "austria",
    addedAt: "2026-12-11",
    year: 1877,
    tags: ["短編集"],
    chars: 200640,
    modes: { jp: "texts/russische_hofgeschichten_jp.txt", orig: "texts/russische_hofgeschichten_de.txt" }
  },
  {
    id: "paradies_dniester",
    title: "ドニエストル河畔の楽園",
    originalTitle: "Das Paradies am Dniester",
    authorId: "masoch",
    countryId: "austria",
    addedAt: "2026-12-11",
    year: 1882,
    tags: ["中編"],
    chars: 47593,
    modes: { jp: "texts/paradies_dniester_jp.txt", orig: "texts/paradies_dniester_de.txt" }
  },
  {
    id: "hasara_raba",
    title: "ハサラ・ラバ",
    originalTitle: "Hasara Raba",
    authorId: "masoch",
    countryId: "austria",
    addedAt: "2026-12-11",
    year: 1882,
    tags: ["長編"],
    chars: 99609,
    modes: { jp: "texts/hasara_raba_jp.txt", orig: "texts/hasara_raba_de.txt" }
  },
  {
    id: "ideale_zeit",
    title: "我らの時代の理想",
    originalTitle: "Die Ideale unserer Zeit",
    authorId: "masoch",
    countryId: "austria",
    addedAt: "2026-12-11",
    year: 1874,
    yearLabel: "1875年版",
    tags: ["長編"],
    chars: 202390,
    modes: { jp: "texts/ideale_zeit_jp.txt", orig: "texts/ideale_zeit_de.txt" }
  },
  {
    id: "neuer_hiob",
    title: "新しいヨブ",
    originalTitle: "Der neue Hiob",
    authorId: "masoch",
    countryId: "austria",
    addedAt: "2026-12-11",
    year: 1878,
    tags: ["長編"],
    chars: 150574,
    modes: { jp: "texts/neuer_hiob_jp.txt", orig: "texts/neuer_hiob_de.txt" }
  },
  {
    id: "weiblicher_sultan",
    title: "女スルタン",
    originalTitle: "Ein weiblicher Sultan",
    authorId: "masoch",
    countryId: "austria",
    addedAt: "2026-12-11",
    year: 1873,
    yearLabel: "1877年版",
    tags: ["長編"],
    chars: 266144,
    modes: { jp: "texts/weiblicher_sultan_jp.txt", orig: "texts/weiblicher_sultan_de.txt" }
  },
  {
    id: "graf_donski",
    title: "ドンスキ伯爵",
    originalTitle: "Eine galizische Geschichte 1846",
    authorId: "masoch",
    countryId: "austria",
    addedAt: "2026-12-11",
    year: 1864,
    tags: ["長編"],
    chars: 221939,
    modes: { jp: "texts/graf_donski_jp.txt", orig: "texts/graf_donski_de.txt" }
  },
  {
    id: "aufstand_gent",
    title: "ゲントの反乱",
    originalTitle: "Der Aufstand in Gent unter Kaiser Carl V.",
    authorId: "masoch",
    countryId: "austria",
    addedAt: "2026-12-11",
    year: 1857,
    tags: ["歴史"],
    chars: 305891,
    modes: { jp: "texts/aufstand_gent_jp.txt", orig: "texts/aufstand_gent_de.txt" }
  },
  {
    id: "ungarns_untergang",
    title: "ハンガリーの滅亡とオーストリアのマリア",
    originalTitle: "Ungarns Untergang und Maria von Oesterreich",
    authorId: "masoch",
    countryId: "austria",
    addedAt: "2026-12-11",
    year: 1862,
    tags: ["歴史"],
    chars: 112608,
    modes: { jp: "texts/ungarns_untergang_jp.txt", orig: "texts/ungarns_untergang_de.txt" }
  },
  {
    id: "verse_friedrich",
    title: "フリードリヒ大王の詩",
    originalTitle: "Die Verse Friedrich des Großen",
    authorId: "masoch",
    countryId: "austria",
    addedAt: "2026-12-11",
    year: 1864,
    tags: ["戯曲"],
    chars: 51846,
    modes: { jp: "texts/verse_friedrich_jp.txt", orig: "texts/verse_friedrich_de.txt" }
  },
  {
    id: "tagebuch_weltmann",
    title: "世間人の日記から",
    originalTitle: "Aus dem Tagebuche eines Weltmannes",
    authorId: "masoch",
    countryId: "austria",
    addedAt: "2026-12-11",
    year: 1870,
    tags: ["随筆"],
    chars: 94268,
    modes: { jp: "texts/tagebuch_weltmann_jp.txt", orig: "texts/tagebuch_weltmann_de.txt" }
  },
  {
    id: "soziale_schattenbilder",
    title: "社会の影絵",
    originalTitle: "Soziale Schattenbilder",
    authorId: "masoch",
    countryId: "austria",
    addedAt: "2026-12-11",
    year: 1873,
    tags: ["短編集"],
    chars: 117989,
    modes: { jp: "texts/soziale_schattenbilder_jp.txt", orig: "texts/soziale_schattenbilder_de.txt" }
  },
  {
    id: "werth_kritik",
    title: "批評の価値について",
    originalTitle: "Ueber den Werth der Kritik",
    authorId: "masoch",
    countryId: "austria",
    addedAt: "2026-12-11",
    year: 1873,
    tags: ["評論"],
    chars: 51433,
    modes: { jp: "texts/werth_kritik_jp.txt", orig: "texts/werth_kritik_de.txt" }
  },
  {
    id: "zur_ehre_gottes",
    title: "神の栄光のために！",
    originalTitle: "Zur Ehre Gottes!",
    authorId: "masoch",
    countryId: "austria",
    addedAt: "2026-12-11",
    year: 1877,
    tags: ["長編"],
    chars: 89388,
    modes: { jp: "texts/zur_ehre_gottes_jp.txt", orig: "texts/zur_ehre_gottes_de.txt" }
  },
  {
    id: "russische_hofgeschichten34",
    title: "ロシア宮廷物語　第三・四巻",
    originalTitle: "Russische Hofgeschichten III–IV",
    authorId: "masoch",
    countryId: "austria",
    addedAt: "2026-12-11",
    year: 1877,
    tags: ["短編集"],
    chars: 201715,
    modes: { jp: "texts/russische_hofgeschichten34_jp.txt", orig: "texts/russische_hofgeschichten34_de.txt" }
  },
  {
    id: "russische_geschichten",
    title: "ロシア物語",
    originalTitle: "Russische Geschichten",
    authorId: "masoch",
    countryId: "austria",
    addedAt: "2026-12-11",
    year: 1877,
    tags: ["短編集"],
    chars: 200555,
    modes: { jp: "texts/russische_geschichten_jp.txt", orig: "texts/russische_geschichten_de.txt" }
  },
  {
    id: "florentine_sainte",
    title: "フローレンスの悲劇／聖娼婦",
    originalTitle: "A Florentine Tragedy / La Sainte Courtisane",
    authorId: "wilde",
    countryId: "uk",
    addedAt: "2026-12-10",
    year: 1908,
    yearLabel: "未完の断片",
    tags: ["戯曲"],
    chars: 15759,
    modes: {
      jp: "./texts/florentine_sainte_jp.txt",
      orig: "./texts/florentine_sainte_en.txt"
    }
  },
  {
    id: "duchess_padua",
    title: "パドヴァの公爵夫人",
    originalTitle: "The Duchess of Padua",
    authorId: "wilde",
    countryId: "uk",
    addedAt: "2026-12-10",
    year: 1883,
    tags: ["戯曲"],
    chars: 57740,
    modes: {
      jp: "./texts/duchess_padua_jp.txt",
      orig: "./texts/duchess_padua_en.txt"
    }
  },
  {
    id: "vera",
    title: "ヴェラ",
    originalTitle: "Vera; or, The Nihilists",
    authorId: "wilde",
    countryId: "uk",
    addedAt: "2026-12-10",
    year: 1880,
    tags: ["戯曲"],
    chars: 48922,
    modes: {
      jp: "./texts/vera_jp.txt",
      orig: "./texts/vera_en.txt"
    }
  },
  {
    id: "wilde_poems",
    title: "詩集",
    originalTitle: "The Poems of Oscar Wilde",
    authorId: "wilde",
    countryId: "uk",
    addedAt: "2026-12-10",
    year: 1909,
    yearLabel: "1881年初版",
    tags: ["詩"],
    chars: 86634,
    modes: {
      jp: "./texts/wilde_poems_jp.txt",
      orig: "./texts/wilde_poems_en.txt"
    }
  },
  {
    id: "soul_of_man",
    title: "社会主義下の人間の魂",
    originalTitle: "The Soul of Man under Socialism",
    authorId: "wilde",
    countryId: "uk",
    addedAt: "2026-12-10",
    year: 1891,
    tags: ["論文"],
    chars: 34526,
    modes: {
      jp: "./texts/soul_of_man_jp.txt",
      orig: "./texts/soul_of_man_en.txt"
    }
  },
  {
    id: "intentions",
    title: "インテンションズ",
    originalTitle: "Intentions",
    authorId: "wilde",
    countryId: "uk",
    addedAt: "2026-12-10",
    year: 1891,
    tags: ["評論"],
    chars: 142032,
    modes: {
      jp: "./texts/intentions_jp.txt",
      orig: "./texts/intentions_en.txt"
    }
  },
  {
    id: "de_profundis",
    title: "獄中記",
    originalTitle: "De Profundis",
    authorId: "wilde",
    countryId: "uk",
    addedAt: "2026-12-10",
    year: 1905,
    tags: ["書簡"],
    chars: 75060,
    modes: {
      jp: "./texts/de_profundis_jp.txt",
      orig: "./texts/de_profundis_en.txt"
    }
  },
  {
    id: "reading_gaol",
    title: "レディング牢獄のバラード",
    originalTitle: "The Ballad of Reading Gaol",
    authorId: "wilde",
    countryId: "uk",
    addedAt: "2026-12-10",
    year: 1898,
    tags: ["詩"],
    chars: 9968,
    modes: {
      jp: "./texts/reading_gaol_jp.txt",
      orig: "./texts/reading_gaol_en.txt"
    }
  },
  {
    id: "savile",
    title: "アーサー・サヴィル卿の犯罪",
    originalTitle: "Lord Arthur Savile's Crime and Other Stories",
    authorId: "wilde",
    countryId: "uk",
    addedAt: "2026-12-10",
    year: 1891,
    tags: ["短編集"],
    chars: 92453,
    modes: {
      jp: "./texts/savile_jp.txt",
      orig: "./texts/savile_en.txt"
    }
  },
  {
    id: "woman_no_importance",
    title: "つまらぬ女",
    originalTitle: "A Woman of No Importance",
    authorId: "wilde",
    countryId: "uk",
    addedAt: "2026-12-10",
    year: 1893,
    tags: ["戯曲"],
    chars: 64020,
    modes: {
      jp: "./texts/woman_no_importance_jp.txt",
      orig: "./texts/woman_no_importance_en.txt"
    }
  },
  {
    id: "windermere_fan",
    title: "ウィンダミア夫人の扇",
    originalTitle: "Lady Windermere's Fan",
    authorId: "wilde",
    countryId: "uk",
    addedAt: "2026-12-10",
    year: 1892,
    tags: ["戯曲"],
    chars: 57225,
    modes: {
      jp: "./texts/windermere_fan_jp.txt",
      orig: "./texts/windermere_fan_en.txt"
    }
  },
  {
    id: "ideal_husband",
    title: "理想の夫",
    originalTitle: "An Ideal Husband",
    authorId: "wilde",
    countryId: "uk",
    addedAt: "2026-12-10",
    year: 1895,
    tags: ["戯曲"],
    chars: 86466,
    modes: {
      jp: "./texts/ideal_husband_jp.txt",
      orig: "./texts/ideal_husband_en.txt"
    }
  },
  {
    id: "earnest",
    title: "真面目が肝心",
    originalTitle: "The Importance of Being Earnest",
    authorId: "wilde",
    countryId: "uk",
    addedAt: "2026-12-10",
    year: 1895,
    tags: ["戯曲"],
    chars: 56740,
    modes: {
      jp: "./texts/earnest_jp.txt",
      orig: "./texts/earnest_en.txt"
    }
  },
  {
    id: "salome",
    title: "サロメ",
    originalTitle: "Salomé",
    authorId: "wilde",
    countryId: "uk",
    addedAt: "2026-12-10",
    year: 1893,
    tags: ["戯曲"],
    chars: 26154,
    modes: {
      jp: "./texts/salome_jp.txt",
      orig: "./texts/salome_fr.txt"
    }
  },
  {
    id: "dorian_gray",
    title: "｜ドリアン・グレイの肖像《ドリアン・グレイのしょうぞう》",
    originalTitle: "The Picture of Dorian Gray",
    authorId: "wilde",
    countryId: "uk",
    addedAt: "2026-12-09",
    year: 1891,
    tags: ["長編", "幻想"],
    chars: 190523,
    modes: {
      jp: "./texts/dorian_gray_jp.txt",
      orig: "./texts/dorian_gray_en.txt"
    }
  },
  {
    id: "poe_tales2",
    title: "ポー｜短編精選　第二集《たんぺんせいせん　だいにしゅう》",
    originalTitle: "Selected Tales, Vol. 2",
    authorId: "poe",
    countryId: "us",
    addedAt: "2026-12-09",
    year: 1843,
    yearLabel: "1839–46",
    tags: ["短編集", "推理", "恐怖"],
    chars: 108779,
    modes: {
      jp: "./texts/poe_tales2_jp.txt",
      orig: "./texts/poe_tales2_en.txt"
    }
  },
  {
    id: "bel_ami",
    title: "ベラミ",
    originalTitle: "Bel-Ami",
    authorId: "maupassant",
    countryId: "france",
    addedAt: "2026-12-09",
    year: 1885,
    tags: ["長編"],
    chars: 255375,
    modes: {
      jp: "./texts/bel_ami_jp.txt",
      orig: "./texts/bel_ami_fr.txt"
    }
  },
  {
    id: "chevalier_des_touches",
    title: "｜騎士デ・トゥーシュ《きしデ・トゥーシュ》",
    originalTitle: "Le Chevalier des Touches",
    authorId: "barbey",
    countryId: "france",
    addedAt: "2026-12-09",
    year: 1864,
    tags: ["長編", "歴史"],
    chars: 121796,
    modes: {
      jp: "./texts/chevalier_des_touches_jp.txt",
      orig: "./texts/chevalier_des_touches_fr.txt"
    }
  },
  {
    id: "histoire_sans_nom",
    title: "｜名《な》もなき｜物語《ものがたり》",
    originalTitle: "Une histoire sans nom",
    authorId: "barbey",
    countryId: "france",
    addedAt: "2026-12-09",
    year: 1882,
    tags: ["中編"],
    chars: 92309,
    modes: {
      jp: "./texts/histoire_sans_nom_jp.txt",
      orig: "./texts/histoire_sans_nom_fr.txt"
    }
  },
  {
    id: "dandysme",
    title: "ダンディスムについて",
    originalTitle: "Du dandysme et de George Brummell",
    authorId: "barbey",
    countryId: "france",
    addedAt: "2026-12-09",
    year: 1845,
    tags: ["評論"],
    chars: 66359,
    modes: {
      jp: "./texts/dandysme_jp.txt",
      orig: "./texts/dandysme_fr.txt"
    }
  },
  {
    id: "lea",
    title: "レア",
    originalTitle: "Léa",
    authorId: "barbey",
    countryId: "france",
    addedAt: "2026-12-09",
    year: 1832,
    tags: ["中編"],
    chars: 22964,
    modes: {
      jp: "./texts/lea_jp.txt",
      orig: "./texts/lea_fr.txt"
    }
  },
  {
    id: "cachet_donyx",
    title: "オニキスの｜印章《いんしょう》",
    originalTitle: "Le Cachet d'onyx",
    authorId: "barbey",
    countryId: "france",
    addedAt: "2026-12-09",
    year: 1831,
    tags: ["短編"],
    chars: 17483,
    modes: {
      jp: "./texts/cachet_donyx_jp.txt",
      orig: "./texts/cachet_donyx_fr.txt"
    }
  },
  {
    id: "page_histoire",
    title: "｜歴史《れきし》の｜一頁《いちページ》",
    originalTitle: "Une page d'histoire",
    authorId: "barbey",
    countryId: "france",
    addedAt: "2026-12-09",
    year: 1886,
    tags: ["短編"],
    chars: 11096,
    modes: {
      jp: "./texts/page_histoire_jp.txt",
      orig: "./texts/page_histoire_fr.txt"
    }
  },
  {
    id: "amaidee",
    title: "アマイーデ",
    originalTitle: "Amaïdée",
    authorId: "barbey",
    countryId: "france",
    addedAt: "2026-12-09",
    year: 1890,
    yearLabel: "1836年作",
    tags: ["散文詩"],
    chars: 31628,
    modes: {
      jp: "./texts/amaidee_jp.txt",
      orig: "./texts/amaidee_fr.txt"
    }
  },
  {
    id: "vieille_maitresse",
    title: "｜古《ふる》い｜愛人《あいじん》",
    originalTitle: "Une vieille maîtresse",
    authorId: "barbey",
    countryId: "france",
    addedAt: "2026-12-09",
    year: 1851,
    tags: ["長編"],
    chars: 345844,
    modes: {
      jp: "./texts/vieille_maitresse_jp.txt",
      orig: "./texts/vieille_maitresse_fr.txt"
    }
  },
  {
    id: "pretre_marie",
    title: "｜結婚《けっこん》した｜神父《しんぷ》",
    originalTitle: "Un prêtre marié",
    authorId: "barbey",
    countryId: "france",
    addedAt: "2026-12-09",
    year: 1865,
    tags: ["長編"],
    chars: 337358,
    modes: {
      jp: "./texts/pretre_marie_jp.txt",
      orig: "./texts/pretre_marie_fr.txt"
    }
  },
  {
    id: "thermopyles",
    title: "テルモピュライの｜英雄《えいゆう》たちへ",
    originalTitle: "Aux héros des Thermopyles",
    authorId: "barbey",
    countryId: "france",
    addedAt: "2026-12-09",
    year: 1825,
    tags: ["詩"],
    chars: 2235,
    modes: {
      jp: "./texts/thermopyles_jp.txt",
      orig: "./texts/thermopyles_fr.txt"
    }
  },
  {
    id: "premier_memorandum",
    title: "｜第一覚書《だいいちかくしょ》",
    originalTitle: "Premier Memorandum",
    authorId: "barbey",
    countryId: "france",
    addedAt: "2026-12-10",
    year: 1900,
    yearLabel: "1836–38年の日記",
    tags: ["日記"],
    chars: 141313,
    modes: {
      jp: "./texts/premier_memorandum_jp.txt",
      orig: "./texts/premier_memorandum_fr.txt"
    }
  },
  {
    id: "romanciers",
    title: "｜作品《さくひん》と｜人々《ひとびと》／｜小説家《しょうせつか》たち",
    originalTitle: "Les Œuvres et les Hommes : Les Romanciers",
    authorId: "barbey",
    countryId: "france",
    addedAt: "2026-12-10",
    year: 1865,
    tags: ["評論"],
    chars: 233883,
    modes: {
      jp: "./texts/romanciers_jp.txt",
      orig: "./texts/romanciers_fr.txt"
    }
  },
  {
    id: "poetes",
    title: "｜作品《さくひん》と｜人々《ひとびと》／｜詩人《しじん》たち",
    originalTitle: "Les Œuvres et les Hommes : Les Poètes",
    authorId: "barbey",
    countryId: "france",
    addedAt: "2026-12-10",
    year: 1862,
    tags: ["評論"],
    chars: 225359,
    modes: {
      jp: "./texts/poetes_jp.txt",
      orig: "./texts/poetes_fr.txt"
    }
  },
  {
    id: "philosophes",
    title: "｜作品《さくひん》と｜人々《ひとびと》／｜哲学者《てつがくしゃ》と｜宗教作家《しゅうきょうさっか》たち",
    originalTitle: "Les Œuvres et les Hommes : Les Philosophes et les Écrivains religieux",
    authorId: "barbey",
    countryId: "france",
    addedAt: "2026-12-10",
    year: 1860,
    tags: ["評論"],
    chars: 278895,
    modes: {
      jp: "./texts/philosophes_jp.txt",
      orig: "./texts/philosophes_fr.txt"
    }
  },
  {
    id: "grande_histoire",
    title: "｜作品《さくひん》と｜人々《ひとびと》／｜大歴史《だいれきし》のかたわらで",
    originalTitle: "Les Œuvres et les Hommes : À côté de la grande histoire",
    authorId: "barbey",
    countryId: "france",
    addedAt: "2026-12-10",
    year: 1906,
    tags: ["評論"],
    chars: 187038,
    modes: {
      jp: "./texts/grande_histoire_jp.txt",
      orig: "./texts/grande_histoire_fr.txt"
    }
  },
  {
    id: "axel",
    title: "アクセル",
    originalTitle: "Axël",
    authorId: "villiers",
    countryId: "france",
    addedAt: "2026-12-10",
    year: 1890,
    tags: ["戯曲"],
    chars: 103673,
    modes: {
      jp: "./texts/axel_jp.txt",
      orig: "./texts/axel_fr.txt"
    }
  },
  {
    id: "isis",
    title: "イシス",
    originalTitle: "Isis",
    authorId: "villiers",
    countryId: "france",
    addedAt: "2026-12-10",
    year: 1862,
    tags: ["長編"],
    chars: 94614,
    modes: {
      jp: "./texts/isis_jp.txt",
      orig: "./texts/isis_fr.txt"
    }
  },
  {
    id: "amour_supreme",
    title: "｜至高《しこう》の｜愛《あい》",
    originalTitle: "L'Amour suprême",
    authorId: "villiers",
    countryId: "france",
    addedAt: "2026-12-10",
    year: 1886,
    tags: ["短編集"],
    chars: 85829,
    modes: {
      jp: "./texts/amour_supreme_jp.txt",
      orig: "./texts/amour_supreme_fr.txt"
    }
  },
  {
    id: "akedysseril",
    title: "アケディッセリル",
    originalTitle: "Akëdysséril",
    authorId: "villiers",
    countryId: "france",
    addedAt: "2026-12-10",
    year: 1886,
    tags: ["中編"],
    chars: 24697,
    modes: {
      jp: "./texts/akedysseril_jp.txt",
      orig: "./texts/akedysseril_fr.txt"
    }
  },
  {
    id: "histoires_insolites",
    title: "｜異様《いよう》な｜物語《ものがたり》",
    originalTitle: "Histoires insolites",
    authorId: "villiers",
    countryId: "france",
    addedAt: "2026-12-10",
    year: 1888,
    tags: ["短編集"],
    chars: 101892,
    modes: {
      jp: "./texts/histoires_insolites_jp.txt",
      orig: "./texts/histoires_insolites_fr.txt"
    }
  },
  {
    id: "elen",
    title: "エレン",
    originalTitle: "Elën",
    authorId: "villiers",
    countryId: "france",
    addedAt: "2026-12-10",
    year: 1896,
    yearLabel: "1865年初演",
    tags: ["戯曲"],
    chars: 38178,
    modes: {
      jp: "./texts/elen_jp.txt",
      orig: "./texts/elen_fr.txt"
    }
  },
];
