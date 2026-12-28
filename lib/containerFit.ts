// Single source of truth for "how many pallets fit in a container".
//
// Assumption, stated everywhere the figures appear: a 50 mm loading
// clearance is taken off the container's internal length, width and height
// before pallets are placed. Real loads need that slack for forklift
// placement, slightly oversize boards and door clearance; a zero-clearance
// count (e.g. 22 standard pallets in a 40ft with 32 mm to spare) is not
// achievable in practice.

export const LOADING_CLEARANCE_MM = 50

export const CONTAINERS = [
  { label: "20' Standard", lengthMm: 5898, widthMm: 2352, heightMm: 2393, maxPayloadKg: 21770 },
  { label: "40' Standard", lengthMm: 12032, widthMm: 2352, heightMm: 2393, maxPayloadKg: 26680 },
  { label: "40' High Cube", lengthMm: 12032, widthMm: 2352, heightMm: 2698, maxPayloadKg: 26460 },
] as const

export const PALLETS = [
  { label: '1200 x 1000 mm — General Export', lengthMm: 1200, widthMm: 1000 },
  { label: '1200 x 800 mm — Euro Pallet', lengthMm: 1200, widthMm: 800 },
  { label: '1219 x 1016 mm — North American (48" x 40")', lengthMm: 1219, widthMm: 1016 },
  { label: '1100 x 1100 mm — Asia / Pacific', lengthMm: 1100, widthMm: 1100 },
  { label: 'Custom', lengthMm: 0, widthMm: 0 },
] as const

export interface FloorResult {
  count: number
  mainCols: number
  mainRows: number
  rotated: boolean
  gapExtra: number
  gapSide: 'right' | 'bottom' | 'none'
  gapCols: number
  gapRows: number
}

function fillStrip(stripL: number, stripW: number, pL: number, pW: number) {
  const a = Math.floor(stripL / pL) * Math.floor(stripW / pW)
  const b = Math.floor(stripL / pW) * Math.floor(stripW / pL)
  if (a >= b) return { count: a, cols: Math.floor(stripL / pL), rows: Math.floor(stripW / pW) }
  return { count: b, cols: Math.floor(stripL / pW), rows: Math.floor(stripW / pL) }
}

/** Usable floor/height once the loading clearance is removed. */
export function usableDims(c: { lengthMm: number; widthMm: number; heightMm: number }) {
  return {
    lengthMm: c.lengthMm - LOADING_CLEARANCE_MM,
    widthMm: c.widthMm - LOADING_CLEARANCE_MM,
    heightMm: c.heightMm - LOADING_CLEARANCE_MM,
  }
}

/** Best single-layer layout: a main grid in one orientation plus one rotated gap strip. */
export function calcFloorFit(usableL: number, usableW: number, palletL: number, palletW: number): FloorResult {
  let best: FloorResult = { count: 0, mainCols: 0, mainRows: 0, rotated: false, gapExtra: 0, gapSide: 'none', gapCols: 0, gapRows: 0 }
  if (palletL <= 0 || palletW <= 0) return best

  for (const rotated of [false, true]) {
    const pL = rotated ? palletW : palletL
    const pW = rotated ? palletL : palletW
    const cols = Math.floor(usableL / pL)
    const rows = Math.floor(usableW / pW)
    const mainCount = cols * rows

    const rightFill = fillStrip(usableL - cols * pL, usableW, pL, pW)
    const bottomFill = fillStrip(cols * pL, usableW - rows * pW, pL, pW)

    let gapExtra = 0, gapSide: FloorResult['gapSide'] = 'none', gapCols = 0, gapRows = 0
    if (rightFill.count >= bottomFill.count && rightFill.count > 0) {
      gapExtra = rightFill.count; gapSide = 'right'; gapCols = rightFill.cols; gapRows = rightFill.rows
    } else if (bottomFill.count > 0) {
      gapExtra = bottomFill.count; gapSide = 'bottom'; gapCols = bottomFill.cols; gapRows = bottomFill.rows
    }

    const total = mainCount + gapExtra
    if (total > best.count) {
      best = { count: total, mainCols: cols, mainRows: rows, rotated, gapExtra, gapSide, gapCols, gapRows }
    }
  }
  return best
}

/** Pallets per layer for a container, with the loading clearance applied. */
export function palletsPerLayer(
  container: { lengthMm: number; widthMm: number; heightMm: number },
  palletL: number,
  palletW: number,
): FloorResult {
  const u = usableDims(container)
  return calcFloorFit(u.lengthMm, u.widthMm, palletL, palletW)
}

/** Layers that fit vertically (1 when cargo height is unknown). */
export function stackLayers(container: { heightMm: number; lengthMm: number; widthMm: number }, unitHeightMm: number, cargoKnown: boolean): number {
  if (!cargoKnown || unitHeightMm <= 0) return 1
  return Math.max(0, Math.floor(usableDims(container).heightMm / unitHeightMm))
}
