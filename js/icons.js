/* ============================================================
   HENRY — Crisp Vector Icon Library & Clean Initials/Photo Avatar
   ============================================================ */
window.Study7 = window.Study7 || {};

window.Study7.Icons = (function () {
  const PATHS = {
    // Navigation
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V19a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9.5"/><path d="M9.5 21v-6a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v6"/>',
    bookOpen: '<path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H9a3 3 0 0 1 3 3v15a2.5 2.5 0 0 0-2.5-2.5H4.5A2.5 2.5 0 0 1 2 16V5.5Z"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H15a3 3 0 0 0-3 3v15a2.5 2.5 0 0 1 2.5-2.5h5A2.5 2.5 0 0 0 22 16V5.5Z"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"/>',
    layers: '<path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z"/><path d="m3 12 9 4.5 9-4.5"/><path d="m3 16.5 9 4.5 9-4.5"/>',
    fileCheck: '<path d="M14.5 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7.5L14.5 2Z"/><path d="M14 2v6h6"/><path d="m9 15 2 2 4-4"/>',
    timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5"/><path d="M9 2h6"/><path d="m19 5-1.5 1.5"/>',

    // 5 Subject Icons — Clean, Unmistakable, Geometrically Balanced
    math: '<rect x="4.5" y="3" width="15" height="18" rx="3"/><rect x="8" y="6.5" width="8" height="3" rx="0.9"/><circle cx="8.5" cy="13.5" r="0.95" fill="currentColor" stroke="none"/><circle cx="12" cy="13.5" r="0.95" fill="currentColor" stroke="none"/><circle cx="15.5" cy="13.5" r="0.95" fill="currentColor" stroke="none"/><circle cx="8.5" cy="17" r="0.95" fill="currentColor" stroke="none"/><circle cx="12" cy="17" r="0.95" fill="currentColor" stroke="none"/><circle cx="15.5" cy="17" r="0.95" fill="currentColor" stroke="none"/>',
    english: '<path d="M20 12.5a2.5 2.5 0 0 1-2.5 2.5H9.5L5 19v-4h-.5A2.5 2.5 0 0 1 2 12.5v-6A2.5 2.5 0 0 1 4.5 4h13A2.5 2.5 0 0 1 20 6.5v6Z"/><path d="m8.6 12 2.4-5.2L13.4 12"/><path d="M9.4 10.4h3.2"/>',
    science: '<circle cx="12" cy="12" r="1.7" fill="currentColor" stroke="none"/><ellipse cx="12" cy="12" rx="9" ry="3.7" transform="rotate(30 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.7" transform="rotate(-30 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.7" transform="rotate(90 12 12)"/>',
    literature: '<path d="m12 19 7-7 2.5 2.5-7 7L12 19Z"/><path d="m18 13-1.4-6.8L3 3l3.2 13.6L13 18l5-5Z"/><path d="m3 3 7.1 7.1"/><circle cx="11" cy="11" r="1.6"/>',
    histgeo: '<polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/>',

    // UI Controls
    flame: '<path d="M12 2.5c1.5 3 5 4.7 5 9.2a5 5 0 0 1-10 0c0-1.6.6-3.1 1.6-4.2 0 1.6 1 2.4 2 2.4-.5-2.6.2-5.4 1.4-7.4Z"/>',
    zap: '<polygon points="13 2 4 14 11 14 10 22 20 10 13 10 13 2"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a6.8 6.8 0 0 0 11 11Z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    trash: '<path d="M3 6h18"/><path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    star: '<polygon points="12 3 14.9 8.9 21.4 9.8 16.7 14.4 17.8 20.9 12 17.8 6.2 20.9 7.3 14.4 2.6 9.8 9.1 8.9 12 3"/>',
    starFilled: '<polygon fill="currentColor" points="12 3 14.9 8.9 21.4 9.8 16.7 14.4 17.8 20.9 12 17.8 6.2 20.9 7.3 14.4 2.6 9.8 9.1 8.9 12 3"/>',
    volume: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.8 5.5a9 9 0 0 1 0 13"/>',
    shuffle: '<path d="M16 3h5v5"/><path d="M4 20 21 3"/><path d="M21 16v5h-5"/><path d="m15 15 6 6"/><path d="M4 4l5 5"/>',
    arrowLeft: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    chevronRight: '<path d="m9 18 6-6-6-6"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    checkCircle: '<circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-4"/>',
    xCircle: '<circle cx="12" cy="12" r="9"/><path d="m15 9-6 6M9 9l6 6"/>',
    flag: '<path d="M5 21V4"/><path d="M5 5h11l-2 4.5L16 14H5"/>',
    printer: '<path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7" rx="1"/>',
    download: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M4 19h16"/>',
    upload: '<path d="M12 15V3"/><path d="m7 8 5-5 5 5"/><path d="M4 19h16"/>',
    sparkles: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z"/><path d="M19 3v3M20.5 4.5h-3M5 17v3M6.5 18.5h-3"/>',
    sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M2 14h4M10 8h4M18 16h4"/>',
    clipboard: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 2h6v4H9z"/><path d="M9 11h6M9 15h4"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    award: '<circle cx="12" cy="8.5" r="5.5"/><path d="M8.5 13.5 7 21l5-2.5L17 21l-1.5-7.5"/>',
    trophy: '<path d="M6 9H4a2 2 0 0 1-2-2V5h4"/><path d="M18 9h2a2 2 0 0 0 2-2V5h-4"/><path d="M6 4h12v6a6 6 0 0 1-12 0V4Z"/><path d="M12 16v5"/><path d="M8 21h8"/>',
    play: '<polygon fill="currentColor" stroke="none" points="7 4.5 19.5 12 7 19.5 7 4.5"/>',
    pause: '<rect x="6" y="4" width="4" height="16" rx="1" fill="currentColor" stroke="none"/><rect x="14" y="4" width="4" height="16" rx="1" fill="currentColor" stroke="none"/>',
    rotateCcw: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    cloudRain: '<path d="M4 14.8A4.5 4.5 0 0 1 7.5 7a6 6 0 0 1 11.4 1.6A3.8 3.8 0 0 1 18.5 16H6"/><path d="M8 19l-1 2M12 19l-1 2M16 19l-1 2"/>',
    bookmark: '<path d="M6 4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v17l-6-4-6 4V4Z"/>',
    lightbulb: '<path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.3h6c0-1 .4-1.8 1-2.3A7 7 0 0 0 12 2Z"/>',
    listChecks: '<path d="m3 7 2 2 4-4"/><path d="M13 6h8"/><path d="m3 15 2 2 4-4"/><path d="M13 14h8"/><path d="M13 20h8"/>',
    barChart: '<path d="M5 20v-7M12 20V4M19 20v-11"/>',
    eye: '<path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12Z"/><circle cx="12" cy="12" r="2.8"/>',
    graduation: '<path d="m2 9 10-5 10 5-10 5-10-5Z"/><path d="M6 11.2V16c0 1.8 2.7 3 6 3s6-1.2 6-3v-4.8"/><path d="M22 9v6"/>',
    heart: '<path d="M12 20.5s-7.5-4.7-9-9.4A5 5 0 0 1 12 6a5 5 0 0 1 9 5.1c-1.5 4.7-9 9.4-9 9.4Z"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    alert: '<circle cx="12" cy="12" r="9"/><path d="M12 8v5"/><circle cx="12" cy="16.2" r="0.8" fill="currentColor"/>',
    filter: '<polygon points="3 5 21 5 14 13.2 14 19 10 21 10 13.2 3 5"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.8"/><rect x="14" y="3" width="7" height="7" rx="1.8"/><rect x="3" y="14" width="7" height="7" rx="1.8"/><rect x="14" y="14" width="7" height="7" rx="1.8"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/>',
    camera: '<path d="M14.5 4h-5L7.8 6.5H5a2 2 0 0 0-2 2V18a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a2 2 0 0 0-2-2h-2.8L14.5 4Z"/><circle cx="12" cy="13" r="3.5"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="m21 15.5-5-5L6 20"/>',
    palette: '<path d="M12 3a9 9 0 1 0 0 18h1.5a2.5 2.5 0 0 0 0-5H13a1.5 1.5 0 0 1 0-3h4.5A3.5 3.5 0 0 0 21 9.5C21 5.9 17 3 12 3Z"/><circle cx="7.5" cy="11.5" r="1" fill="currentColor"/><circle cx="10.5" cy="7.5" r="1" fill="currentColor"/><circle cx="15" cy="7.5" r="1" fill="currentColor"/>',
    refresh: '<path d="M21 12a9 9 0 0 0-15.5-6.3L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 15.5 6.3L21 16"/><path d="M16 16h5v5"/>',
    crop: '<path d="M6 2v14a2 2 0 0 0 2 2h14"/><path d="M18 22V8a2 2 0 0 0-2-2H2"/>',
    eyeOff: '<path d="M17.9 17.9A10.1 10.1 0 0 1 12 19c-6.5 0-10-7-10-7a18.5 18.5 0 0 1 5.1-5.9"/><path d="M9.9 4.2A9.1 9.1 0 0 1 12 4c6.5 0 10 7 10 7a18.5 18.5 0 0 1-2.2 3.2"/><path d="m2 2 20 20"/>',
    brain: '<path d="M9.5 4.5a3.5 3.5 0 0 0-3.4 2.7A3.2 3.2 0 0 0 4 10.3a3.3 3.3 0 0 0 1.2 2.6A3.4 3.4 0 0 0 6.5 19a3 3 0 0 0 5.5 0V4.5a2.5 2.5 0 0 0-2.5 0Z"/><path d="M14.5 4.5a3.5 3.5 0 0 1 3.4 2.7A3.2 3.2 0 0 1 20 10.3a3.3 3.3 0 0 1-1.2 2.6A3.4 3.4 0 0 1 17.5 19a3 3 0 0 1-5.5 0V4.5a2.5 2.5 0 0 1 2.5 0Z"/>',
    cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 1 1 0 9Z"/>',
    database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>'
  };

  // 10 Cute Pastel Vector Character Preset Avatars (0 raw OS emojis)
  const PRESET_AVATARS = [
    {
      id: 'mochi',
      label: 'Mèo Mochi',
      bg: 'linear-gradient(135deg, #FF9BB8 0%, #C084FC 100%)',
      svg: '<path d="M9.6 14.5 8.6 8.2l5.2 2.8Z" fill="#FFF"/><path d="M10.1 13.1 9.6 9.6l3 1.6Z" fill="#FBCFE8"/><path d="M22.4 14.5 23.4 8.2l-5.2 2.8Z" fill="#FFF"/><path d="M21.9 13.1 22.4 9.6l-3 1.6Z" fill="#FBCFE8"/><ellipse cx="16" cy="17.8" rx="8.2" ry="7.3" fill="#FFF"/><ellipse cx="11.2" cy="19.3" rx="1.7" ry="1.05" fill="#F9A8D4" opacity="0.88"/><ellipse cx="20.8" cy="19.3" rx="1.7" ry="1.05" fill="#F9A8D4" opacity="0.88"/><circle cx="13.1" cy="17.2" r="1.25" fill="#2E243B"/><circle cx="12.7" cy="16.7" r="0.4" fill="#FFF"/><circle cx="18.9" cy="17.2" r="1.25" fill="#2E243B"/><circle cx="18.5" cy="16.7" r="0.4" fill="#FFF"/><ellipse cx="16" cy="18.5" rx="0.85" ry="0.6" fill="#F472B6"/><path d="M14.4 19.6c.45.55 1.15.55 1.6 0 .45.55 1.15.55 1.6 0" stroke="#EC4899" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'
    },
    {
      id: 'bunny',
      label: 'Thỏ Lilac',
      bg: 'linear-gradient(135deg, #A78BFA 0%, #60A5FA 100%)',
      svg: '<ellipse cx="12.6" cy="10.2" rx="2.3" ry="5.4" transform="rotate(-8 12.6 10.2)" fill="#FFF"/><ellipse cx="12.6" cy="10.5" rx="1.15" ry="3.3" transform="rotate(-8 12.6 10.5)" fill="#FBCFE8"/><ellipse cx="19.4" cy="10.2" rx="2.3" ry="5.4" transform="rotate(8 19.4 10.2)" fill="#FFF"/><ellipse cx="19.4" cy="10.5" rx="1.15" ry="3.3" transform="rotate(8 19.4 10.5)" fill="#FBCFE8"/><ellipse cx="16" cy="19.2" rx="7.6" ry="6.5" fill="#FFF"/><ellipse cx="11.3" cy="20.2" rx="1.6" ry="1" fill="#F9A8D4" opacity="0.88"/><ellipse cx="20.7" cy="20.2" rx="1.6" ry="1" fill="#F9A8D4" opacity="0.88"/><circle cx="13.3" cy="18.5" r="1.2" fill="#2E243B"/><circle cx="12.9" cy="18" r="0.38" fill="#FFF"/><circle cx="18.7" cy="18.5" r="1.2" fill="#2E243B"/><circle cx="18.3" cy="18" r="0.38" fill="#FFF"/><circle cx="16" cy="19.8" r="0.85" fill="#F472B6"/><path d="M14.7 21.1c.6.6 2 .6 2.6 0" stroke="#A855F7" stroke-width="1.15" stroke-linecap="round" fill="none"/>'
    },
    {
      id: 'bear',
      label: 'Gấu Bơ',
      bg: 'linear-gradient(135deg, #FBBF24 0%, #FB923C 100%)',
      svg: '<circle cx="10.2" cy="11.5" r="3.1" fill="#FFF"/><circle cx="10.2" cy="11.5" r="1.6" fill="#FDE68A"/><circle cx="21.8" cy="11.5" r="3.1" fill="#FFF"/><circle cx="21.8" cy="11.5" r="1.6" fill="#FDE68A"/><ellipse cx="16" cy="17.8" rx="7.8" ry="7.1" fill="#FFF"/><ellipse cx="16" cy="19.8" rx="2.9" ry="2.2" fill="#FEF3C7"/><ellipse cx="11.1" cy="19.3" rx="1.5" ry="0.95" fill="#FDBA74" opacity="0.88"/><ellipse cx="20.9" cy="19.3" rx="1.5" ry="0.95" fill="#FDBA74" opacity="0.88"/><circle cx="13.1" cy="16.9" r="1.2" fill="#2E243B"/><circle cx="12.7" cy="16.4" r="0.38" fill="#FFF"/><circle cx="18.9" cy="16.9" r="1.2" fill="#2E243B"/><circle cx="18.5" cy="16.4" r="0.38" fill="#FFF"/><ellipse cx="16" cy="18.9" rx="1.05" ry="0.75" fill="#92400E"/><path d="M14.7 20.3c.65.6 1.95.6 2.6 0" stroke="#92400E" stroke-width="1.15" stroke-linecap="round" fill="none"/>'
    },
    {
      id: 'cloud',
      label: 'Mây Bạc Hà',
      bg: 'linear-gradient(135deg, #34D399 0%, #38BDF8 100%)',
      svg: '<path d="M9.4 22h13.2a4.2 4.2 0 0 0 .6-8.3A5.8 5.8 0 0 0 12 11.4a4.5 4.5 0 0 0-2.6 10.6Z" fill="#FFF"/><ellipse cx="11.2" cy="18.6" rx="1.5" ry="0.95" fill="#F9A8D4" opacity="0.88"/><ellipse cx="20.8" cy="18.6" rx="1.5" ry="0.95" fill="#F9A8D4" opacity="0.88"/><circle cx="13.4" cy="17.1" r="1.15" fill="#0F172A"/><circle cx="13" cy="16.7" r="0.35" fill="#FFF"/><circle cx="18.6" cy="17.1" r="1.15" fill="#0F172A"/><circle cx="18.2" cy="16.7" r="0.35" fill="#FFF"/><path d="M14.8 18.8c.65.65 1.75.65 2.4 0" stroke="#0F172A" stroke-width="1.2" stroke-linecap="round" fill="none"/>'
    },
    {
      id: 'sakura',
      label: 'Hoa Anh Đào',
      bg: 'linear-gradient(135deg, #FB7185 0%, #F43F5E 100%)',
      svg: '<circle cx="16" cy="10.2" r="4.1" fill="#FFF"/><circle cx="21.5" cy="14.2" r="4.1" fill="#FFF"/><circle cx="19.4" cy="20.7" r="4.1" fill="#FFF"/><circle cx="12.6" cy="20.7" r="4.1" fill="#FFF"/><circle cx="10.5" cy="14.2" r="4.1" fill="#FFF"/><circle cx="16" cy="16.2" r="4.2" fill="#FDE047"/><circle cx="14.5" cy="15.8" r="0.8" fill="#713F12"/><circle cx="17.5" cy="15.8" r="0.8" fill="#713F12"/><path d="M15 17.4c.5.5 1.5.5 2 0" stroke="#B45309" stroke-width="1" stroke-linecap="round" fill="none"/>'
    },
    {
      id: 'star',
      label: 'Sao Đào',
      bg: 'linear-gradient(135deg, #FB923C 0%, #F472B6 100%)',
      svg: '<path d="m16 7.5 2.4 4.9 5.4.8-3.9 3.8.9 5.4L16 19.8l-4.8 2.6.9-5.4-3.9-3.8 5.4-.8L16 7.5Z" fill="#FFF" stroke="#FFF" stroke-width="1.8" stroke-linejoin="round"/><ellipse cx="12.8" cy="17.2" rx="1.2" ry="0.75" fill="#F9A8D4"/><ellipse cx="19.2" cy="17.2" rx="1.2" ry="0.75" fill="#F9A8D4"/><circle cx="14.2" cy="15.8" r="1" fill="#2E243B"/><circle cx="17.8" cy="15.8" r="1" fill="#2E243B"/><path d="M15.1 17.3c.45.5 1.35.5 1.8 0" stroke="#EC4899" stroke-width="1.1" stroke-linecap="round" fill="none"/>'
    },
    {
      id: 'panda',
      label: 'Gấu Trúc',
      bg: 'linear-gradient(135deg, #6EE7B7 0%, #3B82F6 100%)',
      svg: '<circle cx="10.1" cy="11.2" r="3" fill="#1E293B"/><circle cx="21.9" cy="11.2" r="3" fill="#1E293B"/><ellipse cx="16" cy="17.6" rx="8" ry="7.2" fill="#FFF"/><ellipse cx="12.8" cy="17.1" rx="2.4" ry="2.1" transform="rotate(-18 12.8 17.1)" fill="#1E293B"/><ellipse cx="19.2" cy="17.1" rx="2.4" ry="2.1" transform="rotate(18 19.2 17.1)" fill="#1E293B"/><circle cx="13.2" cy="16.7" r="0.85" fill="#FFF"/><circle cx="18.8" cy="16.7" r="0.85" fill="#FFF"/><ellipse cx="10.8" cy="19.8" rx="1.4" ry="0.85" fill="#F9A8D4" opacity="0.88"/><ellipse cx="21.2" cy="19.8" rx="1.4" ry="0.85" fill="#F9A8D4" opacity="0.88"/><ellipse cx="16" cy="19.2" rx="1" ry="0.7" fill="#1E293B"/><path d="M14.7 20.6c.6.55 2 .55 2.6 0" stroke="#1E293B" stroke-width="1.15" stroke-linecap="round" fill="none"/>'
    },
    {
      id: 'chick',
      label: 'Gà Con Bơ',
      bg: 'linear-gradient(135deg, #93C5FD 0%, #67E8F9 100%)',
      svg: '<path d="M15.2 9.8c-.4-1.8 1.2-2.6 2-1.4.8-1 2.2-.2 1.4 1.5" fill="#FDE047"/><circle cx="16" cy="17.6" r="7.6" fill="#FEF08A"/><ellipse cx="11.1" cy="18.9" rx="1.6" ry="1" fill="#FCA5A5" opacity="0.88"/><ellipse cx="20.9" cy="18.9" rx="1.6" ry="1" fill="#FCA5A5" opacity="0.88"/><circle cx="13.1" cy="16.9" r="1.2" fill="#2E243B"/><circle cx="12.7" cy="16.4" r="0.38" fill="#FFF"/><circle cx="18.9" cy="16.9" r="1.2" fill="#2E243B"/><circle cx="18.5" cy="16.4" r="0.38" fill="#FFF"/><path d="M14.4 18.6c.9-.7 2.3-.7 3.2 0-.5 1.3-1.2 1.8-1.6 1.8s-1.1-.5-1.6-1.8Z" fill="#FB923C"/>'
    },
    {
      id: 'frog',
      label: 'Ếch Matcha',
      bg: 'linear-gradient(135deg, #86EFAC 0%, #10B981 100%)',
      svg: '<circle cx="11.6" cy="12.2" r="3.2" fill="#ECFDF5"/><circle cx="20.4" cy="12.2" r="3.2" fill="#ECFDF5"/><ellipse cx="16" cy="18.2" rx="8.4" ry="6.4" fill="#ECFDF5"/><circle cx="11.6" cy="12.2" r="1.45" fill="#0F172A"/><circle cx="11.1" cy="11.7" r="0.45" fill="#FFF"/><circle cx="20.4" cy="12.2" r="1.45" fill="#0F172A"/><circle cx="19.9" cy="11.7" r="0.45" fill="#FFF"/><ellipse cx="10.8" cy="18.9" rx="1.8" ry="1.05" fill="#F9A8D4" opacity="0.88"/><ellipse cx="21.2" cy="18.9" rx="1.8" ry="1.05" fill="#F9A8D4" opacity="0.88"/><path d="M13.5 18.7c1.2 1.3 3.8 1.3 5 0" stroke="#059669" stroke-width="1.35" stroke-linecap="round" fill="none"/>'
    },
    {
      id: 'fox',
      label: 'Cáo Nhỏ',
      bg: 'linear-gradient(135deg, #FDBA74 0%, #F43F5E 100%)',
      svg: '<path d="M9.3 14.8 8.3 8.2l5.5 3.1Z" fill="#FFF7ED"/><path d="M10 13.4 9.5 9.8l3.1 1.8Z" fill="#FDBA74"/><path d="M22.7 14.8 23.7 8.2l-5.5 3.1Z" fill="#FFF7ED"/><path d="M22 13.4 22.5 9.8l-3.1 1.8Z" fill="#FDBA74"/><ellipse cx="16" cy="17.8" rx="8.2" ry="7.1" fill="#FED7AA"/><path d="M8.1 18.8c1.4-1.4 3.4-1.2 4.8-.1 1.2.9 2.1 1 3.1 1s1.9-.1 3.1-1c1.4-1.1 3.4-1.3 4.8.1-.5 3.6-3.7 6.2-7.9 6.2s-7.4-2.6-7.9-6.2Z" fill="#FFF"/><circle cx="13" cy="16.8" r="1.2" fill="#2E243B"/><circle cx="12.6" cy="16.3" r="0.38" fill="#FFF"/><circle cx="19" cy="16.8" r="1.2" fill="#2E243B"/><circle cx="18.6" cy="16.3" r="0.38" fill="#FFF"/><ellipse cx="10.9" cy="19.3" rx="1.4" ry="0.85" fill="#FDA4AF" opacity="0.85"/><ellipse cx="21.1" cy="19.3" rx="1.4" ry="0.85" fill="#FDA4AF" opacity="0.85"/><ellipse cx="16" cy="19" rx="1.05" ry="0.72" fill="#431407"/><path d="M14.7 20.4c.6.6 2 .6 2.6 0" stroke="#7C2D12" stroke-width="1.15" stroke-linecap="round" fill="none"/>'
    }
  ];

  const LEGACY_AVATAR_MAP = {
    'preset-lilac': 'mochi',
    'preset-sakura': 'sakura',
    'preset-matcha': 'frog',
    'preset-sky': 'cloud',
    'preset-sunset': 'star',
    'preset-noir': 'panda'
  };

  function get(name, size = 18, extraClass = '') {
    const p = PATHS[name] || PATHS.sparkles;
    return `<svg class="svg-ic ${extraClass}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  }

  function getInitials(name) {
    const parts = String(name || 'H').trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return 'H';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[parts.length - 2][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  // Clean Modern Avatar: User Photo, Cute Pastel Character Preset, OR Initials Monogram
  function renderAvatar(avatarVal, size = 32, displayName = '') {
    const str = String(avatarVal || '');
    if (str.startsWith('data:image/') || str.startsWith('http://') || str.startsWith('https://')) {
      return `
        <span class="avatar-badge avatar-photo" style="width:${size}px; height:${size}px;">
          <img src="${str.replace(/"/g, '&quot;')}" alt="Avatar" style="width:100%; height:100%; object-fit:cover; border-radius:50%; display:block;">
        </span>
      `;
    }
    const resolvedId = LEGACY_AVATAR_MAP[str] || str;
    const preset = PRESET_AVATARS.find((p) => p.id === resolvedId);
    if (preset) {
      return `
        <span class="avatar-badge" style="width:${size}px; height:${size}px; background:${preset.bg};">
          <svg width="${Math.round(size * 0.92)}" height="${Math.round(size * 0.92)}" viewBox="0 0 32 32" fill="none" aria-hidden="true">${preset.svg}</svg>
        </span>
      `;
    }
    const name = displayName || (window.Study7.Store ? window.Study7.Store.get().profile.name : 'H');
    const initials = getInitials(name);
    const fontSize = Math.max(11, Math.round(size * 0.36));
    return `
      <span class="avatar-badge avatar-monogram" style="width:${size}px; height:${size}px; font-size:${fontSize}px;">
        ${initials}
      </span>
    `;
  }

  function resolveAvatarId(avatarVal) {
    const str = String(avatarVal || '');
    return LEGACY_AVATAR_MAP[str] || str;
  }

  return {
    get,
    PRESET_AVATARS,
    resolveAvatarId,
    renderAvatar
  };
})();
