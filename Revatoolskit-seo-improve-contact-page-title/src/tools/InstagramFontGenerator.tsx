import { useState, useMemo } from "react";
import { Copy, Check, RotateCcw, Paintbrush, Instagram, Users, Grid, Bookmark } from "lucide-react";
import { useI18n } from "../i18n/context";
import { getExtraToolTranslations } from "../i18n/extra-tool-translations";

// Robust high-fidelity Unicode mapping dictionary to avoid maths translation bugs across platforms
const UNICODE_MAPS: { [key: string]: { [key: string]: string } } = {
  cursive: {
    a: "𝓪", b: "𝓫", c: "𝓬", d: "𝓭", e: "𝓮", f: "𝓯", g: "𝓰", h: "𝓱", i: "𝓲", j: "𝓳", k: "𝓴", l: "𝓵", m: "𝓶",
    n: "𝓷", o: "𝓸", p: "𝓹", q: "𝓺", r: "𝓻", s: "𝓼", t: "𝓽", u: "𝓾", v: "𝓿", w: "𝔀", x: "𝔁", y: "𝔂", z: "𝔃",
    A: "𝓐", B: "𝓑", C: "𝓒", D: "𝓓", E: "𝓔", F: "𝓕", G: "𝓖", H: "𝓗", I: "𝓘", J: "𝓙", K: "𝓚", L: "𝓛", M: "𝓜",
    N: "𝓝", O: "𝓞", P: "𝓟", Q: "𝓠", R: "𝓡", S: "𝓢", T: "𝓣", U: "𝓤", V: "𝓥", W: "𝓦", X: "𝓧", Y: "𝓨", Z: "𝓩"
  },
  cursiveLight: {
    a: "𝒶", b: "𝒷", c: "𝒸", d: "𝒹", e: "ℯ", f: "𝒻", g: "ℊ", h: "𝒽", i: "𝒾", j: "𝒿", k: "𝓀", l: "𝓁", m: "𝓂",
    n: "𝓃", o: "ℴ", p: "𝓅", q: "𝓆", r: "𝓇", s: "𝓈", t: "𝓉", u: "𝓊", v: "𝓋", w: "𝓌", x: "𝓍", y: "𝓎", z: "𝓏",
    A: "𝒜", B: "ℬ", C: "𝒞", D: "𝒟", E: "ℰ", F: "ℱ", G: "𝒢", H: "ℋ", I: "ℐ", J: "𝒥", K: "𝒦", L: "ℒ", M: "ℳ",
    N: "𝒩", O: "𝒪", P: "𝒫", Q: "𝒬", R: "ℛ", S: "𝒮", T: "𝒯", U: "𝒰", V: "𝒱", W: "𝒲", X: "𝒳", Y: "𝒴", Z: "𝒵"
  },
  gothic: {
    a: "𝔞", b: "𝔟", c: "𝔠", d: "𝔡", e: "𝔢", f: "𝔣", g: "𝔤", h: "𝔥", i: "𝔦", j: "𝔧", k: "𝔨", l: "𝔩", m: "𝔪",
    n: "𝔫", o: "𝔬", p: "𝔭", q: "𝔮", r: "𝔯", s: "𝔰", t: "𝔱", u: "𝔲", v: "𝔳", w: "𝔴", x: "𝔵", y: "𝔶", z: "𝔷",
    A: "𝔄", B: "𝔅", C: "ℭ", D: "𝔇", E: "𝔈", F: "𝔉", G: "𝔊", H: "ℌ", I: "ℑ", J: "𝔍", K: "𝔎", L: "𝔏", M: "𝔐",
    N: "𝔑", O: "𝔒", P: "𝔓", Q: "𝔔", R: "𝔖", S: "𝔖", T: "𝔗", U: "𝔲", V: "𝔙", W: "𝔚", X: "𝔛", Y: "𝔜", Z: "ℨ"
  },
  gothicBold: {
    a: "𝖇", b: "𝖇", c: "𝖈", d: "𝖉", e: "𝖊", f: "𝖋", g: "𝖌", h: "𝖍", i: "𝖎", j: "𝖏", k: "𝖐", l: "𝖑", m: "𝖒",
    n: "𝖓", o: "𝖔", p: "𝖕", q: "𝖖", r: "𝖗", s: "𝖘", t: "𝖙", u: "𝖚", v: "𝖛", w: "𝖜", x: "𝖝", y: "𝖞", z: "𝖟",
    A: "𝕬", B: "𝕭", C: "𝕮", D: "𝕯", E: "𝕰", F: "𝕱", G: "𝕲", H: "𝕳", I: "𝕴", J: "𝕵", K: "𝕶", L: "𝕷", M: "𝕸",
    N: "𝕹", O: "𝕺", P: "𝕻", Q: "𝕼", R: "𝕽", S: "𝕾", T: "𝕿", U: "𝖀", V: "𝖁", W: "𝖂", X: "𝖃", Y: "𝖄", Z: "𝖅"
  },
  doubleStruck: {
    a: "𝕒", b: "𝕓", c: "𝕔", d: "𝕕", e: "𝕖", f: "𝕗", g: "𝕘", h: "𝕙", i: "𝕚", j: "𝕛", k: "𝕜", l: "𝕝", m: "𝕞",
    n: "𝕟", o: "𝕠", p: "𝕡", q: "𝕢", r: "𝕣", s: "𝕤", t: "𝕥", u: "𝕦", v: "𝕧", w: "𝕨", x: "𝕩", y: "𝕪", z: "𝕫",
    A: "𝔸", B: "𝔹", C: "ℂ", D: "𝔻", E: "𝔼", F: "𝔽", G: "𝔾", H: "ℍ", I: "𝕀", J: "𝕁", K: "𝕂", L: "𝕃", M: "𝕄",
    N: "ℕ", O: "𝕆", P: "ℙ", Q: "ℚ", R: "ℝ", S: "𝕊", T: "𝕋", U: "𝕌", V: "𝕍", W: "𝕎", X: "𝕏", Y: "𝕐", Z: "ℤ",
    "0": "𝟘", "1": "𝟙", "2": "𝟚", "3": "𝟛", "4": "𝟜", "5": "𝟝", "6": "𝟞", "7": "𝟟", "8": "𝟠", "9": "𝟡"
  },
  sansBold: {
    a: "𝗮", b: "𝗯", c: "𝗰", d: "𝗱", e: "𝗲", f: "𝗳", g: "𝗴", h: "𝗵", i: "𝗶", j: "𝗷", k: "𝗸", l: "𝗹", m: "𝗺",
    n: "𝗻", o: "𝗼", p: "𝗽", q: "𝗾", r: "𝗿", s: "𝘀", t: "𝘁", u: "𝘂", v: "𝘃", w: "𝘄", x: "𝘅", y: "𝘆", z: "𝘇",
    A: "𝗔", B: "𝗕", C: "𝗖", D: "𝗗", E: "𝗘", F: "𝗙", G: "𝗚", H: "𝗛", I: "𝗜", J: "𝗝", K: "𝗞", L: "𝗟", M: "𝗠",
    N: "𝗡", O: "𝗢", P: "𝗣", Q: "𝗤", R: "𝗥", S: "𝗦", T: "𝗧", U: "𝗨", V: "𝗩", W: "𝗪", X: "𝗫", Y: "𝗬", Z: "𝗭",
    "0": "𝟬", "1": "𝟭", "2": "𝟮", "3": "𝟯", "4": "𝟰", "5": "𝟱", "6": "𝟲", "7": "𝟳", "8": "𝟴", "9": "𝟵"
  },
  sansItalic: {
    a: "𝘢", b: "𝘣", c: "𝘤", d: "𝘥", e: "𝘦", f: "𝘧", g: "𝘨", h: "𝘩", i: "𝘪", j: "𝘫", k: "𝘬", l: "𝘭", m: "𝘮",
    n: "𝘯", o: "𝘰", p: "𝘱", q: "𝘲", r: "𝘳", s: "𝘴", t: "𝘵", u: "𝘶", v: "𝘷", w: "𝘸", x: "𝘹", y: "𝘺", z: "𝘻",
    A: "𝘈", B: "𝘉", C: "𝘊", D: "𝘋", E: "𝘌", F: "𝘍", G: "𝘎", H: "𝘏", I: "𝘐", J: "𝘑", K: "𝘒", L: "𝘓", M: "𝘔",
    N: "𝘕", O: "𝘖", P: "𝘗", Q: "𝘘", R: "𝘙", S: "𝘚", T: "𝘛", U: "𝘜", V: "𝘝", W: "𝘞", X: "𝘟", Y: "𝘠", Z: "𝘡"
  },
  serifBoldItalic: {
    a: "𝒂", b: "𝒃", c: "𝒄", d: "𝒅", e: "𝒆", f: "𝒇", g: "𝒈", h: "𝒉", i: "𝒊", j: "𝒋", k: "𝒌", l: "𝒍", m: "𝒎",
    n: "𝒏", o: "𝒐", p: "𝒑", q: "𝒒", r: "𝒓", s: "𝒔", t: "𝒕", u: "𝒖", v: "𝒗", w: "𝒘", x: "𝒙", y: "𝒚", z: "𝒛",
    A: "𝑨", B: "𝑩", C: "𝑪", D: "𝑫", E: "𝑬", F: "𝑭", G: "𝑮", H: "𝑯", I: "𝑰", J: "𝑱", K: "𝑲", L: "𝑳", M: "𝑴",
    N: "𝑵", O: "𝑶", P: "𝑷", Q: "𝑸", R: "𝑹", S: "𝑺", T: "𝑻", U: "𝑼", V: "𝑽", W: "𝑾", X: "𝑿", Y: "𝒀", Z: "𝒁"
  },
  monospace: {
    a: "𝚊", b: "𝚋", c: "𝚌", d: "𝚍", e: "𝚎", f: "𝚏", g: "𝚐", h: "𝚑", i: "𝚒", j: "𝚓", k: "𝚔", l: "𝚕", m: "𝚖",
    n: "𝚗", o: "𝚘", p: "𝚙", q: "𝚚", r: "𝚛", s: "𝚜", t: "𝚝", u: "𝚞", v: "𝚟", w: "𝚠", x: "𝚡", y: "𝚢", z: "𝚣",
    A: "𝙰", B: "𝙱", C: "𝙲", D: "𝙳", E: "𝙴", F: "𝙵", G: "𝙶", H: "𝙷", I: "𝙸", J: "𝙹", K: "𝙺", L: "𝙻", M: "𝙼",
    N: "𝙽", O: "𝙾", P: "𝙿", Q: "𝚀", R: "𝚁", S: "𝚂", T: "𝚃", U: "𝚄", V: "𝚅", W: "𝚆", X: "𝚇", Y: "𝚈", Z: "𝚉",
    "0": "𝟶", "1": "𝟷", "2": "𝟸", "3": "𝟹", "4": "𝟶", "5": "𝟻", "6": "𝟼", "7": "𝟽", "8": "𝟾", "9": "𝟿"
  },
  bubble: {
    a: "ⓐ", b: "ⓑ", c: "ⓒ", d: "ⓓ", e: "ⓔ", f: "ⓕ", g: "ⓖ", h: "ⓗ", i: "ⓘ", j: "ⓙ", k: "ⓚ", l: "ⓛ", m: "ⓜ",
    n: "ⓝ", o: "ⓞ", p: "ⓟ", q: "ⓠ", r: "ⓡ", s: "ⓢ", t: "ⓣ", u: "ⓤ", v: "ⓥ", w: "ⓦ", x: "ⓧ", y: "ⓨ", z: "ⓩ",
    A: "Ⓐ", B: "Ⓑ", C: "Ⓒ", D: "Ⓓ", E: "Ⓔ", F: "Ⓕ", G: "Ⓖ", H: "Ⓗ", I: "Ⓘ", J: "Ⓙ", K: "Ⓚ", L: "Ⓛ", M: "Ⓜ",
    N: "Ⓝ", O: "Ⓞ", P: "Ⓟ", Q: "Ⓠ", R: "Ⓡ", S: "Ⓢ", T: "Ⓣ", U: "Ⓤ", V: "Ⓥ", W: "Ⓦ", X: "Ⓧ", Y: "Ⓨ", Z: "Ⓩ",
    "0": "⓪", "1": "①", "2": "②", "3": "③", "4": "④", "5": "⑤", "6": "⑥", "7": "⑦", "8": "⑧", "9": "⑨"
  },
  bubbleFilled: {
    a: "🅐", b: "🅑", c: "🅒", d: "🅓", e: "🅔", f: "🅕", g: "🅖", h: "🅗", i: "🅘", j: "🅙", k: "🅚", l: "🅛", m: "🅜",
    n: "🅝", o: "🅞", p: "🅟", q: "🅠", r: "🅡", s: "🅢", t: "🅣", u: "🅤", v: "🅥", w: "🅦", x: "🅧", y: "🅨", z: "🅩",
    A: "🅐", B: "🅑", C: "🅒", D: "🅓", E: "🅔", F: "🅕", G: "🅖", H: "🅗", I: "🅘", J: "🅙", K: "🅚", L: "🅛", M: "🅜",
    N: "🅝", O: "🅞", P: "🅟", Q: "🅠", R: "🅡", S: "🅢", T: "🅣", U: "🅤", V: "🅥", W: "🅦", X: "🅧", Y: "🅨", Z: "🅩",
    "0": "⓿", "1": "❶", "2": "❷", "3": "❸", "4": "❹", "5": "❺", "6": "❻", "7": "❼", "8": "❽", "9": "❾"
  },
  squares: {
    a: "🄰", b: "🄱", c: "🄲", d: "🄳", e: "🄴", f: "🄵", g: "🄶", h: "🄷", i: "🄸", j: "🄹", k: "🄺", l: "🄾", m: "🄼",
    n: "🄽", o: "🄾", p: "🄿", q: "🅀", r: "🅁", s: "🅂", t: "🅃", u: "🅄", v: "🅅", w: "🅆", x: "🅇", y: "🅈", z: "🅉",
    A: "🄰", B: "🄱", C: "🄲", D: "🄳", E: "🄴", F: "🄵", G: "🄶", H: "🄷", I: "🄸", J: "🄹", K: "🄺", L: "🄾", M: "🄼",
    N: "🄽", O: "🄾", P: "🄿", Q: "🅀", R: "🅁", S: "🅂", T: "🅃", U: "🅄", V: "🅅", W: "🅆", X: "🅇", Y: "🅈", Z: "🅉"
  },
  squaresFilled: {
    a: "🅰", b: "🅱", c: "🅲", d: "🅳", e: "🅴", f: "🅵", g: "🅶", h: "🅷", i: "🅸", j: "🅹", k: "🅺", l: "🅻", m: "🅼",
    n: "🅽", o: "🅾", p: "🅿", q: "🆀", r: "🆁", s: "🆂", t: "🆃", u: "🆄", v: "🆅", w: "🆆", x: "🆇", y: "🆈", z: "🆉",
    A: "🅰", B: "🅱", C: "🅲", D: "🅳", E: "🅴", F: "🅵", G: "🅶", H: "🅷", I: "🅸", J: "🅹", K: "🅺", L: "🅻", M: "🅼",
    N: "🅽", O: "🅾", P: "🅿", Q: "🆀", R: "🆁", S: "🆂", T: "🆃", U: "🆄", V: "🆅", W: "🆆", X: "🆇", Y: "🆈", Z: "🆉"
  },
  underlined: {
    a: "a̲", b: "b̲", c: "c̲", d: "d̲", e: "e̲", f: "f̲", g: "g̲", h: "h̲", i: "i̲", j: "j̲", k: "k̲", l: "l̲", m: "m̲",
    n: "n̲", o: "o̲", p: "p̲", q: "q̲", r: "r̲", s: "s̲", t: "t̲", u: "u̲", v: "v̲", w: "w̲", x: "x̲", y: "y̲", z: "z̲",
    A: "A̲", B: "B̲", C: "C̲", D: "D̲", E: "E̲", F: "F̲", G: "G̲", H: "H̲", I: "I̲", J: "J̲", K: "K̲", L: "L̲", M: "M̲",
    N: "N̲", O: "O̲", P: "P̲", Q: "Q̲", R: "R̲", S: "S̲", T: "T̲", U: "U̲", V: "V̲", W: "W̲", X: "X̲", Y: "Y̲", Z: "Z̲"
  },
  strikethrough: {
    a: "a̶", b: "b̶", c: "c̶", d: "d̶", e: "e̶", f: "f̶", g: "g̶", h: "h̶", i: "i̶", j: "j̶", k: "k̶", l: "l̶", m: "m̶",
    n: "n̶", o: "o̶", p: "p̶", q: "q̶", r: "r̶", s: "s̶", t: "t̶", u: "u̶", v: "v̶", w: "w̶", x: "x̶", y: "y̶", z: "z̶",
    A: "A̶", B: "B̶", C: "C̶", D: "D̶", E: "E̶", F: "F̶", G: "G̶", H: "H̶", I: "I̶", J: "J̶", K: "K̶", L: "L̶", M: "M̶",
    N: "N̶", O: "O̶", P: "P̶", Q: "Q̶", R: "R̶", S: "S̶", T: "T̶", U: "U̶", V: "V̶", W: "W̶", X: "X̶", Y: "Y̶", Z: "Z̶"
  },
  slashed: {
    a: "a̸", b: "b̸", c: "c̸", d: "d̸", e: "e̸", f: "f̸", g: "g̸", h: "h̸", i: "i̸", j: "j̸", k: "k̸", l: "l̸", m: "m̸",
    n: "n̸", o: "o̸", p: "p̸", q: "q̸", r: "r̸", s: "s̸", t: "t̸", u: "u̸", v: "v̸", w: "w̸", x: "x̸", y: "y̸", z: "z̸",
    A: "A̸", B: "B̸", C: "C̸", D: "D̸", E: "E̸", F: "F̸", G: "G̸", H: "H̸", I: "I̸", J: "J̸", K: "K̸", L: "L̸", M: "M̸",
    N: "N̸", O: "O̸", P: "P̸", Q: "Q̸", R: "R̸", S: "S̸", T: "T̸", U: "U̸", V: "V̸", W: "W̸", X: "X̸", Y: "Y̸", Z: "Z̸"
  }
};

const DECORATION_PRESETS = [
  { label: "✨ Stars", prefix: "✨ ", suffix: " ✨" },
  { label: "💌 Heart", prefix: "💖 ", suffix: " 💖" },
  { label: "⚡ Thunder", prefix: "⚡ ", suffix: " ⚡" },
  { label: "🔮 Mystic", prefix: "🔮 彡 ", suffix: " 彡 🔮" },
  { label: "👑 Crown", prefix: "👑 ", suffix: " 👑" },
  { label: "🍃 Zen", prefix: "🍃 ", suffix: " 🍃" }
];

export default function InstagramFontGenerator() {
  const { batch7SocialText: t, lang } = useI18n();
  const et = getExtraToolTranslations(lang);
  const [inputText, setInputText] = useState("Aesthetic Life Controller");
  const [copiedIndex, setCopiedIndex] = useState<string | null>(null);
  const [selectedDecorator, setSelectedDecorator] = useState<{ label: string; prefix: string; suffix: string } | null>(null);

  const handleCopy = (text: string, styleId: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedIndex(styleId);
      setTimeout(() => setCopiedIndex(null), 1800);
    });
  };

  const transformText = (text: string, styleType: string): string => {
    if (!text) return "";
    const prefix = selectedDecorator ? selectedDecorator.prefix : "";
    const suffix = selectedDecorator ? selectedDecorator.suffix : "";
    
    // Apply Unicode map conversion
    const mapping = UNICODE_MAPS[styleType];
    if (!mapping) return prefix + text + suffix;

    const result = text.split("").map(char => mapping[char] || char).join("");
    return prefix + result + suffix;
  };

  const fontsCollection = useMemo(() => {
    return [
      { id: "normal", name: "Original Text", text: transformText(inputText, "normal") },
      { id: "cursive", name: t.instaFontCursive || "Calligraphy Cursive Bold", text: transformText(inputText, "cursive") },
      { id: "cursiveLight", name: t.instaFontCursiveLight || "Elegant Script/Cursive", text: transformText(inputText, "cursiveLight") },
      { id: "gothic", name: t.instaFontGothic || "Fraktur Medieval Gothic", text: transformText(inputText, "gothic") },
      { id: "gothicBold", name: t.instaFontGothicBold || "Medieval Bold Gothic", text: transformText(inputText, "gothicBold") },
      { id: "doubleStruck", name: t.instaFontDoubleStruck || "Mathematical Canvas Double-Struck", text: transformText(inputText, "doubleStruck") },
      { id: "sansBold", name: t.instaFontSansBold || "Instagram Bio Bold Sans", text: transformText(inputText, "sansBold") },
      { id: "sansItalic", name: t.instaFontSansItalic || "Insta Highlight Italic", text: transformText(inputText, "sansItalic") },
      { id: "serifBoldItalic", name: t.instaFontSerifBoldItalic || "Classic Editorial Serif Bold Italic", text: transformText(inputText, "serifBoldItalic") },
      { id: "monospace", name: t.instaFontMonospace || "Retro Monospace Typewriter", text: transformText(inputText, "monospace") },
      { id: "bubble", name: t.instaFontBubble || "Circled Bubble Letters", text: transformText(inputText, "bubble") },
      { id: "bubbleFilled", name: t.instaFontSquares || "Inverted Bubble Letters", text: transformText(inputText, "bubbleFilled") },
      { id: "squares", name: t.instaFontSquares || "Block Squares Frame", text: transformText(inputText, "squares") },
      { id: "squaresFilled", name: t.instaFontInverted || "Filled Block Squares", text: transformText(inputText, "squaresFilled") },
      { id: "underlined", name: t.instaFontUnderline || "Double underlined core", text: transformText(inputText, "underlined") },
      { id: "strikethrough", name: t.instaFontStrikethrough || "Strikethrough Cross-line", text: transformText(inputText, "strikethrough") },
      { id: "slashed", name: "Slashed Slash-through", text: transformText(inputText, "slashed") }
    ];
  }, [inputText, selectedDecorator, t]);

  // Use the cursive typeface as avatar display name or bio text for Instagram bio simulation preview
  const liveBioPreviewStyles = useMemo(() => {
    return {
      name: transformText(inputText || "Aesthete", "sansBold"),
      bio: transformText(inputText || "Writing my own stories in code.", "cursiveLight"),
      category: "Digital Creator 🎨"
    };
  }, [inputText, selectedDecorator]);

  return (
    <div className="space-y-8" id="font-generator-root">
      {/* Interactive controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Input Pane */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 shadow-md p-6 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h3 className="text-lg font-bold font-display text-slate-800 flex items-center space-x-2">
              <Paintbrush className="w-5 h-5 text-amber-500" />
              <span>{t.instaFontTitle || "Fancy Character Composer"}</span>
            </h3>
            <button
              onClick={() => {
                setInputText("Aesthetic Life Controller");
                setSelectedDecorator(null);
              }}
              className="text-xs text-slate-500 hover:text-slate-800 flex items-center space-x-1"
              title={t.reset || "Reset values"}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t.reset || "Reset"}</span>
            </button>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
              {t.instaFontInputLabel || "Enter Your Text"}
            </label>
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={t.instaFontInputPlaceholder || "e.g. Dream Big, Work Hard"}
              className="w-full h-32 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500/10 focus:border-amber-500 outline-none text-slate-800 transition-all font-display text-lg"
              maxLength={250}
              id="stylish-font-textarea"
            />
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>{t.characters || "Characters"}</span>
              <span>{inputText.length}/250 {t.characters || "characters"}</span>
            </div>
          </div>

          {/* Quick Decorators */}
          <div className="space-y-3">
            <span className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
              {t.options || "Inject Decorative Side-banners"}
            </span>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {DECORATION_PRESETS.map((dec, idx) => {
                const isActive = selectedDecorator?.label === dec.label;
                return (
                  <button
                    key={idx}
                    onClick={() => setSelectedDecorator(isActive ? null : dec)}
                    className={`py-2 px-1 text-xs rounded-lg border text-center transition-all ${
                      isActive
                        ? "bg-amber-500 border-amber-500 text-white font-bold"
                        : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    {dec.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Bio Simulation Screen */}
        <div className="lg:col-span-5 bg-slate-900 text-white rounded-3xl p-6 relative border-4 border-slate-800 shadow-2xl overflow-hidden self-start">
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-32 h-4.5 bg-slate-800 rounded-full flex items-center justify-center">
            <span className="w-3.5 h-3.5 bg-black rounded-full mr-2"></span>
            <span className="w-1.5 h-1.5 bg-slate-700 rounded-full"></span>
          </div>

          <div className="mt-6 border-b border-white/[0.08] pb-4 flex items-center justify-between">
            <div className="flex items-center space-x-1.5">
              <Instagram className="w-4 h-4 text-pink-500" />
              <span className="text-xs font-mono text-slate-300">instagram_simulator</span>
            </div>
            <div className="h-1 w-8 bg-slate-700 rounded-full"></div>
          </div>

          {/* Insta Profile Header */}
          <div className="py-6 space-y-4">
            <div className="flex items-center justify-between">
              {/* Profile Pic Placeholder */}
              <div className="relative">
                <div className="w-18 h-18 rounded-full bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 p-0.5 shadow-md">
                  <div className="w-full h-full rounded-full bg-slate-900 border-2 border-slate-900 flex items-center justify-center overflow-hidden">
                    <span className="text-2xl">✨</span>
                  </div>
                </div>
                <span className="absolute bottom-0 right-0 w-5 h-5 bg-blue-500 border-2 border-slate-950 text-[10px] flex items-center justify-center rounded-full">✓</span>
              </div>

              {/* Stats Columns */}
              <div className="flex space-x-6 text-center grow justify-end">
                <div>
                  <span className="block font-bold text-sm">480</span>
                  <span className="text-[10px] text-slate-400">{et.postsLabel}</span>
                </div>
                <div>
                  <span className="block font-bold text-sm">12.5K</span>
                  <span className="text-[10px] text-slate-400">{et.followersLabel}</span>
                </div>
                <div>
                  <span className="block font-bold text-sm">342</span>
                  <span className="text-[10px] text-slate-400">{et.followingLabel}</span>
                </div>
              </div>
            </div>

            {/* Simulated Live Bio Section */}
            <div className="space-y-1.5 py-1">
              <div className="font-bold text-sm select-all">
                {liveBioPreviewStyles.name}
              </div>
              <div className="text-xs text-slate-400">
                {liveBioPreviewStyles.category}
              </div>
              <div className="text-xs text-slate-100 whitespace-pre-wrap leading-relaxed select-all min-h-6 bg-white/[0.03] p-2.5 rounded-lg border border-white/[0.05]">
                {liveBioPreviewStyles.bio || et.previewTransformsPrompt}
              </div>
              <div className="text-xs text-sky-400 flex items-center space-x-1">
                <span>🔗</span>
                <span className="hover:underline cursor-pointer font-mono">revatoolskit.com/insta</span>
              </div>
            </div>

            {/* Profile Action Buttons */}
            <div className="grid grid-cols-12 gap-1.5 pt-2">
              <button className="col-span-5 bg-white/10 hover:bg-white/15 text-xs font-bold py-2 rounded-lg text-center transition-colors">
                {et.editProfile}
              </button>
              <button className="col-span-5 bg-white/10 hover:bg-white/15 text-xs font-bold py-2 rounded-lg text-center transition-colors">
                {et.shareProfile}
              </button>
              <button className="col-span-2 bg-white/10 hover:bg-white/15 py-1.5 rounded-lg flex items-center justify-center transition-colors">
                <Users className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Grid visual placeholders */}
          <div className="grid grid-cols-3 gap-0.5 border-t border-white/[0.08] pt-2">
            <div className="aspect-square bg-white/[0.04] flex items-center justify-center"><Grid className="w-4 h-4 text-slate-600" /></div>
            <div className="aspect-square bg-white/[0.02] flex items-center justify-center"><Grid className="w-4 h-4 text-slate-600" /></div>
            <div className="aspect-square bg-white/[0.04] flex items-center justify-center"><Bookmark className="w-4 h-4 text-slate-600" /></div>
          </div>
        </div>

      </div>

      {/* Styled Grid Output Cards */}
      <div className="bg-slate-100/50 rounded-2xl border border-slate-200/50 p-6 space-y-4">
        <h3 className="text-md font-bold text-slate-700 tracking-wider uppercase">
          {et.generatedStylesApproved}
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {fontsCollection.map((font) => (
            <div 
              key={font.id} 
              className="bg-white rounded-xl border border-slate-200/60 shadow-sm hover:border-amber-400 p-4 flex flex-col justify-between space-y-4 group transition-all"
            >
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  {font.name}
                </span>
                <p className="text-slate-800 break-words font-display text-lg tracking-normal pr-4 select-all">
                  {font.text || <span className="text-slate-300 italic">{et.emptyInputPlaceholder}</span>}
                </p>
              </div>
              <div className="flex justify-end pt-1">
                <button
                  onClick={() => handleCopy(font.text, font.id)}
                  disabled={!font.text}
                  className={`flex items-center space-x-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border transition-all ${
                    copiedIndex === font.id
                      ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                      : "bg-slate-50 border-slate-200 text-slate-600 group-hover:bg-slate-100 group-hover:text-slate-900"
                  }`}
                >
                  {copiedIndex === font.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      <span>{et.copiedStyle}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{et.copyStyle}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
