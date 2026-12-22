/* focus rings show only for keyboard users: Tab turns them on, any mouse or touch press turns them off */
addEventListener("keydown", (e) => { if (e.key === "Tab") document.documentElement.classList.add("kbd"); }, true);
addEventListener("pointerdown", () => document.documentElement.classList.remove("kbd"), true);

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* =========================================================
   Pixel sprites — each row is a string, each char a palette key
   ========================================================= */
const PAL = {
  K: "#1B1B2F", S: "#FFD9B8", O: "#1B1B2F", W: "#FFFFFF", w: "#DCE3F2", P: "#2A2A3A",
  E: "#FF6B3D", R: "#E8546B", B: "#FF6B3D", Y: "#C98A00", y: "#FFD23F", h: "#FFF6C9",
  G: "#2E8B3E", g: "#6FD36A", T: "#E8763A", t: "#C25A24", C: "#7FD3FF", c: "#D6F0FF",
  D: "#C98A50", d: "#8C5523", M: "#3A3A52", s: "#FFFFFF", r: "#FF8FA3", b: "#3D7BE8",
  v: "#9FD8FF", u: "#6B4BD8", Z: "#2A201C", z: "#5E534B", x: "#3F3633", U: "#8A4A12",
  // 아이스 아메리카노 / mp3 / 초콜릿
  L: "#EAF7FF", l: "#A9CFE6", i: "#E3F6FF", I: "#A6D3EA", a: "#5A2E1A", A: "#85502F", q: "#3B1B0E",
  V: "#173E7A", o: "#FF5A1F",
  n: "#FFE08A", N: "#FFC23D", m: "#D9901A", H: "#A9693F", F: "#E6EBF5", f: "#B4BED2", j: "#B83A52",
};
const SPRITES = {
  coin: [
    "..YYYY..",
    ".YyyyyY.",
    "YyhyyyyY",
    "YyhyYyyY",
    "YyhyYyyY",
    "YyyyyyyY",
    ".YyyyyY.",
    "..YYYY..",
  ],
  heart: [
    ".RR.RR.",
    "RsRRRRR",
    "RRRRRRR",
    ".RRRRR.",
    "..RRR..",
    "...R...",
  ],
  gem: [
    "..vCCvCCv..",
    ".CCvCCCvCC.",
    ".bbbbbbbbb.",
    "..CvCCCvC..",
    "...CvCvC...",
    "....CCC....",
    ".....v.....",
  ],
  cloud: [
    ".....WWWW.......",
    "...WWWWWWWW.....",
    "..WWWWWWWWWWWW..",
    ".WWWWWWWWWWWWWW.",
    "WWWWWWWWWWWWWWWW",
    "WccccccccccccccW",
    ".cccccccccccccc.",
  ],
  desk: [
    "...MMMMMMMMMM...",
    "...MCCCCCCCCM...",
    "...MCcCCyyCCM...",
    "...MCCCCCCCCM...",
    "...MCCbbbCCCM...",
    "...MMMMMMMMMM...",
    ".......MM.......",
    ".....MMMMMM.....",
    "DDDDDDDDDDDDDDDD",
    "dDDDDDDDDDDDDDDd",
    ".d............d.",
    ".d............d.",
  ],
  mug: [
    ".s..s...",
    "..s..s..",
    "WWWWWW..",
    "WWWWWWWW",
    "WWRWRW.W",
    "WWWRWWWW",
    "WWWWWW..",
    ".WWWW...",
  ],
  trophy: [
    ".YYYYYYYY.",
    "YYyyhyyyYY",
    "Y.yyhyyy.Y",
    "Y.yyyyyy.Y",
    ".YyyyyyyY.",
    "...yyyy...",
    "....yy....",
    "....yy....",
    "..YYYYYY..",
    "..YYYYYY..",
  ],
  // 영수증 + 돌려받는 동전 (면세 환급)
  refund: [
    "WWWWWWWWW....",
    "WEEEEEEEW....",
    "WWWWWWWWW....",
    "WPPPPWPPW....",
    "WWWWWWWWW....",
    "WPPPWWPPW....",
    "WWWWWWWWW....",
    "WPPPPPWWW....",
    "WWWWWWW.YYYY.",
    "WPPPWWWYyyyyY",
    "WWWWWWWYyhyyY",
    "WPPPPWWYyhyyY",
    "WWWWWWWYyyyyY",
    "W.W.W.W.YYYY.",
  ],
  gradcap: [
    "........ZZZZZZZZZZZZZ",
    "......ZZZZZZZZZZZZZ..",
    "...ZZZZZZZZZZZZZZ....",
    ".ZZZZZZZZZZZZZZZZ....",
    "ZZZZZZZZZZZZZxxxx....",
    ".U...zzzzzzzxxxxx....",
    ".U...zzzzzzzxxxxx....",
    ".U...zzzzzzzxxxxx....",
    ".U...zzzzzzzxxxx.....",
    ".U...zzzzzzzxxx......",
    ".y...zzzzzzzx........",
  ],
  book: [
    "uuuuuuuuu.",
    "uWWWWWWWuu",
    "uWKKKKWWuu",
    "uWWWWWWWuu",
    "uWKKKWWWuu",
    "uWWWWWWWuu",
    "uuuuuuuuuu",
    ".WWWWWWWWW",
  ],
};

/* Item thumbnails — arcade style: own palette per icon, light/base/dark tones, a white highlight pixel,
   rendered with an ink outline plus a 1px bottom-right drop shadow (data-ol="drop"). */
const ITEM_SPRITES = {
  // 4F · merged "agency years" card (briefcase)
  case: {
    pal: { "k": "#2B2F5E", "y": "#FFB347", "Y": "#E07B1A", "o": "#FFD99A", "w": "#FFFFFF" },
    rows: [
      "......kkkk......",
      ".....k....k.....",
      ".....k....k.....",
      "kkkkkkkkkkkkkkkk",
      "kyyyyyyyyyyyyyYk",
      "kyoooooooooooyYk",
      "kyyyyyyyyyyyyyYk",
      "kkkkkkkkkkkkkkkk",
      "kyyyyykkkkyyyyYk",
      "kyyyyykwwkyyyyYk",
      "kyyyyykkkkyyyyYk",
      "kyyyyyyyyyyyyyYk",
      "kYYYYYYYYYYYYYYk",
      "kkkkkkkkkkkkkkkk",
    ],
  },
  // GNB logo · MJ's face, cut from the hero sprite (minji-work.png); the blink frame shuts her eyes
  face: {
    pal: { "a": "#1B1B2F", "b": "#5A3825", "c": "#7A5038", "d": "#FFE0C8", "e": "#FFB3B3", "f": "#E84A5F", "g": "#E8C3A8", "h": "#FFD25A", "i": "#FFFFFF" },
    rows: [
      "...aaaaaaaaaaaa...",
      "..abbbbbbbbbbbba..",
      ".abbbccccccccbbba.",
      "abbbbbbbbbbbbbbbba",
      "abbbbbbbbbbbbbbbba",
      "abbbbbbbbbbbbbbbba",
      "abbbbbbbbbbbbbbbba",
      "abbbdddbbbbdddbbba",
      "abbbddddddddddbbba",
      "abbbddaddddaddbbba",
      "abbbddaddddaddbbba",
      "abbbddddddddddbbba",
      "abbbeeddddddeebbba",
      "abbbddddffddddbbba",
      "abbbddddddddddbbba",
      "abbbbggggggggbbbba",
      "abbahhiiiiiihhabba",
      "aaaaaaaaaaaaaaaaaa",
    ],
  },
  faceBlink: {
    pal: { "a": "#1B1B2F", "b": "#5A3825", "c": "#7A5038", "d": "#FFE0C8", "e": "#FFB3B3", "f": "#E84A5F", "g": "#E8C3A8", "h": "#FFD25A", "i": "#FFFFFF" },
    rows: [
      "...aaaaaaaaaaaa...",
      "..abbbbbbbbbbbba..",
      ".abbbccccccccbbba.",
      "abbbbbbbbbbbbbbbba",
      "abbbbbbbbbbbbbbbba",
      "abbbbbbbbbbbbbbbba",
      "abbbbbbbbbbbbbbbba",
      "abbbdddbbbbdddbbba",
      "abbbddddddddddbbba",
      "abbbddddddddddbbba",
      "abbbddaddddaddbbba",
      "abbbddddddddddbbba",
      "abbbeeddddddeebbba",
      "abbbddddffddddbbba",
      "abbbddddddddddbbba",
      "abbbbggggggggbbbba",
      "abbahhiiiiiihhabba",
      "aaaaaaaaaaaaaaaaaa",
    ],
  },
  // 앱 리뉴얼 제안 · 아이디어 전구
  bulb: {
    pal: { "l": "#FFF7A8", "y": "#FFE03D", "Y": "#F0A000", "1": "#FFFFFF", "o": "#FF5A1F", "g": "#DDE2F2", "G": "#9AA3C4", "d": "#5A6080" },
    rows: [
      "....lllyy....",
      "..ll1lyyyyY..",
      ".l11lyyyyyyY.",
      ".l1lyyyyyyyY.",
      "lllyyyyyyyyYY",
      "llyyyoyyoyyYY",
      "lyyyyoyyoyyYY",
      "lyyyyyooyyyYY",
      ".yyyyyooyyYY.",
      ".YyyyyooyyYY.",
      "..YYyyooyYY..",
      "...YYYooYYY..",
      "...gggggggG..",
      "...GGGGGGGG..",
      "...gggggggG..",
      "...GGGGGGGG..",
      "....dgggGd...",
      ".....dddd....",
    ],
  },
  // 겨울특집전 · 트리
  xmas: {
    pal: { "y": "#FFE03D", "Y": "#F0A000", "1": "#FFFFFF", "l": "#8CF05A", "g": "#2FBF4A", "G": "#14803A", "r": "#FF2E4D", "c": "#2EE6FF", "b": "#B8682A", "B": "#7A3E12" },
    rows: [
      "......y......",
      ".....y1y.....",
      "......Y......",
      ".....lgG.....",
      "....lgggG....",
      "...lgggrgG...",
      "...GGGGGGG...",
      "....lgcgG....",
      "...lgggggG...",
      "..lgygggggG..",
      "..GGGGGGGGG..",
      "...lggggrG...",
      "..lgggggggG..",
      ".lgcggggggyG.",
      "lgggggggggggG",
      "GGGGGGGGGGGGG",
      ".....bbB.....",
      ".....bBB.....",
    ],
  },
  // 가을특집전 · 단풍잎
  maple: {
    pal: { "r": "#F0302A", "l": "#FF7A3D", "R": "#A8161E", "1": "#FFFFFF", "b": "#8C4A1E", "B": "#5E2E10" },
    rows: [
      ".......r.......",
      "......1rr......",
      "...r..lrr..r...",
      "...lr.lRr.rr...",
      ".l.lrrlRrrrR.r.",
      ".llrrrrRrrrrrR.",
      "..lrRrrRrrRrR..",
      "llrrrRrRrRrrrRR",
      ".lrrrrRRRrrrRR.",
      "....lrrRrrR....",
      "...lr..R..rR...",
      ".......b.......",
      ".......B.......",
    ],
  },
  // 면세환급 · 비행기
  plane: {
    pal: { "w": "#F4F6FF", "g": "#A9B6D6", "c": "#1FB8F0", "o": "#FF5A1F", "O": "#C23A0A", "1": "#FFFFFF" },
    rows: [
      "oo.............",
      "1oo............",
      "ooOo...........",
      "w1wwwwwwwwwwc..",
      "wwcwcwcwcwcwcc.",
      "wwwwwwwwwwwwwww",
      ".ggggggggggggg.",
      ".....oooO......",
      "......ooO......",
      ".......oO......",
    ],
  },
  // 전통시장 · 과일 바구니
  basket: {
    pal: { "r": "#FF2E4D", "R": "#B8102E", "1": "#FFFFFF", "e": "#3CCB5A", "o": "#FF8A1F", "O": "#D25A0A", "u": "#A77BFF", "U": "#6A3FD8", "n": "#FFC77A", "b": "#E0913F", "B": "#9A5420" },
    rows: [
      ".....e...e...",
      "..rre..oeo...",
      ".r1rrR.o1ooUu",
      ".rrrrRoooOOuU",
      ".rrrRRooooOUu",
      "..RRRoooOOOuU",
      "nnnnnnnnnnnnn",
      ".bBbBbBbBbBb.",
      ".BbBbBbBbBbB.",
      "..bBbBbBbBb..",
      "..BBBBBBBBB..",
    ],
  },
  // 페이브커피 · 아이스 아메리카노 (투명 컵, 돔 뚜껑, 빨대, 얼음)
  iced: {
    pal: { "S": "#FF2E4D", "w": "#F4F6FF", "g": "#A9B6D6", "1": "#FFFFFF", "c": "#D6F3FF", "C": "#9FD0EA",
           "a": "#7A4528", "A": "#4A2412", "i": "#E3F6FF", "I": "#A6D3EA", "o": "#FF7A1F" },
    rows: [
      ".........SS..",
      "........SS...",
      ".......SS....",
      "..wwwwwSSww..",
      ".1wwwwwwwwwg.",
      "..1cccccccC..",
      "..1aaaaaaaA..",
      "..1aiiaaaaA..",
      "..1aiIaiiaA..",
      "..1aaaaiIaA..",
      "...1aiiaaA...",
      "...1aiIaaA...",
      "...1aaaaaA...",
      "...1aaaiaA...",
      "...1aaaaaA...",
      "....aaaaA....",
    ],
  },
  // 비트포비아 · 게임패드
  console: {
    pal: { "w": "#F4F6FF", "g": "#A9B6D6", "1": "#FFFFFF", "k": "#2B2F5E", "r": "#FF2E4D", "c": "#2EE6FF", "y": "#FFE03D", "a": "#9BE000" },
    rows: [
      ".1wwwwwwwwwwww.",
      "1wwwwwwwwwwwwwg",
      "wwwkwwwwwwwrwwg",
      "wwkkkwgwgwcwywg",
      "wwwkwwwwwwwawwg",
      "wwwwwwwwwwwwwwg",
      "gwwwwgggggwwwwg",
      "gggg.......gggg",
      ".gg.........gg.",
    ],
  },
  // 모바일 쿠폰 페이지 · % 쿠폰
  coupon: {
    pal: { "y": "#FFE03D", "Y": "#F0A000", "r": "#FF2E4D", "1": "#FFFFFF" },
    rows: [
      "1yyyyyyyyyyyyyyyY",
      "yyyyyyyyyyyYyyyyY",
      "yyrryyyrryyyyyyyY",
      ".yrryyrryyyYyYYy.",
      ".yyyyrryyyyyyyyy.",
      ".yyyrryyyyyYyYYy.",
      ".yyrryyrryyyyyyy.",
      "yyrryyyrryyYyyyyY",
      "yyyyyyyyyyyyyyyyY",
      "YYYYYYYYYYYYYYYYY",
    ],
  },
  // 지역문화포털 카드뉴스 · 스마트폰 (카메라, 앱 아이콘, 홈 바)
  phone: {
    pal: { "k": "#2B2F5E", "n": "#5A62A8", "1": "#FFFFFF", "c": "#7FD8FF", "r": "#FF2E4D", "y": "#FFE03D", "a": "#9BE000",
           "u": "#A77BFF", "o": "#FF8A1F", "b": "#3D7BE8", "w": "#F4F6FF", "g": "#A9B6D6" },
    rows: [
      ".kkkkkkkkk.",
      "nkkkknkkkkk",
      "n1cccccccck",
      "ncrrcyycaak",
      "ncrrcyycaak",
      "nccccccccck",
      "ncuucoocbbk",
      "ncuucoocbbk",
      "nccccccccck",
      "ncaacbbcrrk",
      "ncaacbbcrrk",
      "nccccccccck",
      "ncwwwwwwwck",
      "ncwggggwwck",
      "ncwwwwwwwck",
      "nccccccccck",
      "ncccwwwccck",
      "nkkkkkkkkkk",
      ".kkkkkkkkk.",
    ],
  },
  // VISITKOREA 프로모션 배너 · 쇼핑백
  bag: {
    pal: { "k": "#2B2F5E", "w": "#F4F6FF", "g": "#A9B6D6", "r": "#FF3D6B", "p": "#FF9AB5", "R": "#C41E4A", "j": "#8E1236", "1": "#FFFFFF" },
    rows: [
      "....kkkkkk....",
      "...k......k...",
      "...k......k...",
      "...k......k...",
      "...k......k...",
      "1wwkwwwwwwkwwg",
      "wwwwwwwwwwwwwg",
      "rrrrrrrrrrrrRj",
      "rprrrrrrrrrrRj",
      "rprrrrrrrrrrRj",
      "rprrwwrwwrrrRj",
      "rprrw1wwwrrrRj",
      "rrrrrwwwrrrrRj",
      "rrrrrrwrrrrrRj",
      "rrrrrrrrrrrrRj",
      "rrrrrrrrrrrrRj",
      "RRRRRRRRRRRRjj",
    ],
  },
  // CAREER MAP · 지난 스테이지 (체크 깃발)
  flag: {
    pal: { "y": "#FFE03D", "Y": "#F0A000", "1": "#FFFFFF", "p": "#DDE3F2", "P": "#8E98B8", "w": "#F4F6FF", "g": "#A9B6D6",
           "r": "#FF2E4D", "R": "#B8102E", "l": "#FF7A8A" },
    rows: [
      ".yy.........",
      "y1yY........",
      ".YY.........",
      ".pP1wrrwwrr.",
      ".pPwwrrwwrR.",
      ".pPrrwwrrwg.",
      ".pPrrwwrrwg.",
      ".pPwwrrwwrR.",
      ".pPRRggRRgg.",
      ".pP.........",
      ".pP.........",
      ".pP.........",
      "lrrrR.......",
      "RRRRR.......",
    ],
  },
  // CAREER MAP · 지금 스테이지 (? 상자)
  qbox: {
    pal: { "h": "#FFF09A", "y": "#FFD21F", "Y": "#F0A000", "O": "#B85E00", "w": "#FFFFFF", "1": "#FFFFFF" },
    rows: [
      "hhhhhhhhhhhhhY",
      "hOyyyyyyyyyyOY",
      "h1yyyyyyyyyyyY",
      "hyyyywwwwyyyyY",
      "hyyywwyywwYyyY",
      "hyyyyYyywwYyyY",
      "hyyyyyywwYyyyY",
      "hyyyyywwYyyyyY",
      "hyyyyyyYYyyyyY",
      "hyyyyywwYyyyyY",
      "hyyyyyyYYyyyyY",
      "hyyyyyyyyyyyyY",
      "hOyyyyyyyyyyOY",
      "OYYYYYYYYYYYYO",
    ],
  },
  // 로비 · 줍는 코인
  pcoin: {
    pal: { "y": "#FFD21F", "Y": "#F0A000", "h": "#FFF09A", "1": "#FFFFFF", "O": "#B85E00" },
    rows: [
      "...hyyy...",
      ".h1hyyyyY.",
      ".hhyyOyyY.",
      "hhyyhOyyyY",
      "hyyyhOyyyY",
      "hyyyhOyyyY",
      "hyyyhOyyYY",
      ".yyyyOyyY.",
      ".YyyyyyYY.",
      "...YYYY...",
    ],
  },
  // 로비 · 줍는 선물상자
  gift: {
    pal: { "r": "#FF2E4D", "R": "#B8102E", "h": "#FF8A9A", "y": "#FFE03D", "Y": "#F0A000", "1": "#FFFFFF" },
    rows: [
      "..yy....yy..",
      ".yYyy..yyYy.",
      "..yyYyyYyy..",
      "1hhhhyyhhhhR",
      "rrrrryYrrrRR",
      ".RRRRYYRRRR.",
      ".rrrryYrrrR.",
      ".hrrryYrrrR.",
      ".hrrryYrrrR.",
      ".rrrryYrrrR.",
      ".rrrryYrrrR.",
      ".RRRRYYRRRR.",
    ],
  },
};

/* Outline colour: the near-black ink lines of a sprite (outline ring, drop shadow, ink pixels in the palette) are
   re-coloured from the pixels next to them: a deeper, slightly more saturated shade of that fill, so every edge reads
   as part of the object instead of a black cut-out line. */
function hexRGB(h) { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2; let h = 0, s = 0;
  if (mx !== mn) {
    const d = mx - mn; s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
    h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h /= 6;
  }
  return [h, s, l];
}
function hslToHex(h, s, l) {
  h = ((h % 1) + 1) % 1; s = Math.max(0, Math.min(1, s)); l = Math.max(0, Math.min(1, l));
  const f = (n) => { const k = (n + h * 12) % 12, a = s * Math.min(l, 1 - l); return l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)); };
  return "#" + [f(0), f(8), f(4)].map((v) => Math.round(v * 255).toString(16).padStart(2, "0")).join("");
}
function softenInk(grid) {
  /* borderless look: the ink ring around a sprite takes the colour of the fill beside it (so the shape keeps its size),
     small dark details (eyes, dots) turn a deep soft brown, inner crease lines get a gentle darker tone, drop shadows go away */
  const H = grid.length, W = grid[0].length, INK = "#1b1b2f";
  const isInk = (c) => c && c.toLowerCase() === INK;
  const out = grid.map((r) => r.slice());
  const mix = (rgb, f, sat) => { const [h, s, l] = rgbToHsl(rgb[0], rgb[1], rgb[2]); return hslToHex(h, Math.min(1, s * sat), l * f); };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (!isInk(grid[y][x])) continue;
    let r = 0, g = 0, b = 0, w = 0, empty = 0, ink = 0;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      if (!dx && !dy) continue;
      const c = grid[y + dy] && grid[y + dy][x + dx];
      if (!c) { empty++; continue; }
      if (isInk(c)) { ink++; continue; }
      const k = dx === 0 || dy === 0 ? 2 : 1, [cr, cg, cb] = hexRGB(c);
      r += k * cr; g += k * cg; b += k * cb; w += k;
    }
    if (!w) { out[y][x] = ""; continue; } // drop shadow / stray ink
    const base = [r / w, g / w, b / w];
    if (empty > 0) { // outer outline -> same colour as the fill, a touch lighter on top and darker at the bottom
      const up = !(grid[y - 1] && grid[y - 1][x]), down = !(grid[y + 1] && grid[y + 1][x]);
      out[y][x] = up && !down ? mix(base, 1.12, 1) : down && !up ? mix(base, 0.88, 1.05) : hslToHex(...rgbToHsl(base[0], base[1], base[2]));
    } else if (ink <= 1) out[y][x] = mix(base, 0.32, 0.8); // eyes, dots
    else out[y][x] = mix(base, 0.62, 1.05); // crease between two colours
  }
  for (let y = 0; y < H; y++) grid[y] = out[y];
}
function spriteSVG(name, px, outlined, drop) {
  const item = ITEM_SPRITES[name];
  const rows = item ? item.rows : SPRITES[name];
  if (!rows) return "";
  const pal = item ? item.pal : PAL, skip = (item && item.noOutline) || "";
  const w = rows[0].length, h = rows.length, o = outlined ? 1 : 0, sh = drop ? 1 : 0;
  const on = (x, y) => !!rows[y] && !!rows[y][x] && rows[y][x] !== ".";
  const solid = (x, y) => on(x, y) && !skip.includes(rows[y][x]);
  const W = w + o * 2 + sh, H = h + o * 2 + sh;
  const grid = Array.from({ length: H }, () => Array(W).fill(""));
  for (let y = -o; y < h + o; y++) {
    for (let x = -o; x < w + o; x++) {
      let c = on(x, y) ? pal[rows[y][x]] : "";
      if (!c && o && (solid(x - 1, y) || solid(x + 1, y) || solid(x, y - 1) || solid(x, y + 1))) c = PAL.K;
      grid[y + o][x + o] = c;
    }
  }
  // drop shadow: the outlined shape shifted one pixel down-right, in ink (skips no-outline bits like steam)
  if (sh) {
    const solidCell = (x, y) => { const r = y - o, q = x - o; return grid[y][x] && !(on(q, r) && skip.includes(rows[r][q])); };
    for (let y = H - 1; y > 0; y--) for (let x = W - 1; x > 0; x--) if (!grid[y][x] && solidCell(x - 1, y - 1)) grid[y][x] = PAL.K;
  }
  softenInk(grid);
  let rects = "";
  grid.forEach((row, y) => row.forEach((c, x) => { if (c) rects += `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${c}"/>`; }));
  return `<svg width="${W * px}" height="${H * px}" viewBox="0 0 ${W} ${H}" aria-hidden="true">${rects}</svg>`;
}
document.querySelectorAll("[data-sprite]").forEach((el) => {
  el.innerHTML = spriteSVG(el.dataset.sprite, +el.dataset.px || 4, "ol" in el.dataset, el.dataset.ol === "drop");
});

/* ===== HUD: score, menu, current floor ===== */
/* SCORE = days since the first day at work (2021-04-26 is day 1), by the date in Korea */
const FIRST_DAY = Date.UTC(2021, 3, 26);
const DAY = 24 * 60 * 60 * 1000;
function workDays(now = Date.now()) {
  const todayKST = Math.floor((now + 9 * 60 * 60 * 1000) / DAY) * DAY;
  return (todayKST - FIRST_DAY) / DAY + 1;
}
// LV = full years since the first day (each 26 April), the gauge = how far into the current year
const lvEl = document.querySelector(".lv");
if (lvEl) {
  const today = Math.floor((Date.now() + 9 * 60 * 60 * 1000) / DAY) * DAY; // a date in Korea
  const y = new Date(today).getUTCFullYear();
  let start = Date.UTC(y, 3, 26);
  if (start > today) start = Date.UTC(y - 1, 3, 26);
  const from = new Date(start).getUTCFullYear();
  const lv = from - 2021, pct = Math.floor(((today - start) / (Date.UTC(from + 1, 3, 26) - start)) * 100);
  lvEl.style.setProperty("--p", pct / 100);
  lvEl.setAttribute("aria-label", `로딩 중 (${pct}%)`);
}
const scoreEl = document.getElementById("score");
function bumpScore() {
  scoreEl.classList.remove("bump");
  void scoreEl.offsetWidth;
  scoreEl.classList.add("bump");
}
let shownDays = 0;
function updateScore() {
  const days = workDays();
  if (days === shownDays) return;
  if (shownDays) bumpScore();
  shownDays = days;
  scoreEl.textContent = days.toLocaleString("en-US");
}
updateScore();
setInterval(updateScore, 30000); // turns over at midnight even if the page stays open

const menuBtn = document.querySelector(".menu-btn");
const nav = document.getElementById("nav");
function setMenu(open) {
  nav.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open);
}
menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

const floors = [...document.querySelectorAll("section[data-floor]")];
const lift = document.querySelector(".lift");
const liftBtns = lift ? [...lift.querySelectorAll(".lift-btn")] : [];
const liftFloor = document.getElementById("liftFloor");
const liftScreen = lift && lift.querySelector(".lift-screen");
const liftArrow = lift && lift.querySelector(".lift-arrow");
let current = null;
function setFloor(f) {
  current = f;
  nav.querySelectorAll("a").forEach((a) => a.classList.toggle("on", a.querySelector("b").textContent === f));
  if (!lift) return;
  liftFloor.textContent = f;
  liftBtns.forEach((b) => {
    b.classList.toggle("on", b.dataset.floor === f);
    if (b.classList.contains("calling") && b.dataset.floor === f) {
      // arrived: stop blinking and "ding" the screen
      b.classList.remove("calling");
      liftScreen.classList.remove("ding");
      void liftScreen.offsetWidth;
      liftScreen.classList.add("ding");
    }
  });
}
function updateFloor() {
  const mid = window.scrollY + window.innerHeight * 0.4;
  let f = "L";
  floors.forEach((sec) => { if (sec.offsetTop <= mid) f = sec.dataset.floor; });
  if (f !== current) setFloor(f);
}
window.addEventListener("scroll", updateFloor, { passive: true });
updateFloor();

/* elevator panel: the screen shows ▲/▼ while the page moves; a pressed button blinks until you arrive */
if (lift) {
  let lastY = window.scrollY, arrowTimer;
  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    if (Math.abs(y - lastY) < 2) return;
    liftArrow.className = "lift-arrow " + (y > lastY ? "down" : "up");
    lastY = y;
    clearTimeout(arrowTimer);
    arrowTimer = setTimeout(() => { liftArrow.className = "lift-arrow"; }, 600);
  }, { passive: true });
  liftBtns.forEach((b) => b.addEventListener("click", () => {
    if (b.dataset.floor === current) return;
    liftBtns.forEach((o) => o.classList.toggle("calling", o === b));
  }));
}

/* ===== floating "+100" text ===== */
function popText(host, text, x, y) {
  const plus = document.createElement("span");
  plus.className = "plus";
  plus.textContent = text;
  plus.style.left = x + "px";
  plus.style.top = y + "px";
  host.appendChild(plus);
  setTimeout(() => plus.remove(), 1000);
}
document.querySelectorAll(".pick").forEach((pick) => {
  pick.addEventListener("click", () => {
    if (pick.classList.contains("got")) return;
    pick.classList.add("got");
    bumpScore();
    popText(pick.parentElement, "+" + pick.dataset.point, pick.offsetLeft, pick.offsetTop);
    setTimeout(() => pick.classList.remove("got"), 5000); // respawn
  });
});

/* ===== scroll reveal + per-section effects ===== */
document.querySelectorAll(".items, .quest-grid, .career-map").forEach((g) =>
  [...g.children].forEach((c, i) => c.style.setProperty("--delay", `${(i % 3) * 0.1}s`))
);
document.querySelectorAll(".skill .blocks").forEach((box) => {
  for (let i = 0; i < 10; i++) box.appendChild(document.createElement("i")).className = "block";
});
function fillSkills(box) {
  box.querySelectorAll(".skill").forEach((skill, row) => {
    const level = +skill.dataset.level;
    skill.querySelectorAll(".block").forEach((b, i) => {
      if (i >= level) return;
      if (reduceMotion) { b.classList.add("on"); return; }
      setTimeout(() => b.classList.add("on"), row * 160 + i * 70);
    });
  });
}
function countUp(el) {
  const target = +el.dataset.count;
  if (reduceMotion) return;
  let n = 0;
  el.textContent = 0;
  const t = setInterval(() => { el.textContent = ++n; if (n >= target) clearInterval(t); }, 180);
}

/* typing dialog: every letter already holds its place, so lines never jump */
const typing = document.getElementById("typing");
typing.setAttribute("role", "img");
typing.setAttribute("aria-label", typing.textContent);
[...typing.childNodes].forEach((node) => {
  if (node.nodeType !== Node.TEXT_NODE) return;
  const frag = document.createDocumentFragment();
  node.textContent.split(" ").forEach((word, k) => {
    if (k) frag.append(" ");
    const w = document.createElement("span");
    w.className = "w";
    [...word].forEach((ch) => { w.appendChild(document.createElement("span")).textContent = ch; });
    frag.append(w);
  });
  node.replaceWith(frag);
});
let typed = false;
function typeDialog() {
  if (typed) return;
  typed = true;
  const letters = [...typing.querySelectorAll(".w > span")];
  if (reduceMotion) { letters.forEach((l) => l.classList.add("on")); return; }
  let i = 0;
  const t = setInterval(() => {
    letters[i++].classList.add("on");
    if (i >= letters.length) clearInterval(t);
  }, 40);
}

const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    el.classList.add("visible");
    if (el.classList.contains("dialog")) typeDialog();
    if (el.classList.contains("skills")) fillSkills(el);
    el.querySelectorAll("[data-count]").forEach(countUp);
    io.unobserve(el);
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

/* ===== lobby traffic: stop the cars while the lobby is off screen ===== */
const traffic = document.querySelector(".traffic");
new IntersectionObserver(([e]) => traffic.classList.toggle("parked", !e.isIntersecting)).observe(document.querySelector("#start"));

/* ===== 1F coworkers: rest while the floor is off screen ===== */
/* (2F trophy scene too) */
[[".crew", "#profile"], [".loot", "#quest"]].forEach(([layer, floor]) => {
  const el = document.querySelector(layer);
  new IntersectionObserver(([e]) => el.classList.toggle("paused", !e.isIntersecting)).observe(document.querySelector(floor));
});

/* ===== ? box: hit it, points come out ===== */
const qbox = document.querySelector(".qbox");
qbox.addEventListener("click", () => {
  if (qbox.classList.contains("hit")) return;
  qbox.classList.add("hit");
  bumpScore();
  popText(qbox.parentElement, "+200", qbox.offsetLeft, qbox.offsetTop - 20);
  setTimeout(() => qbox.classList.remove("hit"), 400);
});

/* =========================================================
   Works filter
   ========================================================= */
const tabs = document.querySelectorAll(".tabs button");
const items = document.querySelectorAll(".item");
tabs.forEach((btn) => btn.addEventListener("click", () => {
  tabs.forEach((b) => {
    b.classList.toggle("active", b === btn);
    b.setAttribute("aria-pressed", b === btn);
  });
  const f = btn.dataset.filter;
  items.forEach((item) => {
    const show = f === "all" || item.dataset.cat === f;
    item.classList.toggle("hide", !show);
    item.classList.remove("pop-in");
    if (show) { void item.offsetWidth; item.classList.add("pop-in", "visible"); }
  });
}));

/* =========================================================
   Card news popup: every series in order, one card at a time
   ========================================================= */
/* Shared image preloader for the popups.
   Every image is fetched and decoded once and kept in memory, so stepping to it later is instant.
   preloadAround() fetches the images closest to the current one first, three at a time, then the rest. */
const imgCache = new Map();
function preload(url) {
  let im = imgCache.get(url);
  if (!im) {
    im = new Image();
    im.decoding = "async";
    im.src = url;
    im.ready = (im.decode ? im.decode() : new Promise((r) => { im.onload = r; })).catch(() => {});
    imgCache.set(url, im);
  }
  return im;
}
function preloadAround(urls, at) {
  const queue = urls.map((u, k) => [Math.abs(k - at) + (k < at ? 0.5 : 0), u]) // ties: next before previous
    .sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  const lane = () => { const u = queue.shift(); if (u) preload(u).ready.then(lane); };
  lane(); lane(); lane();
}
/* put url into el; waits (briefly) for the decode so the slide-in plays on the new picture, not the old one */
function swapImg(el, url, dir) {
  const im = preload(url);
  const token = (el._token = (el._token || 0) + 1);
  const go = () => {
    if (el._token !== token) return; // a newer step already happened
    el.src = url;
    if (dir && !reduceMotion) {
      el.style.setProperty("--dx", `${dir * 24}px`);
      el.classList.remove("swap");
      void el.offsetWidth;
      el.classList.add("swap");
    }
  };
  if (im.complete && im.naturalWidth) go(); else im.ready.then(go);
}

const CARDNEWS = [
  { tab: "문경새재", title: "선비들은 왜 문경새재를 넘었을까?", n: 8 },
  { tab: "김홍도 명승", title: "김홍도 그림 속 그곳, 지금은 어떤 모습일까?", n: 8 },
  { tab: "태백산 천제", title: "개천절에 태백산 정상에서 벌어지는 일", n: 8 },
  { tab: "대학로", title: "연극의 거리인데 이름은 왜 ‘대학로’일까?", n: 8 },
  { tab: "초성퀴즈", title: "종로경찰서에 폭탄을 던진 독립운동가는?", n: 10 },
  { tab: "합격엿", title: "엿이 합격 기원템이 된 또 다른 이유", n: 7 },
];
const cnDialog = document.getElementById("cardnews");
if (cnDialog) {
  const cnImg = cnDialog.querySelector(".cn-frame img");
  const cnTabs = cnDialog.querySelector(".cn-tabs");
  const cnTitle = cnDialog.querySelector(".cn-title");
  const cnCount = cnDialog.querySelector(".cn-count");
  const cnDots = cnDialog.querySelector(".cn-dots");
  const cnPrev = cnDialog.querySelector(".cn-prev");
  const cnNext = cnDialog.querySelector(".cn-next");
  const src = (s, i) => `assets/cardnews/${s + 1}/${String(i + 1).padStart(2, "0")}.webp`;
  const ALL = CARDNEWS.flatMap((set, s) => Array.from({ length: set.n }, (_, i) => src(s, i)));
  const flat = (s, i) => CARDNEWS.slice(0, s).reduce((n, set) => n + set.n, 0) + i;
  let cs = 0, ci = 0;

  CARDNEWS.forEach((set, s) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = `${s + 1}. ${set.tab}`;
    b.addEventListener("click", () => cnShow(s, 0, s > cs ? 1 : -1));
    cnTabs.appendChild(b);
  });

  function cnShow(s, i, dir = 0) {
    cs = s; ci = i;
    const set = CARDNEWS[s];
    swapImg(cnImg, src(s, i), dir);
    cnImg.alt = `${set.title} — ${i + 1}번째 카드`;
    [...cnTabs.children].forEach((b, k) => b.setAttribute("aria-pressed", k === s));
    cnTabs.children[s].scrollIntoView({ block: "nearest", inline: "nearest" });
    cnTitle.textContent = set.title;
    cnCount.textContent = `SET ${s + 1}/${CARDNEWS.length} · ${i + 1}/${set.n}`;
    cnDots.innerHTML = "";
    for (let k = 0; k < set.n; k++) cnDots.appendChild(document.createElement("i")).classList.toggle("on", k === i);
    cnPrev.disabled = s === 0 && i === 0;
    cnNext.disabled = s === CARDNEWS.length - 1 && i === set.n - 1;
    preloadAround(ALL, flat(s, i));
  }
  function cnStep(d) {
    let s = cs, i = ci + d;
    if (i >= CARDNEWS[s].n) { if (s === CARDNEWS.length - 1) return; s++; i = 0; }
    if (i < 0) { if (s === 0) return; s--; i = CARDNEWS[s].n - 1; }
    cnShow(s, i, d);
  }
  cnPrev.addEventListener("click", () => cnStep(-1));
  cnNext.addEventListener("click", () => cnStep(1));
  cnDialog.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); cnStep(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); cnStep(-1); }
  });
  // swipe on touch screens
  let x0 = null;
  const frame = cnDialog.querySelector(".cn-frame");
  frame.addEventListener("pointerdown", (e) => { x0 = e.clientX; });
  frame.addEventListener("pointerup", (e) => {
    if (x0 === null) return;
    const dx = e.clientX - x0;
    x0 = null;
    if (Math.abs(dx) > 40) cnStep(dx < 0 ? 1 : -1);
  });
  // click outside the box closes it
  cnDialog.addEventListener("click", (e) => { if (e.target === cnDialog) cnDialog.close(); });
  cnDialog.querySelector(".cn-close").addEventListener("click", () => cnDialog.close());
  cnDialog.addEventListener("close", () => document.documentElement.classList.remove("modal-open"));

  document.querySelectorAll('[data-open="cardnews"]').forEach((a) => a.addEventListener("click", (e) => {
    e.preventDefault();
    cnShow(0, 0);
    document.documentElement.classList.add("modal-open");
    openAtTop(cnDialog);
  }));
}

/* =========================================================
   VISITKOREA mobile coupon pages popup: one long page at a time, in order
   ========================================================= */
const COUPONS = [
  { tab: "서울랜드", title: "서울랜드 쿠폰" },
  { tab: "코코리", title: "코코리색채연구소 쿠폰" },
  { tab: "현대모터스", title: "현대모터스 쿠폰" },
  { tab: "롯데쇼핑", title: "롯데쇼핑 쿠폰" },
  { tab: "현대백화점", title: "현대백화점 쇼핑혜택 쿠폰" },
  { tab: "신세계면세점", title: "신세계면세점 쿠폰" },
  { tab: "신세계백화점", title: "신세계백화점 쿠폰" },
  { tab: "윈터푸드페스타", title: "신세계 윈터푸드페스타" },
];
const cpDialog = document.getElementById("coupons");
if (cpDialog) {
  const img = cpDialog.querySelector(".cn-scroll img");
  const scroller = cpDialog.querySelector(".cn-scroll");
  const tabs = cpDialog.querySelector(".cn-tabs");
  const title = cpDialog.querySelector(".cn-title");
  const count = cpDialog.querySelector(".cn-count");
  const dots = cpDialog.querySelector(".cn-dots");
  const prev = cpDialog.querySelector(".cn-prev");
  const next = cpDialog.querySelector(".cn-next");
  const src = (i) => `assets/coupons/${String(i + 1).padStart(2, "0")}.${i === 6 ? "jpg" : "webp"}`; // 07 is too tall for WebP (16383px limit), so it stays JPEG
  let cur = 0;
  COUPONS.forEach((c, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = `${i + 1}. ${c.tab}`;
    b.addEventListener("click", () => show(i, i > cur ? 1 : -1));
    tabs.appendChild(b);
    dots.appendChild(document.createElement("i"));
  });

  function show(i, dir = 0) {
    cur = i;
    swapImg(img, src(i), dir);
    img.alt = `VISITKOREA 모바일 쿠폰 페이지 — ${COUPONS[i].title}`;
    scroller.scrollTop = 0;
    [...tabs.children].forEach((b, k) => b.setAttribute("aria-pressed", k === i));
    tabs.children[i].scrollIntoView({ block: "nearest", inline: "nearest" });
    title.textContent = COUPONS[i].title;
    count.textContent = `${String(i + 1).padStart(2, "0")} / ${String(COUPONS.length).padStart(2, "0")}`;
    [...dots.children].forEach((d, k) => d.classList.toggle("on", k === i));
    prev.disabled = i === 0;
    next.disabled = i === COUPONS.length - 1;
    preloadAround(COUPONS.map((_, k) => src(k)), i);
  }
  const step = (d) => { const i = cur + d; if (i >= 0 && i < COUPONS.length) show(i, d); };
  prev.addEventListener("click", () => step(-1));
  next.addEventListener("click", () => step(1));
  cpDialog.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
  });
  // sideways swipe changes the page; up/down still scrolls it
  let p0 = null;
  scroller.addEventListener("pointerdown", (e) => { p0 = [e.clientX, e.clientY]; });
  scroller.addEventListener("pointerup", (e) => {
    if (!p0) return;
    const dx = e.clientX - p0[0], dy = e.clientY - p0[1];
    p0 = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
  });
  cpDialog.addEventListener("click", (e) => { if (e.target === cpDialog) cpDialog.close(); });
  cpDialog.querySelector(".cn-close").addEventListener("click", () => cpDialog.close());
  cpDialog.addEventListener("close", () => document.documentElement.classList.remove("modal-open"));

  document.querySelectorAll('[data-open="coupons"]').forEach((a) => a.addEventListener("click", (e) => {
    e.preventDefault();
    show(0);
    document.documentElement.classList.add("modal-open");
    openAtTop(cpDialog);
  }));
}

/* =========================================================
   VISITKOREA promo banners popup: one banner at a time, in order
   ========================================================= */
const BANNERS = [
  "골든블루마리나", "더크리에이터스", "미니칸캠핑앤모빌리티", "주식회사요트탈래", "펜타토닉 (더페인터스)",
  "코코리색채연구소", "경주월드", "서울랜드", "에스앤가든 (스누피)", "현대모터스",
  "현대모터스 · 추가 배너", "웨이브힐", "셔틀", "와드 (캐치테이블)", "위홈 · 추가 배너",
  "위홈 · 추가 배너 2", "롯데쇼핑", "롯데쇼핑 2", "현대백화점", "현대백화점 2",
  "락고재", "소노인터내셔널", "소노인터내셔널 2", "신세계면세점", "신세계백화점",
];
const bnDialog = document.getElementById("banners");
if (bnDialog) {
  const img = bnDialog.querySelector(".cn-frame img");
  const title = bnDialog.querySelector(".cn-title");
  const count = bnDialog.querySelector(".cn-count");
  const dots = bnDialog.querySelector(".cn-dots");
  const prev = bnDialog.querySelector(".cn-prev");
  const next = bnDialog.querySelector(".cn-next");
  const src = (i) => `assets/banners/${String(i + 1).padStart(2, "0")}.webp`;
  let cur = 0;
  BANNERS.forEach(() => dots.appendChild(document.createElement("i")));

  function show(i, dir = 0) {
    cur = i;
    swapImg(img, src(i), dir);
    img.alt = `VISITKOREA 프로모션 배너 — ${BANNERS[i]}`;
    title.textContent = BANNERS[i];
    count.textContent = `${String(i + 1).padStart(2, "0")} / ${BANNERS.length}`;
    [...dots.children].forEach((d, k) => d.classList.toggle("on", k === i));
    prev.disabled = i === 0;
    next.disabled = i === BANNERS.length - 1;
    preloadAround(BANNERS.map((_, k) => src(k)), i);
  }
  const step = (d) => { const i = cur + d; if (i >= 0 && i < BANNERS.length) show(i, d); };
  prev.addEventListener("click", () => step(-1));
  next.addEventListener("click", () => step(1));
  bnDialog.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
  });
  let x0 = null;
  const frame = bnDialog.querySelector(".cn-frame");
  frame.addEventListener("pointerdown", (e) => { x0 = e.clientX; });
  frame.addEventListener("pointerup", (e) => {
    if (x0 === null) return;
    const dx = e.clientX - x0;
    x0 = null;
    if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
  });
  bnDialog.addEventListener("click", (e) => { if (e.target === bnDialog) bnDialog.close(); });
  bnDialog.querySelector(".cn-close").addEventListener("click", () => bnDialog.close());
  bnDialog.addEventListener("close", () => document.documentElement.classList.remove("modal-open"));

  document.querySelectorAll('[data-open="banners"]').forEach((a) => a.addEventListener("click", (e) => {
    e.preventDefault();
    show(0);
    document.documentElement.classList.add("modal-open");
    openAtTop(bnDialog);
  }));
}

/* =========================================================
   Work info popup: every item card opens this first
   ========================================================= */
const CASES = [
  { t: "VISITKOREA 겨울특집전 이벤트", q: "관광객을 대상으로 분기마다 한국의 계절에 따른 관광지 소개 및 이벤트 안내", r: "디자인 100%", res: ["조회수 약 260만 회", "참여 약 3만 6천 명", "4계절 특집전 중 최고 조회수 기록"], p: ["계절감과 이벤트의 특성을 표현할 수 있는 메인 비주얼 제작으로 방문 유도", "테마에 맞는 일러스트와 다채로운 애니메이션 효과로 이벤트에 대한 흥미를 높여 지속적인 반복 참여를 유도"], tools: "Figma,Photoshop,Illustrator,ChatGPT,Claude" },
  { t: "VISITKOREA 가을특집전 이벤트", q: "관광객을 대상으로 분기마다 한국의 계절에 따른 관광지 소개 및 이벤트 안내", r: "디자인 100%", res: ["조회수 약 100만 회", "참여 약 1만 1천 명"], p: ["계절감과 이벤트의 특성을 표현할 수 있는 메인 비주얼 제작으로 방문 유도", "3D·입체 일러스트로 이벤트 콘셉트를 직관적으로 표현해 이용자의 흥미를 유도하고 조회수 향상"], tools: "Figma,Photoshop,Illustrator,ChatGPT,Claude" },
  { t: "VISITKOREA 종합면세환급 웹사이트", q: "한국관광객이 세금 환급 제도를 한눈에 확인할 수 있는 신규 페이지 제작", r: "디자인 100%", p: ["캐리어·여권·영수증 그래픽으로 첫 화면에서 ‘여행과 환급’ 주제 전달", "OX 퀴즈로 대상을 확인한 뒤 제도 → 조건 → 절차 → 창구 순으로 탐색하도록 구성"], tools: "Figma,Photoshop,Illustrator,ChatGPT" },
  { t: "VISITKOREA 전통시장 이벤트", q: "관광객에게 한국 전통시장의 매력을 소개하고 방문을 유도하는 이벤트 페이지", r: "디자인 100%", p: ["지도를 활용해 지역별 한국 전통시장을 직관적으로 소개", "전통시장을 주제로 한 일러스트로 이벤트를 소개하고 참여를 자연스럽게 유도"], tools: "Figma,Photoshop,Illustrator,ChatGPT" },
  // 5: 페이브커피 (card removed; slot kept so data-case numbers stay the same)
  { t: "페이브커피 랜딩 페이지", q: "커피 프랜차이즈의 강점을 보여 주고 창업 상담 신청으로 이어지는 랜딩 페이지", r: "디자인 100%", p: ["브랜드 아이덴티티와 메인 컬러를 활용해 전체 디자인에 통일감 부여", "콘텐츠를 섹션별로 명확하게 구분하고 이미지와 텍스트를 조화롭게 배치해 가독성과 정보 전달력 향상"], tools: "Photoshop,Illustrator" },
  { t: "비트포비아 웹사이트", q: "방탈출 테마 소개와 예약 기능을 갖춘 반응형 웹사이트", r: "디자인 100%", p: ["페이지별 기능과 목적에 맞춰 화면 디자인 구성", "브랜드 아이덴티티와 메인 컬러를 활용해 전체 디자인에 통일감 부여"], tools: "Photoshop,Illustrator" },
  { t: "VISITKOREA 모바일 쿠폰 페이지", q: "외국인 관광객이 모바일에서 쿠폰 혜택과 사용법을 확인하는 페이지", r: "디자인 100%", s: "8종", p: ["업체별 특성에 맞는 다양한 그래픽과 콘셉트로 내용을 효과적으로 전달", "모바일 쿠폰 페이지의 특성을 고려해 모바일 화면에 최적화된 디자인으로 구성"], tools: "Figma,Photoshop,Illustrator,ChatGPT" },
  { t: "지역문화포털 카드뉴스", q: "지역의 문화·역사 이야기를 SNS 카드뉴스로 전달", r: "디자인 100%", s: "6개 시리즈", p: ["주제에 맞춰 일러스트 분위기를 달리해 시리즈 구분", "주제와 콘셉트에 맞는 일러스트를 활용해 내용의 전달력 향상"], tools: "Figma,Photoshop,Illustrator,ChatGPT" },
  { t: "VISITKOREA 프로모션 배너", q: "한국 관광 관련해 다양한 할인·혜택을 알리는 프로모션 배너", r: "디자인 100%", s: "25종", p: ["업체명이나 혜택을 큰 타이포로 두어 한눈에 전달", "업체별 대표 이미지와 색으로 배너마다 개성 표현"], tools: "Figma,Photoshop,Illustrator,ChatGPT" },
  null, null, // 10, 11: merged cards, their works live in VARIANTS
  // 12–13: 앱 리뉴얼 제안 (one card, two tabs; the button opens the whole proposal in a new tab)
  { t: "VISITKOREA 앱 메인 화면 리뉴얼 제안", q: "더 간편한 여행 정보 탐색을 위해 리뉴얼한 VISITKOREA 앱 제안 시안", r: "디자인 100%", p: ["복잡하고 정돈되지 않은 메인 화면 개선", "자주 찾는 기능(VISA·교통·기후)과 지역 메뉴를 아이콘으로 묶어 탐색 단순화"], tools: "Figma,Photoshop,Illustrator" },
  { t: "대한민국 구석구석 앱 메인 화면 리뉴얼 제안", q: "지나친 정보 노출을 줄이고 개인 맞춤 추천 중심으로 리뉴얼한 대한민국 구석구석 앱 메인 화면", r: "디자인 100%", p: ["상단 탭 고정, 메인 배너, 아이콘 서비스 영역으로 정보 구조 간소화", "맞춤 추천·수동 설정, 캘린더형 축제 안내, 평점 그래프 리뷰로 탐색 효율 향상"], tools: "Figma,Photoshop,Illustrator" },
  null, // 14: merged "agency years" card, its works live in VARIANTS
  { t: "법무법인 홈페이지 솔루션 (E타입)", q: "테마에 맞게 문구와 이미지만 바꿔 간편하게 사이트를 만들 수 있는 템플릿 제작", r: "디자인 100%", p: ["차분한 컬러와 정돈된 레이아웃으로 법률 전문 분야에 신뢰감 형성", "콘텐츠 영역을 명확하게 구분하고 직관적인 메뉴 구조로 사용자 접근성 향상"], tools: "Photoshop,Illustrator" },
  { t: "정직유부 가맹 모집 랜딩 페이지", q: "유부초밥 프랜차이즈의 강점을 설명하고 창업 상담 신청으로 이어지는 랜딩 페이지", r: "디자인 100%", p: ["브랜드 아이덴티티와 메인 컬러를 활용해 전체 디자인에 통일감 부여", "실제 제품 사진과 감각적인 타이포그래피를 활용해 메뉴의 매력과 브랜드 신뢰도 전달"], tools: "Photoshop,Illustrator" },
];
const FIT_ALL = new Set([7, 8, 9]); // collages on a cream ground: shown whole inside the same frame (never cropped)
const SHOT_TOP = new Set([5, 15, 16]); // site captures keep their header
/* merged cards: one card, several works; tabs in the popup switch between them */
const VARIANTS = {
  10: [{ k: "겨울", n: 1, href: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?menuSn=220&vcontsId=1594889" }, { k: "가을", n: 2, href: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?menuSn=220&vcontsId=1593398" }, { k: "전통시장", n: 4, href: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?menuSn=220&vcontsId=250553" }],
  12: [{ k: "VISITKOREA", n: 12, open: "page", page: "vk", label: "제안서 보기" }, { k: "구석구석", n: 13, open: "page", page: "gs", label: "제안서 보기" }],
  11: [{ k: "배너", n: 9, open: "banners" }, { k: "쿠폰", n: 7, open: "coupons" }],
  14: [
    { k: "비트포비아", n: 6, open: "page", page: "bp", label: "전체 화면 보기", sub: { label: "실제 사이트 보기", href: "https://xdungeon.net/layout/res/home.php?go=main", btn: true } },
    { k: "법인법무", n: 15, href: "http://sinbiweb4.15440835.com/web/item.pc.php?num=60", label: "실제 사이트 보기" },
    { k: "페이브커피", n: 5, open: "page", page: "fave", label: "전체 화면 보기" },
    { k: "정직유부", n: 16, open: "page", page: "jjpc", label: "PC 화면 보기", sub: { label: "모바일 화면 보기", open: "page", page: "jjm", btn: true }, ext: { label: "실제 사이트 보기", href: "https://jjub0524.com/landing/web/home.php" } },
  ],
};
/* popups always open at their very top. Focus goes to the popup itself: phones scroll down to a focused button, which hid the thumbnail */
function openAtTop(dialog) {
  const top = () => { dialog.scrollTop = 0; dialog.querySelectorAll(".cn-scroll").forEach((el) => { el.scrollTop = 0; }); };
  dialog.tabIndex = -1;
  dialog.showModal();
  dialog.focus({ preventScroll: true });
  top();
  requestAnimationFrame(() => { top(); requestAnimationFrame(top); });
}
const caseDialog = document.getElementById("case");
if (caseDialog) {
  const items = [...document.querySelectorAll(".items .item")];
  const $ = (sel) => caseDialog.querySelector(sel);
  const go = $(".case-go");
  // popup thumbnails: one shared URL rule, fetched ahead of time so the popup never waits on them
  const thumbUrl = (n) => (n === 6 ? "assets/work/case-6-t.webp" : `assets/work/case-${n}.webp`);
  const thumbsOf = (a) => { const n = Number(a.dataset.case); return (VARIANTS[n] ? VARIANTS[n].map((v) => v.n) : [n]).filter((k) => CASES[k - 1]).map(thumbUrl); };
  const pageFirst = (pg) => { const p = pg && document.querySelector(`.work-proxies [data-page="${pg}"]`); return p && p.dataset.href ? p.dataset.href.split(",")[0] : null; };
  function warmTarget(t) { [t && t.page, t && t.sub && t.sub.page].forEach((pg) => { const u = pageFirst(pg); if (u) preload(u); }); }
  const warmCard = (a) => { thumbsOf(a).forEach(preload); const list = VARIANTS[Number(a.dataset.case)]; if (list) list.forEach(warmTarget); };
  items.forEach((a) => ["pointerenter", "focus", "touchstart"].forEach((ev) => a.addEventListener(ev, () => warmCard(a), { once: true, passive: true })));
  // once the page itself is up, quietly fetch every popup thumbnail (about 1 MB in all) unless the visitor saves data
  const warmAll = () => { const c = navigator.connection; if (c && (c.saveData || /(^|-)2g$/.test(c.effectiveType || ""))) return; preloadAround([...new Set(items.flatMap(thumbsOf))], 0); };
  const later = () => ("requestIdleCallback" in window ? requestIdleCallback(warmAll, { timeout: 4000 }) : setTimeout(warmAll, 2000));
  if (document.readyState === "complete") later(); else window.addEventListener("load", later, { once: true });
  const sub = $(".case-sub");
  const ext = $(".case-ext");
  const acts = $(".case-acts");
  const vars = $(".case-vars");
  let current = null; // the card
  let target = null; // what "작업물 보기" opens: { href } or { open }
  $(".cn-close").addEventListener("click", () => caseDialog.close());
  caseDialog.addEventListener("click", (e) => { if (e.target === caseDialog) caseDialog.close(); });
  caseDialog.addEventListener("close", () => { if (!document.querySelector("dialog[open]")) document.documentElement.classList.remove("modal-open"); }); // the work popup may already be open
  // fill the popup with one work (case number n)
  function fill(n, to) {
    const c = CASES[n - 1];
    $(".case-title").textContent = c.t;
    $(".case-note").hidden = !c.note; // proposals that were never shipped carry a small flag under the title
    $(".case-note").textContent = c.note || "";
    const shot = $(".case-shot img"); // preview loads only when its popup opens
    // every work uses its PC image in the same 1230×810 frame, on phones too, so nothing is cropped differently from screen to screen
    const turl = thumbUrl(n);
    const sf = shot.parentElement;
    sf.classList.toggle("ld", !preload(turl).complete); // not in the cache yet: show the soft placeholder until it arrives
    shot.onload = shot.onerror = () => sf.classList.remove("ld");
    shot.src = turl;
    warmTarget(to); // the full-page image behind the button starts downloading while the person reads the popup
    shot.parentElement.classList.toggle("fit", FIT_ALL.has(n));
    shot.alt = `${c.t} 작업 화면`;
    shot.style.objectPosition = SHOT_TOP.has(n) ? "top" : "center";
    $(".case-quest").textContent = c.q;
    $(".case-role").textContent = c.r;
    $(".case-scale-row").hidden = !c.s;
    $(".case-scale").textContent = c.s || "";
    $(".case-result-row").hidden = !c.res;
    $(".case-result").replaceChildren(...[].concat(c.res || []).map((t) => Object.assign(document.createElement("span"), { textContent: t })));
    $(".case-point").replaceChildren(...[].concat(c.p).map((t) => Object.assign(document.createElement("span"), { textContent: t })));
    $(".case-tools").replaceChildren(...c.tools.split(",").map((t) => Object.assign(document.createElement("span"), { textContent: t })));
    target = to;
    go.querySelector("span").textContent = to.label || "작업물 보기";
    go.href = to.href || "#";
    if (to.href) { go.target = "_blank"; go.rel = "noopener"; } else { go.removeAttribute("target"); go.removeAttribute("rel"); }
    // optional second action: a text link under the main button, or (btn) a second yellow button on the same row
    const two = !!(to.sub && to.sub.btn);
    acts.classList.toggle("two", two);
    sub.className = two ? "px-btn case-btn2" : "case-sub";
    sub.hidden = !to.sub;
    ext.hidden = !to.ext; // optional extra text link (opens the live site in a new tab)
    if (to.ext) { ext.textContent = to.ext.label; ext.href = to.ext.href; }
    if (to.sub) {
      if (two) sub.replaceChildren(Object.assign(document.createElement("span"), { textContent: to.sub.label }), Object.assign(document.createElement("i"), { className: "tri" }));
      else sub.textContent = to.sub.label;
      sub.href = to.sub.href || "#";
      if (to.sub.href) { sub.target = "_blank"; sub.rel = "noopener"; } else { sub.removeAttribute("target"); sub.removeAttribute("rel"); }
    }
  }
  // opens a popup that lives on the card itself or on its hidden stand-in
  function launch(a, t) {
    const opener = a.dataset.open === t.open ? a : document.querySelector(`.work-proxies [data-open="${t.open}"]${t.page ? `[data-page="${t.page}"]` : ""}`);
    opener.dataset.go = "1";
    opener.click();
    delete opener.dataset.go;
  }
  // capture phase: runs before the card's own popup handler, which only fires on the "go" click
  document.addEventListener("click", (e) => {
    const a = e.target.closest(".items .item");
    if (!a || a.dataset.go) return;
    const n = Number(a.dataset.case); // data-case keeps each card tied to its info even when the grid is reordered
    if (!CASES[n - 1] && !VARIANTS[n]) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    current = a;
    $(".case-meta").textContent = a.querySelector(".item-info p").textContent;
    const list = VARIANTS[n];
    vars.hidden = !list;
    $(".case-body").classList.toggle("grp", !!list && list.length > 3); // four tabs + the extra link: a lower preview so the popup still fits
    if (list) {
      const pick = (i) => {
        [...vars.children].forEach((b, k) => { b.classList.toggle("on", k === i); b.setAttribute("aria-selected", k === i); });
        fill(list[i].n, list[i]);
        caseDialog.scrollTop = 0; // another tab: start from its thumbnail again
      };
      vars.replaceChildren(...list.map((v, i) => Object.assign(document.createElement("button"), { type: "button", textContent: v.k, role: "tab", onclick: () => pick(i) })));
      pick(0);
    } else {
      vars.replaceChildren();
      fill(n, a.dataset.open ? { open: a.dataset.open } : { href: a.dataset.href });
    }
    document.documentElement.classList.add("modal-open");
    openAtTop(caseDialog);
  }, true);
  // cards carry no link of their own, so Enter / Space open the info popup like a click
  items.forEach((a) => a.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); a.click(); } }));
  go.addEventListener("click", (e) => {
    const a = current;
    caseDialog.close();
    if (!a || !target || target.href) return; // external: the link itself opens the site in a new tab
    e.preventDefault();
    launch(a, target);
  });
  sub.addEventListener("click", (e) => {
    const a = current, t = target && target.sub;
    caseDialog.close();
    if (!a || !t || t.href) return;
    e.preventDefault();
    launch(a, t);
  });
}

/* =========================================================
   Full-page work image popup (long landing pages scroll inside)
   ========================================================= */
/* hovering (or tabbing to) a popup card starts fetching its first images before the click */
const POPUP_FIRST = {
  cardnews: () => [0, 1, 2].map((i) => `assets/cardnews/1/${String(i + 1).padStart(2, "0")}.webp`),
  coupons: () => ["assets/coupons/01.webp", "assets/coupons/02.webp"],
  banners: () => [1, 2, 3].map((i) => `assets/banners/${String(i).padStart(2, "0")}.webp`),
};
document.querySelectorAll("[data-open]").forEach((a) => {
  const warm = () => {
    const kind = a.dataset.open;
    (kind === "page" ? [a.dataset.href] : POPUP_FIRST[kind] ? POPUP_FIRST[kind]() : []).forEach(preload);
  };
  a.addEventListener("pointerenter", warm, { once: true });
  a.addEventListener("focus", warm, { once: true });
});

const pageDialog = document.getElementById("fullpage");
if (pageDialog) {
  const pageTitle = pageDialog.querySelector(".cn-head span");
  const pageScroll = pageDialog.querySelector(".cn-scroll");
  pageDialog.querySelector(".cn-close").addEventListener("click", () => pageDialog.close());
  pageDialog.addEventListener("click", (e) => { if (e.target === pageDialog) pageDialog.close(); });
  pageDialog.addEventListener("close", () => document.documentElement.classList.remove("modal-open"));
  /* data-side: a site with several pages. The pages stand side by side like artboards, so they do not read as one long landing page */
  const [sidePrev, sideNext] = pageDialog.querySelectorAll(".side-nav");
  const isSide = () => pageDialog.classList.contains("side");
  const sideStops = () => { const first = pageScroll.firstElementChild.offsetLeft; return [...pageScroll.children].map((p) => p.offsetLeft - first); };
  function sideState() {
    if (!isSide()) return;
    sidePrev.disabled = pageScroll.scrollLeft < 8;
    sideNext.disabled = pageScroll.scrollLeft > pageScroll.scrollWidth - pageScroll.clientWidth - 8;
  }
  function sideGo(dir) {
    const x = pageScroll.scrollLeft, stops = sideStops();
    const left = dir > 0 ? stops.find((s) => s > x + 8) : stops.filter((s) => s < x - 8).pop();
    if (left !== undefined) pageScroll.scrollTo({ left, behavior: reduceMotion ? "auto" : "smooth" });
  }
  sidePrev.addEventListener("click", () => sideGo(-1));
  sideNext.addEventListener("click", () => sideGo(1));
  pageScroll.addEventListener("scroll", sideState, { passive: true });
  addEventListener("resize", sideState);
  pageDialog.addEventListener("keydown", (e) => {
    if (!isSide() || (e.key !== "ArrowLeft" && e.key !== "ArrowRight")) return;
    e.preventDefault();
    sideGo(e.key === "ArrowRight" ? 1 : -1);
  });
  document.querySelectorAll('[data-open="page"]').forEach((a) => a.addEventListener("click", (e) => {
    e.preventDefault();
    const names = a.dataset.side ? a.dataset.side.split(",") : null;
    // a tall proposal comes as stacked slices (WebP tops out at 16383px), shown as one seamless image
    const srcs = a.dataset.href.split(",");
    pageScroll.replaceChildren(...srcs.map((src, i) => {
      const img = new Image();
      img.src = src; img.decoding = "async";
      img.alt = i ? "" : `${a.dataset.title} 전체 화면`;
      if (!names) return img;
      img.alt = `${a.dataset.title} — ${names[i]} 페이지`;
      const page = Object.assign(document.createElement("section"), { className: "side-page" });
      const name = Object.assign(document.createElement("p"), { className: "side-name", textContent: names[i] });
      const view = Object.assign(document.createElement("div"), { className: "side-view", tabIndex: 0 });
      view.setAttribute("aria-label", `${names[i]} 페이지`);
      name.prepend(Object.assign(document.createElement("b"), { textContent: i + 1 }));
      view.append(img);
      page.append(name, view);
      return page;
    }));
    pageDialog.classList.toggle("side", !!names);
    sidePrev.hidden = sideNext.hidden = !names;
    pageTitle.textContent = a.dataset.title;
    pageDialog.classList.toggle("wide", "wide" in a.dataset); // proposals are 1920px boards: use the whole screen
    pageDialog.classList.toggle("site", "site" in a.dataset); // website captures: shown whole, not enlarged like the proposal boards
    pageDialog.classList.toggle("narrow", "narrow" in a.dataset); // phone-width pages: a slim popup
    document.documentElement.classList.add("modal-open");
    openAtTop(pageDialog);
    pageScroll.scrollLeft = 0;
    sideState();
    (names ? pageScroll.querySelector(".side-view") : pageScroll).focus({ preventScroll: true }); // arrow keys scroll the page image
  }));
}

/* =========================================================
   CONTINUE? countdown + copy email
   ========================================================= */
const cd = document.getElementById("countdown");
if (!reduceMotion) {
  let n = 9;
  setInterval(() => { n = n === 0 ? 9 : n - 1; cd.textContent = n; }, 1000);
}

const copyBtn = document.getElementById("copyBtn");
const toast = document.getElementById("toast");
let toastTimer;
function showToast(text) {
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.classList.remove("show"); copyBtn.textContent = "COPY"; }, 2200);
}
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch { /* fall back below */ }
  const ta = Object.assign(document.createElement("textarea"), { value: text });
  document.body.appendChild(ta);
  ta.select();
  const ok = document.execCommand("copy");
  ta.remove();
  return ok;
}
copyBtn.addEventListener("click", async () => {
  const ok = await copyText(document.getElementById("email").textContent.trim());
  if (ok) { bumpScore(); copyBtn.textContent = "OK!"; }
  showToast(ok ? "새로운 파티원 해금!" : "복사하지 못했어요. 주소를 직접 선택해 주세요");
});

/* links that have no address yet: don't jump to the top of the page */
document.querySelectorAll('a[href="#"]:not(.case-go):not(.case-sub)').forEach((a) => a.addEventListener("click", (e) => {
  e.preventDefault();
  showToast("준비 중이에요!");
}));

/* all five found: MJ leaves, the office goes dark (reloading the page brings her back) */
const officeNight = "assets/img/office-room-night.png";
function goHome() {
  const office = document.querySelector(".office");
  const img = office.querySelector("img");
  clearTimeout(roomTimer);
  roomTalk.hidden = true;
  img.src = officeNight;
  img.alt = "MJ가 퇴근해 불이 꺼진 빈 사무실";
  office.closest(".office-wrap").classList.add("off");
  showToast("퇴근 완료!");
}

/* 1F room search: tap things in the office to read a line about me; the counter shows how many were found */
const roomTalk = document.getElementById("roomTalk");
const roomFound = document.getElementById("roomFound");
let roomTimer;
roomTalk.querySelector(".room-close").addEventListener("click", () => { clearTimeout(roomTimer); roomTalk.hidden = true; });
document.querySelectorAll(".spot").forEach((spot) => spot.addEventListener("click", () => {
  const first = !spot.classList.contains("found");
  if (first) new Image().src = officeNight; // ready before the lights go out
  spot.classList.add("found");
  roomTalk.querySelector(".room-talk-name").textContent = spot.dataset.name;
  roomTalk.querySelector("p").textContent = spot.dataset.say;
  roomTalk.hidden = false;
  clearTimeout(roomTimer);
  roomTimer = setTimeout(() => { roomTalk.hidden = true; }, 3500);
  const n = document.querySelectorAll(".spot.found").length;
  roomFound.textContent = n;
  if (first && n === document.querySelectorAll(".spot").length) setTimeout(goHome, 1300); // the last line stays readable for a moment, then the lights go out
}));


/* =========================================================
   Phones: the lobby grows until the character stands clear below GAME START
   (screen height and text wrapping differ from phone to phone, so it is measured)
   ========================================================= */
(function lobbyRoom() {
  const start = document.getElementById("start");
  const inner = start && start.querySelector(".start-inner");
  const plat = start && start.querySelector(".pl-girl");
  const img = plat && plat.querySelector("img");
  if (!inner || !img) return;
  const phone = matchMedia("(max-width: 760px)");
  const GAP = 26; // clear space between the GAME START button and the character's head
  function measure() {
    if (!phone.matches) { start.style.removeProperty("--need"); return; }
    const stage = inner.offsetParent; // layout numbers, so the floating animations do not move them
    const imgTop = plat.offsetTop + img.offsetTop;
    const below = stage.offsetHeight - imgTop; // character top → bottom of the lobby (fixed: the character is anchored to the bottom)
    start.style.setProperty("--need", Math.ceil(inner.offsetTop + inner.offsetHeight + GAP + below) + "px");
  }
  let raf = 0;
  const later = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(measure); };
  measure();
  addEventListener("resize", later);
  phone.addEventListener("change", later);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(later);
  if (!img.complete) img.addEventListener("load", later);
})();
