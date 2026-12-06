import { PlantStage } from '../types';

interface PlantSVGProps {
  plantId: string;
  stage: PlantStage;
  color: string;
  accentColor: string;
  size?: number;
  animate?: boolean;
}

export default function PlantSVG({ plantId, stage, color, accentColor, size = 80, animate = true }: PlantSVGProps) {
  const animClass = animate ? 'plant-sway' : '';

  if (stage === 'empty') {
    return (
      <svg width={size} height={size} viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="40" cy="65" rx="28" ry="8" fill="#8B6914" opacity="0.5" />
        <ellipse cx="40" cy="62" rx="22" ry="6" fill="#6b4f10" opacity="0.3" />
      </svg>
    );
  }

  if (stage === 'seed') {
    return (
      <svg width={size} height={size} viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" className={animate ? 'animate-bounce-gentle' : ''}>
        <ellipse cx="40" cy="65" rx="28" ry="8" fill="#8B6914" opacity="0.5" />
        <ellipse cx="40" cy="58" rx="10" ry="12" fill="#c8a060" />
        <ellipse cx="40" cy="55" rx="7" ry="9" fill="#d4aa70" />
        <line x1="40" y1="52" x2="40" y2="45" stroke="#5a9e5a" strokeWidth="2" />
        <path d="M40 48 Q46 44 50 46" stroke="#5a9e5a" strokeWidth="1.5" fill="none" />
      </svg>
    );
  }

  if (stage === 'sprout') {
    return (
      <svg width={size} height={size} viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" className={animClass}>
        <ellipse cx="40" cy="68" rx="28" ry="6" fill="#8B6914" opacity="0.4" />
        <line x1="40" y1="65" x2="40" y2="40" stroke="#3d843d" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="30" cy="48" rx="10" ry="6" fill="#5a9e5a" transform="rotate(-30 30 48)" />
        <ellipse cx="50" cy="48" rx="10" ry="6" fill="#5a9e5a" transform="rotate(30 50 48)" />
        <ellipse cx="40" cy="40" rx="8" ry="5" fill="#6ab04c" />
      </svg>
    );
  }

  // Growing and mature stages vary by plant
  return renderGrownPlant(plantId, stage, color, accentColor, size, animClass);
}

function renderGrownPlant(
  plantId: string,
  stage: PlantStage,
  color: string,
  accentColor: string,
  size: number,
  animClass: string
) {
  const isMature = stage === 'mature';
  const scale = isMature ? 1 : 0.75;

  switch (plantId) {
    case 'sunflower':
      return <SunflowerSVG color={color} accentColor={accentColor} size={size} mature={isMature} animClass={animClass} />;
    case 'daisy':
      return <DaisySVG color={color} accentColor={accentColor} size={size} mature={isMature} animClass={animClass} />;
    case 'tulip':
      return <TulipSVG color={color} accentColor={accentColor} size={size} mature={isMature} animClass={animClass} />;
    case 'rose':
      return <RoseSVG color={color} accentColor={accentColor} size={size} mature={isMature} animClass={animClass} />;
    case 'lavender':
      return <LavenderSVG color={color} accentColor={accentColor} size={size} mature={isMature} animClass={animClass} />;
    case 'wildflower':
      return <WildflowerSVG color={color} accentColor={accentColor} size={size} mature={isMature} animClass={animClass} />;
    case 'small_tree':
      return <TreeSVG color={color} accentColor={accentColor} size={size} mature={isMature} animClass={animClass} />;
    default:
      return <GenericPlantSVG color={color} size={size} mature={isMature} animClass={animClass} />;
  }
}

// Individual plant SVGs

function SunflowerSVG({ color, accentColor, size, mature, animClass }: PlantProps) {
  const h = mature ? 55 : 42;
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" className={animClass}>
      <ellipse cx="40" cy="72" rx="26" ry="6" fill="#8B6914" opacity="0.4" />
      {/* Stem */}
      <line x1="40" y1="68" x2="40" y2={h} stroke="#3d843d" strokeWidth="3" strokeLinecap="round" />
      {mature && <>
        <ellipse cx="30" cy="52" rx="10" ry="5" fill="#5a9e5a" transform="rotate(-25 30 52)" />
        <ellipse cx="50" cy="55" rx="10" ry="5" fill="#5a9e5a" transform="rotate(20 50 55)" />
      </>}
      {/* Petals */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
        <ellipse
          key={i}
          cx={40 + 14 * Math.cos((angle * Math.PI) / 180)}
          cy={h + 14 * Math.sin((angle * Math.PI) / 180)}
          rx="6"
          ry="4"
          fill={color}
          transform={`rotate(${angle} ${40 + 14 * Math.cos((angle * Math.PI) / 180)} ${h + 14 * Math.sin((angle * Math.PI) / 180)})`}
        />
      ))}
      {/* Centre */}
      <circle cx="40" cy={h} r="10" fill={accentColor} />
      <circle cx="40" cy={h} r="7" fill="#8B4513" />
      {mature && <>
        <circle cx="37" cy={h - 2} r="1.5" fill={accentColor} opacity="0.6" />
        <circle cx="41" cy={h + 1} r="1.5" fill={accentColor} opacity="0.6" />
        <circle cx="39" cy={h + 3} r="1.5" fill={accentColor} opacity="0.6" />
      </>}
    </svg>
  );
}

function DaisySVG({ color, accentColor, size, mature, animClass }: PlantProps) {
  const h = mature ? 45 : 50;
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" className={animClass}>
      <ellipse cx="40" cy="72" rx="22" ry="5" fill="#8B6914" opacity="0.4" />
      <line x1="40" y1="68" x2="40" y2={h} stroke="#3d843d" strokeWidth="2.5" strokeLinecap="round" />
      {mature && <>
        <ellipse cx="31" cy="56" rx="9" ry="4" fill="#5a9e5a" transform="rotate(-30 31 56)" />
        <ellipse cx="49" cy="58" rx="9" ry="4" fill="#5a9e5a" transform="rotate(25 49 58)" />
      </>}
      {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((angle, i) => (
        <ellipse
          key={i}
          cx={40 + 11 * Math.cos((angle * Math.PI) / 180)}
          cy={h + 11 * Math.sin((angle * Math.PI) / 180)}
          rx="5"
          ry="3"
          fill={color}
          stroke="#e8e8e8"
          strokeWidth="0.5"
          transform={`rotate(${angle} ${40 + 11 * Math.cos((angle * Math.PI) / 180)} ${h + 11 * Math.sin((angle * Math.PI) / 180)})`}
        />
      ))}
      <circle cx="40" cy={h} r="7" fill={accentColor} />
    </svg>
  );
}

function TulipSVG({ color, accentColor, size, mature, animClass }: PlantProps) {
  const h = mature ? 30 : 42;
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" className={animClass}>
      <ellipse cx="40" cy="72" rx="22" ry="5" fill="#8B6914" opacity="0.4" />
      <line x1="40" y1="68" x2="40" y2={h + 20} stroke="#3d843d" strokeWidth="3" strokeLinecap="round" />
      {mature && <>
        <path d="M40 55 Q28 50 25 58 Q32 60 40 55Z" fill="#5a9e5a" />
        <path d="M40 55 Q52 50 55 58 Q48 60 40 55Z" fill="#5a9e5a" />
      </>}
      {/* Tulip shape */}
      <path d={`M40 ${h + 20} C30 ${h + 15} 26 ${h + 5} 28 ${h} C30 ${h - 8} 36 ${h - 12} 40 ${h - 10} C44 ${h - 12} 50 ${h - 8} 52 ${h} C54 ${h + 5} 50 ${h + 15} 40 ${h + 20}Z`}
        fill={color} />
      <path d={`M40 ${h - 10} C40 ${h - 10} 36 ${h + 5} 40 ${h + 20}`} stroke={accentColor} strokeWidth="1.5" fill="none" opacity="0.5" />
    </svg>
  );
}

function RoseSVG({ color, accentColor, size, mature, animClass }: PlantProps) {
  const baseY = mature ? 30 : 42;
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" className={animClass}>
      <ellipse cx="40" cy="72" rx="22" ry="5" fill="#8B6914" opacity="0.4" />
      <line x1="40" y1="68" x2="40" y2={baseY + 20} stroke="#3d843d" strokeWidth="3" strokeLinecap="round" />
      {/* Thorns */}
      {mature && <>
        <path d={`M40 55 L34 50 L38 58`} fill="#2d6b2d" />
        <path d={`M40 48 L46 43 L42 51`} fill="#2d6b2d" />
        {/* Leaves */}
        <ellipse cx="30" cy="55" rx="10" ry="5" fill="#5a9e5a" transform="rotate(-35 30 55)" />
        <ellipse cx="50" cy="50" rx="10" ry="5" fill="#5a9e5a" transform="rotate(30 50 50)" />
      </>}
      {/* Rose petals layered */}
      <circle cx="40" cy={baseY} r="13" fill={accentColor} opacity="0.7" />
      <ellipse cx="33" cy={baseY - 3} rx="8" ry="6" fill={color} opacity="0.9" />
      <ellipse cx="47" cy={baseY - 3} rx="8" ry="6" fill={color} opacity="0.9" />
      <ellipse cx="40" cy={baseY + 5} rx="9" ry="6" fill={color} opacity="0.9" />
      <ellipse cx="40" cy={baseY - 7} rx="8" ry="5" fill={color} />
      <circle cx="40" cy={baseY} r="5" fill={accentColor} />
    </svg>
  );
}

function LavenderSVG({ color, accentColor, size, mature, animClass }: PlantProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" className={animClass}>
      <ellipse cx="40" cy="72" rx="22" ry="5" fill="#8B6914" opacity="0.4" />
      {/* Multiple stems */}
      {[-12, -5, 0, 5, 12].map((offset, i) => {
        const stemH = mature ? 25 + (i % 2 === 0 ? 0 : 5) : 35 + (i % 2 === 0 ? 0 : 5);
        return (
          <g key={i}>
            <line x1={40 + offset} y1="68" x2={40 + offset * 0.5} y2={stemH + 20} stroke="#3d843d" strokeWidth="2" strokeLinecap="round" />
            {/* Florets */}
            {[0, 4, 8, 12, 16].map((dy, j) => (
              <ellipse key={j} cx={40 + offset * 0.5} cy={stemH + 15 - dy} rx="3" ry="2" fill={j < 2 ? color : accentColor} />
            ))}
          </g>
        );
      })}
    </svg>
  );
}

function WildflowerSVG({ color, accentColor, size, mature, animClass }: PlantProps) {
  const flowers = mature
    ? [{ x: 40, y: 32, r: 8 }, { x: 28, y: 42, r: 6 }, { x: 52, y: 40, r: 7 }]
    : [{ x: 40, y: 40, r: 7 }];

  return (
    <svg width={size} height={size} viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" className={animClass}>
      <ellipse cx="40" cy="72" rx="22" ry="5" fill="#8B6914" opacity="0.4" />
      {/* Stems */}
      {flowers.map((f, i) => (
        <line key={i} x1="40" y1="68" x2={f.x} y2={f.y + 10} stroke="#3d843d" strokeWidth="2" strokeLinecap="round" />
      ))}
      {mature && <>
        <ellipse cx="30" cy="52" rx="9" ry="4" fill="#4a9e4a" transform="rotate(-30 30 52)" />
        <ellipse cx="50" cy="55" rx="9" ry="4" fill="#4a9e4a" transform="rotate(25 50 55)" />
      </>}
      {flowers.map((f, i) => {
        const cols = ['#ff7f7f', '#ffd700', '#ff9eb5', '#a46bff'];
        const c = cols[i % cols.length];
        return (
          <g key={i}>
            {[0, 60, 120, 180, 240, 300].map((angle, j) => (
              <ellipse
                key={j}
                cx={f.x + f.r * Math.cos((angle * Math.PI) / 180)}
                cy={f.y + f.r * Math.sin((angle * Math.PI) / 180)}
                rx={f.r * 0.5}
                ry={f.r * 0.3}
                fill={c}
                transform={`rotate(${angle} ${f.x + f.r * Math.cos((angle * Math.PI) / 180)} ${f.y + f.r * Math.sin((angle * Math.PI) / 180)})`}
              />
            ))}
            <circle cx={f.x} cy={f.y} r={f.r * 0.4} fill={accentColor} />
          </g>
        );
      })}
    </svg>
  );
}

function TreeSVG({ color, accentColor, size, mature, animClass }: PlantProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" className={animClass}>
      <ellipse cx="40" cy="73" rx="18" ry="5" fill="#8B6914" opacity="0.4" />
      {/* Trunk */}
      <rect x="36" y={mature ? 50 : 55} width="8" height={mature ? 20 : 15} rx="3" fill={accentColor} />
      {/* Canopy layers */}
      {mature ? (
        <>
          <ellipse cx="40" cy="52" rx="22" ry="14" fill={color} opacity="0.8" />
          <ellipse cx="40" cy="43" rx="18" ry="12" fill="#228B22" opacity="0.9" />
          <ellipse cx="40" cy="35" rx="13" ry="10" fill="#2d9e2d" />
          {/* Fruit/flowers */}
          {[{x:30,y:38},{x:50,y:40},{x:38,y:48},{x:45,y:35}].map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r="3" fill="#ff6b6b" opacity="0.8" />
          ))}
        </>
      ) : (
        <>
          <ellipse cx="40" cy="50" rx="16" ry="10" fill={color} opacity="0.8" />
          <ellipse cx="40" cy="43" rx="12" ry="9" fill="#228B22" />
        </>
      )}
    </svg>
  );
}

function GenericPlantSVG({ color, size, mature, animClass }: { color: string; size: number; mature: boolean; animClass: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" className={animClass}>
      <ellipse cx="40" cy="72" rx="22" ry="5" fill="#8B6914" opacity="0.4" />
      <line x1="40" y1="68" x2="40" y2={mature ? 35 : 45} stroke="#3d843d" strokeWidth="3" strokeLinecap="round" />
      <circle cx="40" cy={mature ? 30 : 40} r={mature ? 14 : 10} fill={color} />
    </svg>
  );
}

interface PlantProps {
  color: string;
  accentColor: string;
  size: number;
  mature: boolean;
  animClass: string;
}
