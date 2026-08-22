// Portrait crop maths, shared by the header, the full portrait, and the framing
// dialog. Pure on purpose — see the self-check at the bottom.

export const clamp = (n, min, max) => Math.min(max, Math.max(min, n));

export function framingStyle(f) {
  return {
    objectFit: "cover",
    objectPosition: `${f?.x ?? 50}% ${f?.y ?? 50}%`,
    transform: `scale(${f?.zoom ?? 1})`,
  };
}

// Dragging moves the image, so the visible window moves the opposite way —
// hence the subtraction. Dividing by zoom keeps the drag feeling 1:1 with the
// cursor as you zoom in.
export function panFraming(start, dxPx, dyPx, box) {
  const dx = (dxPx / box.width) * 100;
  const dy = (dyPx / box.height) * 100;
  return {
    x: clamp(start.x - dx / start.zoom, 0, 100),
    y: clamp(start.y - dy / start.zoom, 0, 100),
  };
}

// Self-check lives in framing.check.js — keep this module browser-only, or a
// node import pulls top-level await into the bundle and the build fails.
