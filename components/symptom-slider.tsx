"use client"

import type React from "react"

interface SymptomSliderProps {
  label: string
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
}

export function SymptomSlider({ label, value, onChange, min = 0, max = 10 }: SymptomSliderProps) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <label className="block text-sm font-medium text-foreground">{label}</label>
        <span className="text-lg font-semibold text-foreground bg-primary/20 px-3 py-1 rounded-full">{value}</span>
      </div>
      <div className="relative">
        <input
          type="range"
          min={min}
          max={max}
          value={value}
          onChange={(e) => onChange(Number.parseInt(e.target.value))}
          className="w-full h-3 rounded-full appearance-none cursor-pointer"
          style={
            {
              background: `linear-gradient(to right, #D78C8C 0%, #D78C8C ${(value / max) * 100}%, #E4B7B7 ${(value / max) * 100}%, #E4B7B7 100%)`,
              WebkitAppearance: "none",
            } as React.CSSProperties
          }
        />
        <style>{`
          input[type="range"]::-webkit-slider-thumb {
            appearance: none;
            width: 20px;
            height: 20px;
            border-radius: 50%;
            background: #2E2A4A;
            cursor: pointer;
            box-shadow: 0 2px 4px rgba(46, 42, 74, 0.3);
            transition: all 0.2s ease-out;
          }
          
          input[type="range"]::-webkit-slider-thumb:hover {
            transform: scale(1.1);
            box-shadow: 0 4px 8px rgba(46, 42, 74, 0.4);
          }

          input[type="range"]::-moz-range-thumb {
            width: 20px;
            height: 20px;
            border-radius: 50%;
            background: #2E2A4A;
            cursor: pointer;
            border: none;
            box-shadow: 0 2px 4px rgba(46, 42, 74, 0.3);
            transition: all 0.2s ease-out;
          }

          input[type="range"]::-moz-range-thumb:hover {
            transform: scale(1.1);
            box-shadow: 0 4px 8px rgba(46, 42, 74, 0.4);
          }

          input[type="range"]::-moz-range-track {
            background: transparent;
            border: none;
          }
        `}</style>
      </div>
    </div>
  )
}
