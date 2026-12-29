(function () {
  const STORAGE_KEYS = {
    FAVORITES: "nocturne_favorites_v1",
    PROGRESS: "nocturne_progress_v1",
    FONT_SIZE: "nocturne_fontsize_v1",
    MEMOS: "nocturne_memos_v1"
  };

  const MODE_LABELS = { jp: "訳文", orig: "原語" };

  /* ---------- 標本モチーフ（線画SVG） ---------- */
  const svgWrap = (inner) =>
    `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;

  const MOTIFS = {
    fern: svgWrap(
      `<path d="M24 44 V12"/><path d="M24 15 C18 13 14 9 13 3"/><path d="M24 15 C30 13 34 9 35 3"/>` +
      `<path d="M24 23 C17 21 12 17 11 11"/><path d="M24 23 C31 21 36 17 37 11"/>` +
      `<path d="M24 31 C18 29 14 26 13 21"/><path d="M24 31 C30 29 34 26 35 21"/>` +
      `<path d="M24 39 C20 37 17 34 16 30"/><path d="M24 39 C28 37 31 34 32 30"/>`
    ),
    feather: svgWrap(
      `<path d="M37 7 C23 9 12 19 10 33 C9 38 10 42 10 42 C10 42 14 41 19 40 C32 37 41 25 41 12 C41 8 37 7 37 7 Z"/>` +
      `<path d="M12 38 C18 27 27 18 37 10"/><path d="M20 31 L29 30"/><path d="M25 23 L34 21"/>`
    ),
    necklace: svgWrap(
      `<circle cx="24" cy="6.5" r="1.7"/><circle cx="32.5" cy="10" r="1.7"/><circle cx="36" cy="18.5" r="1.7"/>` +
      `<circle cx="32.5" cy="27" r="1.7"/><circle cx="15.5" cy="27" r="1.7"/><circle cx="12" cy="18.5" r="1.7"/><circle cx="15.5" cy="10" r="1.7"/>` +
      `<path d="M24 28.5 V32"/><path d="M24 32 L29.5 38.5 L24 45 L18.5 38.5 Z"/><path d="M18.5 38.5 H29.5"/>`
    ),
    thorn: svgWrap(
      `<path d="M15 44 C19 32 21 20 19 7"/><path d="M18.5 32 L10 28"/><path d="M20 21 L28 16"/><path d="M19.5 12 L12 8"/>` +
      `<circle cx="31" cy="13" r="6.5"/><circle cx="31" cy="13" r="2.6"/><path d="M37 16 C40 19 41 23 40 27"/>`
    ),
    carnation: svgWrap(
      `<circle cx="24" cy="15" r="7"/><circle cx="16.5" cy="20" r="5.5"/><circle cx="31.5" cy="20" r="5.5"/>` +
      `<path d="M24 25 V43"/><path d="M24 34 C19 33 16 30 15 25"/><path d="M24 39 C29 38 32 35 33 30"/>`
    ),
    goblet: svgWrap(
      `<path d="M13 5 H35 C35 13 30.5 18.5 24 18.5 C17.5 18.5 13 13 13 5 Z"/>` +
      `<path d="M16 9.5 H32"/><path d="M24 18.5 V33"/><path d="M24 33 C20 36 17 38 15 43 H33 C31 38 28 36 24 33 Z"/>` +
      `<path d="M24 24 C24 24 21.5 27.5 21.5 29.5 A2.5 2.5 0 0 0 26.5 29.5 C26.5 27.5 24 24 24 24 Z"/>`
    ),
    arch: svgWrap(
      `<path d="M12 44 V22 C12 13 17 7 24 4 C31 7 36 13 36 22 V44"/>` +
      `<path d="M17 44 V23 C17 16 20 12 24 10 C28 12 31 16 31 23 V44"/>` +
      `<circle cx="24" cy="19" r="3.2"/><path d="M8 44 H40"/>`
    ),
    laurel: svgWrap(
      `<path d="M24 44 C14 38 9 28 10 16"/><path d="M24 44 C34 38 39 28 38 16"/>` +
      `<path d="M13 30 C10 28 8 25 8 21 C12 22 14 25 14 29"/><path d="M11 20 C8 18 7 15 7 11 C11 12 13 15 13 19"/>` +
      `<path d="M35 30 C38 28 40 25 40 21 C36 22 34 25 34 29"/><path d="M37 20 C40 18 41 15 41 11 C37 12 35 15 35 19"/>` +
      `<circle cx="24" cy="40" r="2"/>`
    ),
    poppy: svgWrap(
      `<path d="M24 26 C16 26 11 20 12 12 C18 10 23 14 24 20 C25 14 30 10 36 12 C37 20 32 26 24 26 Z"/>` +
      `<circle cx="24" cy="20" r="2.4"/><path d="M24 26 C23 32 25 38 23 44"/>` +
      `<path d="M23.5 36 C18 35 15 32 14 27"/><path d="M23.5 40 C28 39 31 36 32 31"/>`
    ),
    ermine: svgWrap(
      `<path d="M14 6 C14 20 16 32 24 42 C32 32 34 20 34 6 C29 9 19 9 14 6 Z"/>` +
      `<path d="M19 14 l1.8 3.4 L19 20.8 L17.2 17.4 Z"/><path d="M28 18 l1.8 3.4 L28 24.8 L26.2 21.4 Z"/>` +
      `<path d="M22.5 27 l1.8 3.4 L22.5 33.8 L20.7 30.4 Z"/>`
    ),
    eye: svgWrap(
      `<path d="M6 24 C14 12 34 12 42 24 C34 36 14 36 6 24 Z"/>` +
      `<circle cx="24" cy="24" r="6"/><circle cx="24" cy="24" r="1.8"/>` +
      `<path d="M24 6 V10 M12 9 L15 13 M36 9 L33 13"/>`
    ),
    wheat: svgWrap(
      `<path d="M24 44 V14"/><path d="M24 14 C18 12 15 7 15 3 C20 4 24 8 24 14 Z"/><path d="M24 14 C30 12 33 7 33 3 C28 4 24 8 24 14 Z"/>` +
      `<path d="M24 24 C18 22 15 17 15 13 C20 14 24 18 24 24 Z"/><path d="M24 24 C30 22 33 17 33 13 C28 14 24 18 24 24 Z"/>` +
      `<path d="M24 34 C18 32 15 27 15 23 C20 24 24 28 24 34 Z"/><path d="M24 34 C30 32 33 27 33 23 C28 24 24 28 24 34 Z"/>`
    ),
    peacock: svgWrap(
      `<path d="M24 44 C24 34 24 24 24 16"/><ellipse cx="24" cy="11" rx="6" ry="8"/><ellipse cx="24" cy="11" rx="2.6" ry="4"/>` +
      `<path d="M24 30 C18 28 13 22 12 14"/><path d="M24 30 C30 28 35 22 36 14"/>` +
      `<circle cx="12" cy="11" r="2.4"/><circle cx="36" cy="11" r="2.4"/>`
    ),
    lily: svgWrap(
      `<path d="M24 44 C24 34 24 26 24 18"/><path d="M24 18 C19 13 15 8 15 3 C20 5 24 10 24 18 Z"/><path d="M24 18 C29 13 33 8 33 3 C28 5 24 10 24 18 Z"/>` +
      `<path d="M24 18 C24 11 24 5 24 2"/><path d="M24 34 C19 33 15 30 13 25 C18 26 22 29 24 34 Z"/><path d="M24 38 C29 37 33 34 35 29 C30 30 26 33 24 38 Z"/>`
    ),
    marguerite: svgWrap(
      `<circle cx="24" cy="18" r="4"/>` +
      `<path d="M24 14 C21 8 21 4 24 2 C27 4 27 8 24 14 Z"/><path d="M24 22 C21 28 21 32 24 34 C27 32 27 28 24 22 Z"/>` +
      `<path d="M20 18 C14 15 10 15 8 18 C10 21 14 21 20 18 Z"/><path d="M28 18 C34 15 38 15 40 18 C38 21 34 21 28 18 Z"/>` +
      `<path d="M24 34 C24 38 24 41 24 44"/>`
    ),
    fan: svgWrap(
      `<path d="M24 40 L8 18 A19 19 0 0 1 40 18 Z"/>` +
      `<path d="M24 40 L14 14 M24 40 L24 10 M24 40 L34 14"/>`
    ),
    castle: svgWrap(
      `<path d="M14 42 V20 h4 v-4 h4 v4 h4 v-4 h4 v4 h4 v22 Z"/>` +
      `<path d="M21 42 V34 a3 3 0 0 1 6 0 V42"/>`
    ),
    ghost: svgWrap(
      `<path d="M15 42 V24 a9 9 0 0 1 18 0 V42 l-4.5 -4 -4.5 4 -4.5 -4 Z"/>` +
      `<circle cx="20" cy="24" r="1.6"/><circle cx="28" cy="24" r="1.6"/>`
    ),
    horn: svgWrap(
      `<path d="M14 12 a10 14 0 1 0 20 0 a6 9 0 1 1 -12 0 a3 4 0 1 0 6 0"/>`
    ),
    sign: svgWrap(
      `<path d="M24 42 V22 M24 22 c-8 -2 -10 -10 -6 -14 M24 22 c8 -2 10 -10 6 -14 M24 22 v-10"/>`
    ),
    mask: svgWrap(
      `<path d="M8 14 C14 9 34 9 40 14 C40 26 33 36 24 38 C15 36 8 26 8 14 Z"/>` +
      `<path d="M14 20 C16 18 19 18 21 20 C19 22 16 22 14 20 Z"/><path d="M27 20 C29 18 32 18 34 20 C32 22 29 22 27 20 Z"/>` +
      `<path d="M19 30 C22 32 26 32 29 30"/>`
    ),
    orchid: svgWrap(
      `<path d="M24 20 C18 14 12 12 7 14 C10 20 16 23 22 22"/><path d="M24 20 C30 14 36 12 41 14 C38 20 32 23 26 22"/>` +
      `<path d="M24 20 C21 12 21 6 24 3 C27 6 27 12 24 20 Z"/><circle cx="24" cy="23" r="3"/>` +
      `<path d="M24 26 C23 32 25 38 23 44"/><path d="M23.5 36 C18 35 15 32 14 27"/>`
    ),
    boat: svgWrap(
      `<path d="M24 6 V30"/><path d="M24 8 C30 14 33 20 33 27 L24 27"/><path d="M24 12 C19 17 16.5 22 16 27 L24 27"/>` +
      `<path d="M9 31 H39 L35 38 H14 Z"/><path d="M7 43 C11 40.5 15 40.5 19 43 C23 45.5 27 45.5 31 43 C35 40.5 39 40.5 42 42"/>`
    ),
    wave: svgWrap(
      `<path d="M6 34 C12 26 20 24 26 28 C32 32 38 30 42 24"/>` +
      `<path d="M6 42 C12 36 18 35 24 38 C30 41 36 40 42 35"/>` +
      `<path d="M14 24 C14 14 22 7 31 8 C24 11 20 17 21 25"/>` +
      `<circle cx="34" cy="12" r="2"/>`
    ),
    faun: svgWrap(
      `<path d="M15 8 C12 16 15 22 21 24"/><path d="M33 8 C36 16 33 22 27 24"/>` +
      `<circle cx="24" cy="27" r="9"/><circle cx="20.5" cy="26" r="1.2"/><circle cx="27.5" cy="26" r="1.2"/>` +
      `<path d="M20 32 C22.5 34 25.5 34 28 32"/><path d="M24 36 V42"/>`
    ),
    iris: svgWrap(
      `<path d="M24 42 V26"/><path d="M24 26 C18 22 15 15 17 7 C21 11 23 17 24 26"/>` +
      `<path d="M24 26 C30 22 33 15 31 7 C27 11 25 17 24 26"/>` +
      `<path d="M24 26 C22 18 22 11 24 5 C26 11 26 18 24 26"/>` +
      `<path d="M24 34 C18 34 13 31 10 26 C16 26 21 29 24 34"/>` +
      `<path d="M24 34 C30 34 35 31 38 26 C32 26 27 29 24 34"/>`
    ),
    cat: svgWrap(
      `<path d="M14 20 L12 8 L21 14"/><path d="M34 20 L36 8 L27 14"/>` +
      `<circle cx="24" cy="26" r="12"/><circle cx="19.5" cy="25" r="1.2"/><circle cx="28.5" cy="25" r="1.2"/>` +
      `<path d="M21 31 C22.5 32.5 25.5 32.5 27 31"/><path d="M8 28 H15 M9 33 L15 31 M40 28 H33 M39 33 L33 31"/>`
    ),
    bolt: svgWrap(
      `<path d="M27 4 L13 27 H22 L19 44 L35 19 H26 Z"/>` +
      `<path d="M8 12 C11 9 15 8 18 10 M30 38 C33 41 37 42 40 40"/>`
    ),
    swan: svgWrap(
      `<path d="M14 36 C10 30 14 24 20 25 C26 26 28 20 27 14 C26 9 30 6 34 8 L38 10 L33 12 C35 18 32 24 27 27 C33 27 37 30 38 36 Z"/>` +
      `<path d="M6 42 C10 39.5 14 39.5 18 42 C22 44.5 26 44.5 30 42 C34 39.5 38 39.5 42 41"/>`
    ),
    olive: svgWrap(
      `<path d="M10 42 C16 30 26 16 38 6"/><path d="M18 30 C12 30 8 26 7 20 C13 20 17 24 18 30 Z"/><path d="M26 20 C20 20 16 16 15 10 C21 10 25 14 26 20 Z"/><circle cx="30" cy="30" r="4"/><circle cx="22" cy="38" r="4"/>`
    ),
    lotus: svgWrap(
      `<path d="M24 10 C28 16 28 24 24 30 C20 24 20 16 24 10 Z M12 20 C18 20 22 24 24 30 C18 30 13 27 12 20 Z M36 20 C30 20 26 24 24 30 C30 30 35 27 36 20 Z M10 38 C16 34 32 34 38 38"/>`
    ),
    mask: svgWrap(
      `<path d="M8 16 C14 12 34 12 40 16 C40 28 33 36 24 36 C15 36 8 28 8 16 Z"/>` +
      `<ellipse cx="17" cy="22" rx="3" ry="2"/><ellipse cx="31" cy="22" rx="3" ry="2"/>`
    ),
    camel: svgWrap(
      `<path d="M10 38 C12 28 18 24 24 26 C28 20 34 18 38 22 L40 28 C36 30 32 30 30 34 L32 40 M14 40 L16 32"/>` +
      `<circle cx="36" cy="24" r="1.6"/>`
    ),
    moon: svgWrap(
      `<path d="M32 8 A17 17 0 1 0 32 40 A13 13 0 1 1 32 8 Z"/>`
    ),
    quill: svgWrap(
      `<path d="M38 10 C26 12 14 24 11 38 L8 40 L10 37 C12 24 24 12 38 10 Z"/>` +
      `<path d="M11 38 C18 28 28 18 36 12"/>`
    ),
    book: svgWrap(
      `<path d="M24 12 C19 8 12 8 8 10 V38 C12 36 19 36 24 40 C29 36 36 36 40 38 V10 C36 8 29 8 24 12 Z"/>` +
      `<path d="M24 12 V40"/>`
    ),
    eiffel: svgWrap(
      `<path d="M24 6 L30 42 M24 6 L18 42 M18 42 A8 6 0 0 1 30 42"/>` +
      `<path d="M20 28 H28 M22 16 H26"/>`
    ),
    shell: svgWrap(
      `<path d="M24 8 L38 34 A16 16 0 0 1 10 34 Z"/>` +
      `<path d="M24 8 V36 M16 14 L20 36 M32 14 L28 36"/>`
    ),
    rose: svgWrap(
      `<circle cx="24" cy="18" r="8"/><path d="M24 26 V42 M24 34 C18 32 15 28 15 24 M24 36 C30 34 33 30 33 26"/>`
    ),
    candle: svgWrap(
      `<path d="M24 4 C27 9 27 13 24 16 C21 13 21 9 24 4 Z"/><path d="M19 20 H29 V42 H19 Z"/><path d="M14 42 H34 M19 28 C22 30 26 30 29 28"/>`
    ),
    star: svgWrap(
      `<path d="M24 6 L27 19 L41 19 L30 27 L34 41 L24 33 L14 41 L18 27 L7 19 L21 19 Z"/><path d="M8 44 C16 40 32 40 40 44"/>`
    ),
    lily2: svgWrap(
      `<path d="M24 6 C27 13 27 20 24 26 C21 20 21 13 24 6 Z"/><path d="M12 14 C18 16 22 20 24 26 C17 26 13 22 12 14 Z M36 14 C30 16 26 20 24 26 C31 26 35 22 36 14 Z"/><path d="M24 26 V44"/>`
    ),
    lyre: svgWrap(
      `<path d="M14 6 C14 20 17 30 24 34 C31 30 34 20 34 6 M14 6 H34 M19 12 V30 M24 12 V33 M29 12 V30 M18 42 H30 M24 34 V42"/>`
    ),
    linden: svgWrap(
      `<path d="M24 42 V22 M24 22 C14 22 10 14 12 6 C20 8 24 14 24 22 C24 14 28 8 36 6 C38 14 34 22 24 22 Z M18 42 H30"/>`
    ),
    mimosa: svgWrap(
      `<path d="M24 42 L24 18 M24 26 C16 22 14 14 16 8 M24 22 C32 18 34 10 32 6 M18 14 C14 12 12 8 13 5 M30 12 C34 10 36 6 35 4"/><circle cx="16" cy="8" r="2.5"/><circle cx="32" cy="6" r="2.5"/>`
    ),
    cross: svgWrap(
      `<path d="M24 6 L24 42 M14 16 L34 16 M20 10 L28 10 M20 38 L28 38"/>`
    ),
    kantele: svgWrap(
      `<path d="M10 38 C10 20 20 10 38 8 L38 38 Z M16 34 L34 14 M20 36 L36 20 M14 30 L30 12"/>`
    ),
    rosecross: svgWrap(
      `<path d="M24 8 V40 M12 20 H36"/>` +
      `<circle cx="24" cy="20" r="6"/>` +
      `<path d="M24 14 C27 17 27 23 24 26 C21 23 21 17 24 14 Z"/>`
    ),
    flame: svgWrap(
      `<path d="M24 6 C28 14 34 18 34 27 A10 10 0 1 1 14 27 C14 18 20 14 24 6 Z"/>` +
      `<path d="M24 22 C26 26 28 28 28 32 A4 4 0 1 1 20 32 C20 28 22 26 24 22 Z"/>`
    ),
    gear: svgWrap(
      `<circle cx="24" cy="24" r="7"/>` +
      `<path d="M24 6 V14 M24 34 V42 M6 24 H14 M34 24 H42 M11 11 L17 17 M31 31 L37 37 M37 11 L31 17 M17 31 L11 37"/>` +
      `<circle cx="24" cy="24" r="14"/>`
    ),
    lantern: svgWrap(
      `<path d="M20 6 H28 M24 6 V10"/>` +
      `<path d="M16 12 H32 L34 36 H14 Z"/>` +
      `<circle cx="24" cy="24" r="5"/>` +
      `<path d="M14 36 H34 M18 42 H30 M16 12 L14 36 M32 12 L34 36"/>`
    ),
    sofa: svgWrap(
      `<path d="M10 30 V18 C10 14 13 12 16 12 H32 C35 12 38 14 38 18 V30"/>` +
      `<path d="M6 30 C6 26 10 25 12 28 V34 H36 V28 C38 25 42 26 42 30 V38 H6 Z"/>` +
      `<path d="M12 38 V42 M36 38 V42 M16 24 H32"/>`
    ),
    letter: svgWrap(
      `<rect x="7" y="13" width="34" height="23"/><path d="M7 14 L24 27 L41 14"/>` +
      `<circle cx="24" cy="31" r="3.4"/><path d="M24 28.5 V33.5 M21.8 31 H26.2"/>`
    ),
    key: svgWrap(
      `<circle cx="15" cy="15" r="8"/><path d="M21 21 L40 40 M33 33 L39 27 M37 37 L43 31"/>`
    ),
    sun: svgWrap(
      `<circle cx="24" cy="24" r="8"/><path d="M24 4 V10 M24 38 V44 M4 24 H10 M38 24 H44 M10 10 L14 14 M34 34 L38 38 M38 10 L34 14 M14 34 L10 38"/>`
    ),
    cameo: svgWrap(
      `<ellipse cx="24" cy="24" rx="13" ry="18"/><ellipse cx="24" cy="24" rx="9.5" ry="14"/>` +
      `<path d="M28 14 C23 14 20 18 20 22 C20 24 21 25 20 27 L23 28 C22 31 24 34 28 34"/>`
    ),
    briar: svgWrap(`<path d="M12 44 C18 34 20 24 18 12"/><path d="M17 28 L9 24 M19 18 L27 13"/><circle cx="30" cy="12" r="6"/><path d="M30 6 V18 M24 12 H36"/>`),
    crown: svgWrap(`<path d="M10 36 L8 16 L18 26 L24 10 L30 26 L40 16 L38 36 Z"/><path d="M10 42 H38"/><circle cx="24" cy="30" r="2.4"/>`),
    camellia: svgWrap(`<circle cx="24" cy="20" r="11"/><circle cx="24" cy="20" r="6"/><circle cx="24" cy="20" r="2"/><path d="M24 31 V44 M24 38 C18 37 14 34 13 29 M24 41 C30 40 34 37 35 32"/>`),
    house: svgWrap(`<path d="M10 24 L24 10 L38 24"/><path d="M14 22 V42 H34 V22"/><path d="M20 42 V30 H28 V42"/><circle cx="24" cy="20" r="2.4"/>`),
    bat: svgWrap(`<path d="M24 18 C20 12 12 10 6 14 C10 16 10 20 8 24 C13 22 17 24 20 28 L24 24 L28 28 C31 24 35 22 40 24 C38 20 38 16 42 14 C36 10 28 12 24 18 Z"/><path d="M21 14 L20 9 M27 14 L28 9"/>`),
    helmet: svgWrap(`<path d="M12 36 C12 20 17 10 24 6 C31 10 36 20 36 36"/><path d="M8 36 H40 M24 6 V36 M16 36 C16 26 18 18 24 14 C30 18 32 26 32 36"/><path d="M24 6 C28 2 34 2 38 5"/>`),
    ribbon: svgWrap(`<path d="M24 24 C16 14 8 12 7 19 C6 26 15 29 24 24 C33 29 42 26 41 19 C40 12 32 14 24 24 Z"/><path d="M24 24 L17 42 M24 24 L31 42"/><circle cx="24" cy="24" r="3"/>`),
    crescent: svgWrap(`<path d="M32 6 C20 10 13 18 13 27 C13 37 21 43 32 44 C24 39 20 33 20 25 C20 17 24 10 32 6 Z"/><path d="M36 12 l1.6 4 4 1.6 -4 1.6 -1.6 4 -1.6 -4 -4 -1.6 4 -1.6 Z"/>`),
    potion: svgWrap(`<path d="M20 6 H28 M22 6 V16 C15 20 12 26 12 32 A12 10 0 0 0 36 32 C36 26 33 20 26 16 V6"/><path d="M15 32 C20 29 28 35 33 32"/><circle cx="20" cy="36" r="1.8"/><circle cx="28" cy="38" r="1.4"/>`),
    mirror: svgWrap(`<ellipse cx="24" cy="19" rx="12" ry="15"/><ellipse cx="24" cy="19" rx="8" ry="11"/><path d="M24 34 V42 M17 44 H31"/>`),
    bird: svgWrap(`<path d="M10 32 C16 20 28 12 40 12 C36 18 36 24 38 30 C30 38 18 40 10 32 Z"/><circle cx="33" cy="18" r="1.8"/><path d="M40 12 L44 16 L38 18 M18 36 L14 44 M26 38 L26 44"/>`),
    windmill: svgWrap(`<path d="M18 44 L22 24 H26 L30 44 Z"/><path d="M24 22 L24 6 M24 22 L40 22 M24 22 L24 38 M24 22 L8 22"/><path d="M24 6 L30 10 M40 22 L36 28 M24 38 L18 34 M8 22 L12 16"/><circle cx="24" cy="22" r="2.4"/>`),
    staff: svgWrap(`<path d="M28 6 C20 14 18 26 20 42"/><path d="M28 6 C34 8 36 14 33 19 C30 15 27 12 24 11"/><path d="M14 44 H30"/>`),
    heart: svgWrap(`<path d="M24 42 C10 30 8 20 14 13 C19 8 24 11 24 16 C24 11 29 8 34 13 C40 20 38 30 24 42 Z"/>`),
    veil: svgWrap(`<path d="M14 42 C14 24 18 12 24 6 C30 12 34 24 34 42"/><path d="M18 42 C18 28 20 18 24 12 C28 18 30 28 30 42"/><path d="M10 44 H38"/>`),
    tower: svgWrap(`<path d="M18 44 V18 h3 v-4 h6 v4 h3 v26 Z"/><path d="M24 14 V6 M20 6 H28"/><circle cx="24" cy="26" r="3"/><path d="M14 44 H34"/>`),
    rosary: svgWrap(`<circle cx="24" cy="20" r="12"/><circle cx="24" cy="8" r="2"/><circle cx="35" cy="15" r="2"/><circle cx="35" cy="26" r="2"/><circle cx="13" cy="15" r="2"/><circle cx="13" cy="26" r="2"/><path d="M24 32 V42 M19 37 H29"/>`),
    hourglass: svgWrap(`<path d="M14 6 H34 M14 42 H34 M17 6 C17 16 31 18 31 24 C31 30 17 32 17 42 M31 6 C31 16 17 18 17 24 C17 30 31 32 31 42"/>`),
    stylus: svgWrap(`<path d="M38 6 L14 30 L10 42 L22 38 L46 14 Z" transform="translate(-4 0)"/><path d="M14 30 L22 38"/>`),
    dancer: svgWrap(`<circle cx="24" cy="8" r="4"/><path d="M24 12 C20 20 16 26 10 30 M24 12 C28 20 34 24 40 24 M24 18 C22 28 20 36 14 42 M24 18 C28 28 32 34 38 38"/>`),
    leaf: svgWrap(`<path d="M38 8 C22 10 12 20 11 36 C27 34 37 24 38 8 Z"/><path d="M13 34 C20 26 28 18 36 11"/>`),
    scroll: svgWrap(`<path d="M14 8 H36 V36 C36 41 30 42 28 38 C26 35 29 32 32 33"/><path d="M14 8 C10 8 9 14 13 15 L36 15"/><path d="M18 22 H32 M18 28 H30"/>`),
    willow: svgWrap(`<path d="M24 44 V24 M24 24 C16 22 12 14 13 6 M24 24 C32 22 36 14 35 6 M24 28 C18 27 14 22 14 16 M24 28 C30 27 34 22 34 16"/>`),
    dagger: svgWrap(`<path d="M38 6 L18 26 M14 22 L26 34 M20 28 L14 40 L10 36 Z M32 10 L38 16"/>`),
    lobster: svgWrap(`<path d="M24 14 V38 M18 20 C12 16 8 10 9 5 C14 7 18 11 19 16 M30 20 C36 16 40 10 39 5 C34 7 30 11 29 16 M18 28 L12 32 M30 28 L36 32 M20 38 L16 44 M28 38 L32 44"/>`),
    screw: svgWrap(`<path d="M24 6 V42 M16 12 H32 M16 20 H32 M16 28 H32 M16 36 H32"/>`),
    shield: svgWrap(`<path d="M24 5 L40 10 V24 C40 34 33 40 24 44 C15 40 8 34 8 24 V10 Z"/><path d="M24 12 V36 M16 20 H32"/>`),
    wing: svgWrap(`<path d="M12 42 C12 24 22 10 40 6 C38 24 28 38 12 42 Z"/><path d="M14 38 C22 28 30 18 38 10 M20 34 C24 26 28 20 34 15"/>`),
    cloud: svgWrap(`<path d="M14 36 a8 8 0 0 1 1-15 a11 11 0 0 1 21 3 a7 7 0 0 1 -2 12 Z"/><path d="M18 42 h14"/>`),
    gargoyle: svgWrap(`<path d="M14 10 L20 16 M34 10 L28 16"/><circle cx="24" cy="24" r="10"/><circle cx="20" cy="22" r="1.6"/><circle cx="28" cy="22" r="1.6"/><path d="M19 30 C22 33 26 33 29 30 M12 42 C16 36 32 36 36 42"/>`),
    crystal: svgWrap(`<path d="M24 5 L36 20 L24 43 L12 20 Z"/><path d="M12 20 H36 M24 5 L19 20 L24 43 M24 5 L29 20 L24 43"/>`),
    saturn: svgWrap(`<circle cx="24" cy="24" r="9"/><ellipse cx="24" cy="26" rx="19" ry="6" transform="rotate(-16 24 26)"/><circle cx="24" cy="24" r="2.4"/>`),
    dice: svgWrap(`<rect x="11" y="11" width="26" height="26" rx="4"/><circle cx="18" cy="18" r="2.2"/><circle cx="30" cy="18" r="2.2"/><circle cx="24" cy="24" r="2.2"/><circle cx="18" cy="30" r="2.2"/><circle cx="30" cy="30" r="2.2"/>`),
    door: svgWrap(`<path d="M15 44 V12 a9 9 0 0 1 18 0 V44"/><path d="M20 44 V16 a4 4 0 0 1 8 0 V44"/><circle cx="29" cy="29" r="1.8"/><path d="M9 44 H39"/>`),
    anchor: svgWrap(`<circle cx="24" cy="10" r="4"/><path d="M24 14 V40 M14 20 H34 M8 30 C10 39 17 43 24 43 C31 43 38 39 40 30 M8 30 L6 38 M8 30 L15 34 M40 30 L42 38 M40 30 L33 34"/>`),
    box: svgWrap(`<rect x="9" y="18" width="30" height="22"/><path d="M9 18 L15 9 H33 L39 18 M15 9 L15 18 M33 9 L33 18 M9 27 H39"/><circle cx="24" cy="27" r="3"/>`),
    chalice2: svgWrap(`<path d="M14 6 H34 C34 14 30 19 24 19 C18 19 14 14 14 6 Z"/><path d="M24 19 V32 M15 42 H33 M24 32 C20 35 17 38 15 42 M24 32 C28 35 31 38 33 42"/><circle cx="24" cy="12" r="2.4"/>`),
    olivebranch: svgWrap(`<path d="M14 42 C18 30 26 18 38 8"/><path d="M22 30 C17 29 13 26 12 21 C17 22 21 25 22 30 Z"/><path d="M29 20 C24 19 20 16 19 11 C24 12 28 15 29 20 Z"/><circle cx="27" cy="33" r="3"/><circle cx="34" cy="26" r="3"/>`),
    shepherd: svgWrap(`<path d="M30 44 V14 a6 6 0 1 1 6 6"/><path d="M14 44 C14 36 20 32 26 34 L34 36 L32 44 Z"/><circle cx="15" cy="35" r="3"/>`),
    window: svgWrap(`<rect x="13" y="6" width="22" height="34"/><path d="M24 6 V40 M13 23 H35"/><path d="M17 36 L31 10"/>`),
    crab: svgWrap(`<ellipse cx="24" cy="28" rx="9" ry="6"/><circle cx="20" cy="21" r="1.8"/><circle cx="28" cy="21" r="1.8"/><path d="M15 24 C9 22 6 17 7 11 C12 12 15 16 16 20 M33 24 C39 22 42 17 41 11 C36 12 33 16 32 20 M16 32 L9 38 M32 32 L39 38"/>`),
    owl: svgWrap(`<path d="M14 12 C14 6 20 8 24 12 C28 8 34 6 34 12 V30 C34 38 29 43 24 43 C19 43 14 38 14 30 Z"/><circle cx="19" cy="20" r="3.4"/><circle cx="29" cy="20" r="3.4"/><path d="M24 25 L22 29 H26 Z"/>`),
    pattern: svgWrap(`<path d="M10 42 C10 30 20 30 20 20 C20 12 12 12 12 6 M24 42 C24 30 34 30 34 20 C34 12 26 12 26 6 M38 42 V18"/>`),
    skullflower: svgWrap(`<circle cx="24" cy="17" r="9"/><circle cx="20" cy="16" r="2.2"/><circle cx="28" cy="16" r="2.2"/><path d="M21 25 V30 M27 25 V30 M24 30 V43 M24 37 C19 36 16 33 15 29"/>`),
    rose2: svgWrap(`<path d="M24 24 C16 24 12 18 14 11 C20 8 27 11 28 17 C29 22 24 24 21 21 C18 18 20 13 24 14"/><path d="M24 24 C23 31 25 37 23 44 M23.5 35 L17 31 M23.8 39 L30 35"/>`),
    pencil: svgWrap(`<path d="M34 6 L42 14 L20 36 L10 40 L14 30 Z"/><path d="M30 10 L38 18 M14 30 L20 36"/>`),
    alembic: svgWrap(`<path d="M20 6 H28 M24 6 V14"/><path d="M18 14 H30 L36 34 a4 4 0 0 1 -4 6 H16 a4 4 0 0 1 -4 -6 Z"/><path d="M15 31 H33"/><circle cx="21" cy="36" r="1.6"/><circle cx="27" cy="34" r="1.2"/>`),
    secretrose: svgWrap(`<path d="M24 22 C17 22 13 16 15 9 C21 6 28 9 29 15 C30 20 25 22 22 19 C19 16 21 11 25 12"/><path d="M24 22 C23 29 25 36 23 44 M23.5 34 L16 30 M23.8 38 L31 34 M15 9 L12 5 M29 15 L34 12"/>`),
    sabre: svgWrap(`<path d="M12 40 C22 30 32 18 38 6 C39 16 32 30 18 40 Z"/><path d="M10 34 L16 40 M8 42 L14 36"/><circle cx="9" cy="43" r="2"/>`),
    laughsun: svgWrap(`<circle cx="24" cy="24" r="10"/><path d="M24 4 V9 M24 39 V44 M4 24 H9 M39 24 H44 M10 10 L14 14 M34 34 L38 38 M38 10 L34 14 M14 34 L10 38"/><path d="M17 27 C20 31 28 31 31 27"/><circle cx="20" cy="21" r="1.4"/><circle cx="28" cy="21" r="1.4"/>`),
    medicinebottle: svgWrap(`<path d="M20 6 H28 M21 6 V13 L17 18 V40 a3 3 0 0 0 3 3 H28 a3 3 0 0 0 3-3 V18 L27 13 V6"/><path d="M17 27 H31 M24 22 V32 M19 27 H29"/>`),
    puppet: svgWrap(`<circle cx="24" cy="14" r="6"/><path d="M24 20 V32 M14 25 L34 25 M24 32 L17 43 M24 32 L31 43"/><path d="M8 6 L14 25 M40 6 L34 25 M24 3 V8"/>`),
    mist: svgWrap(`<path d="M10 16 C16 12 22 20 28 16 C33 13 37 15 40 17 M8 25 C14 21 20 29 26 25 C31 22 35 24 38 26 M12 34 C18 30 24 38 30 34 C34 31 37 33 40 35"/><circle cx="24" cy="8" r="3"/>`),
    apple: svgWrap(`<path d="M24 16 C20 11 11 12 10 21 C9 31 17 42 24 40 C31 42 39 31 38 21 C37 12 28 11 24 16 Z"/><path d="M24 16 C24 11 26 7 30 5 M26 10 C30 6 35 6 37 8 C35 12 30 13 26 10 Z"/>`),
    waxseal: svgWrap(`<rect x="9" y="13" width="30" height="22"/><path d="M9 14 L24 26 L39 14"/><circle cx="24" cy="33" r="5"/><path d="M24 30 V36 M21 33 H27"/>`),
    violin: svgWrap(`<path d="M18 28 C11 30 10 40 16 43 C21 45 27 42 27 36 C27 31 22 29 20 25 L34 8"/><path d="M30 6 L38 12 M34 8 L27 36 M15 34 C17 36 17 38 15 40 M24 33 C26 35 26 37 24 39"/>`),
    palette: svgWrap(`<circle cx="24" cy="24" r="16"/><circle cx="18" cy="18" r="2.5"/><circle cx="28" cy="16" r="2.5"/><circle cx="32" cy="26" r="2.5"/><path d="M14 34 C20 30 24 36 30 34"/>`),
    moss: svgWrap(`<path d="M8 38 C8 28 16 24 24 24 C32 24 40 28 40 38 Z"/><path d="M14 38 V30 M24 38 V26 M34 38 V30"/><circle cx="14" cy="27" r="2"/><circle cx="24" cy="23" r="2"/><circle cx="34" cy="27" r="2"/>`),
    well: svgWrap(`<path d="M12 20 H36 M14 20 V40 H34 V20 M10 20 L24 8 L38 20 M24 12 V28"/><circle cx="24" cy="32" r="4"/>`),
    moonflower: svgWrap(`<circle cx="32" cy="14" r="7"/><path d="M36 9 a7 7 0 1 0 3 10 a8 8 0 0 1-3-10 Z"/><path d="M18 42 V28 M18 34 C12 34 10 28 10 24 C16 24 18 28 18 34 M18 30 C24 30 26 25 26 21 C20 21 18 25 18 30"/>`),
    shieldcross: svgWrap(`<path d="M24 5 L38 10 V24 C38 34 32 40 24 44 C16 40 10 34 10 24 V10 Z"/><path d="M24 14 V34 M16 22 H32"/>`),
    manor: svgWrap(`<path d="M10 42 V22 L24 10 L38 22 V42 Z"/><path d="M18 42 V30 H30 V42 M24 10 V5 M20 5 H28"/><circle cx="24" cy="24" r="3"/>`),
    cuco: svgWrap(`<circle cx="24" cy="28" r="13"/><path d="M24 28 L24 19 M24 28 L31 31 M14 18 L24 8 L34 18 M18 12 H30"/>`),
    sunface: svgWrap(`<circle cx="24" cy="24" r="11"/><path d="M24 4 V9 M24 39 V44 M4 24 H9 M39 24 H44 M10 10 L14 14 M34 34 L38 38 M38 10 L34 14 M14 34 L10 38"/><path d="M18 27 C21 24 27 24 30 27"/><circle cx="20" cy="21" r="1.4"/><circle cx="28" cy="21" r="1.4"/>`),
    jiandeng: svgWrap(`<path d="M18 8 h12 l-2 14 h-8 Z"/><path d="M24 22 v6 M16 42 h16 M24 28 v14"/><path d="M12 14 l7 5 M36 14 l-7 5"/>`),
    wildgrass: svgWrap(`<path d="M14 44 C14 32 12 20 6 12 M24 44 V8 M34 44 C34 32 36 20 42 12 M19 44 C19 34 17 24 13 18 M29 44 C29 34 31 24 35 18"/>`),
    plumrain: svgWrap(`<circle cx="18" cy="14" r="6"/><circle cx="30" cy="14" r="6"/><circle cx="24" cy="22" r="6"/><path d="M14 34 l-2 6 M24 36 v6 M34 34 l2 6"/>`),
    tombstone: svgWrap(`<path d="M16 44 V16 a8 8 0 0 1 16 0 V44"/><path d="M10 44 h28 M20 24 h8 M24 20 v10"/>`),
    brokenwing: svgWrap(`<path d="M10 38 C18 20 30 10 42 8 C40 20 34 30 24 36 L30 30 L22 38 L28 34"/><path d="M10 38 L6 44"/>`),
    pianoflame: svgWrap(`<path d="M10 34 h28 v8 h-28 Z M16 34 v8 M22 34 v8 M28 34 v8 M34 34 v8"/><path d="M24 8 C20 14 18 18 20 24 a5 5 0 0 0 9 0 C30 18 27 13 24 8 Z"/>`),
    steelyard: svgWrap(`<path d="M10 14 h28 M24 14 v6 M14 20 l-4 8 h8 Z M34 20 l-4 8 h8 Z M24 20 v18 M16 42 h16"/>`),
    stonearch: svgWrap(`<path d="M10 44 V24 a14 14 0 0 1 28 0 V44"/><path d="M17 44 V26 a7 7 0 0 1 14 0 V44 M8 44 h32"/>`),
    dome: svgWrap(`<path d="M10 38 a14 14 0 0 1 28 0"/><path d="M24 24 v-8 M20 12 a4 4 0 1 0 6 4"/><path d="M8 38 h32 M14 38 v6 M24 38 v6 M34 38 v6 M10 44 h28"/>`),
    goldenlotus: svgWrap(`<path d="M24 36 C18 30 16 20 18 10 C22 16 24 22 24 28 C24 22 26 16 30 10 C32 20 30 30 24 36 Z"/><path d="M8 30 C14 28 19 30 22 35 C16 38 10 36 8 30 Z M40 30 C34 28 29 30 26 35 C32 38 38 36 40 30 Z M12 42 h24"/>`),
    claycart: svgWrap(`<path d="M10 26 h24 l-4 10 h-16 Z"/><circle cx="17" cy="40" r="4"/><circle cx="31" cy="40" r="4"/><path d="M34 26 l8 -8"/>`),
    shadowowl: svgWrap(`<ellipse cx="24" cy="24" rx="13" ry="17"/><circle cx="19" cy="20" r="3.4"/><circle cx="29" cy="20" r="3.4"/><path d="M22 27 h4 l-2 3 Z M14 12 l4 4 M34 12 l-4 4"/>`),
    hoopoe: svgWrap(`<path d="M14 36 C16 24 24 16 34 14 L42 10 L35 18 C36 28 30 38 20 40 Z"/><path d="M20 16 C18 10 20 5 24 3 M25 15 C25 9 28 5 32 4"/><circle cx="31" cy="19" r="1.6"/><path d="M20 40 v5 M26 39 v5"/>`),
    brokenmask: svgWrap(`<path d="M8 14 C14 9 20 8 24 10 L22 20 L26 26 L23 38 C15 36 8 26 8 14 Z"/><path d="M24 10 C30 8 36 9 40 14 C40 26 33 36 25 38 L27 27 L23 21 Z"/><circle cx="16" cy="20" r="1.8"/><circle cx="33" cy="20" r="1.8"/>`),
    snake: svgWrap(`<path d="M12 38 C22 38 12 28 22 26 C32 24 24 14 34 12"/><path d="M34 12 l6 -4 M34 12 l7 1"/><circle cx="32" cy="13" r="1.4"/>`),
    dragon: svgWrap(`<path d="M12 40 C10 26 18 16 30 14 L38 8 L36 16 C40 22 36 30 28 30 L34 36 L24 34 C20 40 14 42 12 40 Z"/><circle cx="32" cy="16" r="1.6"/><path d="M18 22 l-6 -4 M20 30 l-7 1"/>`),
    goldmountain: svgWrap(`<path d="M6 42 L20 16 L28 28 L34 18 L44 42 Z"/><path d="M20 16 l-3 6 M20 16 l4 5"/><circle cx="38" cy="10" r="3.4"/>`),
    brokenring: svgWrap(`<path d="M16 12 a13 13 0 1 0 14 4"/><path d="M31 8 l4 6 M35 14 l-6 1"/><circle cx="24" cy="10" r="3"/>`),
    papyrus: svgWrap(`<path d="M14 6 h20 M14 6 v32 M34 6 v32 M14 38 h20"/><path d="M19 14 h10 M19 21 h10 M19 28 h7"/><circle cx="14" cy="6" r="2.4"/><circle cx="34" cy="6" r="2.4"/>`),
    tear: svgWrap(`<path d="M24 5 C24 5 12 20 12 29 a12 12 0 0 0 24 0 C36 20 24 5 24 5 Z"/><path d="M18 30 a6 6 0 0 0 5 6"/>`),
    gazelle: svgWrap(`<path d="M18 42 V24 M30 42 V24 M14 24 h20"/><path d="M20 24 C16 16 14 10 15 4 M28 24 C32 16 34 10 33 4"/><circle cx="24" cy="27" r="2"/>`),
    ladder: svgWrap(`<path d="M17 44 V6 M31 44 V6 M17 14 h14 M17 23 h14 M17 32 h14"/><path d="M24 6 l-4 -3 M24 6 l4 -3"/>`),
    tortoise: svgWrap(`<path d="M8 34 a16 12 0 0 1 32 0 Z"/><path d="M16 26 l6 6 M28 24 l-4 8 M36 30 h6 a3 3 0 0 1 -3 4"/><path d="M14 38 v4 M32 38 v4"/>`),
    spiderweb: svgWrap(`<path d="M24 24 L24 5 M24 24 L41 12 M24 24 L43 30 M24 24 L34 43 M24 24 L14 43 M24 24 L5 30 M24 24 L7 12"/><path d="M15 15 a13 13 0 0 1 18 0 M11 24 a15 15 0 0 0 26 8 M17 35 a10 10 0 0 1 -6 -11"/><circle cx="24" cy="24" r="2.2"/>`),
    baobab: svgWrap(`<path d="M20 44 C21 34 21 26 19 18 M28 44 C27 34 27 26 29 18 M19 18 C14 14 10 12 6 12 M29 18 C34 14 38 12 42 12 M24 17 V7 M19 18 C17 12 16 9 13 6 M29 18 C31 12 32 9 35 6"/><path d="M14 44 h20"/>`),
    kora: svgWrap(`<circle cx="24" cy="34" r="10"/><path d="M24 24 V5 M17 8 h14"/><path d="M19 24 L14 6 M29 24 L34 6"/>`),
    ark: svgWrap(`<rect x="10" y="20" width="28" height="16"/><path d="M10 20 l4 -6 h20 l4 6 M14 36 v6 M34 36 v6"/><circle cx="24" cy="28" r="3"/>`),
    dhow: svgWrap(`<path d="M24 5 v26 M24 7 C32 13 36 20 37 29 L24 29"/><path d="M8 36 C14 40 34 40 42 34 L38 42 H14 Z"/>`),
    brokenarch: svgWrap(`<path d="M10 44 V24 a14 14 0 0 1 12 -13 M38 44 V26 a14 14 0 0 0 -6 -11"/><path d="M24 11 l-3 6 5 3 -4 6"/>`),
    acacia: svgWrap(`<path d="M24 44 V22 M24 30 C18 26 14 24 8 24 M24 26 C30 22 36 20 42 21"/><path d="M6 20 a20 6 0 0 1 36 -2"/>`),
    lion: svgWrap(`<circle cx="24" cy="24" r="9"/><path d="M24 7 v5 M24 36 v5 M7 24 h5 M36 24 h5 M12 12 l4 4 M36 12 l-4 4 M12 36 l4 -4 M36 36 l-4 -4"/><circle cx="21" cy="22" r="1.2"/><circle cx="27" cy="22" r="1.2"/>`),
    nightbird: svgWrap(`<path d="M8 30 C16 18 28 12 40 14 C34 18 32 22 33 27 C26 24 18 26 12 34 Z"/><circle cx="34" cy="17" r="1.4"/><path d="M14 38 l-3 6 M20 36 l-1 7"/>`),
    fishhook: svgWrap(`<path d="M30 5 v24 a10 10 0 1 1 -16 -8"/><path d="M14 21 l-4 -7 M14 21 l7 -3"/><circle cx="30" cy="5" r="2"/>`),
    gardenhat: svgWrap(`<path d="M6 32 a18 5 0 0 0 36 0 a18 5 0 0 0 -36 0"/><path d="M15 30 a9 9 0 0 1 18 0"/><path d="M15 27 h18"/>`),
    axe: svgWrap(`<path d="M14 44 L34 12"/><path d="M28 8 C36 6 42 10 43 17 C37 15 31 17 27 21 Z"/>`),
    emu: svgWrap(`<path d="M16 44 V30 M24 44 V30"/><path d="M10 30 a12 9 0 0 1 22 -4 l8 -12"/><circle cx="42" cy="12" r="2.6"/><path d="M44 13 l5 2"/>`),
    volcano: svgWrap(`<path d="M6 42 L19 16 h10 L42 42 Z"/><path d="M19 16 l5 6 5 -6"/><path d="M24 10 c-3 -3 3 -4 0 -7"/>`),
    canoe: svgWrap(`<path d="M5 30 C14 38 34 38 43 28 L38 40 H12 Z"/><path d="M24 30 V10 M24 12 l10 10 H24"/>`)

  };

  /* 作家ごとのテーマ（色＋モチーフ） */
  const AUTHOR_THEMES = {
    poe: { theme: "crow", motif: MOTIFS.feather },
    maupassant: { theme: "rococo", motif: MOTIFS.necklace },
    villiers: { theme: "fog", motif: MOTIFS.thorn },
    wilde: { theme: "ethereal", motif: MOTIFS.carnation },
    barbey: { theme: "noir", motif: MOTIFS.goblet },
    huysmans: { theme: "cathedral", motif: MOTIFS.arch },
    dannunzio: { theme: "laurus", motif: MOTIFS.laurel },
    baudelaire: { theme: "spleen", motif: MOTIFS.poppy },
    rimbaud: { theme: "bateau", motif: MOTIFS.boat },
    masoch: { theme: "pelz", motif: MOTIFS.ermine },
    hoffmann: { theme: "nacht", motif: MOTIFS.eye },
    gogol: { theme: "steppe", motif: MOTIFS.wheat },
    beardsley: { theme: "ink", motif: MOTIFS.peacock },
    rossetti: { theme: "damozel", motif: MOTIFS.lily },
    dowson: { theme: "cynara", motif: MOTIFS.marguerite },
    schwob: { theme: "masque", motif: MOTIFS.mask },
    lorrain: { theme: "phocas", motif: MOTIFS.orchid },
    swinburne: { theme: "thalassa", motif: MOTIFS.wave },
    gourmont: { theme: "faune", motif: MOTIFS.faun },
    mirbeau: { theme: "jardin", motif: MOTIFS.iris },
    rachilde: { theme: "venus", motif: MOTIFS.cat },
    mary_shelley: { theme: "storm", motif: MOTIFS.bolt },
    gautier: { theme: "email", motif: MOTIFS.cameo },
    rodenbach: { theme: "canal", motif: MOTIFS.swan },
    becquer: { theme: "luna", motif: MOTIFS.olive },
    przybyszewski: { theme: "messe", motif: MOTIFS.candle },
    jacobsen: { theme: "fjord", motif: MOTIFS.briar },
    couperus: { theme: "parel", motif: MOTIFS.lotus },
    zeyer: { theme: "bohemia", motif: MOTIFS.star },
    csath: { theme: "opium", motif: MOTIFS.lily2 },
    sa_carneiro: { theme: "ouro", motif: MOTIFS.lyre },
    matos: { theme: "gric", motif: MOTIFS.linden },
    leino: { theme: "helka", motif: MOTIFS.kantele },
    obstfelder: { theme: "kors", motif: MOTIFS.cross },
    hansson: { theme: "sensitiva", motif: MOTIFS.mimosa },
    lugones: { theme: "pampa", motif: MOTIFS.sun },
    sade: { theme: "bastille", motif: MOTIFS.key },
    laclos: { theme: "cachet", motif: MOTIFS.letter },
    crebillon: { theme: "sopha", motif: MOTIFS.sofa },
    restif: { theme: "lanterne", motif: MOTIFS.lantern },
    diderot: { theme: "encyclopedie", motif: MOTIFS.gear },
    mirabeau: { theme: "tribune", motif: MOTIFS.flame },
    peladan: { theme: "rose_croix", motif: MOTIFS.rosecross },
    louys: { theme: "aphrodite", motif: MOTIFS.shell },
    apollinaire: { theme: "calligramme", motif: MOTIFS.eiffel },
    uzanne: { theme: "bibliophile", motif: MOTIFS.book },
    marivaux: { theme: "marianne", motif: MOTIFS.ribbon },
    bloy: { theme: "desespere", motif: MOTIFS.staff },
    mendes: { theme: "oiseaux", motif: MOTIFS.bird },
    samain: { theme: "infante", motif: MOTIFS.crown },
    verhaeren: { theme: "flamandes", motif: MOTIFS.windmill },
    lemonnier: { theme: "possede", motif: MOTIFS.heart },
    lionel_johnson: { theme: "dark_angel", motif: MOTIFS.wing },
    hodgson: { theme: "borderland", motif: MOTIFS.house },
    stoker: { theme: "dracula", motif: MOTIFS.bat },
    stevenson: { theme: "hyde", motif: MOTIFS.potion },
    montesquieu: { theme: "persanes", motif: MOTIFS.crescent },
    walpole: { theme: "otranto", motif: MOTIFS.helmet },
    radcliffe: { theme: "udolpho", motif: MOTIFS.veil },
    beckford: { theme: "vathek", motif: MOTIFS.tower },
    maturin: { theme: "melmoth", motif: MOTIFS.hourglass },
    john_gray: { theme: "silverpoints", motif: MOTIFS.stylus },
    symons: { theme: "seven_arts", motif: MOTIFS.dancer },
    le_gallienne: { theme: "vagabonds", motif: MOTIFS.leaf },
    mr_james: { theme: "antiquary", motif: MOTIFS.scroll },
    blackwood: { theme: "willows", motif: MOTIFS.willow },
    crebillon_pere: { theme: "rhadamiste", motif: MOTIFS.dagger },
    nerval: { theme: "aurelia", motif: MOTIFS.lobster },
    henry_james: { theme: "screw", motif: MOTIFS.screw },
    reeve: { theme: "baron", motif: MOTIFS.shield },
    prevost: { theme: "manon", motif: MOTIFS.camellia },
    cazotte: { theme: "diable", motif: MOTIFS.camel },
    voltaire: { theme: "ferney", motif: MOTIFS.quill },
    denon: { theme: "lendemain", motif: MOTIFS.moon },
    chamfort: { theme: "maximes", motif: MOTIFS.mirror },
    merimee: { theme: "carmen", motif: MOTIFS.fan },
    lefanu: { theme: "carmilla", motif: MOTIFS.castle },
    vernon_lee: { theme: "hauntings", motif: MOTIFS.ghost },
    machen: { theme: "pan", motif: MOTIFS.horn },
    chambers: { theme: "yellow", motif: MOTIFS.sign },
    nodier: { theme: "smarra", motif: MOTIFS.cloud },
    bertrand: { theme: "gaspard", motif: MOTIFS.gargoyle },
    lautreamont: { theme: "poesies", motif: MOTIFS.crystal },
    verlaine: { theme: "saturne", motif: MOTIFS.saturn },
    mallarme: { theme: "divagations", motif: MOTIFS.dice },
    benson: { theme: "tower_room", motif: MOTIFS.door },
    corbiere: { theme: "amours_jaunes", motif: MOTIFS.anchor },
    cros: { theme: "coffret", motif: MOTIFS.box },
    shiel: { theme: "zaleski", motif: MOTIFS.chalice2 },
    oliphant: { theme: "beleaguered", motif: MOTIFS.olivebranch },
    hogg: { theme: "justified", motif: MOTIFS.shepherd },
    riddell: { theme: "uninhabited", motif: MOTIFS.window },
    hearn: { theme: "kwaidan", motif: MOTIFS.crab },
    bierce: { theme: "carcosa", motif: MOTIFS.owl },
    gilman: { theme: "wallpaper", motif: MOTIFS.pattern },
    tarchetti: { theme: "fosca", motif: MOTIFS.skullflower },
    valle_inclan: { theme: "sonata", motif: MOTIFS.rose2 },
    hamsun: { theme: "sult", motif: MOTIFS.pencil },
    strindberg: { theme: "inferno", motif: MOTIFS.alembic },
    yeats: { theme: "secret_rose", motif: MOTIFS.secretrose },
    schnitzler: { theme: "gustl", motif: MOTIFS.sabre },
    andreyev: { theme: "red_laugh", motif: MOTIFS.laughsun },
    soderberg: { theme: "doktor_glas", motif: MOTIFS.medicinebottle },
    pirandello: { theme: "mattia", motif: MOTIFS.puppet },
    unamuno: { theme: "niebla", motif: MOTIFS.mist },
    lerberghe: { theme: "eve", motif: MOTIFS.apple },
    emants: { theme: "bekentenis", motif: MOTIFS.waxseal },
    hlavacek: { theme: "kantilena", motif: MOTIFS.violin },
    george_moore: { theme: "confessions", motif: MOTIFS.palette },
    hawthorne: { theme: "manse", motif: MOTIFS.moss },
    papadiamantis: { theme: "fonissa", motif: MOTIFS.well },
    eminescu: { theme: "dionis", motif: MOTIFS.moonflower },
    pessoa: { theme: "mensagem", motif: MOTIFS.shieldcross },
    pardo_bazan: { theme: "ulloa", motif: MOTIFS.manor },
    eca_queiros: { theme: "basilio", motif: MOTIFS.cuco },
    heym: { theme: "irre", motif: MOTIFS.sunface },
    quyou: { theme: "jiandeng", motif: MOTIFS.jiandeng },
    luxun: { theme: "yecao", motif: MOTIFS.wildgrass },
    yudafu: { theme: "chenlun", motif: MOTIFS.plumrain },
    mushiying: { theme: "gongmu", motif: MOTIFS.tombstone },
    yi_sang: { theme: "nalgae", motif: MOTIFS.brokenwing },
    kim_dongin: { theme: "gwangyeom", motif: MOTIFS.pianoflame },
    lai_he: { theme: "chengzai", motif: MOTIFS.steelyard },
    tagore: { theme: "gitanjali", motif: MOTIFS.stonearch },
    rokeya: { theme: "sultana", motif: MOTIFS.dome },
    naidu: { theme: "threshold", motif: MOTIFS.goldenlotus },
    shudraka: { theme: "claycart", motif: MOTIFS.claycart },
    hedayat: { theme: "bufkur", motif: MOTIFS.shadowowl },
    attar: { theme: "mantiq", motif: MOTIFS.hoopoe },
    gibran: { theme: "madman", motif: MOTIFS.brokenmask },
    vazha_pshavela: { theme: "vazha", motif: MOTIFS.snake },
    nguyen_du_vn: { theme: "truyenky", motif: MOTIFS.dragon },
    sunthorn_phu: { theme: "nirat", motif: MOTIFS.goldmountain },
    merari_siregar: { theme: "azab", motif: MOTIFS.brokenring },
    egyptian_tales: { theme: "papyrus", motif: MOTIFS.papyrus },
    manfaluti: { theme: "tear", motif: MOTIFS.tear },
    shawqi: { theme: "gazelle", motif: MOTIFS.gazelle },
    perpetua: { theme: "ladder", motif: MOTIFS.ladder },
    southern_nigeria_tellers: { theme: "tortoise", motif: MOTIFS.tortoise },
    akan_tellers: { theme: "spiderweb", motif: MOTIFS.spiderweb },
    hayford: { theme: "baobab", motif: MOTIFS.baobab },
    manding_griots: { theme: "kora", motif: MOTIFS.kora },
    ethiopian_tradition: { theme: "ark", motif: MOTIFS.ark },
    zanzibar_tellers: { theme: "dhow", motif: MOTIFS.dhow },
    sayyid_abdallah: { theme: "brokenarch", motif: MOTIFS.brokenarch },
    schreiner: { theme: "acacia", motif: MOTIFS.acacia },
    plaatje: { theme: "lion", motif: MOTIFS.lion },
    rabearivelo: { theme: "nightbird", motif: MOTIFS.nightbird },
    maori_tradition: { theme: "fishhook", motif: MOTIFS.fishhook },
    mansfield: { theme: "gardenhat", motif: MOTIFS.gardenhat },
    baynton: { theme: "axe", motif: MOTIFS.axe },
    yuwaalaraay_tellers: { theme: "emu", motif: MOTIFS.emu },
    kalakaua: { theme: "volcano", motif: MOTIFS.volcano },
    fiji_tellers: { theme: "canoe", motif: MOTIFS.canoe }
  };
  const DEFAULT_THEME = { theme: "", motif: MOTIFS.fern };
  const themeOf = (authorId) => AUTHOR_THEMES[authorId] || DEFAULT_THEME;

  /* ---------- 状態 ---------- */
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }
  function saveJSON(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }

  const state = {
    currentView: "view-home",
    selectedCountryId: null,
    selectedAuthorId: null,
    shelfTab: "favorites",
    activeWorkId: null,
    activeMode: "jp",
    readerLayout: "vertical-page",
    barsVisible: true,
    currentPage: 1,
    totalPages: 1,
    totalChars: 0,
    filters: { tag: null, bucket: null, sort: "new", movement: null, country: null, content: [], limit: 60 },
    authorMovement: null,
    authorSort: "birth",
    favorites: loadJSON(STORAGE_KEYS.FAVORITES, []),
    progress: loadJSON(STORAGE_KEYS.PROGRESS, {}),
    memos: loadJSON(STORAGE_KEYS.MEMOS, {}),
    memoEditingId: null,
    fontSize: localStorage.getItem(STORAGE_KEYS.FONT_SIZE) || "md"
  };

  const $ = (sel) => document.querySelector(sel);
  const els = {
    searchInput: $("#search-input"),
    clearSearchBtn: $("#clear-search-btn"),
    searchSection: $("#search-results-section"),
    searchList: $("#search-results-list"),
    continueSection: $("#continue-section"),
    continueCard: $("#continue-card"),
    homeWorks: $("#home-works-list"),
    homeAuthors: $("#home-authors-list"),
    countriesList: $("#countries-list"),
    authorsList: $("#authors-list"),
    authorsTitle: $("#authors-title"),
    authorsLede: $("#authors-lede"),
    backToCountriesBtn: $("#back-to-countries-btn"),
    showAllAuthorsBtn: $("#show-all-authors-btn"),
    authorDetailHead: $("#author-detail-head"),
    authorDetailKicker: $("#author-detail-kicker"),
    authorDetailMotif: $("#author-detail-motif"),
    authorDetailName: $("#author-detail-name"),
    authorDetailOrig: $("#author-detail-orig"),
    authorDetailMeta: $("#author-detail-meta"),
    authorDetailWorks: $("#author-detail-works"),
    shelfFavorites: $("#shelf-favorites-list"),
    shelfHistory: $("#shelf-history-list"),
    shelfMemos: $("#shelf-memos-list"),
    readingStats: $("#reading-stats"),
    readerOverlay: $("#reader-overlay"),
    readerViewport: $("#reader-viewport"),
    readerBook: $("#reader-book"),
    readerLoading: $("#reader-loading"),
    readerHeaderTitle: $("#reader-header-title"),
    readerHeaderAuthor: $("#reader-header-author"),
    readerBookmarkBtn: $("#reader-bookmark-btn"),
    readerLayoutBtn: $("#reader-layout-btn"),
    readerPageIndicator: $("#reader-page-indicator"),
    readerEta: $("#reader-eta"),
    folioTitle: $("#reader-folio-title"),
    folioPage: $("#reader-folio-page"),
    tagChips: $("#tag-chips"),
    movementChips: $("#movement-chips"),
    countryChips: $("#country-chips"),
    contentChips: $("#content-chips"),
    worksCount: $("#works-count"),
    worksMoreBtn: $("#works-more-btn"),
    authorMovementChips: $("#author-movement-chips"),
    authorSortSelect: $("#author-sort-select"),
    timeChips: $("#time-chips"),
    sortSelect: $("#sort-select"),
    timelineWrap: $("#timeline-wrap"),
    tocDrawer: $("#toc-drawer"),
    tocList: $("#toc-list"),
    memoDrawer: $("#memo-drawer"),
    memoInput: $("#memo-input"),
    memoContext: $("#memo-context"),
    memoList: $("#memo-list"),
    memoSaveBtn: $("#memo-save-btn"),
    memoCancelEditBtn: $("#memo-cancel-edit-btn"),
    tocBackdrop: $("#toc-backdrop"),
    cmdPalette: $("#cmd-palette"),
    cmdInput: $("#cmd-input"),
    cmdResults: $("#cmd-results"),
    toastRegion: $("#toast-region")
  };

  /* ---------- 小物 ---------- */
  const getCountriesData = () => (typeof COUNTRIES !== "undefined" ? COUNTRIES : []);
  const getAuthorsData = () => (typeof AUTHORS !== "undefined" ? AUTHORS : []);
  const getWorksData = () => (typeof WORKS !== "undefined" ? WORKS : []);
  const getAuthor = (id) => getAuthorsData().find((a) => a.id === id) || { name: "不明", origName: "", lifespan: "" };
  const getCountry = (id) => getCountriesData().find((c) => c.id === id) || { name: "その他", en: "OTHER" };

  function parseRuby(text) {
    const s = String(text || "");
    /* 高速パス：大半の行はルビもHTML特殊文字も含まないので、そのまま返す */
    if (s.indexOf("｜") === -1 && s.indexOf("&") === -1 && s.indexOf("<") === -1 && s.indexOf(">") === -1) return s;
    const escaped = s
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    return escaped.replace(/｜([^《\n]+)《([^》\n]+)》/g, "<ruby>$1<rt>$2</rt></ruby>");
  }
  function stripRuby(text) {
    return String(text || "").replace(/｜([^《\n]+)《[^》\n]+》/g, "$1");
  }
  function escapeAttr(str) {
    return String(str == null ? "" : str).replace(/"/g, "&quot;");
  }
  const getProgressKey = (workId, mode) => `${workId}__${mode || "jp"}`;
  function getFirstAvailableMode(work) {
    const modes = work.modes || {};
    if (modes.jp) return "jp";
    if (modes.orig) return "orig";
    return "jp";
  }
  function workNo(work) {
    const idx = getWorksData().findIndex((w) => w.id === work.id);
    return `No. ${String(idx + 1).padStart(2, "0")}`;
  }
  function toast(msg) {
    const t = document.createElement("div");
    t.className = "toast";
    t.textContent = msg;
    els.toastRegion.appendChild(t);
    setTimeout(() => t.remove(), 2600);
  }

  /* ---------- 作品行 ---------- */
  const CHARS_PER_MIN = 450;
  const minutesOf = (work) => (work.chars ? work.chars / CHARS_PER_MIN : null);
  function fmtDuration(min) {
    if (min == null || !isFinite(min)) return "";
    const m = Math.max(1, Math.round(min));
    if (m < 60) return `約${m}分`;
    const h = Math.floor(m / 60);
    const r = m % 60;
    return r >= 10 ? `約${h}時間${r}分` : `約${h}時間`;
  }
  const TIME_BUCKETS = [
    { id: "s", label: "〜30分", test: (m) => m <= 30 },
    { id: "m", label: "〜1時間", test: (m) => m > 30 && m <= 60 },
    { id: "l", label: "〜3時間", test: (m) => m > 60 && m <= 180 },
    { id: "xl", label: "3時間〜", test: (m) => m > 180 }
  ];

  function modeButtonsHTML(work) {
    return `<div class="mode-btn-group">${["jp", "orig"].map((m) => {
      const has = Boolean(work.modes && work.modes[m]);
      return `<button type="button" class="mode-btn" data-open-work="${escapeAttr(work.id)}" data-mode="${m}" ${has ? "" : "disabled"}>${MODE_LABELS[m]}</button>`;
    }).join("")}</div>`;
  }

  function workRowHTML(work, opts) {
    const author = getAuthor(work.authorId);
    const country = getCountry(work.countryId);
    const t = themeOf(work.authorId);
    const isFav = state.favorites.includes(work.id);
    const prog = ["jp", "orig"]
      .map((m) => state.progress[getProgressKey(work.id, m)])
      .filter(Boolean)
      .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))[0];
    const progNote = prog && prog.totalPages > 1
      ? `<span class="work-progress-note">${MODE_LABELS[prog.mode] || "訳文"} ${prog.page}/${prog.totalPages}頁</span>`
      : "";
    const tags = (work.tags || []).map((tg) => `<span class="work-tag">${escapeAttr(tg)}</span>`).join("");
    const contentTags = (work.contentTags || []).map((tg) => `<span class="work-tag content-tag">${escapeAttr(tg)}</span>`).join("");
    return `
      <article class="work-row" data-theme="${t.theme}">
        <span class="work-no">${workNo(work)}</span>
        <div class="work-main">
          <div class="work-head">
            <h3 class="work-title">${parseRuby(work.title)}</h3>
            ${tags}${contentTags}
          </div>
          <p class="work-meta">
            <span>${author.name} · <i class="work-orig-inline">${escapeAttr(work.originalTitle)}</i></span>
            ${work.year ? `<span class="work-year">${escapeAttr(work.yearLabel || String(work.year))}年</span>` : ""}
          </p>
          ${opts && opts.synopsis && work.synopsis ? `<p class="work-synopsis">${escapeAttr(work.synopsis)}</p>` : ""}
          <div class="work-actions">${modeButtonsHTML(work)}${minutesOf(work) ? `<span class="work-time">読了目安 ${fmtDuration(minutesOf(work))}</span>` : ""}${progNote}</div>
        </div>
        <button type="button" class="fav-btn ${isFav ? "is-fav" : ""}" data-fav="${escapeAttr(work.id)}" aria-label="お気に入り">${isFav ? "★" : "☆"}</button>
      </article>`;
  }

  function authorPlateHTML(author) {
    const t = themeOf(author.id);
    const country = getCountry(author.countryId);
    const count = getWorksData().filter((w) => w.authorId === author.id).length;
    return `
      <button type="button" class="author-plate" data-theme="${t.theme}" data-author="${escapeAttr(author.id)}">
        <span class="plate-motif">${t.motif}</span>
        <span>
          <span class="plate-name">${author.name}</span>
          <span class="plate-orig">${author.origName}</span>
          <span class="plate-meta">${author.lifespan} · ${country.name} · 作品 ${count}${author.movements ? " · " + author.movements.join("／") : ""}</span>
        </span>
        <span class="plate-arrow">→</span>
      </button>`;
  }

  /* ---------- 描画 ---------- */
  const MOVEMENTS = ["ロマン主義","ゴシック","写実主義","自然主義","高踏派","象徴主義","デカダンス","耽美主義","モダニズム","モダニスモ","リベルタン文学","表現主義","志怪・伝奇","スーフィー文学","口承文学"];
  const CONTENT_TAGS = ["愛","死","夢","狂気","宗教","罪","運命","復讐","喪失","孤独","欲望","美","芸術","青春","老い","家族","女性","芸術家","子供","貴族","農民","聖職者","犯罪者","旅人","都市","田舎","海","森","城・館","異国","古代","中世","歴史","幻想","怪奇","恐怖","神秘","風刺","ユーモア","残酷","官能","病","戦争","革命","推理","童話・伝説","神話"];
  function chipRow(el, items, isActive, onClick) {
    if (!el) return;
    el.innerHTML = items.map((it) => `<button type="button" class="chip ${isActive(it.value) ? "active" : ""}" data-value="${escapeAttr(it.value)}">${escapeAttr(it.label)}</button>`).join("");
    el.querySelectorAll("[data-value]").forEach((b) => b.addEventListener("click", () => onClick(b.dataset.value)));
  }
  function renderFilters() {
    const tags = [];
    getWorksData().forEach((w) => (w.tags || []).forEach((tg) => { if (!tags.includes(tg)) tags.push(tg); }));
    chipRow(els.movementChips, MOVEMENTS.map((m) => ({ value: m, label: m })),
      (v) => state.filters.movement === v,
      (v) => { state.filters.movement = state.filters.movement === v ? null : v; state.filters.limit = 60; renderFilters(); renderHomeWorks(); });
    chipRow(els.countryChips, getCountriesData().map((c) => ({ value: c.id, label: c.name })),
      (v) => state.filters.country === v,
      (v) => { state.filters.country = state.filters.country === v ? null : v; state.filters.limit = 60; renderFilters(); renderHomeWorks(); });
    chipRow(els.contentChips, CONTENT_TAGS.map((m) => ({ value: m, label: m })),
      (v) => state.filters.content.includes(v),
      (v) => { const i = state.filters.content.indexOf(v); if (i >= 0) state.filters.content.splice(i, 1); else state.filters.content.push(v); state.filters.limit = 60; renderFilters(); renderHomeWorks(); });
    chipRow(els.tagChips, tags.map((tg) => ({ value: tg, label: tg })),
      (v) => state.filters.tag === v,
      (v) => { state.filters.tag = state.filters.tag === v ? null : v; state.filters.limit = 60; renderFilters(); renderHomeWorks(); });
    chipRow(els.timeChips, TIME_BUCKETS.map((bk) => ({ value: bk.id, label: bk.label })),
      (v) => state.filters.bucket === v,
      (v) => { state.filters.bucket = state.filters.bucket === v ? null : v; state.filters.limit = 60; renderFilters(); renderHomeWorks(); });
    if (els.sortSelect) els.sortSelect.value = state.filters.sort;
  }

  const TITLE_YOMI = {
"phantom_lover": "ゆうれいこいびと", "great_god_pan": "おおいなるかみパン", "king_in_yellow": "きいろごろものおう", "oblat": "しゅうどういんせいかつ", "art_moderne_huysmans": "げんだいげいじゅつ", "innocente": "つみなきもの", "vergini_rocce": "いわのしょじょたち", "sensations_histoire": "さくひんとひとびと／れきしのかんかく", "bas_bleus": "さくひんとひとびと／あおくつしたたち", "historiens_barbey": "さくひんとひとびと／れきしかたち", "sensations_art": "さくひんとひとびと／げいじゅつのかんかく", "romanciers_hier": "さくひんとひとびと／きのうきょうのしょうせつか", "de_histoire_barbey": "さくひんとひとびと／れきしについて", "ce_qui_ne_meurt_pas": "しなないもの", "lettres_amie_barbey": "ゆうじんへのてがみ", "prophetes_passe": "かこのよげんしゃたち", "amour_impossible": "ふかのうなあい／ハンニバルのゆびわ", "poussieres_barbey": "ちり", "vie_comedienne": "じょゆうのしょうがい", "revelateur_globe": "せかいのけいじしゃ／コロンブス",
"point_lendemain": "あすはない",
"romans_voltaire": "てつがくてきコントしゅう",
"crimes_amour": "あいのつみ", "historiettes_sade": "しょうわ・ものがたり・ファブリオしゅう", "correspondance_inedite": "みかんしょかんしゅう", "cahiers_personnels": "こじんてちょう", "textes_politiques_sade": "せいじぶんしょにへん", "marquis_sade_janin": "サドこうしゃく", "liaisons_dangereuses": "きけんなかんけい", "education_femmes": "じょせいきょういくについて", "egarements_coeur": "こころとせいしんのまよい", "nuit_moment": "よるとしゅんかん", "derniere_aventure": "よんじゅうごさいおとこのさいごのぼうけん", "vie_mon_pere": "ちちのしょうがい", "paysan_perverti": "だらくしたのうみん", "jacques_fataliste": "うんめいろんしゃジャックとそのしゅじん", "bijoux_indiscrets": "ふきんしんなほうせきほか", "religieuse_diderot": "しゅうどうじょほか", "curieuse": "こうきしんのおんな", "initiation_sentimentale": "かんじょうのてほどき", "son_altesse_femme": "じょせいでんか",
"dorci": "ドルシ、あるいはうんめいのきみょうさ", "oxtiern": "オクスティエルン、あるいはほうとうのふこう", "chansons_bilitis": "ビリティスのうた", 
"odas_seculares": "せいきのしょうが", "problema_feminista": "じょせいもんだい", "crepusculos_jardin": "にわのたそがれ", "poemas_solariegos": "こきょうのし",
"fuerzas_extranas": "きみょうなちから", "cuentos_fatales": "しゅくめいのものがたり", "angel_sombra": "かげのてんし", "lunario_sentimental": "かんしょうげっれき", "montanas_oro": "きんのやまやま", "libro_fiel": "ちゅうじつのしょ", "cuentos_lugones": "たんぺんしゅう", "imperio_jesuitico": "イエズスかいていこく", "historia_sarmiento": "サルミエントでん", "elogio_ameghino": "アメギーノさん", "mi_beligerancia": "わがこうせん", "industrias_atenas": "アテナイのさんぎょう", "libro_paisajes": "ふうけいのしょ",
"notturno_hansson": "やそうきょく", "dikter_vers_prosa": "いんぶんとさんぶんのし", "forlofvade_landet": "やくそくのち", "materialismen": "ぶんがくにおけるゆいぶつろん", "tidens_kvinnor": "じだいのじょせいたち", "resan_hem_1": "ききょうだいいちぶ", "resan_hem_2": "ききょうだいにぶ", "fore_giftermalet": "けっこんのまえに", "karlekens_trangmal": "あいのくきょう", "rustgarden": "のうじょう", "kaserier_mystik": "しんぴしゅぎかんだん", "literara_silhouetter": "ぶんがくてきシルエット", "folkens_visor": "みんしゅうのうた", "nya_visor": "あたらしいうた", "tolke_seere": "かいしゃくしゃとよげんしゃ", "junges_skandinavien": "わかきスカンディナヴィア", "psychologie_individuum": "こせいのしんりがくのために",
"delutani_alom": "ごごのゆめ", "zeneszerzo_portrek": "さっきょくかのしょうぞう", "dispersao": "さんいつ", "loucura": "きょうき", "novele_matos": "ちゅうへんゆーもあふうし", "vapauden_kirja": "じゆうのしょ",
"tri_legendy": "じゅうじかのみっつのでんせつ", "dum_tonouci_hvezdy": "しずむほしのいえ", "fantasticke_povidky": "げんそうたんぺんしゅう", "kristina_zazracna": "きせきのクリスティーナ", "obnovene_obrazy_1": "よみがえったかいがいち", "soumraku_bohu": "かみがみのたそがれに", "letopisy_lasky_1": "あいのねんだいきだいいっかん", "letopisy_lasky_2": "あいのねんだいきだいにかん", "letopisy_lasky_3": "あいのねんだいきだいさんかん", "letopisy_lasky_4": "あいのねんだいきだいよんかん", "nove_basne": "しんししゅう", "dramaticka_1": "ぎきょくしゅういち", "dramaticka_2": "ぎきょくしゅうに",
"totenmesse": "ししゃのミサ", "dzieci_szatana": "あくまのこら", "snieg": "ゆき", "dla_szczescia": "こうふくのために", "zur_psychologie": "こじんのしんりがくのために", "vigilien": "つや", "de_profundis_prz": "しんえんより", "der_schrei": "さけび", "synowie_ziemi": "だいちのこら", "powrot": "きかん", "miasto": "とし", "moi_wspolczesni": "わたしのどうじだいじん", "udvalgte_digte": "しせん", "extaze": "こうこつ", "langs_lijnen": "ぜんじせいのせんにそって", "reis_impressies": "たびのいんしょう", "noodlot": "しゅくめい", "korte_arabesken": "みじかいアラベスク", "zwevende_schaakbord": "うかぶチェスばん", "verliefde_ezel": "こいするろば", "komedianten": "きげきやくしゃたち", "majesteit": "へいか", "berg_van_licht": "ひかりのやま",
"mirage_rodenbach": "しんきろう",
"elite_rodenbach": "せいずい",
"foyer_champs": "ろべとや",
"hiver_mondain": "しゃこうかいのふゆ",
"mer_elegante": "ゆうがなうみ",
"tristesses": "かなしみ",
"jeunesse_blanche": "しろいせいしゅん",
"vies_encloses": "とざされたせい",
"regne_silence": "せいじゃくのしはい",
"voyage_yeux": "めのなかのたび",
"rouet_brumes": "きりのいとぐるま",
"vocation_rodenbach": "しょうめい",
"arbre": "き",
"carillonneur": "かねつきおとこ",
"bruges_morte": "しとぶるーじゅ",
dowson_poems: "ししゅう", comedy_masks: "かめんのきげき", coeur_double: "にじゅうのこころ", roi_masque_or: "おうごんかめんのおう", croisade_enfants: "こどものじゅうじぐん", vies_imaginaires: "そうぞうじょうのでんき", spicilege: "しゅうすいしゅう", etoile_bois: "きのほし", moeurs_diurnales: "にっかんしぞくのふうぞく", sang_dieux: "かみがみのち", modernites: "きんだいせい", griseries: "とうすい", dans_oratoire: "れいはいどうにて", buveurs_ames: "たましいをのむものたち", sensations_souvenirs: "かんかくとおもいで", demoniaque: "つかれたもの", ombre_ardente: "もえるかげ", ames_automne: "あきのたましい", histoires_masques: "かめんのものがたり", vice_errant: "さまようあくとく", temps_betes: "けものがはなしていたころ", poussieres_paris: "ぱりのちり", propos_ames: "そぼくなたましいのことば", ecole_vieilles: "ろうふじんのがっこう", crime_riches: "ふしゃのはんざい", treteau: "かせつぶたい", theatre_lorrain: "げきじょう", maison_dames: "ふじんのいえ", jonque_doree: "おうごんのじゃんく", princesses_ivoire: "ぞうげととうすいのおうじょたち", poems_ballads1: "しとばらーどだいいっしゅう", poems_ballads2: "しとばらーどだいにしゅう", poems_ballads3: "しとばらーどだいさんしゅう", queen_mother: "おうたいごうとろざもんど", songs_sunrise: "ひのでまえのうた", songs_two_nations: "ふたつのこくみんのうた", century_roundels: "ひゃくのろんでる", midsummer_holiday: "まなつのきゅうじつ", songs_springtides: "はるのおおしおのうた", studies_in_song: "うたのけんきゅう", miscellanies: "ざつろく", the_sisters: "しまい", studies_prose_poetry: "さんぶんとしとのけんきゅう", rosamund_lombards: "ろんばるでぃあのじょおうろざもんど", channel_passage: "かいきょうおうだん", klein_zaches: "こつぁっへす、つうしょうつぃんのーばー", deuxieme_memorandum: "だいにかくしょ", pensees_detachees: "だんそう／じょせいについてのだんぺん", under_the_hill: "おかのした／さんぶんといんぶんのえっせい", beardsley_last_letters: "さいごのしょかん", rossetti_poems: "ししゅう", rossetti_family1: "かぞくしょかんとかいそう だいいっかん", rossetti_family2: "かぞくしょかんとかいそう だいにかん", loves_cross_currents: "あいのぎゃくりゅう", notes_poems_reviews: "しとひひょうについてのかくしょ", border_ballads: "こっきょうばらーど", posthumous_poems: "いこうししゅう", letters1: "しょかんしゅうだいいっかん", letters2: "しょかんしゅうだいにかん", under_microscope: "けんびきょうのしたで",
polemiques_hier: "きのうのろんそう","une_vie": "おんなのいっしょう", "boule_de_suif": "しぼうのかたまり", "clair_de_lune": "げっこう", "fort_comme_la_mort": "しのように つよく", "la_revolte": "はんぎゃく", "nouveau_monde": "しんせかい", "premieres_poesies": "しょきししゅう", "musee_antiques": "こっとうはくぶつかん", "la_bas": "かなた", "la_cathedrale": "だいせいどう", "en_menage": "ふうふ", "en_rade": "ていはくち", "drageoir": "こうりょうばこ", "a_vau_leau": "ひょうりゅう", "certains": "あるひとびと", "sainte_lydwine": "せいリドヴィナ", "en_route": "きと", "vieilles_actrices": "ろうじょゆうたち", "il_piacere": "かいらく", "libro_vergini": "しょじょのしょ", "poema_paradisiaco": "らくえんのし", "de_tout": "なんでもや", "trois_eglises": "みっつのきょうかいとさんにんのプリミティフ", "trionfo_morte": "しのしょうり", "citta_morta": "しせるみやこ", "la_gloria": "えいこう", "ridicules_temps": "じだいのわらいもの", "fleurs_du_mal": "あくのはな", "paradis": "じんこうらくえん", "curiosites": "びてきちんき", "epaves": "ざんがい", "posthumes": "いこうしゅう", "saison_enfer": "じごくのきせつ", "dernieres_polemiques": "さいごのろんそう", "theatre_contemporain1": "げんだいえんげき だいいちかん", "theatre_contemporain2": "げんだいえんげき だいにかん", "theatre_contemporain3": "げんだいえんげき だいさんかん", "baudelaire_lettres": "しょかんしゅう", "rimbaud_lettres": "しょかんしゅう", "memoranda": "かくしょ", "litterature_etrangere": "さくひんとひとびと がいこくぶんがく", "litterature_epistolaire": "さくひんとひとびと しょかんぶんがく", "memoires_historiques": "さくひんとひとびと れきし ぶんがくかいそうろく", "journalistes_polemistes": "さくひんとひとびと ジャーナリストとろんそうか", "portraits_politiques": "さくひんとひとびと せいじ ぶんがくしょうぞう", "roman_contemporain": "さくひんとひとびと げんだいしょうせつ", "femmes_moralistes": "さくひんとひとびと じょせいとモラリスト", "poesie_poetes": "さくひんとひとびと しとしじん", "voyageurs_romanciers": "さくひんとひとびと りょこうしゃとしょうせつか", "critiques_diverses": "しゅじゅのひひょう", "venus_im_pelz": "けがわをきたヴィーナス", "liebesgeschichten": "せいきごとのこいものがたり", "ideale_zeit": "われらのじだいのりそう", "neuer_hiob": "あたらしいヨブ", "weiblicher_sultan": "おんなスルタン", "tagebuch_weltmann": "せけんじんのにっきから", "soziale_schattenbilder": "しゃかいの かげえ", "werth_kritik": "ひひょうのかちについて", "zur_ehre_gottes": "かみのえいこうのために", "wilde_poems": "ししゅう", "soul_of_man": "しゃかいしゅぎかのにんげんのたましい", "de_profundis": "ごくちゅうき", "ideal_husband": "りそうのおっと", "earnest": "まじめがかんじん", "falscher_hermelin": "にせのしろてん", "republik_weiberfeinde": "おんなぎらいのきょうわこく", "unsere_sclaven": "われらのどれい", "volksgericht": "みんしゅうさいばん", "meine_lebensbeichte": "わたしのじんせいこくはく", "der_emissaer": "ししゃ", "satten_hungrigen": "みちたりたものとうえたもの", "lustige_geschichten": "とうほうのようきなものがたり", "raven_poems": "おおがらすとそのたのし", "poe_tales3": "ぽーたんぺんせいせん だいさんしゅう", "poe_tales4": "ぽーたんぺんせいせん だいよんしゅう", "pym": "あーさー・ごーどん・ぴむのものがたり", "poe_poems2": "ぽーししゅう ほい", "rodman": "じょん・ろっどまんにっし", "notre_coeur": "われらのこころ", "poe_tales5": "ぽーたんぺんせいせん だいごしゅう", "poe_tales6": "ぽーたんぺんせいせん だいろくしゅう", "poe_essays": "ぽーひょうろんしゅう", "soeurs_vatard": "ゔぁたーるしまい", "croquis_parisiens": "ぱりのそびょう", "foules_lourdes": "るるどのぐんしゅう", "la_bievre": "びえーゔるがわとさん＝せゔらん", "figlia_iorio": "よーりおのむすめ", "elegie_romane": "ろーまひか", "pages_catholiques": "かとりっくのぺーじ", "spleen_paris": "ぱりのゆううつ", "art_romantique": "ろまんはげいじゅつ", "rimbaud_poesies": "らんぼーししゅう", "trebutien1": "とるぶてぃあんあてしょかんしゅう だいいっかん", "trebutien2": "とるぶてぃあんあてしょかんしゅう だいにかん", "lettres_bloy": "れおん・ぶろわあてしょかんしゅう", "vermaechtni_kains1": "かいんのいさん だいいっかん", "galizische_geschichten": "がりつぃあものがたり", "judengeschichten": "ゆだやものがたり", "wiener_hofgeschichten": "うぃーんきゅうていものがたり", "russische_hofgeschichten": "ろしあきゅうていものがたり だいいち・にかん", "paradies_dniester": "どにえすとるかはんのらくえん", "graf_donski": "どんすきはくしゃく", "aufstand_gent": "げんとのはんらん", "ungarns_untergang": "はんがりーのめつぼうとおーすとりあのまりあ", "verse_friedrich": "ふりーどりひだいおうのし", "russische_hofgeschichten34": "ろしあきゅうていものがたり だいさん・よんかん", "russische_geschichten": "ろしあものがたり", "polnische_geschichten": "ぽーらんどものがたり", "juedisches_leben": "ことばとえのゆだやせいかつ", "terka": "てるか／ねずみ／ゆきのまりあ", "florentine_sainte": "ふろーれんすのひげき／せいしょうふ", "duchess_padua": "ぱどゔぁのこうしゃくふじん", "reading_gaol": "れでぃんぐろうごくのばらーど", "savile": "あーさー・さゔぃるきょうのはんざい", "woman_no_importance": "つまらぬおんな", "windermere_fan": "うぃんだみあふじんのおうぎ", "elixiere_teufels": "あくまのれいえき", "nachtstuecke": "やけいしゅう", "kater_murr": "おすねこムルのじんせいかん", "theater_direktor": "げきじょうしはいにんのきみょうなくのう", "meister_floh": "のみのおやかた", "letzten_erzaehlungen": "さいごのものがたりしゅう", "gogol_sochineniya1": "ごーごりちょさくしゅう だいいっかん", "gogol_sochineniya2": "ごーごりちょさくしゅう だいにかん", "gogol_sochineniya4": "ごーごりちょさくしゅう だいよんかん", "gogol_sochineniya5": "ごーごりちょさくしゅう だいごかん", "gogol_pisma1": "ごーごりしょかんしゅう だいいっかん", "gogol_pisma2": "ごーごりしょかんしゅう だいにかん", "gogol_pisma3": "ごーごりしょかんしゅう だいさんかん", "gogol_pisma4": "ごーごりしょかんしゅう だいよんかん", "latin_mystique": "しんぴのらてんご", "livre_masques": "かめんのしょ", "livre_masques2": "だいにかめんのしょ", "culture_idees": "かんねんのぶんか", "proses_moroses": "いんうつなさんぶん", "songe_femme": "おんなのゆめ", "chemin_velours": "てんがじゅうのみち", "couleurs": "しきさい", "histoires_magiques": "まほうのものがたり", "pendant_orage": "あらしのあいだ", "belgique_litteraire": "ぶんがくのべるぎー", "pelerin_silence": "ちんもくのじゅんれいしゃ", "vieux_roi": "おいたおう", "probleme_style": "ぶんたいのもんだい", "divertissements": "きばらし", "pas_sable": "すなのうえのあしあと", "petits_crayons": "ちいさなえんぴつが", "petite_ville": "ちいさいまち", "dans_tourmente": "あらしのなかで", "pendant_guerre": "せんそうのあいだ", "coeur_virginal": "しょじょのこころ", "vase_magique": "まほうのつぼ", "pays_lointain": "とおいくにから", "puits_verite": "しんりのいど", "livret_imagier": "そうぞうかのおさっし", "chat_misere": "みじめなねこ", "physique_amour": "あいのぶつりがく", "promenades_litteraires1": "ぶんがくさんぽ だいいっしゅう", "promenades_litteraires2": "ぶんがくさんぽ だいにしゅう", "promenades_litteraires3": "ぶんがくさんぽ だいさんしゅう", "promenades_litteraires4": "ぶんがくさんぽ だいよんしゅう", "promenades_litteraires5": "ぶんがくさんぽ だいごしゅう", "promenades_philosophiques1": "てつがくさんぽ だいいっしゅう", "promenades_philosophiques2": "てつがくさんぽ だいにしゅう", "promenades_philosophiques3": "てつがくさんぽ だいさんしゅう", "dialogues_amateurs": "こうずかたちのたいわ", "nouveaux_dialogues": "しん・こうずかたちのたいわ", "toison_dor": "おうごんのようもう", "paganisme_eternel": "えいえんのいきょう", "jardin_supplices": "せっくのその", "journal_femme_chambre": "じょちゅうセレスティーヌのにっき", "chez_illustre_ecrivain": "こうめいなさっかのいえで", "des_artistes": "げいじゅつかたちについて", "gens_theatre": "えんげきのひとびと", "contes_chaumiere": "いなかやのものがたり", "pipe_cidre": "りんごしゅのおおだる", "mauvais_bergers": "わるいひつじかいたち", "epidemie": "えきびょう", "affaires_sont_affaires": "しょうばいはしょうばい", "portefeuille": "さいふ", "farces_moralites": "しょうげきときょうくんげき", "foyer": "ろべ", "preface_societe_mourante": "しにゆくしゃかいとむせいふしゅぎじょぶん", "comedien": "はいゆう", "marquise_sade": "さどこうしゃくふじん", "jongleuse": "おんなきょくげいし", "hors_nature": "しぜんのそとのものたち", "meneur_louves": "めおおかみのみちびきて", "tour_amour": "あいのとう", "dans_puits": "いどのなかで", "grand_veneur": "だいしゅりょうとうのやど", "refaire_amour": "あいをつくりなおす", "homme_roux": "あかげのおとこ", "le_dessous": "うらがわ", "madame_adonis": "あどにすふじん", "queue_poisson": "さかなのお", "demon_absurde": "ふじょうりのあくま", "grand_saigneur": "だいしゅっけつしゃ", "pourquoi_feministe": "なぜわたしはふぇみにすとではないのか", "rachilde_gaubert": "らしるどでん", "rachilde_david": "ぶんじんらしるどそのさくひん", "last_man": "さいごのにんげん", "six_weeks_tour": "ろくしゅうかんのたびのきろく",
"tales_stories": "ものがたりとたんぺん",
"lives_france": "ふらんすぶんじんでん",
"on_ghosts": "ゆうれいについて",
"mary_shelley_rossetti": "しぇりーふじんでん",
"romans_contes": "しょうせつとものがたり",
"nouvelles_gautier": "たんぺんしゅう",
"jeunes_france": "わかきふらんすじんたち",
"peau_tigre": "とらのかわ",
"trio_romans": "みっつのしょうせつ",
"poesies_completes_1": "ししゅうぜんしゅうだいいっかん",
"poesies_completes_2": "ししゅうぜんしゅうだいにかん",
"theatre_gautier": "げきじょう",
  "orient_1": "とうほうだいいっかん",
  "orient_2": "とうほうだいにかん",
  "quand_voyage": "りょこうするとき",
  "vacances_lundi": "げつようびのきゅうか",
  "lettre_presidente": "かいちょうふじんへのてがみ",
  "portraits_contemporains": "どうじだいじんのしょうぞう",
  "portraits_souvenirs": "ぶんがくてきしょうぞうとかいそう",
  "souvenirs_theatre": "えんげきげいじゅつひひょうのかいそう",
  "menagerie_intime": "みぢかなどうぶつえん",
  "tableaux_siege": "ほういのえず",
  "fusains_eaux_fortes": "もくたんとどうはんが",
  "partie_carree": "しかくいしょうぶ",
  "roues_innocents": "むじゃきなほうとうしゃたち",
  "toison_dor_gautier": "きんようもう",
  "theatre_en_vers": "いんぶんげきじょう",
  "art_moderne": "きんだいげいじゅつ",
  "beaux_arts_europe_1": "おうしゅうびじゅつ",
  "beaux_arts_europe_2": "おうしゅうびじゅつ"};
  const yomiTitle = (w) => TITLE_YOMI[w.id] || String(w.title || "").replace(/｜[^《]+《([^》]*)》/g, "$1").replace(/｜/g, "");
  function renderHomeWorks() {
    let works = [...getWorksData()];
    const f = state.filters;
    if (f.tag) works = works.filter((w) => (w.tags || []).includes(f.tag));
    if (f.movement) works = works.filter((w) => (getAuthor(w.authorId).movements || []).includes(f.movement));
    if (f.country) works = works.filter((w) => w.countryId === f.country);
    if (f.content && f.content.length) works = works.filter((w) => f.content.every((tg) => (w.contentTags || []).includes(tg)));
    if (f.bucket) {
      const bk = TIME_BUCKETS.find((b) => b.id === f.bucket);
      works = works.filter((w) => { const m = minutesOf(w); return m != null && bk.test(m); });
    }
    if (f.sort === "year") works.sort((a, b) => (a.year || 9999) - (b.year || 9999));
    else if (f.sort === "year-desc") works.sort((a, b) => (b.year || 0) - (a.year || 0));
    else if (f.sort === "title") works.sort((a, b) => yomiTitle(a).localeCompare(yomiTitle(b), "ja"));
    else if (f.sort === "author") works.sort((a, b) =>
      getAuthor(a.authorId).name.localeCompare(getAuthor(b.authorId).name, "ja") ||
      yomiTitle(a).localeCompare(yomiTitle(b), "ja"));
    else if (f.sort === "short") works.sort((a, b) => (a.chars || Infinity) - (b.chars || Infinity));
    else if (f.sort === "long") works.sort((a, b) => (b.chars || 0) - (a.chars || 0));
    else works.sort((a, b) => (a.addedAt < b.addedAt ? 1 : -1));
    if (els.worksCount) els.worksCount.textContent = `${works.length} 冊`;
    const shown = works.slice(0, f.limit || 60);
    els.homeWorks.innerHTML = works.length
      ? shown.map(workRowHTML).join("")
      : `<p class="empty-note">条件に合う標本は見つかりませんでした。</p>`;
    if (els.worksMoreBtn) {
      els.worksMoreBtn.classList.toggle("hidden", works.length <= shown.length);
      els.worksMoreBtn.textContent = `もっと見る（残り ${works.length - shown.length} 冊）`;
      els.worksMoreBtn.onclick = () => { state.filters.limit = (state.filters.limit || 60) + 60; renderHomeWorks(); };
    }
  }

  function renderHome() {
    renderFilters();
    renderHomeWorks();
    els.homeAuthors.innerHTML = getAuthorsData().map(authorPlateHTML).join("");
    $("#hero-fern").innerHTML = MOTIFS.fern;
    $("#hero-count").textContent = getWorksData().length;
    $("#stat-works").textContent = getWorksData().length;
    $("#stat-authors").textContent = getAuthorsData().length;

    const latest = getLatestProgress();
    if (latest) {
      const { work, prog, mode } = latest;
      const t = themeOf(work.authorId);
      const pageInfo = prog.totalPages > 1 ? `${MODE_LABELS[mode]} ${prog.page}/${prog.totalPages}頁` : MODE_LABELS[mode];
      const pct = prog.totalPages > 1 ? Math.min(100, Math.round((prog.page / prog.totalPages) * 100)) : 0;
      els.continueSection.classList.remove("hidden");
      els.continueCard.innerHTML = `
        <div class="continue-row" data-theme="${t.theme}">
          <div class="continue-info">
            <h3 class="work-title">${parseRuby(work.title)}</h3>
            <p class="continue-page">${pageInfo} — ${getAuthor(work.authorId).name}</p>
            <div class="history-progress">
              <span class="history-bar"><i style="width:${pct}%"></i></span>
              <span class="history-pct">${pct}%</span>
            </div>
          </div>
          <button type="button" class="btn-solid" data-open-work="${escapeAttr(work.id)}" data-mode="${mode}">続きを読む</button>
        </div>`;
    } else {
      els.continueSection.classList.add("hidden");
      els.continueCard.innerHTML = "";
    }
  }

  function getLatestProgress() {
    const entries = Object.entries(state.progress).sort((a, b) => (b[1].updatedAt || 0) - (a[1].updatedAt || 0));
    if (!entries.length) return null;
    const [key, prog] = entries[0];
    const wId = prog.workId || key.split("__")[0];
    const mode = prog.mode || key.split("__")[1] || "jp";
    const work = getWorksData().find((w) => w.id === wId);
    return work ? { work, prog, mode } : null;
  }

  function handleSearch() {
    const q = els.searchInput.value.trim().toLowerCase();
    els.clearSearchBtn.classList.toggle("hidden", !q);
    if (!q) {
      els.searchSection.classList.add("hidden");
      els.searchList.innerHTML = "";
      return;
    }
    const terms = q.split(/[\s　]+/).filter(Boolean);
    const matches = getWorksData().filter((w) => {
      const author = getAuthor(w.authorId);
      const country = getCountry(w.countryId);
      const target = [stripRuby(w.title), TITLE_YOMI[w.id] || "", w.originalTitle, author.name, author.origName, country.name, country.en, (w.tags || []).join(" "), (w.contentTags || []).join(" "), w.synopsis || "", (w.motifs || []).join(" "), (author.movements || []).join(" "), w.yearLabel || (w.year ? String(w.year) : "")]
        .join(" ").toLowerCase();
      return terms.every((t) => target.includes(t));
    });
    els.searchSection.classList.remove("hidden");
    els.searchList.innerHTML = matches.length
      ? matches.slice(0, 120).map((w) => workRowHTML(w, { synopsis: true })).join("") + (matches.length > 120 ? `<p class="empty-note">ほか ${matches.length - 120} 冊あります。言葉を足して絞ってみてください。</p>` : "")
      : `<p class="empty-note">「${els.searchInput.value.trim()}」に合う標本は見つかりませんでした。</p>`;
  }

  function renderTimeline() {
    const years = getWorksData().map((w) => w.year).filter(Boolean); const MIN = 1770, MAX = Math.max(1955, ...years), SPAN = MAX - MIN;
    const pct = (y) => (((y - MIN) / SPAN) * 100).toFixed(2) + "%";
    const ticks = [1800, 1825, 1850, 1875, 1900, 1925, 1950].filter((y) => y <= MAX).map((y) =>
      `<span class="tl-tick" style="left:${pct(y)}">${y}</span>`).join("");
    const rows = getAuthorsData().map((a) => {
      const m = /(\d{4})\D+(\d{4})/.exec(a.lifespan || "");
      if (!m) return "";
      const birth = +m[1], death = +m[2];
      const t = themeOf(a.id);
      const works = getWorksData().filter((w) => w.authorId === a.id && w.year)
        .sort((x, y) => (x.year - y.year) || (x.addedAt < y.addedAt ? -1 : 1));
      const dots = works.map((w) => `
        <button type="button" class="tl-dot" style="left:${pct(w.year)}" data-open-work="${escapeAttr(w.id)}" data-mode="jp" aria-label="${escapeAttr(stripRuby(w.title))}を読む" title="${escapeAttr(stripRuby(w.title))}（${escapeAttr(w.yearLabel || String(w.year))}）"></button>`).join("");
      const items = works.map((w) => `
        <button type="button" class="tl-item" data-open-work="${escapeAttr(w.id)}" data-mode="jp"><span class="tl-year">${escapeAttr(w.yearLabel || String(w.year))}</span><span class="tl-title">${escapeAttr(stripRuby(w.title))}</span></button>`).join("");
      return `
      <div class="tl-row" data-theme="${t.theme}">
        <div class="tl-head"><span class="tl-name">${a.name}</span><span class="tl-life">${a.lifespan} · ${getCountry(a.countryId).name}</span></div>
        <div class="tl-track">
          <div class="tl-bar" style="left:${pct(birth)};width:${(((death - birth) / SPAN) * 100).toFixed(2)}%"></div>
          ${dots}
        </div>
        <div class="tl-list">${items}</div>
      </div>`;
    }).join("");
    els.timelineWrap.innerHTML = `<div class="tl-axis">${ticks}</div>${rows}`;
  }

  function renderCountries() {
    els.countriesList.innerHTML = getCountriesData().map((c) => {
      const authors = getAuthorsData().filter((a) => a.countryId === c.id);
      const works = getWorksData().filter((w) => w.countryId === c.id);
      return `
        <button type="button" class="country-row" data-country="${escapeAttr(c.id)}">
          <span class="country-name">${c.name}</span>
          <span class="country-en">${c.en}</span>
          <span class="country-count">作家 ${authors.length} · 作品 ${works.length}</span>
        </button>`;
    }).join("");
  }

  function renderAuthors() {
    const all = getAuthorsData();
    let list = state.selectedCountryId
      ? all.filter((a) => a.countryId === state.selectedCountryId)
      : all;
    if (state.authorMovement) list = list.filter((a) => (a.movements || []).includes(state.authorMovement));
    const birthYear = (a) => { const m = /(\d{4})/.exec(a.lifespan || ""); return m ? +m[1] : 9999; };
    const workCount = (a) => getWorksData().filter((w) => w.authorId === a.id).length;
    list = [...list];
    if (state.authorSort === "birth") list.sort((a, b) => birthYear(a) - birthYear(b));
    else if (state.authorSort === "birth-desc") list.sort((a, b) => birthYear(b) - birthYear(a));
    else if (state.authorSort === "name") list.sort((a, b) => a.name.localeCompare(b.name, "ja"));
    else if (state.authorSort === "works") list.sort((a, b) => workCount(b) - workCount(a));
    else if (state.authorSort === "country") list.sort((a, b) => getCountry(a.countryId).name.localeCompare(getCountry(b.countryId).name, "ja") || birthYear(a) - birthYear(b));
    if (els.authorSortSelect) {
      els.authorSortSelect.value = state.authorSort;
      els.authorSortSelect.onchange = () => { state.authorSort = els.authorSortSelect.value; renderAuthors(); };
    }
    chipRow(els.authorMovementChips, MOVEMENTS.map((m) => ({ value: m, label: m })),
      (v) => state.authorMovement === v,
      (v) => { state.authorMovement = state.authorMovement === v ? null : v; renderAuthors(); });
    const country = state.selectedCountryId ? getCountry(state.selectedCountryId) : null;
    els.authorsTitle.textContent = country ? `${country.name}の作家` : "作家";
    els.authorsLede.textContent = country
      ? `${country.en} — この国の標本を集めた人たち。`
      : "作家ごとに、標本の空気は変わります。";
    els.backToCountriesBtn.classList.toggle("hidden", !country);
    els.showAllAuthorsBtn.classList.toggle("hidden", !country);
    els.authorsList.innerHTML = list.length
      ? list.map(authorPlateHTML).join("")
      : `<p class="empty-note">この国の作家はまだ登録されていません。</p>`;
  }

  function renderAuthorDetail() {
    const author = getAuthorsData().find((a) => a.id === state.selectedAuthorId);
    if (!author) { switchView("view-authors"); return; }
    const t = themeOf(author.id);
    const country = getCountry(author.countryId);
    els.authorDetailHead.dataset.theme = t.theme;
    els.authorDetailKicker.textContent = `Author — ${country.en}`;
    els.authorDetailMotif.innerHTML = t.motif;
    els.authorDetailName.textContent = author.name;
    els.authorDetailOrig.textContent = author.origName;
    els.authorDetailMeta.textContent = `${author.lifespan} · ${country.name}${author.movements ? " · " + author.movements.join("／") : ""}`;
    const works = getWorksData().filter((w) => w.authorId === author.id);
    els.authorDetailWorks.innerHTML = works.length
      ? works.map(workRowHTML).join("")
      : `<p class="empty-note">この作家の作品は、まだ収録されていません。これからの採集をお楽しみに。</p>`;
  }

  /* ---------- 読書メモ ---------- */
  const escapeHTML = (s) => String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const memoDate = (ts) => { const d = new Date(ts || Date.now()); return `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()}`; };
  function getMemos(workId) {
    return (state.memos[workId] || []).slice().sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
  }
  function persistMemos() { saveJSON(STORAGE_KEYS.MEMOS, state.memos); }
  function memoRefText(m) {
    const label = MODE_LABELS[m.mode] || "訳文";
    return m.page ? `${label} ${m.page}/${m.total}頁` : `${label} ${m.pct || 0}%の位置`;
  }
  function currentMemoPosition() {
    if (isHorizontalScroll()) {
      const maxScroll = Math.max(1, els.readerViewport.scrollHeight - els.readerViewport.clientHeight);
      const pct = Math.round(Math.min(1, Math.max(0, els.readerViewport.scrollTop / maxScroll)) * 100);
      return { mode: state.activeMode, page: null, total: null, pct };
    }
    return { mode: state.activeMode, page: state.currentPage, total: state.totalPages, pct: null };
  }
  function renderMemoDrawer() {
    if (!state.activeWorkId) return;
    els.memoContext.textContent = state.memoEditingId
      ? "メモを編集中です（位置は元のまま残ります）"
      : `いまの位置：${memoRefText(currentMemoPosition())}`;
    els.memoSaveBtn.textContent = state.memoEditingId ? "更新する" : "保存する";
    els.memoCancelEditBtn.classList.toggle("hidden", !state.memoEditingId);
    const memos = getMemos(state.activeWorkId);
    els.memoList.innerHTML = memos.length
      ? memos.map((m) => `
      <div class="memo-item">
        <p class="memo-text">${escapeHTML(m.text)}</p>
        <p class="memo-meta">${memoRefText(m)} · ${memoDate(m.updatedAt)}</p>
        <div class="memo-item-actions">
          <button type="button" class="mini-btn" data-memo-edit="${escapeAttr(m.id)}">編集</button>
          <button type="button" class="mini-btn" data-memo-delete="${escapeAttr(m.id)}">削除</button>
        </div>
      </div>`).join("")
      : `<p class="empty-note">この作品のメモはまだありません。</p>`;
    els.memoList.querySelectorAll("[data-memo-edit]").forEach((b) =>
      b.addEventListener("click", () => startMemoEdit(b.dataset.memoEdit)));
    els.memoList.querySelectorAll("[data-memo-delete]").forEach((b) =>
      b.addEventListener("click", () => deleteMemo(b.dataset.memoDelete)));
  }
  function startMemoEdit(id) {
    const m = getMemos(state.activeWorkId).find((x) => x.id === id);
    if (!m) return;
    state.memoEditingId = id;
    els.memoInput.value = m.text;
    els.memoInput.focus();
    renderMemoDrawer();
  }
  function cancelMemoEdit() {
    state.memoEditingId = null;
    els.memoInput.value = "";
    renderMemoDrawer();
  }
  function saveMemoFromDrawer() {
    const text = els.memoInput.value.trim();
    if (!text || !state.activeWorkId) return;
    const list = state.memos[state.activeWorkId] || (state.memos[state.activeWorkId] = []);
    if (state.memoEditingId) {
      const m = list.find((x) => x.id === state.memoEditingId);
      if (m) { m.text = text; m.updatedAt = Date.now(); }
      state.memoEditingId = null;
    } else {
      list.push({ id: `m${Date.now().toString(36)}${Math.floor(Math.random() * 1e4)}`, text, ...currentMemoPosition(), updatedAt: Date.now() });
    }
    persistMemos();
    els.memoInput.value = "";
    renderMemoDrawer();
    toast("メモを保存しました");
  }
  function deleteMemo(id) {
    state.memos[state.activeWorkId] = (state.memos[state.activeWorkId] || []).filter((x) => x.id !== id);
    if (state.memoEditingId === id) { state.memoEditingId = null; els.memoInput.value = ""; }
    persistMemos();
    renderMemoDrawer();
  }
  function openMemoDrawer() {
    closeTOC();
    state.memoEditingId = null;
    els.memoInput.value = "";
    renderMemoDrawer();
    els.memoDrawer.classList.remove("hidden");
    els.tocBackdrop.classList.remove("hidden");
  }
  function closeMemoDrawer() {
    if (!els.memoDrawer) return;
    els.memoDrawer.classList.add("hidden");
    if (els.tocDrawer.classList.contains("hidden")) els.tocBackdrop.classList.add("hidden");
  }

  function renderBookshelf() {
    document.querySelectorAll(".shelf-tab").forEach((tab) =>
      tab.classList.toggle("active", tab.dataset.shelfTab === state.shelfTab));
    const favWorks = getWorksData().filter((w) => state.favorites.includes(w.id));
    els.shelfFavorites.innerHTML = favWorks.length
      ? favWorks.map(workRowHTML).join("")
      : `<p class="empty-note">お気に入りはまだありません。作品の ☆ を押すと、ここに並びます。</p>`;

    const history = Object.entries(state.progress)
      .sort((a, b) => (b[1].updatedAt || 0) - (a[1].updatedAt || 0))
      .map(([key, prog]) => {
        const wId = prog.workId || key.split("__")[0];
        const work = getWorksData().find((w) => w.id === wId);
        return work ? { work, prog } : null;
      })
      .filter(Boolean);
    els.shelfHistory.innerHTML = history.length
      ? history.map(({ work, prog }) => {
          const t = themeOf(work.authorId);
          const info = prog.totalPages > 1 ? `${MODE_LABELS[prog.mode]} ${prog.page}/${prog.totalPages}頁` : MODE_LABELS[prog.mode];
          const pct = prog.totalPages > 1 ? Math.min(100, Math.round((prog.page / prog.totalPages) * 100)) : 0;
          const tags = (work.tags || []).map((tg) => `<span class="work-tag">${escapeAttr(tg)}</span>`).join("");
    const contentTags = (work.contentTags || []).map((tg) => `<span class="work-tag content-tag">${escapeAttr(tg)}</span>`).join("");
          return `
            <article class="history-row" data-theme="${t.theme}">
              <div class="history-main">
                <div class="work-head">
                  <h3 class="work-title">${parseRuby(work.title)}</h3>
                  ${tags}
                </div>
                <p class="work-meta">
                  <span>${getAuthor(work.authorId).name}</span>
                  <span class="work-year">${info}</span>
                </p>
                <div class="history-progress">
                  <span class="history-bar"><i style="width:${pct}%"></i></span>
                  <span class="history-pct">${pct}%</span>
                </div>
              </div>
              <button type="button" class="mode-btn" data-open-work="${escapeAttr(work.id)}" data-mode="${prog.mode || "jp"}">続きを読む</button>
            </article>`;
        }).join("")
      : `<p class="empty-note">読書履歴はまだありません。</p>`;

    els.shelfFavorites.classList.toggle("hidden", state.shelfTab !== "favorites");
    els.shelfHistory.classList.toggle("hidden", state.shelfTab !== "history");

    const allMemos = Object.entries(state.memos)
      .flatMap(([wId, list]) => (list || []).map((m) => ({ work: getWorksData().find((w) => w.id === wId), m })))
      .filter((x) => x.work)
      .sort((a, b) => (b.m.updatedAt || 0) - (a.m.updatedAt || 0));
    els.shelfMemos.innerHTML = allMemos.length
      ? allMemos.map(({ work, m }) => {
          const t = themeOf(work.authorId);
          return `
          <article class="memo-card" data-theme="${t.theme}">
            <div class="memo-card-head">
              <h3 class="work-title">${parseRuby(work.title)}</h3>
              <p class="memo-meta">${getAuthor(work.authorId).name} · ${memoRefText(m)} · ${memoDate(m.updatedAt)}</p>
            </div>
            <p class="memo-text">${escapeHTML(m.text)}</p>
            <div class="memo-item-actions">
              <button type="button" class="mini-btn" data-open-work="${escapeAttr(work.id)}" data-mode="${m.mode || "jp"}">この本をひらく</button>
              <button type="button" class="mini-btn" data-memo-delete-shelf="${escapeAttr(work.id)}:${escapeAttr(m.id)}">削除</button>
            </div>
          </article>`;
        }).join("")
      : `<p class="empty-note">読書メモはまだありません。読書画面の「メモ」から書けます。</p>`;
    els.shelfMemos.querySelectorAll("[data-memo-delete-shelf]").forEach((b) =>
      b.addEventListener("click", () => {
        const [wId, mid] = b.dataset.memoDeleteShelf.split(":");
        state.memos[wId] = (state.memos[wId] || []).filter((x) => x.id !== mid);
        persistMemos();
        renderBookshelf();
      }));
    els.shelfMemos.classList.toggle("hidden", state.shelfTab !== "memos");

    const finished = history.filter(({ prog }) => prog.totalPages > 1 && prog.page >= prog.totalPages).length;
    els.readingStats.innerHTML =
      `<span><b>${favWorks.length}</b>お気に入り</span>` +
      `<span><b>${history.length}</b>読みかけ・読了</span>` +
      `<span><b>${finished}</b>読了</span>` +
      `<span><b>${allMemos.length}</b>メモ</span>`;
  }

  /* ---------- 画面遷移 ---------- */
  function switchView(targetId) {
    state.currentView = targetId;
    document.querySelectorAll(".view").forEach((v) => v.classList.toggle("active", v.id === targetId));
    document.querySelectorAll("[data-target]").forEach((b) =>
      b.classList.toggle("active", b.dataset.target === targetId));
    if (targetId === "view-home") renderHome();
    if (targetId === "view-timeline") renderTimeline();
    if (targetId === "view-countries") renderCountries();
    if (targetId === "view-authors") renderAuthors();
    if (targetId === "view-author-detail") renderAuthorDetail();
    if (targetId === "view-bookshelf") renderBookshelf();
    window.scrollTo({ top: 0 });
  }

  function toggleFavorite(workId) {
    const idx = state.favorites.indexOf(workId);
    if (idx >= 0) {
      state.favorites.splice(idx, 1);
      toast("本棚から外しました");
    } else {
      state.favorites.push(workId);
      toast("本棚に加えました");
    }
    saveJSON(STORAGE_KEYS.FAVORITES, state.favorites);
    if (state.currentView === "view-home") renderHome();
    if (state.currentView === "view-author-detail") renderAuthorDetail();
    if (state.currentView === "view-bookshelf") renderBookshelf();
    if (state.activeWorkId) updateBookmarkButton();
  }

/* ============================================================
リーダー
============================================================ */
let chapterAnchors = [];
let chapterAnchorsStale = true;
let currentChapters = [];
let readerBookWidth = 0; /* recalculatePaginationで確定した本文全幅。ページ送りでscrollWidthを読み直さない */
let readerOpenToken = 0; /* 開き直し・閉じる操作と非同期fetchの競合防止 */
let readerContentReady = false; /* 本文の位置が確定して見せてよい状態か */
const READER_CACHE_MAX = 4;
const readerTextCache = new Map(); /* fileUrl -> Promise<string> */
const readerParsedCache = new Map(); /* workId__mode -> { bodyHTML, chapters, totalChars } */
function readerCachePut(map, key, value) {
if (map.has(key)) map.delete(key);
map.set(key, value);
while (map.size > READER_CACHE_MAX) map.delete(map.keys().next().value);
}
function fetchReaderText(fileUrl) {
let promise = readerTextCache.get(fileUrl);
if (promise) {
readerCachePut(readerTextCache, fileUrl, promise);
return promise;
}
promise = fetch(fileUrl).then((res) => {
if (!res.ok) throw new Error(`HTTP ${res.status}`);
return res.text();
});
readerCachePut(readerTextCache, fileUrl, promise);
promise.catch(() => {
if (readerTextCache.get(fileUrl) === promise) readerTextCache.delete(fileUrl);
});
return promise;
}
/* ネタバレ防止のヴェール：ページ位置が確定するまで本文を一切見せない。
   縦書きはtransform未適用だと左端＝最終ページが見えてしまうため。 */
function setReaderLoading(loading) {
els.readerOverlay.classList.toggle("is-loading", loading);
if (els.readerLoading) els.readerLoading.classList.toggle("hidden", !loading);
}
function revealReader(token) {
requestAnimationFrame(() => {
if (token === undefined || token === readerOpenToken) setReaderLoading(false);
});
}
const isHorizontalScroll = () => state.readerLayout === "horizontal-scroll";
const getDefaultLayoutForMode = (mode) => (mode === "orig"? "horizontal-scroll": "vertical-page");
const getPageWidth = () => Math.max(1, els.readerViewport.clientWidth || window.innerWidth);

function applyReaderLayoutClass() {
els.readerOverlay.classList.remove("layout-vertical-page", "layout-horizontal-scroll");
els.readerOverlay.classList.add(isHorizontalScroll()? "layout-horizontal-scroll": "layout-vertical-page");
els.readerLayoutBtn.textContent = isHorizontalScroll()? "縦書き": "横書き";
}

function syncScrollProgressIndicator() {
if (!isHorizontalScroll()) return;
const maxScroll = Math.max(1, els.readerViewport.scrollHeight - els.readerViewport.clientHeight);
const ratio = Math.min(1, Math.max(0, els.readerViewport.scrollTop / maxScroll));
els.readerPageIndicator.textContent = `${Math.round(ratio * 100)}%`;
updateReaderEta(ratio);
}

function updateReaderEta(frac) {
if (!els.readerEta) return;
if (!state.totalChars || frac >= 0.999) { els.readerEta.textContent = frac >= 0.999 && state.totalChars ? "読了" : ""; return; }
const rate = state.activeMode === "jp" ? CHARS_PER_MIN : 900;
const remainMin = (state.totalChars * (1 - frac)) / rate;
els.readerEta.textContent = `${Math.round(frac * 100)}% ・ あと${fmtDuration(remainMin)}`;
}

function recalculatePagination() {
if (isHorizontalScroll()) {
els.readerBook.style.transform = "none";
syncScrollProgressIndicator();
return;
}
els.readerBook.classList.add("no-anim");
els.readerBook.style.transform = "translateX(0px)";

/* ページ境界が必ずコラム（行）の境目に来るよう、実寸をそろえる。
   1コラムの厚み＝行の高さ。これを画面幅で割り切れる値に丸め、
   余白と扉の幅もその倍数にして、文字がページ端で切れないようにする。 */
const book = els.readerBook;
const pageW0 = getPageWidth();
const fs = parseFloat(getComputedStyle(book).fontSize) || 17;
const cols = Math.max(1, Math.round(pageW0 / (fs * 2.1)));
const pitch = pageW0 / cols;
book.style.lineHeight = `${pitch}px`;
book.style.setProperty("--reader-pitch", `${pitch}px`);
book.style.paddingRight = `${pitch}px`;
book.style.paddingLeft = `${pitch}px`;
const cover = book.querySelector(".reader-cover");
if (cover) {
  cover.style.width = `${Math.max(120, pageW0 - pitch)}px`;
  const advance = cover.offsetWidth + 22; /* margin-left 22px */
  const delta = pageW0 - pitch - advance;
  if (delta) cover.style.width = `${Math.max(120, parseFloat(cover.style.width) + delta)}px`;
}

const pageW = getPageWidth();
const bookW = Math.max(pageW, els.readerBook.scrollWidth);
readerBookWidth = bookW;
state.totalPages = Math.max(1, Math.ceil(bookW / pageW));
/* 見出しアンカーは目次を開くまで計算しない（詩集では見出しが200件近くある） */
chapterAnchorsStale = true;
if (state.currentPage > state.totalPages) state.currentPage = state.totalPages;
applyPageTransform(state.currentPage, false);
updatePageIndicator();
}

function applyPageTransform(pageNum, animate = true) {
if (isHorizontalScroll()) return;
const pageW = getPageWidth();
const bookW = Math.max(pageW, readerBookWidth || els.readerBook.scrollWidth);
const maxShift = Math.max(0, bookW - pageW);
const offset = Math.max(0, maxShift - (pageNum - 1) * pageW);
if (!animate) els.readerBook.classList.add("no-anim");
else els.readerBook.classList.remove("no-anim");
els.readerBook.style.transform = `translateX(-${offset}px)`;
if (!animate) {
requestAnimationFrame(() => els.readerBook.classList.remove("no-anim"));
}
}

function goToPage(pageNum, animate = true) {
if (!readerContentReady) return;
if (isHorizontalScroll()) {
const step = Math.max(160, Math.round(els.readerViewport.clientHeight * 0.75));
const direction = pageNum > state.currentPage? 1: -1;
els.readerViewport.scrollBy({ top: direction * step, behavior: animate? "smooth": "auto"});
return;
}
const target = Math.min(Math.max(1, pageNum), state.totalPages);
state.currentPage = target;
applyPageTransform(target, animate);
updatePageIndicator();
if (state.activeWorkId) saveProgress(target, state.totalPages);
}

function updatePageIndicator() {
if (isHorizontalScroll()) { syncScrollProgressIndicator(); return;}
els.readerPageIndicator.textContent = `${state.currentPage} / ${state.totalPages}`;
if (els.folioPage) els.folioPage.textContent = `${state.currentPage} / ${state.totalPages}`;
updateReaderEta(state.totalPages > 1 ? state.currentPage / state.totalPages : 1);
}

function saveProgress(page, totalPages) {
if (!state.activeWorkId) return;
const key = getProgressKey(state.activeWorkId, state.activeMode);
state.progress[key] = {
workId: state.activeWorkId,
mode: state.activeMode,
page, totalPages,
updatedAt: Date.now()
};
saveJSON(STORAGE_KEYS.PROGRESS, state.progress);
}

function rebuildChapterAnchors(pageW) {
const pw = pageW || getPageWidth();
const headings = els.readerBook.querySelectorAll(".reader-chapter-heading");
const bookRect = els.readerBook.getBoundingClientRect();
chapterAnchors = Array.from(headings).map((h) => {
const hRect = h.getBoundingClientRect();
const distFromStart = Math.max(0, bookRect.right - hRect.right);
const page = Math.min(state.totalPages, Math.max(1, Math.floor(distFromStart / pw) + 1));
return { id: h.id, page};
});
chapterAnchorsStale = false;
}

function toggleReaderLayout() {
state.readerLayout = isHorizontalScroll()? "vertical-page": "horizontal-scroll";
applyReaderLayoutClass();
els.readerViewport.scrollTop = 0;
state.currentPage = 1;
if (!isHorizontalScroll()) {
/* transformが確定するまでヴェールで隠し、同じタスク内で位置決めする。
   rAF待ちの間に最終ページが描画されるのを防ぐ。 */
setReaderLoading(true);
if (readerContentReady) {
recalculatePagination();
revealReader();
}
} else {
els.readerBook.style.transform = "none";
/* 縦書き用に合わせた実寸指定を外し、横書きのCSSに戻す */
els.readerBook.style.lineHeight = "";
els.readerBook.style.paddingRight = "";
els.readerBook.style.paddingLeft = "";
const coverEl = els.readerBook.querySelector(".reader-cover");
if (coverEl) coverEl.style.width = "";
if (readerContentReady) {
setReaderLoading(false);
requestAnimationFrame(syncScrollProgressIndicator);
}
}
}

function applyFontSize(size) {
state.fontSize = size;
document.body.classList.remove("font-size-sm", "font-size-md", "font-size-lg", "font-size-xl");
document.body.classList.add(`font-size-${size}`);
document.querySelectorAll(".size-btn").forEach((b) =>
b.classList.toggle("active", b.dataset.size === size));
try { localStorage.setItem(STORAGE_KEYS.FONT_SIZE, size);} catch (e) {}
if (state.activeWorkId && readerContentReady && !isHorizontalScroll()) {
/* 文字サイズ変更で旧transformのまま描画されると別ページが見えるため、
   ヴェールの下で同じタスク内に再計算する */
setReaderLoading(true);
recalculatePagination();
revealReader();
}
}

async function openReader(workId, mode = "jp") {
const work = getWorksData().find((w) => w.id === workId);
if (!work) return;
const chosenMode = work.modes && work.modes[mode]? mode: getFirstAvailableMode(work);
const fileUrl = work.modes && work.modes[chosenMode];
const token = ++readerOpenToken;
readerContentReady = false;

state.activeWorkId = work.id;
state.activeMode = chosenMode;
try { history.replaceState(null, "", `#work=${work.id}`); } catch (e) {}
state.readerLayout = getDefaultLayoutForMode(chosenMode);

const author = getAuthor(work.authorId);
const country = getCountry(work.countryId);
const t = themeOf(work.authorId);
const modeLabel = MODE_LABELS[chosenMode] || "訳文";

els.readerOverlay.dataset.theme = t.theme;
applyReaderLayoutClass();
if (isHorizontalScroll()) {
  els.readerBook.style.lineHeight = "";
  els.readerBook.style.paddingRight = "";
  els.readerBook.style.paddingLeft = "";
}
els.readerHeaderTitle.textContent = `${stripRuby(work.title)}【${modeLabel}】`;
if (els.folioTitle) els.folioTitle.textContent = stripRuby(work.title);
state.totalChars = 0;
els.readerHeaderAuthor.textContent = `${author.name} · ${work.originalTitle}`;
updateBookmarkButton();
closeTOC();
closeMemoDrawer();
currentChapters = [];
chapterAnchors = [];
chapterAnchorsStale = true;

/* ヴェールを先にかけてから開く。本文は位置が確定するまで一切見せない */
setReaderLoading(true);
els.readerOverlay.classList.remove("hidden");
document.body.style.overflow = "hidden";
setBarsVisible(true);
els.readerViewport.scrollTop = 0;
els.readerBook.classList.add("no-anim");
els.readerBook.style.transform = isHorizontalScroll()? "none": "translateX(0px)";
els.readerBook.innerHTML = "";
/* ヴェールを1フレーム描画させてから重い処理に入る（キャッシュ命中時も固まって見えないように） */
await new Promise((resolve) => requestAnimationFrame(resolve));
if (token !== readerOpenToken) return;

const cacheKey = getProgressKey(work.id, chosenMode);
let parsed = readerParsedCache.get(cacheKey);
if (parsed) readerCachePut(readerParsedCache, cacheKey, parsed);

if (!parsed) {
if (!fileUrl) {
els.readerBook.innerHTML = `<p class="reader-paragraph">このモードの本文はまだ登録されていません。</p>`;
readerContentReady = true;
revealReader(token);
return;
}
let rawText = "";
try {
rawText = await fetchReaderText(fileUrl);
} catch (err) {
if (token !== readerOpenToken) return;
els.readerBook.innerHTML = `<p class="reader-paragraph">テキストファイル（${fileUrl}）を読み込めませんでした。</p>`;
readerContentReady = true;
revealReader(token);
return;
}
if (token !== readerOpenToken) return;

const chapters = [];
const parts = [`
<section class="reader-cover">
<div class="cover-label">Specimen ${workNo(work)} — ${country.en}</div>
<div class="cover-motif">${t.motif}</div>
<div class="cover-country-author">${country.name}　${author.name}（${modeLabel}）</div>
<h1 class="cover-title">${parseRuby(work.title)}</h1>
<div class="cover-orig">${escapeAttr(work.originalTitle)}</div>
</section>`];
let totalChars = 0;
const rawLines = rawText.split("\n");
for (let idx = 0; idx < rawLines.length; idx++) {
const line = rawLines[idx].trim();
if (!line) continue;
for (let i = 0; i < line.length; i++) {
const code = line.charCodeAt(i);
if (code > 32 && code !== 0x3000 && code !== 0x00a0) totalChars++;
}
if (line.startsWith("## ")) {
const headingText = line.replace(/^##\s+/, "");
const chId = `ch-${idx}`;
chapters.push({ id: chId, title: stripRuby(headingText)});
parts.push(`<h2 id="${chId}" class="reader-chapter-heading">${parseRuby(headingText)}</h2>`);
} else {
parts.push(`<p class="reader-paragraph">${parseRuby(line)}</p>`);
}
}
parsed = { bodyHTML: parts.join(""), chapters, totalChars };
readerCachePut(readerParsedCache, cacheKey, parsed);
}

state.totalChars = parsed.totalChars;
currentChapters = parsed.chapters;
/* ここから位置確定までは同一タスク内で行い、途中で描画させない。
   目次リストの構築も開くまで遅らせる（見出しが200件近くある本があるため） */
els.readerBook.innerHTML = parsed.bodyHTML;
chapterAnchors = [];
chapterAnchorsStale = true;

if (isHorizontalScroll()) {
state.currentPage = 1;
state.totalPages = 1;
els.readerViewport.scrollTop = 0;
readerContentReady = true;
saveProgress(1, 1);
revealReader(token);
/* scrollHeight読み取りによる全レイアウトを初回描画の後ろへ回す */
requestAnimationFrame(() => {
if (token === readerOpenToken && isHorizontalScroll()) syncScrollProgressIndicator();
});
return;
}

const saved = state.progress[getProgressKey(work.id, chosenMode)];
state.currentPage = saved && saved.page? Math.max(1, saved.page): 1;
recalculatePagination();
readerContentReady = true;
saveProgress(state.currentPage, state.totalPages);
revealReader(token);
/* Webフォント到着で字幅が変わるとページ境界がずれるため、読み込み中だった場合だけ
   ヴェールの下で再計算する（既に読み込み済みなら何もしない） */
if (document.fonts && document.fonts.status === "loading") {
document.fonts.ready.then(() => {
if (token === readerOpenToken && readerContentReady && !isHorizontalScroll()) {
setReaderLoading(true);
recalculatePagination();
revealReader(token);
}
});
}
}

function closeReader() {
if (state.activeWorkId && readerContentReady) saveProgress(state.currentPage, state.totalPages);
readerOpenToken++;
readerContentReady = false;
setReaderLoading(false);
state.activeWorkId = null;
try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
closeTOC();
closeMemoDrawer();
els.readerOverlay.classList.add("hidden");
document.body.style.overflow = "";
if (state.currentView === "view-home") renderHome();
if (state.currentView === "view-author-detail") renderAuthorDetail();
if (state.currentView === "view-bookshelf") renderBookshelf();
}

function updateBookmarkButton() {
if (!state.activeWorkId) return;
const isFav = state.favorites.includes(state.activeWorkId);
els.readerBookmarkBtn.textContent = isFav? "★": "☆";
els.readerBookmarkBtn.classList.toggle("is-fav", isFav);
}

function toggleBookmark() {
if (state.activeWorkId) toggleFavorite(state.activeWorkId);
}

/* ---------- 目次 ---------- */
function renderTOC(chapters) {
if (!chapters.length) {
els.tocList.innerHTML = `<li class="toc-item">目次はありません</li>`;
return;
}
const pageById = new Map(chapterAnchors.map((a) => [a.id, a.page]));
els.tocList.innerHTML = chapters.map((ch) => {
const pageNum = pageById.get(ch.id);
const page = pageNum? `<span class="toc-page">${pageNum}頁</span>`: "";
return `<li><button type="button" class="toc-item" data-chapter="${ch.id}"><span>${parseRuby(ch.title)}</span>${page}</button></li>`;
}).join("");
}
function refreshTOC() {
renderTOC(currentChapters);
}
function openTOC() {
closeMemoDrawer();
if (!isHorizontalScroll() && chapterAnchorsStale) rebuildChapterAnchors();
refreshTOC();
els.tocDrawer.classList.remove("hidden");
els.tocBackdrop.classList.remove("hidden");
}
function closeTOC() {
els.tocDrawer.classList.add("hidden");
els.tocBackdrop.classList.add("hidden");
}
function jumpToChapter(id) {
closeTOC();
if (isHorizontalScroll()) {
const el = document.getElementById(id);
if (el) el.scrollIntoView({ behavior: "smooth", block: "start"});
return;
}
if (chapterAnchorsStale) rebuildChapterAnchors();
const anchor = chapterAnchors.find((a) => a.id === id);
if (anchor) goToPage(anchor.page, true);
}

function setBarsVisible(visible) {
state.barsVisible = visible;
els.readerOverlay.classList.toggle("bars-hidden",!visible);
}

/* ============================================================
コマンドパレット
============================================================ */
let cmdItems = [];
let cmdSelected = 0;

function openCmd() {
els.cmdPalette.classList.remove("hidden");
els.cmdInput.value = "";
renderCmd("");
setTimeout(() => els.cmdInput.focus(), 30);
}
function closeCmd() { els.cmdPalette.classList.add("hidden");}

function renderCmd(q) {
const query = q.trim().toLowerCase();
cmdItems = [];
getWorksData().forEach((w) => {
const author = getAuthor(w.authorId);
const hay = [stripRuby(w.title), TITLE_YOMI[w.id] || "", w.originalTitle, author.name, author.origName, (w.contentTags||[]).join(" "), w.synopsis || "", (w.motifs||[]).join(" "), (author.movements||[]).join(" ")].join(" ").toLowerCase();
if (!query || query.split(/[\s　]+/).every((t) => hay.includes(t))) {
cmdItems.push({ kind: "WORK", name: stripRuby(w.title), sub: w.synopsis ? `${author.name} — ${w.synopsis}` : `${w.originalTitle} — ${author.name}`, run: () => openReader(w.id, "jp")});
}
});
getAuthorsData().forEach((a) => {
const hay = [a.name, a.origName].join(" ").toLowerCase();
if (!query || hay.includes(query)) {
cmdItems.push({ kind: "AUTHOR", name: a.name, sub: a.origName, run: () => { state.selectedAuthorId = a.id; switchView("view-author-detail");}});
}
});
getCountriesData().forEach((c) => {
const hay = [c.name, c.en].join(" ").toLowerCase();
if (!query || hay.includes(query)) {
cmdItems.push({ kind: "COUNTRY", name: c.name, sub: c.en, run: () => { state.selectedCountryId = c.id; switchView("view-authors");}});
}
});
cmdSelected = 0;
els.cmdResults.innerHTML = cmdItems.length
? cmdItems.map((it, i) => `
<button type="button" class="cmd-item ${i === cmdSelected? "selected": ""}" data-cmd="${i}">
<span class="cmd-kind">${it.kind}</span>
<span class="cmd-name">${it.name}</span>
<span class="cmd-sub">${it.sub}</span>
</button>`).join("")
: `<p class="cmd-empty">見つかりませんでした。</p>`;
}

function runCmd(index) {
const item = cmdItems[index];
if (!item) return;
closeCmd();
item.run();
}

/* ============================================================
イベント
============================================================ */
function bindEvents() {
document.querySelectorAll("[data-target]").forEach((b) =>
b.addEventListener("click", () => switchView(b.dataset.target)));
document.querySelectorAll("[data-footer-view]").forEach((b) =>
b.addEventListener("click", () => switchView(b.dataset.footerView)));

els.searchInput.addEventListener("input", handleSearch);
if (els.sortSelect) els.sortSelect.addEventListener("change", () => {
state.filters.sort = els.sortSelect.value;
renderHomeWorks();
});
els.clearSearchBtn.addEventListener("click", () => {
els.searchInput.value = "";
handleSearch();
els.searchInput.focus();
});

$("#hero-cta-primary").addEventListener("click", () => {
const latest = getLatestProgress();
if (latest) openReader(latest.work.id, latest.mode);
else {
const first = getWorksData().find((w) => w.id === "contes_cruels") || getWorksData()[0];
if (first) openReader(first.id, "jp");
}
});
$("#hero-cta-bookshelf").addEventListener("click", () => switchView("view-bookshelf"));

els.backToCountriesBtn.addEventListener("click", () => switchView("view-countries"));
els.showAllAuthorsBtn.addEventListener("click", () => {
state.selectedCountryId = null;
renderAuthors();
});
$("#back-to-authors-btn").addEventListener("click", () => switchView("view-authors"));

document.querySelectorAll(".shelf-tab").forEach((tab) =>
tab.addEventListener("click", () => {
state.shelfTab = tab.dataset.shelfTab;
renderBookshelf();
}));

/* 動的要素は委譲で拾う */
document.addEventListener("click", (e) => {
const openBtn = e.target.closest("[data-open-work]");
if (openBtn &&!openBtn.disabled) { openReader(openBtn.dataset.openWork, openBtn.dataset.mode || "jp"); return;}
const favBtn = e.target.closest("[data-fav]");
if (favBtn) { toggleFavorite(favBtn.dataset.fav); return;}
const authorBtn = e.target.closest("[data-author]");
if (authorBtn) { state.selectedAuthorId = authorBtn.dataset.author; switchView("view-author-detail"); return;}
const countryBtn = e.target.closest("[data-country]");
if (countryBtn) { state.selectedCountryId = countryBtn.dataset.country; switchView("view-authors"); return;}
const chBtn = e.target.closest("[data-chapter]");
if (chBtn) { jumpToChapter(chBtn.dataset.chapter); return;}
const cmdBtn = e.target.closest("[data-cmd]");
if (cmdBtn) { runCmd(Number(cmdBtn.dataset.cmd)); return;}
if (e.target.closest("[data-cmd-close]")) closeCmd();
});

/* リーダー */
$("#reader-close-btn").addEventListener("click", closeReader);
els.readerBookmarkBtn.addEventListener("click", toggleBookmark);
els.readerLayoutBtn.addEventListener("click", toggleReaderLayout);
$("#reader-toc-btn").addEventListener("click", openTOC);
$("#reader-memo-btn").addEventListener("click", openMemoDrawer);
$("#memo-close-btn").addEventListener("click", closeMemoDrawer);
els.memoSaveBtn.addEventListener("click", saveMemoFromDrawer);
els.memoCancelEditBtn.addEventListener("click", cancelMemoEdit);
$("#toc-close-btn").addEventListener("click", closeTOC);
els.tocBackdrop.addEventListener("click", () => { closeTOC(); closeMemoDrawer(); });
document.querySelectorAll(".size-btn").forEach((b) =>
b.addEventListener("click", () => applyFontSize(b.dataset.size)));
$("#btn-next-page").addEventListener("click", () => goToPage(state.currentPage + 1, true));
$("#btn-prev-page").addEventListener("click", () => goToPage(state.currentPage - 1, true));

els.readerViewport.addEventListener("scroll", () => {
if (isHorizontalScroll()) syncScrollProgressIndicator();
}, { passive: true});

/* タップゾーン：縦書きは右が前頁・左が次頁 */
$("#tap-zone-next").addEventListener("click", () => {
if (isHorizontalScroll()) goToPage(state.currentPage + 1, true);
else goToPage(state.currentPage - 1, true);
});
$("#tap-zone-prev").addEventListener("click", () => {
if (isHorizontalScroll()) goToPage(state.currentPage - 1, true);
else goToPage(state.currentPage + 1, true);
});
$("#tap-zone-menu").addEventListener("click", () => setBarsVisible(!state.barsVisible));

/* スワイプ（縦書き）／タップでメニュー表示（横書き） */
let touchX = null;
let tapStart = null;
let touchToggleAt = 0;
els.readerViewport.addEventListener("touchstart", (e) => {
touchX = e.touches[0].clientX;
if (isHorizontalScroll()) {
const t = e.touches[0];
tapStart = { x: t.clientX, y: t.clientY, top: els.readerViewport.scrollTop, time: Date.now() };
}
}, { passive: true});
els.readerViewport.addEventListener("touchend", (e) => {
if (isHorizontalScroll()) {
if (tapStart) {
const t = e.changedTouches[0];
const moved = Math.abs(t.clientX - tapStart.x) + Math.abs(t.clientY - tapStart.y);
if (moved < 14 && Date.now() - tapStart.time < 350 && els.readerViewport.scrollTop === tapStart.top) {
touchToggleAt = Date.now();
setBarsVisible(!state.barsVisible);
}
tapStart = null;
}
touchX = null;
return;
}
if (touchX === null) return;
const dx = e.changedTouches[0].clientX - touchX;
touchX = null;
if (Math.abs(dx) < 48) return;
if (dx < 0) goToPage(state.currentPage + 1, true);
else goToPage(state.currentPage - 1, true);
}, { passive: true});
els.readerViewport.addEventListener("click", () => {
if (!isHorizontalScroll()) return;
if (Date.now() - touchToggleAt < 600) return;
setBarsVisible(!state.barsVisible);
});

let resizeTimer = null;
window.addEventListener("resize", () => {
if (!state.activeWorkId || !readerContentReady || isHorizontalScroll()) return;
/* 旧transformのまま新しい幅で描画されると別ページが見えるため、
   再計算が終わるまでヴェールで隠す */
setReaderLoading(true);
clearTimeout(resizeTimer);
resizeTimer = setTimeout(() => {
if (!state.activeWorkId || !readerContentReady || isHorizontalScroll()) {
setReaderLoading(false);
return;
}
recalculatePagination();
revealReader();
}, 180);
});

/* コマンドパレット */
$("#rail-cmdk").addEventListener("click", openCmd);
$("#topbar-cmdk").addEventListener("click", openCmd);
els.cmdInput.addEventListener("input", () => renderCmd(els.cmdInput.value));
els.cmdInput.addEventListener("keydown", (e) => {
if (e.key === "ArrowDown" || e.key === "ArrowUp") {
e.preventDefault();
if (!cmdItems.length) return;
cmdSelected = e.key === "ArrowDown"
? Math.min(cmdItems.length - 1, cmdSelected + 1)
: Math.max(0, cmdSelected - 1);
els.cmdResults.querySelectorAll(".cmd-item").forEach((el, i) =>
el.classList.toggle("selected", i === cmdSelected));
} else if (e.key === "Enter") {
runCmd(cmdSelected);
} else if (e.key === "Escape") {
closeCmd();
}
});

document.addEventListener("keydown", (e) => {
if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
e.preventDefault();
if (els.cmdPalette.classList.contains("hidden")) openCmd();
else closeCmd();
return;
}
if (els.cmdPalette.classList.contains("hidden") && state.activeWorkId) {
if (e.key === "Escape") closeReader();
if (e.key === "ArrowLeft") goToPage(isHorizontalScroll()? state.currentPage - 1: state.currentPage + 1, true);
if (e.key === "ArrowRight") goToPage(isHorizontalScroll()? state.currentPage + 1: state.currentPage - 1, true);
}
});
}

/* ---------- 初期化 ---------- */
document.body.classList.remove("font-size-sm", "font-size-md", "font-size-lg", "font-size-xl");
document.body.classList.add(`font-size-${state.fontSize}`);
document.querySelectorAll(".size-btn").forEach((b) =>
b.classList.toggle("active", b.dataset.size === state.fontSize));
bindEvents();
renderHome();
(function initShelfIOAndHash() {
  const exp = document.querySelector("#shelf-export-btn");
  const imp = document.querySelector("#shelf-import-input");
  if (exp) exp.addEventListener("click", () => {
    const data = { favorites: state.favorites, progress: state.progress, memos: state.memos };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "biblioteko-bookshelf.json";
    a.click();
    URL.revokeObjectURL(a.href);
    toast("本棚の記録を書き出しました");
  });
  if (imp) imp.addEventListener("change", async () => {
    const file = imp.files && imp.files[0];
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      if (Array.isArray(data.favorites)) { state.favorites = data.favorites; saveJSON(STORAGE_KEYS.FAVORITES, state.favorites); }
      if (data.progress && typeof data.progress === "object") { state.progress = data.progress; saveJSON(STORAGE_KEYS.PROGRESS, state.progress); }
      if (data.memos && typeof data.memos === "object") { state.memos = data.memos; saveJSON(STORAGE_KEYS.MEMOS, state.memos); }
      renderHome(); renderBookshelf();
      toast("本棚の記録を読み込みました");
    } catch (e) { toast("読み込めませんでした"); }
    imp.value = "";
  });
  const m = /#work=([A-Za-z0-9_\-]+)/.exec(location.hash || "");
  if (m && getWorksData().some((w) => w.id === m[1])) openReader(m[1], "jp");
})();
})();
