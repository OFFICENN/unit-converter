export interface UnitDef {
  id: string;
  label: string;
  toBase: (v: number) => number;
  fromBase: (v: number) => number;
}

export interface CategoryDef {
  id: string;
  label: string;
  icon: string;
  units: UnitDef[];
}

function linear(factor: number): Pick<UnitDef, "toBase" | "fromBase"> {
  return {
    toBase: (v) => v * factor,
    fromBase: (v) => v / factor,
  };
}

export const CATEGORIES: CategoryDef[] = [
  {
    id: "length",
    label: "長さ",
    icon: "📏",
    units: [
      { id: "mm", label: "ミリメートル (mm)", ...linear(0.001) },
      { id: "cm", label: "センチメートル (cm)", ...linear(0.01) },
      { id: "m", label: "メートル (m)", ...linear(1) },
      { id: "km", label: "キロメートル (km)", ...linear(1000) },
      { id: "in", label: "インチ (in)", ...linear(0.0254) },
      { id: "ft", label: "フィート (ft)", ...linear(0.3048) },
      { id: "yd", label: "ヤード (yd)", ...linear(0.9144) },
      { id: "mi", label: "マイル (mi)", ...linear(1609.344) },
      { id: "nmi", label: "海里 (nmi)", ...linear(1852) },
    ],
  },
  {
    id: "weight",
    label: "重さ",
    icon: "⚖️",
    units: [
      { id: "mg", label: "ミリグラム (mg)", ...linear(0.000001) },
      { id: "g", label: "グラム (g)", ...linear(0.001) },
      { id: "kg", label: "キログラム (kg)", ...linear(1) },
      { id: "t", label: "トン (t)", ...linear(1000) },
      { id: "oz", label: "オンス (oz)", ...linear(0.028349523125) },
      { id: "lb", label: "ポンド (lb)", ...linear(0.45359237) },
      { id: "st", label: "ストーン (st)", ...linear(6.35029318) },
    ],
  },
  {
    id: "temperature",
    label: "温度",
    icon: "🌡️",
    units: [
      {
        id: "c",
        label: "摂氏 (°C)",
        toBase: (v) => v,
        fromBase: (v) => v,
      },
      {
        id: "f",
        label: "華氏 (°F)",
        toBase: (v) => (v - 32) * (5 / 9),
        fromBase: (v) => v * (9 / 5) + 32,
      },
      {
        id: "k",
        label: "ケルビン (K)",
        toBase: (v) => v - 273.15,
        fromBase: (v) => v + 273.15,
      },
    ],
  },
  {
    id: "area",
    label: "面積",
    icon: "📐",
    units: [
      { id: "mm2", label: "mm²", ...linear(0.000001) },
      { id: "cm2", label: "cm²", ...linear(0.0001) },
      { id: "m2", label: "m²", ...linear(1) },
      { id: "km2", label: "km²", ...linear(1000000) },
      { id: "ha", label: "ヘクタール (ha)", ...linear(10000) },
      { id: "a", label: "アール (a)", ...linear(100) },
      { id: "ac", label: "エーカー (ac)", ...linear(4046.8564224) },
      { id: "sqft", label: "平方フィート (ft²)", ...linear(0.09290304) },
      { id: "tsubo", label: "坪", ...linear(3.305785) },
      { id: "jo", label: "畳", ...linear(1.62) },
    ],
  },
  {
    id: "volume",
    label: "体積",
    icon: "🧪",
    units: [
      { id: "ml", label: "ミリリットル (mL)", ...linear(0.000001) },
      { id: "l", label: "リットル (L)", ...linear(0.001) },
      { id: "cm3", label: "cm³", ...linear(0.000001) },
      { id: "m3", label: "m³", ...linear(1) },
      { id: "gal_us", label: "ガロン (US)", ...linear(0.003785411784) },
      { id: "gal_uk", label: "ガロン (UK)", ...linear(0.00454609) },
      { id: "cup", label: "カップ (US)", ...linear(0.000236588) },
      { id: "tbsp", label: "大さじ (tbsp)", ...linear(0.0000147868) },
      { id: "tsp", label: "小さじ (tsp)", ...linear(0.00000492892) },
      { id: "go", label: "合", ...linear(0.00018039) },
      { id: "sho", label: "升", ...linear(0.0018039) },
    ],
  },
  {
    id: "speed",
    label: "速度",
    icon: "🚀",
    units: [
      { id: "ms", label: "メートル毎秒 (m/s)", ...linear(1) },
      { id: "kmh", label: "キロメートル毎時 (km/h)", ...linear(1 / 3.6) },
      { id: "mph", label: "マイル毎時 (mph)", ...linear(0.44704) },
      { id: "kn", label: "ノット (kn)", ...linear(0.514444) },
      { id: "fts", label: "フィート毎秒 (ft/s)", ...linear(0.3048) },
    ],
  },
  {
    id: "time",
    label: "時間",
    icon: "⏱️",
    units: [
      { id: "ms_t", label: "ミリ秒 (ms)", ...linear(0.001) },
      { id: "s", label: "秒 (s)", ...linear(1) },
      { id: "min", label: "分 (min)", ...linear(60) },
      { id: "h", label: "時間 (h)", ...linear(3600) },
      { id: "d", label: "日 (d)", ...linear(86400) },
      { id: "wk", label: "週 (wk)", ...linear(604800) },
      { id: "mo", label: "月（30日）", ...linear(2592000) },
      { id: "yr", label: "年（365日）", ...linear(31536000) },
    ],
  },
  {
    id: "data",
    label: "データ",
    icon: "💾",
    units: [
      { id: "bit", label: "ビット (bit)", ...linear(1) },
      { id: "byte", label: "バイト (B)", ...linear(8) },
      { id: "kb", label: "キロバイト (KB)", ...linear(8 * 1024) },
      { id: "mb", label: "メガバイト (MB)", ...linear(8 * 1024 ** 2) },
      { id: "gb", label: "ギガバイト (GB)", ...linear(8 * 1024 ** 3) },
      { id: "tb", label: "テラバイト (TB)", ...linear(8 * 1024 ** 4) },
      { id: "kbit", label: "キロビット (Kbit)", ...linear(1024) },
      { id: "mbit", label: "メガビット (Mbit)", ...linear(1024 ** 2) },
      { id: "gbit", label: "ギガビット (Gbit)", ...linear(1024 ** 3) },
    ],
  },
];

export function convert(
  value: number,
  from: UnitDef,
  to: UnitDef
): number {
  const base = from.toBase(value);
  return to.fromBase(base);
}

export function formatResult(value: number): string {
  if (value === 0) return "0";
  const abs = Math.abs(value);
  if (abs >= 1e15 || (abs > 0 && abs < 1e-10)) {
    return value.toExponential(6);
  }
  if (Number.isInteger(value)) return value.toLocaleString();
  const decimals = abs >= 1000 ? 4 : abs >= 1 ? 6 : 10;
  const formatted = parseFloat(value.toFixed(decimals));
  return formatted.toLocaleString(undefined, { maximumFractionDigits: decimals });
}
