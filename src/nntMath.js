/**
 * nntMath.js
 * Pure functions for NNT and related EBM metrics.
 * All inputs are percentages (0–100). All rates internally converted to proportions.
 */

/**
 * @typedef {Object} NNTResult
 * @property {number} nnt    - Number Needed to Treat (ceiling of 1/ARR)
 * @property {number} arr    - Absolute Risk Reduction (as proportion, e.g. 0.10 = 10%)
 * @property {number} rrr    - Relative Risk Reduction (as proportion)
 * @property {number} rr     - Relative Risk (EER / CER)
 * @property {number} arrPct - ARR as percentage (display-ready)
 * @property {number} rrrPct - RRR as percentage (display-ready)
 */

/**
 * Calculate all NNT-related metrics from control and experimental event rates.
 *
 * @param {number} cerPct - Control Event Rate in percent (0–100)
 * @param {number} eerPct - Experimental (Treatment) Event Rate in percent (0–100)
 * @returns {NNTResult}
 * @throws {Error} if inputs are invalid or treatment rate >= control rate
 */
export function calcNNT(cerPct, eerPct) {
  if (isNaN(cerPct) || isNaN(eerPct)) throw new Error('Inputs must be numbers.')
  if (cerPct < 0 || cerPct > 100 || eerPct < 0 || eerPct > 100) {
    throw new Error('Event rates must be between 0 and 100.')
  }
  if (eerPct >= cerPct) {
    throw new Error('Treatment event rate must be lower than control event rate.')
  }
  if (cerPct === 0) throw new Error('Control event rate cannot be zero.')

  const cer = cerPct / 100
  const eer = eerPct / 100
  const arr = cer - eer
  const rrr = arr / cer
  const rr = eer / cer
  const nnt = Math.ceil(1 / arr)

  return {
    nnt,
    arr,
    rrr,
    rr,
    arrPct: parseFloat((arr * 100).toFixed(1)),
    rrrPct: parseFloat((rrr * 100).toFixed(1)),
  }
}

/**
 * Build the icon array dataset for visualisation.
 * Returns an array of objects describing each icon's category.
 *
 * Categories:
 *  - 'event-prevented'  : had event in control group, prevented by treatment (blue)
 *  - 'event-treatment'  : had event despite treatment (orange)
 *  - 'no-event'         : no event in either group (gray)
 *
 * @param {number} cerPct  - Control Event Rate (%)
 * @param {number} eerPct  - Treatment Event Rate (%)
 * @param {number} total   - Total icons to render (100 or 1000)
 * @returns {{ category: string }[]}
 */
export function buildIconArray(cerPct, eerPct, total) {
  const cerCount = Math.round((cerPct / 100) * total)
  const eerCount = Math.round((eerPct / 100) * total)
  const prevented = cerCount - eerCount

  return Array.from({ length: total }, (_, i) => {
    if (i < eerCount) return { category: 'event-treatment' }
    if (i < cerCount) return { category: 'event-prevented' }
    return { category: 'no-event' }
  })
}
