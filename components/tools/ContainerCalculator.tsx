'use client'

import { useState, useMemo, useRef } from 'react'
import Link from 'next/link'
import { CONTAINERS, PALLETS, LOADING_CLEARANCE_MM, palletsPerLayer, stackLayers as calcStackLayers, usableDims } from '@/lib/containerFit'
import { buildQuoteQuery, buildWhatsAppUrl, type CalculatorQuote } from '@/lib/calculatorQuote'
import { trackConversion, CALCULATOR_EVENTS } from '@/lib/analytics'

export function ContainerCalculator() {
  const [containerIdx, setContainerIdx] = useState(0)
  const [palletIdx, setPalletIdx] = useState(0)
  const [customL, setCustomL] = useState('')
  const [customW, setCustomW] = useState('')
  const [palletHeightMm, setPalletHeightMm] = useState('150')
  const [cargoHeightMm, setCargoHeightMm] = useState('')

  // calculator_use fires once per page view, on the first input the visitor
  // changes (the default result alone doesn't count as use).
  const usedRef = useRef(false)
  const markUsed = (changed: string) => {
    if (usedRef.current) return
    usedRef.current = true
    trackConversion(CALCULATOR_EVENTS.use, { calculator: 'container', first_input: changed })
  }

  const container = CONTAINERS[containerIdx]
  const palletPreset = PALLETS[palletIdx]
  const isCustom = palletPreset.label === 'Custom'

  const palletL = isCustom ? (parseInt(customL) || 0) : palletPreset.lengthMm
  const palletW = isCustom ? (parseInt(customW) || 0) : palletPreset.widthMm
  const palletH = parseInt(palletHeightMm) || 150
  const cargoH = parseInt(cargoHeightMm) || 0

  const result = useMemo(() => {
    if (palletL <= 0 || palletW <= 0) return null
    const floor = palletsPerLayer(container, palletL, palletW)
    const stackUnitH = palletH + cargoH
    const stackLayers = calcStackLayers(container, stackUnitH, cargoH > 0)
    const totalPallets = floor.count * stackLayers
    const pL = floor.rotated ? palletW : palletL
    const pW = floor.rotated ? palletL : palletW

    return { ...floor, stackLayers, totalPallets, stackUnitH, pL, pW }
  }, [palletL, palletW, palletH, cargoH, container])

  const quote: CalculatorQuote | null = result && result.totalPallets > 0
    ? {
        containerIdx,
        palletL,
        palletW,
        total: result.totalPallets,
        layers: result.stackLayers,
      }
    : null

  const trackCta = (cta: 'quote_form' | 'whatsapp') => {
    if (!quote) return
    trackConversion(CALCULATOR_EVENTS.ctaClick, {
      calculator: 'container',
      cta,
      container: container.label,
      pallet_size: `${palletL}x${palletW}`,
      pallet_count: quote.total,
    })
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
      {/* Input panel */}
      <div className="space-y-8">
        {/* Container */}
        <fieldset>
          <legend className="font-body text-xs font-semibold tracking-[0.15em] uppercase text-accent mb-4">
            Container type
          </legend>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {CONTAINERS.map((c, i) => (
              <button
                key={c.label}
                type="button"
                onClick={() => { setContainerIdx(i); markUsed('container') }}
                className={`border-2 px-4 py-3 text-left transition-colors duration-150 ${
                  containerIdx === i
                    ? 'border-accent bg-accent/5 text-primary'
                    : 'border-warm-gray text-charcoal/60 hover:border-primary/30'
                }`}
              >
                <span className="font-body text-sm font-semibold block">{c.label}</span>
                <span className="font-body text-xs text-charcoal/50 mt-0.5 block">
                  {(c.lengthMm / 1000).toFixed(1)} x {(c.widthMm / 1000).toFixed(1)} x {(c.heightMm / 1000).toFixed(1)}m
                </span>
              </button>
            ))}
          </div>
        </fieldset>

        {/* Pallet size */}
        <fieldset>
          <legend className="font-body text-xs font-semibold tracking-[0.15em] uppercase text-accent mb-4">
            Pallet size
          </legend>
          <div className="space-y-2">
            {PALLETS.map((p, i) => (
              <label
                key={p.label}
                className={`flex items-center gap-3 border-2 px-4 py-3 cursor-pointer transition-colors duration-150 ${
                  palletIdx === i
                    ? 'border-accent bg-accent/5'
                    : 'border-warm-gray hover:border-primary/30'
                }`}
              >
                <input
                  type="radio"
                  name="pallet"
                  checked={palletIdx === i}
                  onChange={() => { setPalletIdx(i); markUsed('pallet_size') }}
                  className="accent-accent w-4 h-4"
                />
                <span className="font-body text-sm text-primary">{p.label}</span>
              </label>
            ))}
          </div>

          {isCustom && (
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div>
                <label className="font-body text-xs text-charcoal/60 mb-1 block">Length (mm)</label>
                <input
                  type="number"
                  value={customL}
                  onChange={(e) => { setCustomL(e.target.value); markUsed('custom_size') }}
                  placeholder="e.g. 1200"
                  className="w-full border-2 border-warm-gray px-3 py-2.5 font-body text-sm text-primary focus:border-accent focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="font-body text-xs text-charcoal/60 mb-1 block">Width (mm)</label>
                <input
                  type="number"
                  value={customW}
                  onChange={(e) => { setCustomW(e.target.value); markUsed('custom_size') }}
                  placeholder="e.g. 1000"
                  className="w-full border-2 border-warm-gray px-3 py-2.5 font-body text-sm text-primary focus:border-accent focus:outline-none transition-colors"
                />
              </div>
            </div>
          )}
        </fieldset>

        {/* Stacking */}
        <fieldset>
          <legend className="font-body text-xs font-semibold tracking-[0.15em] uppercase text-accent mb-4">
            Stacking (optional)
          </legend>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="font-body text-xs text-charcoal/60 mb-1 block">Pallet height (mm)</label>
              <input
                type="number"
                value={palletHeightMm}
                onChange={(e) => { setPalletHeightMm(e.target.value); markUsed('pallet_height') }}
                placeholder="150"
                className="w-full border-2 border-warm-gray px-3 py-2.5 font-body text-sm text-primary focus:border-accent focus:outline-none transition-colors"
              />
            </div>
            <div>
              <label className="font-body text-xs text-charcoal/60 mb-1 block">Cargo height (mm)</label>
              <input
                type="number"
                value={cargoHeightMm}
                onChange={(e) => { setCargoHeightMm(e.target.value); markUsed('cargo_height') }}
                placeholder="e.g. 1200"
                className="w-full border-2 border-warm-gray px-3 py-2.5 font-body text-sm text-primary focus:border-accent focus:outline-none transition-colors"
              />
            </div>
          </div>
          <p className="font-body text-xs text-charcoal/40 mt-2">
            Enter cargo height to calculate how many layers can be stacked vertically.
          </p>
        </fieldset>
      </div>

      {/* Results panel */}
      <div>
        {result && result.count > 0 ? (
          <div className="sticky top-24 space-y-6">
            {/* Main result */}
            <div className="bg-primary p-8">
              <p className="font-body text-xs font-semibold tracking-[0.15em] uppercase text-accent mb-2">
                Result
              </p>
              <p className="font-display text-display-xl text-cream">
                {result.totalPallets}
              </p>
              <p className="font-body text-sm text-cream/70 mt-1">
                pallets in a {container.label} container
              </p>
              <p className="font-body text-xs text-cream/60 mt-3">
                Allows {LOADING_CLEARANCE_MM} mm loading clearance on length, width and height.
              </p>
            </div>

            {/* Breakdown */}
            <div className="border-2 border-warm-gray divide-y-2 divide-warm-gray">
              <div className="px-6 py-4 flex justify-between items-center">
                <span className="font-body text-sm text-charcoal/60">Floor layout</span>
                <span className="font-body text-sm font-semibold text-primary">
                  {result.mainCols} x {result.mainRows}{result.gapExtra > 0 ? ` + ${result.gapExtra}` : ''} = {result.count} per layer
                </span>
              </div>
              <div className="px-6 py-4 flex justify-between items-center">
                <span className="font-body text-sm text-charcoal/60">Stackable layers</span>
                <span className="font-body text-sm font-semibold text-primary">
                  {result.stackLayers} {result.stackLayers === 1 ? 'layer' : 'layers'}
                </span>
              </div>
              <div className="px-6 py-4 flex justify-between items-center">
                <span className="font-body text-sm text-charcoal/60">Pallet orientation</span>
                <span className="font-body text-sm font-semibold text-primary">
                  {result.rotated ? 'Rotated 90°' : 'Standard'}
                </span>
              </div>
              <div className="px-6 py-4 flex justify-between items-center">
                <span className="font-body text-sm text-charcoal/60">Pallet dimensions</span>
                <span className="font-body text-sm font-semibold text-primary">
                  {palletL} x {palletW} mm
                </span>
              </div>
              {cargoH > 0 && (
                <div className="px-6 py-4 flex justify-between items-center">
                  <span className="font-body text-sm text-charcoal/60">Stack unit height</span>
                  <span className="font-body text-sm font-semibold text-primary">
                    {result.stackUnitH} mm (pallet + cargo)
                  </span>
                </div>
              )}
            </div>

            {/* Floor plan visual */}
            <div className="border-2 border-warm-gray p-6">
              <p className="font-body text-xs font-semibold tracking-[0.12em] uppercase text-charcoal/50 mb-4">
                Floor plan (top view)
              </p>
              <div className="flex justify-center">
                <FloorPlanSvg
                  containerL={usableDims(container).lengthMm}
                  containerW={usableDims(container).widthMm}
                  palletL={result.pL}
                  palletW={result.pW}
                  cols={result.mainCols}
                  rows={result.mainRows}
                  gapCols={result.gapCols}
                  gapRows={result.gapRows}
                  gapSide={result.gapSide}
                />
              </div>
            </div>

            {/* CTA: only when the load actually fits (cargo can be too tall to stack). */}
            {quote && (
            <div className="bg-accent/10 border-2 border-accent/20 p-6">
              <p className="font-body text-sm text-primary font-semibold mb-1">
                Need {result.totalPallets} pallets for this container?
              </p>
              <p className="font-body text-xs text-charcoal/60 mb-4">
                CeyPall makes all standard sizes with ISPM 15 heat treatment and island-wide delivery.
                We&apos;ll include these details in your enquiry.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href={`/contact?${buildQuoteQuery(quote)}#enquiry`}
                  onClick={() => trackCta('quote_form')}
                  className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-light text-charcoal font-body font-semibold text-sm px-5 py-2.5 transition-colors duration-200"
                >
                  Get a quote for these pallets →
                </Link>
                <a
                  href={buildWhatsAppUrl(quote)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackCta('whatsapp')}
                  className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20BA5A] text-white font-body font-semibold text-sm px-5 py-2.5 transition-colors duration-200"
                >
                  Ask on WhatsApp
                </a>
              </div>
            </div>
            )}
          </div>
        ) : (
          <div className="bg-warm-gray/40 border-2 border-warm-gray p-8 text-center">
            <p className="font-body text-sm text-charcoal/50">
              {isCustom ? 'Enter custom pallet dimensions to see results.' : 'Select options to calculate.'}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

function FloorPlanSvg({
  containerL, containerW, palletL, palletW, cols, rows,
  gapCols, gapRows, gapSide,
}: {
  containerL: number; containerW: number
  palletL: number; palletW: number
  cols: number; rows: number
  gapCols: number; gapRows: number
  gapSide: 'right' | 'bottom' | 'none'
}) {
  const maxSvgW = 400
  const scale = maxSvgW / containerL
  const svgW = containerL * scale
  const svgH = containerW * scale
  const pW = palletL * scale
  const pH = palletW * scale

  return (
    <svg
      viewBox={`0 0 ${svgW + 2} ${svgH + 2}`}
      className="w-full max-w-[400px]"
      aria-label={`Floor plan: ${cols} columns x ${rows} rows of pallets in container`}
    >
      <rect x="1" y="1" width={svgW} height={svgH} fill="none" stroke="#1C3A2B" strokeWidth="2" />

      {/* Main pallets */}
      {Array.from({ length: cols }).map((_, c) =>
        Array.from({ length: rows }).map((_, r) => (
          <rect
            key={`m-${c}-${r}`}
            x={1 + c * pW + 1}
            y={1 + r * pH + 1}
            width={pW - 2}
            height={pH - 2}
            fill="#C8861A"
            fillOpacity={0.2}
            stroke="#C8861A"
            strokeWidth="1"
            rx="1"
          />
        )),
      )}

      {/* Gap-fill pallets */}
      {gapSide !== 'none' && (() => {
        const gapPalletW = gapSide === 'right'
          ? (containerL - cols * palletL) / gapCols
          : (cols * palletL) / gapCols
        const gapPalletH = gapSide === 'right'
          ? containerW / gapRows
          : (containerW - rows * palletW) / gapRows
        const offsetX = gapSide === 'right' ? cols * pW : 0
        const offsetY = gapSide === 'bottom' ? rows * pH : 0

        return Array.from({ length: gapCols }).map((_, c) =>
          Array.from({ length: gapRows }).map((_, r) => (
            <rect
              key={`g-${c}-${r}`}
              x={1 + offsetX + c * gapPalletW * scale + 1}
              y={1 + offsetY + r * gapPalletH * scale + 1}
              width={gapPalletW * scale - 2}
              height={gapPalletH * scale - 2}
              fill="#1C3A2B"
              fillOpacity={0.15}
              stroke="#1C3A2B"
              strokeWidth="1"
              rx="1"
            />
          )),
        )
      })()}
    </svg>
  )
}
