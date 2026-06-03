/**
 * MetricCard.jsx
 * A single summary card displaying one EBM metric.
 */

import React from 'react'

/**
 * @param {Object} props
 * @param {string} props.label      - Short metric name (e.g. "NNT")
 * @param {string} props.value      - Formatted value to display
 * @param {string} props.unit       - Descriptive unit label
 * @param {string} [props.tooltip]  - Optional tooltip on hover
 */
export default function MetricCard({ label, value, unit, tooltip }) {
  return (
    <div
      className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col gap-1 shadow-sm"
      title={tooltip}
    >
      <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
        {label}
      </span>
      <span className="text-3xl font-semibold text-gray-900 leading-tight">
        {value}
      </span>
      <span className="text-xs text-gray-400">{unit}</span>
    </div>
  )
}
