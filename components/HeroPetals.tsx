interface HeroPetalsProps {
  colors?: [string, string, string];
  compact?: boolean;
  viewBox?: string;
}

const PETAL_PATHS = [
  { d: "M1390 42 C1412 30, 1428 48, 1416 66 C1403 79, 1382 64, 1390 42 Z", dur: "9.8s", delay: "-1.2s", tone: 0, opacity: 0.92 },
  { d: "M1260 18 C1280 6, 1296 22, 1284 40 C1272 52, 1252 38, 1260 18 Z", dur: "11.6s", delay: "-4.6s", tone: 1, opacity: 0.88 },
  { d: "M1140 85 C1159 74, 1175 90, 1163 107 C1150 119, 1131 105, 1140 85 Z", dur: "10.4s", delay: "-2.8s", tone: 2, opacity: 0.9 },
  { d: "M1020 26 C1040 15, 1056 32, 1044 49 C1032 61, 1012 46, 1020 26 Z", dur: "12.2s", delay: "-6.3s", tone: 0, opacity: 0.86 },
  { d: "M1320 210 C1342 198, 1358 216, 1346 234 C1333 247, 1312 232, 1320 210 Z", dur: "9.1s", delay: "-5.1s", tone: 1, opacity: 0.9 },
  { d: "M1405 418 C1426 406, 1442 424, 1430 442 C1416 456, 1396 440, 1405 418 Z", dur: "8.4s", delay: "-3.9s", tone: 1, opacity: 0.92 },
  { d: "M1185 308 C1205 296, 1222 314, 1210 332 C1197 344, 1177 330, 1185 308 Z", dur: "11.2s", delay: "-9.4s", tone: 2, opacity: 0.9 },
  { d: "M880 120 C900 108, 916 125, 904 142 C892 154, 872 140, 880 120 Z", dur: "10.2s", delay: "-2.1s", tone: 0, opacity: 0.88 },
  { d: "M760 65 C778 54, 794 70, 782 87 C770 99, 752 85, 760 65 Z", dur: "12.6s", delay: "-7.1s", tone: 1, opacity: 0.85 },
];

export default function HeroPetals({
  colors = ["#FFE6EC", "#F9B8C8", "#FFF2F5"],
  compact = false,
  viewBox = "0 0 1440 760",
}: HeroPetalsProps) {
  const list = compact ? PETAL_PATHS.slice(0, 6) : PETAL_PATHS;
  return (
    <svg
      viewBox={viewBox}
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 w-full h-full pointer-events-none select-none z-20 overflow-hidden"
      aria-hidden="true"
    >
      {list.map((p, idx) => (
        <path
          key={idx}
          d={p.d}
          fill={colors[p.tone]}
          fillOpacity={p.opacity}
          className="hero-petal"
          style={{
            animationDuration: p.dur,
            animationDelay: p.delay,
          }}
        />
      ))}
    </svg>
  );
}
