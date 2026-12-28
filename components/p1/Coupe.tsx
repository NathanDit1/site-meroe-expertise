/** Maison ou immeuble dessinés en coupe, avec le code des plans de rénovation.
 *  Les deux dessins ont la même échelle (62 px par étage) et le même sol à
 *  y=300 : posés côte à côte, ils forment une rue. */
export type Phase = "avant" | "travaux" | "apres";

const SOL = 300;
const ETAGE = 62;

function Murs({ x, largeur, etages, phase }: { x: number; largeur: number; etages: number; phase: Phase }) {
  const EP = 10;
  const droite = x + largeur - EP;
  const neuf = phase !== "avant";
  return (
    <>
      {Array.from({ length: etages }, (_, i) => {
        const bas = SOL - i * ETAGE;
        const haut = bas - ETAGE;
        const fenetre = { y: bas - 49, h: 28 };
        return (
          <g key={i}>
            <rect className="fill-encre" x={x} y={haut} width={largeur} height={7} />
            {[x, droite].map((mur) => {
              const isolant = mur === x ? x - EP : x + largeur;
              return (
                <g key={mur}>
                  <rect className="fill-encre" x={mur} y={haut} width={EP} height={fenetre.y - haut} />
                  <rect className="fill-encre" x={mur} y={fenetre.y + fenetre.h} width={EP} height={bas - fenetre.y - fenetre.h} />
                  <line className="stroke-encre" x1={mur + 5} x2={mur + 5} y1={fenetre.y} y2={fenetre.y + fenetre.h} strokeWidth={1.5} />
                  <g className="transition-opacity duration-300" opacity={neuf ? 1 : 0}>
                    <rect className="fill-accent" x={isolant} y={haut} width={EP} height={fenetre.y - haut} />
                    <rect className="fill-accent" x={isolant} y={fenetre.y + fenetre.h} width={EP} height={bas - fenetre.y - fenetre.h} />
                    <rect className="fill-white stroke-accent" x={mur + 1} y={fenetre.y + 1} width={EP - 2} height={fenetre.h - 2} strokeWidth={2.5} />
                  </g>
                </g>
              );
            })}
          </g>
        );
      })}
    </>
  );
}

function Personne({ x }: { x: number }) {
  return (
    <g className="fill-gris" transform={`translate(${x} ${SOL})`}>
      <circle cx={0} cy={-36} r={3.6} />
      <path d="M-5.5-29c0-2 2-2.8 5.5-2.8s5.5.8 5.5 2.8v13h-2.5l-1 16h-4l-1-16h-3z" />
    </g>
  );
}

function Arbre({ x, r }: { x: number; r: number }) {
  return (
    <g className="fill-none stroke-trait" strokeWidth={2}>
      <path d={`M${x} ${SOL}V${SOL - r * 1.6}M${x} ${SOL - r * 1.2}l${r * 0.4}-${r * 0.5}`} />
      <circle cx={x} cy={SOL - r * 1.9} r={r} />
    </g>
  );
}

function Sol() {
  return (
    <g className="stroke-encre">
      {/* Le sol déborde du cadre : la rue reste continue quelle que soit la largeur. */}
      <line x1={-1000} x2={1520} y1={SOL + 2} y2={SOL + 2} strokeWidth={4} />
      <path
        className="stroke-trait"
        strokeWidth={1.5}
        d={Array.from({ length: 126 }, (_, i) => `M${i * 20 - 986} ${SOL + 8}l-8 10`).join("")}
      />
    </g>
  );
}

function classesAncien(phase: Phase) {
  return `stroke-encre transition-opacity duration-300 ${phase === "travaux" ? "fill-jaune" : "fill-white"}`;
}

function Maison({ phase }: { phase: Phase }) {
  const neuf = phase !== "avant" ? 1 : 0;
  const ancien = phase !== "apres" ? 1 : 0;
  return (
    <>
      <Arbre x={452} r={34} />
      <Personne x={84} />
      <Murs x={150} largeur={190} etages={2} phase={phase} />
      <path className="fill-none stroke-encre" strokeWidth={8} d="M134 187.5 245 104l111 83.5" />
      <path className="fill-none stroke-encre" strokeWidth={1.5} d="M172 300v-9h7v-9h7v-9h7v-9h7v-9h7v-9h7v-7" />
      <g className={classesAncien(phase)} strokeWidth={1.5} opacity={ancien}>
        <path d="M268 268V90h8v178z" />
        <rect x={260} y={266} width={24} height={34} />
        <path d="M265 288h14" />
      </g>
      <g className="stroke-accent transition-opacity duration-300" strokeWidth={2.5} opacity={neuf}>
        <rect className="fill-accent" x={180} y={165} width={130} height={10} stroke="none" />
        <path className="fill-none" d="M228 192v-40M228 140V96m-7 0h14M324 291h54" />
        <rect className="fill-white" x={217} y={140} width={22} height={13} />
        <rect className="fill-white" x={304} y={268} width={20} height={31} />
        <rect className="fill-white" x={378} y={274} width={32} height={25} />
        <circle className="fill-none" cx={394} cy={286.5} r={7.5} />
      </g>
    </>
  );
}

function Immeuble({ phase }: { phase: Phase }) {
  const neuf = phase !== "avant" ? 1 : 0;
  const ancien = phase !== "apres" ? 1 : 0;
  return (
    <>
      <Arbre x={66} r={30} />
      <Personne x={432} />
      <Personne x={448} />
      <path className="fill-white stroke-encre" strokeWidth={6} d="M153 302v35h110v-35" />
      <Murs x={150} largeur={220} etages={4} phase={phase} />
      <path
        className="fill-none stroke-encre"
        strokeWidth={1.5}
        d={[0, 1, 2]
          .map((i) => `M242 ${SOL - i * ETAGE}l36-31M278 ${SOL - 31 - i * ETAGE}l-36-31`)
          .join("")}
      />
      <g className={classesAncien(phase)} strokeWidth={1.5} opacity={ancien}>
        <path d="M172 312V26h8v286z" />
        <rect x={166} y={311} width={30} height={22} />
      </g>
      <g className="stroke-accent transition-opacity duration-300" strokeWidth={2.5} opacity={neuf}>
        <rect className="fill-accent" x={186} y={42} width={184} height={10} stroke="none" />
        <path className="fill-none" d="M312 62V40M312 24v-8m-7 0h14" />
        <rect className="fill-white" x={298} y={24} width={28} height={17} />
        <rect className="fill-white" x={212} y={311} width={24} height={21} />
        <path className="fill-none" d="M236 322h18" />
      </g>
    </>
  );
}

export function Coupe({ type, phase = "travaux", titre, className = "block h-auto w-full" }: { type: "maison" | "immeuble"; phase?: Phase; titre?: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 520 340"
      preserveAspectRatio="xMidYMax meet"
      className={className}
      {...(titre ? { role: "img", "aria-label": titre } : { "aria-hidden": true })}
    >
      <Sol />
      {type === "maison" ? <Maison phase={phase} /> : <Immeuble phase={phase} />}
    </svg>
  );
}
