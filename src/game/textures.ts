import * as THREE from 'three';

/**
 * Generates crisp procedural CanvasTextures (zero external image files / 404s).
 */
export function createRoadTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Matte deep slate track surface
  ctx.fillStyle = '#11192E';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle surface grain lines
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.055)';
  ctx.lineWidth = 1;
  for (let y = 0; y < 512; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }
  for (let x = 0; x < 512; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 512);
    ctx.stroke();
  }

  // Outer glowing curb bands
  ctx.fillStyle = '#2563EB';
  ctx.fillRect(10, 0, 14, 512);
  ctx.fillStyle = '#14B8A6';
  ctx.fillRect(488, 0, 14, 512);

  // Crisp subtle lane chevrons on curb edge
  ctx.fillStyle = 'rgba(255,255,255,0.65)';
  for (let y = 0; y < 512; y += 64) {
    ctx.fillRect(12, y, 10, 26);
    ctx.fillRect(490, y, 10, 26);
  }

  // Dashed lane separators for 3 clear lanes
  ctx.fillStyle = 'rgba(147, 197, 253, 0.72)';
  const div1 = 512 / 3;
  const div2 = (512 / 3) * 2;
  for (let y = 14; y < 512; y += 64) {
    ctx.fillRect(div1 - 3, y, 6, 34);
    ctx.fillRect(div2 - 3, y, 6, 34);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 14);
  tex.anisotropy = Math.max(1, maxAnisotropy);
  return tex;
}

export function createBuildingWindowTexture(
  accentHex: string,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#0F172A';
  ctx.fillRect(0, 0, 256, 512);

  // Architectural floor grid
  const cols = 6;
  const rows = 18;
  const padX = 16;
  const padY = 14;
  const cellW = (256 - padX * 2) / cols;
  const cellH = (512 - padY * 2) / rows;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const hash = Math.sin(r * 19.3 + c * 7.7) * 0.5 + 0.5;
      if (hash > 0.62) {
        ctx.fillStyle = accentHex;
        ctx.globalAlpha = 0.45 + (hash - 0.62) * 1.1;
      } else if (hash > 0.36) {
        ctx.fillStyle = '#94A3B8';
        ctx.globalAlpha = 0.14;
      } else {
        ctx.fillStyle = '#020617';
        ctx.globalAlpha = 0.5;
      }
      ctx.fillRect(
        padX + c * cellW + 4,
        padY + r * cellH + 4,
        cellW - 8,
        cellH - 10
      );
    }
  }
  ctx.globalAlpha = 1;

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.max(1, maxAnisotropy);
  return tex;
}

export function createHazardTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#F59E0B';
  ctx.fillRect(0, 0, 256, 64);

  ctx.fillStyle = '#111827';
  for (let x = -64; x < 320; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + 22, 0);
    ctx.lineTo(x + 52, 64);
    ctx.lineTo(x + 30, 64);
    ctx.closePath();
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.anisotropy = Math.max(1, maxAnisotropy);
  return tex;
}

export function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createRadialGradient(64, 64, 8, 64, 64, 60);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.58)');
  grad.addColorStop(0.55, 'rgba(0, 0, 0, 0.25)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
