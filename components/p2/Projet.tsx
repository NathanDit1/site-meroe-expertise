"use client";

import { useState, type CSSProperties } from "react";
import { CLASSES } from "@/lib/classes";
import { Photo } from "../Photo";

/** Les ouvertures de la maison, relevées sur la photo (repère 2200 x 1461). */
const BAIES = [
  "399,862 509,855 509,1134 399,1134",
  "802,832 897,828 897,1118 802,1121",
  "399,1282 499,1276 499,1461 399,1461",
  "802,1262 897,1256 897,1461 802,1461",
  "1200,842 1262,853 1270,1128 1200,1121",
  "1348,873 1402,880 1410,1140 1348,1134",
  "1478,896 1526,902 1534,1153 1478,1147",
  "1217,1265 1272,1272 1276,1461 1217,1461",
  "1348,1286 1406,1292 1410,1461 1348,1461",
  "1489,1298 1532,1303 1536,1461 1489,1461",
  "1346,548 1380,550 1380,682 1346,674",
  "812,522 916,514 868,582 762,590",
];
const TOIT = "M245 688 914 341 1003 371 1636 775 1117 626ZM914 341 1117 626";
const TRAITS = [
  // gouttières
  "M220 712 245 688M220 712 1117 646 1647 790 1636 775M1117 626V646",
  // cheminée
  "M564 369 615 364 708 396V510L609 646H556Z", "M615 364 609 646",
  "M592 366V330H613V364M617 365V337H636V371M640 372V344H659V379M663 380V351H683V387",
  // lucarne
  "M1128 506 1258 488 1288 512V640Z", "M1258 480 1389 444 1432 506 1355 512 1258 494Z", "M1288 512V648L1403 694V508M1320 512V661",
  // murs, chaînes d'angle, corniche
  "M220 722 205 1141 208 1461M1598 795 1609 1169 1596 1461M1104 652V1461",
  "M261 716V1461M1052 658V1461M1128 654V1461M1578 788 1584 1461",
  "M261 795 1052 740M1128 742 1578 846",
  // bandeau entre les étages
  "M200 1143 1104 1110 1612 1166V1190L1104 1138 200 1165Z",
  // encadrements
  "M369 1134V850Q371 836 388 834L516 824Q533 824 535 840V1134", "M781 1120V822Q783 810 797 809L918 801Q931 801 932 814V1116",
  "M1189 1121V820Q1190 808 1202 809L1262 819Q1275 822 1276 834L1281 1130", "M1336 1132V856Q1338 843 1350 844L1400 852Q1412 855 1413 866L1420 1142", "M1464 1146V880Q1466 867 1478 868L1524 876Q1536 879 1537 890L1544 1156",
  // garde-corps
  "M378 1080H530M378 1080V1134M530 1080V1134M405 1080V1134M432 1080V1134M459 1080V1134M486 1080V1134",
];

function Dessin() {
  return (
    <svg aria-hidden viewBox="0 0 2200 1461" className="absolute inset-0 size-full bg-grenat">
      <defs>
        <pattern id="isolant" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
          <path d="M0 0V22" className="stroke-ciel" strokeWidth={5} />
        </pattern>
      </defs>
      <g className="fill-none stroke-ciel [&>*]:[vector-effect:non-scaling-stroke]" strokeWidth={1.5}>
        <path d="M322 672 904 372 1078 616Z" fill="url(#isolant)" stroke="none" />
        <path d="M940 366 1000 388 1570 742 1138 618Z" fill="url(#isolant)" stroke="none" />
        <path d="M284 812 1030 760V1088L284 1116ZM284 1188 1030 1161V1461M284 1188V1461M1150 768 1556 862V1136L1150 1092ZM1150 1166 1556 1208V1461M1150 1166V1461" strokeWidth={4} strokeDasharray="9 6" />
        <path d="M602 312Q584 286 602 262T602 214M648 326Q630 300 648 276T648 228" strokeWidth={2.5} />
      </g>
      <path d={TOIT} className="fill-none stroke-white [vector-effect:non-scaling-stroke]" strokeWidth={1.5} strokeLinejoin="round" />
      {/* Le toit passe sous la cheminée, la lucarne et la fenêtre de toit. */}
      <path d="M564 369 615 364 708 396V510L609 646H556ZM1128 506 1258 488 1258 480 1389 444 1432 506 1403 512V694L1288 648ZM790 505 940 495 880 598 732 607Z" className="fill-grenat" />
      <g className="fill-none stroke-white [&>*]:[vector-effect:non-scaling-stroke]" strokeWidth={1.5} strokeLinejoin="round">
        {TRAITS.map((d) => <path key={d} d={d} />)}
        <path d="M802 513 932 503 876 591 744 600Z" />
      </g>
      <g className="fill-ciel">
        {BAIES.map((p) => <polygon key={p} points={p} />)}
      </g>
      <path d="M454 860V1134M850 830V1120M449 1280V1461M850 1260V1461M1232 848V1124M1376 877V1137M1503 900V1150" className="stroke-grenat [vector-effect:non-scaling-stroke]" strokeWidth={2} />
      <g className="hidden fill-white text-[30px] lg:block [&_path]:fill-none [&_path]:stroke-white [&_path]:[vector-effect:non-scaling-stroke]">
        <text x={300} y={420}>Toit isolé</text><path d="M420 436 505 590" />
        <text x={700} y={246}>Ventilation</text><path d="M690 238H662" />
        <text x={1240} y={372}>Fenêtres neuves</text><path d="M1355 388 1364 536" />
        <text x={1478} y={560}>Murs isolés<tspan x={1478} dy={36}>par l&apos;intérieur</tspan></text><path d="M1550 614 1540 850" />
      </g>
    </svg>
  );
}

function Lettre({ lettre, texte, className }: { lettre: "C" | "F"; texte: string; className: string }) {
  return (
    <p className={`pointer-events-none absolute bottom-4 flex gap-x-3 gap-y-1 text-base max-sm:flex-col-reverse sm:items-center font-semibold text-white transition-opacity duration-300 lg:bottom-7 ${className}`}>
      <span
        style={{ backgroundColor: CLASSES.find((c) => c.lettre === lettre)?.couleur }}
        className="grid h-11 w-14 place-items-center pr-2 font-titre text-2xl text-black [clip-path:polygon(0_0,72%_0,100%_50%,72%_100%,0_100%)]"
      >
        {lettre}
      </span>
      {texte}
    </p>
  );
}

/** La même maison, en photo et en projet. Le curseur règle la part de dessin. */
export function Projet() {
  const [vue, setVue] = useState<number | null>(null);
  const v = vue ?? 52;
  const position = vue === null ? undefined : ({ "--vue": `${vue}%` } as CSSProperties);
  return (
    <div style={position} className={`@container-size relative h-[22rem] overflow-hidden sm:h-[32rem] lg:h-full ${vue === null ? "animate-[ouvrir_1.8s_cubic-bezier(.3,0,.1,1)_.3s_both]" : ""}`}>
      {[0, 1].map((dessin) => (
        <div key={dessin} className="absolute inset-0" style={dessin ? { clipPath: "inset(0 calc(100% - var(--vue)) 0 0)" } : undefined}>
          {/* Même cadrage pour la photo et le dessin, centré sur la maison. */}
          <div className="absolute aspect-[2200/1461] [--l:max(100cqw,150.6cqh)] top-[calc((100cqh-var(--l)/1.5058)*0.35)] left-[min(0px,calc(50cqw-var(--l)*0.421))] w-(--l)">
            {dessin ? <Dessin /> : <Photo nom="pavillon" sizes="(min-width: 60rem) 75vw, 150vw" prioritaire />}
          </div>
          {!!dessin && <div className="absolute inset-x-0 bottom-0 h-36 bg-linear-to-t from-grenat from-50% to-transparent" />}
        </div>
      ))}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-linear-to-t from-black/60 to-transparent" style={{ clipPath: "inset(0 0 0 var(--vue))" }} />
      <Lettre lettre="C" texte="Le projet" className={`left-4 lg:left-7 ${v < 34 ? "opacity-0" : ""}`} />
      <Lettre lettre="F" texte="Aujourd'hui" className={`right-4 items-end sm:flex-row-reverse lg:right-7 ${v > 66 ? "opacity-0" : ""}`} />
      <input
        type="range" min={0} max={100} value={v} onChange={(e) => setVue(Number(e.target.value))}
        aria-label="Comparer la photo et le projet dessiné" aria-valuetext={`Projet visible à ${v} %`}
        className="glissiere peer absolute inset-0 z-1 size-full"
      />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-(--vue) w-px bg-white peer-focus-visible:[&>span]:outline-3 peer-focus-visible:[&>span]:outline-offset-4 peer-focus-visible:[&>span]:outline-white peer-focus-visible:[&>span]:ring-4 peer-focus-visible:[&>span]:ring-encre">
        <span className="absolute top-1/2 grid size-14 -translate-1/2 place-items-center rounded-full bg-white text-encre shadow-lg">
          <svg viewBox="0 0 24 12" className="w-6 fill-none stroke-current" strokeWidth={1.75}><path d="M6 1 1 6l5 5M18 1l5 5-5 5" /></svg>
        </span>
      </div>
    </div>
  );
}
