import { KitConfig, Team } from '../types/game';

function drawMiniShieldPath(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, team: Team) {
  ctx.beginPath();
  if (team.id === 'spfc') {
    ctx.moveTo(x - r * 0.92, y - r * 0.85);
    ctx.lineTo(x + r * 0.92, y - r * 0.85);
    ctx.lineTo(x + r * 0.92, y - r * 0.15);
    ctx.lineTo(x, y + r * 0.98);
    ctx.lineTo(x - r * 0.92, y - r * 0.15);
    ctx.closePath();
    return;
  }
  if (
    team.isNationalTeam ||
    team.crestShape === 'circle' ||
    ['pal', 'cru', 'int', 'rma', 'bay', 'mci', 'bvb'].includes(team.id)
  ) {
    ctx.arc(x, y, r, 0, Math.PI * 2);
    return;
  }
  // Heraldic shield path
  ctx.moveTo(x - r * 0.85, y - r * 0.85);
  ctx.lineTo(x + r * 0.85, y - r * 0.85);
  ctx.lineTo(x + r * 0.85, y + r * 0.08);
  ctx.quadraticCurveTo(x + r * 0.85, y + r * 0.72, x, y + r * 0.96);
  ctx.quadraticCurveTo(x - r * 0.85, y + r * 0.72, x - r * 0.85, y + r * 0.08);
  ctx.closePath();
}

export function drawMiniTeamCrest(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  team: Team
) {
  ctx.save();

  ctx.save();
  drawMiniShieldPath(ctx, x, y, r, team);
  ctx.clip();

  const { primaryColor, secondaryColor, pattern } = team.kit;
  const fc = team.flagCode || team.shortCode;

  if (team.isNationalTeam) {
    switch (fc) {
      case 'BRA':
        ctx.fillStyle = '#009C3B';
        ctx.fillRect(x - r, y - r, r * 2, r * 2);
        ctx.fillStyle = '#FFDF00';
        ctx.beginPath();
        ctx.moveTo(x, y - r * 0.72);
        ctx.lineTo(x + r * 0.82, y);
        ctx.lineTo(x, y + r * 0.72);
        ctx.lineTo(x - r * 0.82, y);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#002776';
        ctx.beginPath();
        ctx.arc(x, y, r * 0.36, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = Math.max(1, r * 0.1);
        ctx.beginPath();
        ctx.moveTo(x - r * 0.32, y - r * 0.05);
        ctx.lineTo(x + r * 0.32, y + r * 0.07);
        ctx.stroke();
        break;
      case 'ARG':
        ctx.fillStyle = '#74ACDF';
        ctx.fillRect(x - r, y - r, r * 2, r * 0.68);
        ctx.fillRect(x - r, y + r * 0.32, r * 2, r * 0.68);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(x - r, y - r * 0.32, r * 2, r * 0.64);
        ctx.fillStyle = '#F6B40E';
        ctx.beginPath();
        ctx.arc(x, y, r * 0.24, 0, Math.PI * 2);
        ctx.fill();
        break;
      case 'FRA':
        ctx.fillStyle = '#002395';
        ctx.fillRect(x - r, y - r, r * 0.68, r * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(x - r * 0.32, y - r, r * 0.64, r * 2);
        ctx.fillStyle = '#ED2939';
        ctx.fillRect(x + r * 0.32, y - r, r * 0.68, r * 2);
        break;
      case 'ITA':
        ctx.fillStyle = '#009246';
        ctx.fillRect(x - r, y - r, r * 0.68, r * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(x - r * 0.32, y - r, r * 0.64, r * 2);
        ctx.fillStyle = '#CE2B37';
        ctx.fillRect(x + r * 0.32, y - r, r * 0.68, r * 2);
        break;
      case 'ESP':
        ctx.fillStyle = '#AA151B';
        ctx.fillRect(x - r, y - r, r * 2, r * 0.52);
        ctx.fillRect(x - r, y + r * 0.48, r * 2, r * 0.52);
        ctx.fillStyle = '#F1BF00';
        ctx.fillRect(x - r, y - r * 0.48, r * 2, r * 0.96);
        ctx.fillStyle = '#AA151B';
        ctx.fillRect(x - r * 0.34, y - r * 0.24, r * 0.34, r * 0.48);
        break;
      case 'GER':
        ctx.fillStyle = '#111111';
        ctx.fillRect(x - r, y - r, r * 2, r * 0.68);
        ctx.fillStyle = '#DD0000';
        ctx.fillRect(x - r, y - r * 0.32, r * 2, r * 0.64);
        ctx.fillStyle = '#FFCE00';
        ctx.fillRect(x - r, y + r * 0.32, r * 2, r * 0.68);
        break;
      case 'ENG':
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(x - r, y - r, r * 2, r * 2);
        ctx.fillStyle = '#CE1124';
        ctx.fillRect(x - r * 0.18, y - r, r * 0.36, r * 2);
        ctx.fillRect(x - r, y - r * 0.18, r * 2, r * 0.36);
        break;
      case 'POR':
        ctx.fillStyle = '#006600';
        ctx.fillRect(x - r, y - r, r * 0.85, r * 2);
        ctx.fillStyle = '#FF0000';
        ctx.fillRect(x - r * 0.15, y - r, r * 1.15, r * 2);
        ctx.fillStyle = '#FFCC00';
        ctx.beginPath();
        ctx.arc(x - r * 0.15, y, r * 0.3, 0, Math.PI * 2);
        ctx.fill();
        break;
      case 'NED':
        ctx.fillStyle = '#AE1C28';
        ctx.fillRect(x - r, y - r, r * 2, r * 0.68);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(x - r, y - r * 0.32, r * 2, r * 0.64);
        ctx.fillStyle = '#21468B';
        ctx.fillRect(x - r, y + r * 0.32, r * 2, r * 0.68);
        break;
      case 'CRO':
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(x - r, y - r, r * 2, r * 2);
        ctx.fillStyle = '#FF0000';
        for (let row = 0; row < 4; row++) {
          for (let col = 0; col < 4; col++) {
            if ((row + col) % 2 === 0) {
              ctx.fillRect(x - r + col * (r * 0.5), y - r + row * (r * 0.5), r * 0.5, r * 0.5);
            }
          }
        }
        break;
      case 'JPN':
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(x - r, y - r, r * 2, r * 2);
        ctx.fillStyle = '#BC002D';
        ctx.beginPath();
        ctx.arc(x, y, r * 0.48, 0, Math.PI * 2);
        ctx.fill();
        break;
      case 'MAR':
        ctx.fillStyle = '#C1272D';
        ctx.fillRect(x - r, y - r, r * 2, r * 2);
        ctx.strokeStyle = '#006233';
        ctx.lineWidth = Math.max(1.4, r * 0.16);
        ctx.beginPath();
        ctx.arc(x, y, r * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        break;
      case 'URU':
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(x - r, y - r, r * 2, r * 2);
        ctx.fillStyle = '#0038A8';
        ctx.fillRect(x - r, y - r * 0.4, r * 2, r * 0.25);
        ctx.fillRect(x - r, y + r * 0.1, r * 2, r * 0.25);
        ctx.fillRect(x - r, y + r * 0.6, r * 2, r * 0.25);
        ctx.fillStyle = '#FCD116';
        ctx.beginPath();
        ctx.arc(x - r * 0.32, y - r * 0.35, r * 0.24, 0, Math.PI * 2);
        ctx.fill();
        break;
      case 'USA':
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(x - r, y - r, r * 2, r * 2);
        ctx.fillStyle = '#B22234';
        ctx.fillRect(x - r, y - r * 0.7, r * 2, r * 0.25);
        ctx.fillRect(x - r, y - r * 0.1, r * 2, r * 0.25);
        ctx.fillRect(x - r, y + r * 0.5, r * 2, r * 0.25);
        ctx.fillStyle = '#3C3B6E';
        ctx.fillRect(x - r, y - r, r, r);
        break;
      case 'MEX':
        ctx.fillStyle = '#006847';
        ctx.fillRect(x - r, y - r, r * 0.68, r * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(x - r * 0.32, y - r, r * 0.64, r * 2);
        ctx.fillStyle = '#CE1126';
        ctx.fillRect(x + r * 0.32, y - r, r * 0.68, r * 2);
        ctx.fillStyle = '#92400E';
        ctx.beginPath();
        ctx.arc(x, y, r * 0.2, 0, Math.PI * 2);
        ctx.fill();
        break;
      case 'KOR':
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(x - r, y - r, r * 2, r * 2);
        ctx.fillStyle = '#CD2E3A';
        ctx.beginPath();
        ctx.arc(x, y - r * 0.1, r * 0.38, Math.PI, 0);
        ctx.fill();
        ctx.fillStyle = '#0047A0';
        ctx.beginPath();
        ctx.arc(x, y + r * 0.1, r * 0.38, 0, Math.PI);
        ctx.fill();
        break;
      default:
        ctx.fillStyle = primaryColor;
        ctx.fillRect(x - r, y - r, r * 2, r * 2);
        ctx.fillStyle = secondaryColor;
        ctx.fillRect(x - r, y + r * 0.15, r * 2, r * 0.85);
        break;
    }
  } else {
    // Clubs bespoke mini crest
    switch (team.id) {
      case 'fla':
        ctx.fillStyle = '#C8102E';
        ctx.fillRect(x - r, y - r, r * 2, r * 2);
        ctx.fillStyle = '#111111';
        ctx.fillRect(x - r, y - r * 0.35, r * 2, r * 0.35);
        ctx.fillRect(x - r, y + r * 0.35, r * 2, r * 0.35);
        ctx.fillRect(x - r, y - r, r * 0.9, r * 0.9);
        break;
      case 'pal':
        ctx.fillStyle = '#006437';
        ctx.fillRect(x - r, y - r, r * 2, r * 2);
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = Math.max(1.5, r * 0.14);
        ctx.beginPath();
        ctx.arc(x, y, r * 0.65, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `900 ${Math.round(r * 0.92)}px "Barlow Condensed", sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('P', x, y + 0.5);
        break;
      case 'flu':
        ctx.fillStyle = '#8B1E2B';
        ctx.fillRect(x - r, y - r, r * 2, r * 2);
        ctx.fillStyle = '#006437';
        ctx.beginPath();
        ctx.moveTo(x - r, y + r);
        ctx.lineTo(x + r, y - r);
        ctx.lineTo(x + r, y + r);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = Math.max(1.5, r * 0.22);
        ctx.beginPath();
        ctx.moveTo(x - r, y + r);
        ctx.lineTo(x + r, y - r);
        ctx.stroke();
        break;
      case 'spfc':
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(x - r, y - r, r * 2, r * 2);
        ctx.fillStyle = '#111111';
        ctx.fillRect(x - r, y - r, r * 2, r * 0.52);
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.moveTo(x - r * 0.72, y - r * 0.35);
        ctx.lineTo(x - r * 0.05, y - r * 0.35);
        ctx.lineTo(x - r * 0.05, y + r * 0.75);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#111111';
        ctx.beginPath();
        ctx.moveTo(x + r * 0.72, y - r * 0.35);
        ctx.lineTo(x + r * 0.05, y - r * 0.35);
        ctx.lineTo(x + r * 0.05, y + r * 0.75);
        ctx.closePath();
        ctx.fill();
        break;
      case 'bot':
        ctx.fillStyle = '#111111';
        ctx.fillRect(x - r, y - r, r * 2, r * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(x - r * 0.5, y + r * 0.05, r * 0.28, r * 0.95);
        ctx.fillRect(x + r * 0.22, y + r * 0.05, r * 0.28, r * 0.95);
        ctx.beginPath();
        ctx.arc(x, y - r * 0.32, r * 0.24, 0, Math.PI * 2);
        ctx.fill();
        break;
      case 'boc':
        ctx.fillStyle = '#0038A8';
        ctx.fillRect(x - r, y - r, r * 2, r * 2);
        ctx.fillStyle = '#FACC15';
        ctx.fillRect(x - r, y - r * 0.25, r * 2, r * 0.5);
        break;
      case 'riv':
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(x - r, y - r, r * 2, r * 2);
        ctx.strokeStyle = '#DC2626';
        ctx.lineWidth = Math.max(2.2, r * 0.38);
        ctx.beginPath();
        ctx.moveTo(x - r, y + r);
        ctx.lineTo(x + r, y - r);
        ctx.stroke();
        break;
      case 'rma':
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(x - r, y - r, r * 2, r * 2);
        ctx.strokeStyle = '#1D4ED8';
        ctx.lineWidth = Math.max(2, r * 0.28);
        ctx.beginPath();
        ctx.moveTo(x - r * 0.75, y + r * 0.75);
        ctx.lineTo(x + r * 0.75, y - r * 0.75);
        ctx.stroke();
        break;
      case 'fcb':
        ctx.fillStyle = '#004D98';
        ctx.fillRect(x - r, y - r, r * 2, r * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(x - r, y - r, r, r * 0.85);
        ctx.fillStyle = '#FACC15';
        ctx.fillRect(x, y - r, r, r * 0.85);
        ctx.fillStyle = '#A50044';
        ctx.fillRect(x - r * 0.5, y, r * 0.35, r);
        ctx.fillRect(x + r * 0.2, y, r * 0.35, r);
        break;
      case 'bay':
        ctx.fillStyle = '#DC052D';
        ctx.fillRect(x - r, y - r, r * 2, r * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(x, y, r * 0.62, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#0066B2';
        ctx.beginPath();
        ctx.moveTo(x, y - r * 0.5);
        ctx.lineTo(x + r * 0.42, y);
        ctx.lineTo(x, y + r * 0.5);
        ctx.lineTo(x - r * 0.42, y);
        ctx.closePath();
        ctx.fill();
        break;
      default:
        ctx.fillStyle = primaryColor;
        ctx.fillRect(x - r, y - r, r * 2, r * 2);
        if (pattern === 'vertical_stripes') {
          ctx.fillStyle = secondaryColor;
          ctx.fillRect(x - r * 0.22, y - r, r * 0.44, r * 2);
        } else if (pattern === 'horizontal_hoops') {
          ctx.fillStyle = secondaryColor;
          ctx.fillRect(x - r, y - r * 0.22, r * 2, r * 0.44);
        } else if (pattern === 'halves') {
          ctx.fillStyle = secondaryColor;
          ctx.fillRect(x, y - r, r, r * 2);
        } else if (pattern === 'sash') {
          ctx.strokeStyle = secondaryColor;
          ctx.lineWidth = Math.max(2, r * 0.34);
          ctx.beginPath();
          ctx.moveTo(x - r, y + r);
          ctx.lineTo(x + r, y - r);
          ctx.stroke();
        } else {
          ctx.strokeStyle = secondaryColor;
          ctx.lineWidth = Math.max(1.5, r * 0.2);
          ctx.beginPath();
          ctx.arc(x, y, r * 0.56, 0, Math.PI * 2);
          ctx.stroke();
        }
        break;
    }
  }

  ctx.restore();

  // Crisp gold/light shield outline around mini crest
  drawMiniShieldPath(ctx, x, y, r, team);
  ctx.strokeStyle = team.isNationalTeam ? '#FACC15' : 'rgba(255,255,255,0.92)';
  ctx.lineWidth = Math.max(1.2, r * 0.13);
  ctx.stroke();

  ctx.restore();
}

function colorBrightness(hex: string): number {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return 128;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000;
}

export function drawPlayerDisc(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  kit: KitConfig,
  label: string,
  options?: {
    isHuman?: boolean;
    isHuman2?: boolean;
    isGoalkeeper?: boolean;
    hasBall?: boolean;
    kickGlow?: number; // 0..1
    kickAngle?: number;
    vx?: number;
    vy?: number;
    animTime?: number;
    playerName?: string;
    showName?: boolean;
    team?: Team;
  }
) {
  ctx.save();
  ctx.imageSmoothingEnabled = true;

  const isGK = Boolean(options?.isGoalkeeper);
  const isHuman1 = Boolean(options?.isHuman);
  const isHuman2 = Boolean(options?.isHuman2);
  const isControlled = isHuman1 || isHuman2;
  const hasBall = Boolean(options?.hasBall);
  const kickGlow = options?.kickGlow ?? 0;
  const kickAngle = options?.kickAngle ?? 0;

  const primary = isGK
    ? colorBrightness(kit.primaryColor) > 175
      ? '#16A34A'
      : '#FACC15'
    : kit.primaryColor;
  const secondary = isGK ? '#18181B' : kit.secondaryColor;
  const textCol = isGK
    ? colorBrightness(primary) > 165
      ? '#09090B'
      : '#FFFFFF'
    : kit.textColor;

  // Soft ground shadow
  ctx.save();
  ctx.fillStyle = 'rgba(0, 0, 0, 0.36)';
  ctx.beginPath();
  ctx.ellipse(x, y + radius * 0.24, radius * 1.02, radius * 0.96, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Possession glow ring when carrying the ball
  if (hasBall) {
    ctx.save();
    ctx.strokeStyle = '#FACC15';
    ctx.lineWidth = Math.max(2.5, radius * 0.16);
    ctx.shadowColor = 'rgba(250, 204, 21, 0.75)';
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.arc(x, y, radius + 4.5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // Controlled player outer ring + aiming chevron
  if (isControlled) {
    const ctrlColor = isHuman2 ? '#FACC15' : '#22D3EE';
    ctx.save();
    ctx.strokeStyle = ctrlColor;
    ctx.lineWidth = Math.max(2.2, radius * 0.13);
    ctx.beginPath();
    ctx.arc(x, y, radius + (hasBall ? 8 : 4.2), 0, Math.PI * 2);
    ctx.stroke();

    // Crisp direction pointer around ring
    const pointerDist = radius + (hasBall ? 11.5 : 7.5);
    const px = x + Math.cos(kickAngle) * pointerDist;
    const py = y + Math.sin(kickAngle) * pointerDist;
    const perpX = -Math.sin(kickAngle);
    const perpY = Math.cos(kickAngle);
    const tip = 4.8;
    const base = 3.5;
    ctx.fillStyle = ctrlColor;
    ctx.beginPath();
    ctx.moveTo(px + Math.cos(kickAngle) * tip, py + Math.sin(kickAngle) * tip);
    ctx.lineTo(px + perpX * base, py + perpY * base);
    ctx.lineTo(px - perpX * base, py - perpY * base);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Kick flash arc
  if (kickGlow > 0.04) {
    ctx.save();
    ctx.strokeStyle = `rgba(255, 255, 255, ${Math.min(1, 0.45 + kickGlow * 0.55)})`;
    ctx.lineWidth = Math.max(2.8, radius * 0.18);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(x, y, radius + 5.5, kickAngle - 0.85, kickAngle + 0.85);
    ctx.stroke();
    ctx.restore();
  }

  // Main circular bolinha body (clipped with kit pattern)
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.clip();

  ctx.fillStyle = primary;
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);

  if (!isGK) {
    if (kit.pattern === 'vertical_stripes') {
      ctx.fillStyle = secondary;
      const w = radius * 0.38;
      ctx.fillRect(x - radius * 0.65, y - radius, w, radius * 2);
      ctx.fillRect(x + radius * 0.27, y - radius, w, radius * 2);
    } else if (kit.pattern === 'horizontal_hoops') {
      ctx.fillStyle = secondary;
      const h = radius * 0.38;
      ctx.fillRect(x - radius, y - radius * 0.62, radius * 2, h);
      ctx.fillRect(x - radius, y + radius * 0.24, radius * 2, h);
    } else if (kit.pattern === 'halves') {
      ctx.fillStyle = secondary;
      ctx.fillRect(x, y - radius, radius, radius * 2);
    } else if (kit.pattern === 'sash') {
      ctx.strokeStyle = secondary;
      ctx.lineWidth = radius * 0.48;
      ctx.beginPath();
      ctx.moveTo(x - radius * 1.15, y + radius * 1.15);
      ctx.lineTo(x + radius * 1.15, y - radius * 1.15);
      ctx.stroke();
    } else if (kit.pattern === 'double_border') {
      ctx.strokeStyle = secondary;
      ctx.lineWidth = radius * 0.24;
      ctx.beginPath();
      ctx.arc(x, y, radius * 0.72, 0, Math.PI * 2);
      ctx.stroke();
    }
  } else {
    // Goalkeeper distinct horizontal band + inner ring
    ctx.fillStyle = secondary;
    ctx.fillRect(x - radius, y - radius * 0.2, radius * 2, radius * 0.4);
  }

  // Spherical 3D glossy highlight & subtle bottom shade
  const gloss = ctx.createRadialGradient(
    x - radius * 0.34,
    y - radius * 0.38,
    radius * 0.08,
    x,
    y,
    radius * 1.05
  );
  gloss.addColorStop(0, 'rgba(255, 255, 255, 0.32)');
  gloss.addColorStop(0.5, 'rgba(255, 255, 255, 0.04)');
  gloss.addColorStop(1, 'rgba(0, 0, 0, 0.28)');
  ctx.fillStyle = gloss;
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);

  ctx.restore();

  // Outer border of the bolinha
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.lineWidth = Math.max(2, radius * 0.13);
  ctx.strokeStyle = isGK ? '#FFFFFF' : kit.borderColor || '#09090B';
  ctx.stroke();

  if (kit.pattern === 'double_border' && !isGK) {
    ctx.beginPath();
    ctx.arc(x, y, Math.max(2, radius - Math.max(2.5, radius * 0.17)), 0, Math.PI * 2);
    ctx.lineWidth = Math.max(1.2, radius * 0.07);
    ctx.strokeStyle = secondary;
    ctx.stroke();
  }

  // Center label (jersey number or player initial)
  const displayLabel = isGK ? 'GL' : label;
  const fontSize = Math.max(10, Math.round(radius * (displayLabel.length >= 2 ? 0.84 : 0.98)));
  ctx.font = `900 ${fontSize}px "Barlow Condensed", "Plus Jakarta Sans", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineWidth = Math.max(2.4, radius * 0.15);
  ctx.strokeStyle = colorBrightness(textCol) > 150 ? 'rgba(9, 9, 11, 0.88)' : 'rgba(255, 255, 255, 0.85)';
  ctx.strokeText(displayLabel, x, y + 1);
  ctx.fillStyle = textCol;
  ctx.fillText(displayLabel, x, y + 1);

  // Captain Crown above bolinha
  let topY = y - radius;
  if (kit.showCrown && isHuman1 && !isGK) {
    const cw = radius * 0.72;
    const ch = radius * 0.42;
    const cy = topY - 4;
    ctx.save();
    ctx.fillStyle = '#FACC15';
    ctx.strokeStyle = '#09090B';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(x - cw, cy);
    ctx.lineTo(x - cw * 1.05, cy - ch);
    ctx.lineTo(x - cw * 0.45, cy - ch * 0.45);
    ctx.lineTo(x, cy - ch * 1.18);
    ctx.lineTo(x + cw * 0.45, cy - ch * 0.45);
    ctx.lineTo(x + cw * 1.05, cy - ch);
    ctx.lineTo(x + cw, cy);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    topY = cy - ch * 1.25;
  }

  // Controlled player indicator triangle (▼)
  if (isControlled) {
    const triColor = isHuman2 ? '#FACC15' : '#22D3EE';
    const triTipY = topY - 5;
    const triW = Math.max(4.5, radius * 0.34);
    const triH = Math.max(4.5, radius * 0.32);
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x - triW, triTipY - triH);
    ctx.lineTo(x + triW, triTipY - triH);
    ctx.lineTo(x, triTipY);
    ctx.closePath();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#09090B';
    ctx.stroke();
    ctx.fillStyle = triColor;
    ctx.fill();
    ctx.restore();
    topY = triTipY - triH - 2;
  }

  // Player name label above bolinha
  if (options?.showName && options.playerName) {
    const nameY = topY - 4;
    ctx.font = `800 11px "Barlow Condensed", "Plus Jakarta Sans", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.92)';
    ctx.strokeText(options.playerName, x, nameY);
    ctx.fillStyle = isHuman1 ? '#67E8F9' : isHuman2 ? '#FDE047' : isGK ? '#FCD34D' : '#F8FAFC';
    ctx.fillText(options.playerName, x, nameY);
  }

  ctx.restore();
}

export function drawSoccerBall(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  spinAngle: number
) {
  ctx.save();
  ctx.imageSmoothingEnabled = true;

  // Ground shadow
  ctx.fillStyle = 'rgba(0, 0, 0, 0.38)';
  ctx.beginPath();
  ctx.ellipse(x + 1.5, y + radius * 0.34, radius * 0.98, radius * 0.82, 0, 0, Math.PI * 2);
  ctx.fill();

  // Clip sphere for white leather & rotating pentagon patches
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.clip();

  const ballGrad = ctx.createRadialGradient(
    x - radius * 0.32,
    y - radius * 0.35,
    radius * 0.1,
    x,
    y,
    radius * 1.05
  );
  ballGrad.addColorStop(0, '#FFFFFF');
  ballGrad.addColorStop(0.65, '#F1F5F9');
  ballGrad.addColorStop(1, '#94A3B8');
  ctx.fillStyle = ballGrad;
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);

  const drawPentagon = (px: number, py: number, pr: number, rot: number) => {
    ctx.fillStyle = '#18181B';
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const a = rot + (i * Math.PI * 2) / 5;
      const vx = px + Math.cos(a) * pr;
      const vy = py + Math.sin(a) * pr;
      if (i === 0) ctx.moveTo(vx, vy);
      else ctx.lineTo(vx, vy);
    }
    ctx.closePath();
    ctx.fill();
  };

  const centerOffsetX = Math.cos(spinAngle) * radius * 0.28;
  const centerOffsetY = Math.sin(spinAngle) * radius * 0.24;
  drawPentagon(x + centerOffsetX, y + centerOffsetY, radius * 0.36, spinAngle);

  for (let i = 0; i < 4; i++) {
    const a = spinAngle + (i * Math.PI) / 2;
    drawPentagon(
      x + Math.cos(a) * radius * 0.86,
      y + Math.sin(a) * radius * 0.86,
      radius * 0.3,
      a
    );
  }

  ctx.restore();

  // Crisp outer ring
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.lineWidth = Math.max(1.8, radius * 0.16);
  ctx.strokeStyle = '#09090B';
  ctx.stroke();

  ctx.restore();
}
