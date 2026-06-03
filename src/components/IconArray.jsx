/**
 * IconArray.jsx
 * Renders a frequency icon array visualising NNT / ARR.
 *
 * Color coding:
 *  - Blue  (#185FA5): event in control group, PREVENTED by treatment
 *  - Orange (#D85A30): event that occurred DESPITE treatment
 *  - Gray  (#D1D5DB): no event
 */

import React from 'react'
import { buildIconArray } from '../nntMath'

const COLOR_MAP = {
  'event-prevented': '#185FA5',
  'event-treatment': '#D85A30',
  'no-event': '#D1D5DB',
}

const LABEL_MAP = {
  'event-prevented': 'Event in control group — prevented by treatment',
  'event-treatment': 'Event despite treatment',
  'no-event': 'No event',
}

/**
 * @param {Object} props
 * @param {number} props.cerPct   - Control Event Rate (%)
 * @param {number} props.eerPct   - Treatment Event Rate (%)
 * @param {number} props.total    - 100 or 1000
 */
export default function IconArray({ cerPct, eerPct, total }) {
  const icons = buildIconArray(cerPct, eerPct, total)
  const is100 = total === 100

  // Dimensions: 100-mode uses larger squares; 1000-mode uses small dots
  const dotSize = is100 ? 24 : 10
  const radius = is100 ? 4 : 50 // borderRadius in %
  const gap = is100 ? 4 : 3

  return (
    <div>
      {/* Legend */}
      <div className="flex flex-wrap gap-4 mb-3 text-xs text-gray-500">
        {Object.entries(LABEL_MAP).map(([cat, label]) => (
          <span key={cat} className="flex items-center gap-1.5">
            <span
              style={{
                display: 'inline-block',
                width: 12,
                height: 12,
                borderRadius: '50%',
                background: COLOR_MAP[cat],
                flexShrink: 0,
              }}
            />
            {label}
          </span>
        ))}
      </div>

      {/* Icon grid */}
      <div
        role="img"
        aria-label={`Icon array of ${total} ${is100 ? 'people' : 'dots'} showing NNT visualisation`}
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: `${gap}px`,
        }}
      >
        {icons.map((icon, i) => (
          <div
            key={i}
            title={LABEL_MAP[icon.category]}
            style={{
              width: dotSize,
              height: dotSize,
              borderRadius: is100 ? radius : '50%',
              background: COLOR_MAP[icon.category],
              flexShrink: 0,
              transition: 'background 0.2s',
            }}
          />
        ))}
      </div>

      {/* Count summary below array */}
      <div className="mt-3 text-xs text-gray-400">
        {Math.round((cerPct / 100) * total - (eerPct / 100) * total)} of {total}{' '}
        {is100 ? 'patients' : 'dots'} represent events prevented by treatment
      </div>
    </div>
  )
}
