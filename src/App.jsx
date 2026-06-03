/**
 * App.jsx
 * NNT / ARR / RRR Calculator
 * A visual evidence-based medicine tool for clinicians, researchers, and students.
 */

import React, { useState, useMemo } from 'react'
import MetricCard from './components/MetricCard'
import IconArray from './components/IconArray'
import { calcNNT } from './nntMath'

// Icon array display modes
const MODES = [
  { label: '100 persons', value: 100 },
  { label: '1,000 dots', value: 1000 },
]

export default function App() {
  const [cer, setCer] = useState('20')   // Control Event Rate (%)
  const [eer, setEer] = useState('10')   // Treatment Event Rate (%)
  const [arrayMode, setArrayMode] = useState(100)

  // Parse and validate inputs
  const cerNum = parseFloat(cer)
  const eerNum = parseFloat(eer)

  // Attempt calculation; capture any validation error
  const { result, error } = useMemo(() => {
    try {
      return { result: calcNNT(cerNum, eerNum), error: null }
    } catch (e) {
      return { result: null, error: e.message }
    }
  }, [cerNum, eerNum])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-5">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-2xl font-semibold text-gray-900 tracking-tight">
            NNT Calculator
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Number Needed to Treat · Absolute & Relative Risk Reduction · Visual icon array
          </p>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-8 space-y-8">

        {/* Input section */}
        <section aria-labelledby="inputs-heading">
          <h2 id="inputs-heading" className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">
            Event rates
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <RateInput
              label="Control group event rate"
              sublabel="% of patients with the outcome — no treatment"
              value={cer}
              onChange={setCer}
              id="cer"
            />
            <RateInput
              label="Treatment group event rate"
              sublabel="% of patients with the outcome — with treatment"
              value={eer}
              onChange={setEer}
              id="eer"
            />
          </div>

          {/* Validation error */}
          {error && (
            <p role="alert" className="mt-3 text-sm text-red-600">
              {error}
            </p>
          )}
        </section>

        {/* Metrics section */}
        {result && (
          <>
            <section aria-labelledby="metrics-heading">
              <h2 id="metrics-heading" className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">
                Results
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <MetricCard
                  label="NNT"
                  value={result.nnt}
                  unit="patients to treat"
                  tooltip="Number Needed to Treat: how many patients must receive the intervention to prevent 1 additional outcome event."
                />
                <MetricCard
                  label="ARR"
                  value={`${result.arrPct}%`}
                  unit="absolute risk reduction"
                  tooltip="Absolute Risk Reduction: the absolute difference in event rates between the control and treatment groups."
                />
                <MetricCard
                  label="RRR"
                  value={`${result.rrrPct}%`}
                  unit="relative risk reduction"
                  tooltip="Relative Risk Reduction: the proportion of the baseline risk that is removed by treatment."
                />
                <MetricCard
                  label="RR"
                  value={result.rr.toFixed(2)}
                  unit="relative risk"
                  tooltip="Relative Risk: the ratio of the event rate in the treatment group to the event rate in the control group."
                />
              </div>
            </section>

            {/* Plain-English interpretation */}
            <section aria-labelledby="interp-heading" className="bg-blue-50 border-l-2 border-blue-400 rounded-r-xl px-5 py-4">
              <h2 id="interp-heading" className="sr-only">Clinical interpretation</h2>
              <p className="text-sm text-blue-800 leading-relaxed">
                You need to treat{' '}
                <strong>{result.nnt} patients</strong> with this intervention to prevent{' '}
                <strong>1 additional event</strong>. The absolute risk falls by{' '}
                {result.arrPct} percentage points (from {cerNum}% to {eerNum}%), a relative
                reduction of {result.rrrPct}%.
              </p>
            </section>

            {/* Icon array section */}
            <section aria-labelledby="array-heading">
              <div className="flex items-center justify-between mb-4">
                <h2 id="array-heading" className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Frequency icon array
                </h2>
                {/* Toggle */}
                <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
                  {MODES.map((m) => (
                    <button
                      key={m.value}
                      onClick={() => setArrayMode(m.value)}
                      className={`text-xs px-3 py-1.5 rounded-md transition-all ${
                        arrayMode === m.value
                          ? 'bg-white text-gray-900 shadow-sm font-medium'
                          : 'text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
                <IconArray cerPct={cerNum} eerPct={eerNum} total={arrayMode} />
              </div>
            </section>
          </>
        )}

        {/* About section */}
        <section className="border-t border-gray-200 pt-6 text-xs text-gray-400 space-y-1">
          <p>
            <strong className="text-gray-500">NNT</strong> = ⌈1 / ARR⌉ &nbsp;·&nbsp;
            <strong className="text-gray-500">ARR</strong> = CER − EER &nbsp;·&nbsp;
            <strong className="text-gray-500">RRR</strong> = ARR / CER &nbsp;·&nbsp;
            <strong className="text-gray-500">RR</strong> = EER / CER
          </p>
          <p>CER = Control Event Rate &nbsp;·&nbsp; EER = Experimental (Treatment) Event Rate</p>
          <p className="pt-1">
            For educational and clinical decision-support use. Not a substitute for clinical judgement.
          </p>
        </section>
      </main>
    </div>
  )
}

/**
 * RateInput — labeled numeric input for an event rate.
 */
function RateInput({ label, sublabel, value, onChange, id }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <div className="flex items-baseline gap-2">
        <input
          id={id}
          type="number"
          min="0"
          max="100"
          step="0.1"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full text-2xl font-semibold text-gray-900 bg-transparent border-none outline-none focus:ring-0 p-0"
          aria-describedby={`${id}-hint`}
        />
        <span className="text-lg text-gray-400">%</span>
      </div>
      <p id={`${id}-hint`} className="text-xs text-gray-400 mt-1">{sublabel}</p>
    </div>
  )
}
