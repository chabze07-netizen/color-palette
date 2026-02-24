'use client'

import { useState, useEffect } from 'react'

function generatePalette(baseColor: string): string[] {
  const hex = baseColor.replace('#', '')
  const r = parseInt(hex.slice(0, 2), 16)
  const g = parseInt(hex.slice(2, 4), 16)
  const b = parseInt(hex.slice(4, 6), 16)
  
  const toHex = (n: number) => Math.min(255, Math.max(0, n)).toString(16).padStart(2, '0')
  
  return [
    `#${toHex(r)}${toHex(g)}${toHex(b)}`, // original
    `#${toHex(r + 30)}${toHex(g)}${toHex(b)}`, // lighter
    `#${toHex(r - 30)}${toHex(g)}${toHex(b)}`, // darker
    `#${toHex(r)}${toHex(g + 30)}${toHex(b)}`, // more green
    `#${toHex(r)}${toHex(g - 30)}${toHex(b)}`, // less green
    `#${toHex(r)}${toHex(g)}${toHex(b + 30)}`, // more blue
    `#${toHex(r)}${toHex(g)}${toHex(b - 30)}`, // less blue
    `#${toHex(255 - r)}${toHex(255 - g)}${toHex(255 - b)}`, // complementary
  ]
}

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  r /= 255; g /= 255; b /= 255
  const max = Math.max(r, g, b), min = Math.min(r, g, b)
  let h = 0, s = 0, l = (max + min) / 2
  if (max !== min) {
    const d = max - min
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break
      case g: h = ((b - r) / d + 2) / 6; break
      case b: h = ((r - g) / d + 4) / 6; break
    }
  }
  return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)]
}

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace('#', '')
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]
}

export default function Home() {
  const [baseColor, setBaseColor] = useState('#6366f1')
  const [palette, setPalette] = useState<string[]>([])
  const [format, setFormat] = useState<'hex' | 'rgb' | 'hsl'>('hex')

  useEffect(() => {
    setPalette(generatePalette(baseColor))
  }, [baseColor])

  const convertColor = (hex: string): string => {
    const [r, g, b] = hexToRgb(hex)
    const [h, s, l] = rgbToHsl(r, g, b)
    if (format === 'rgb') return `rgb(${r}, ${g}, ${b})`
    if (format === 'hsl') return `hsl(${h}, ${s}%, ${l}%)`
    return hex
  }

  const copyColor = async (color: string) => {
    await navigator.clipboard.writeText(convertColor(color))
  }

  const exportCSS = () => {
    const css = palette.map((c, i) => `--color-${i + 1}: ${convertColor(c)};`).join('\n')
    navigator.clipboard.writeText(`:root {\n${css}\n}`)
  }

  const exportJSON = () => {
    const obj = palette.reduce((acc, c, i) => ({ ...acc, [`color${i + 1}`]: convertColor(c) }), {})
    navigator.clipboard.writeText(JSON.stringify(obj, null, 2))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <header className="p-6 text-center">
        <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
          Color Forge
        </h1>
        <p className="text-slate-400 mt-2">AI-Powered Color Palette Generator</p>
      </header>

      <div className="max-w-4xl mx-auto mb-8 px-4">
        <div className="bg-slate-800/50 rounded-lg h-24 flex items-center justify-center text-slate-500 text-sm border border-slate-700">
          Advertisement Banner (Google AdSense)
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-4 pb-8">
        <div className="bg-slate-800 rounded-2xl p-6 mb-8">
          <label className="block text-slate-300 mb-4 font-medium">Base Color</label>
          <div className="flex gap-4 items-center">
            <input
              type="color"
              value={baseColor}
              onChange={(e) => setBaseColor(e.target.value)}
              className="w-20 h-20 rounded cursor-pointer"
            />
            <input
              type="text"
              value={baseColor}
              onChange={(e) => setBaseColor(e.target.value)}
              className="flex-1 p-3 bg-slate-900 border border-slate-700 rounded-lg text-white font-mono"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {palette.map((color, i) => (
            <button
              key={i}
              onClick={() => copyColor(color)}
              className="group relative aspect-square rounded-xl overflow-hidden hover:scale-105 transition-transform"
              style={{ backgroundColor: color }}
            >
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white font-mono text-sm">{convertColor(color)}</span>
              </div>
              <span className="absolute bottom-2 left-2 text-white text-xs font-mono drop-shadow-md">
                {convertColor(color)}
              </span>
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-4 justify-center">
          <div className="bg-slate-800 rounded-lg p-2 flex">
            {(['hex', 'rgb', 'hsl'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFormat(f)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${format === f ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-white'}`}
              >
                {f.toUpperCase()}
              </button>
            ))}
          </div>
          <button onClick={exportCSS} className="px-6 py-3 bg-slate-700 hover:bg-slate-600 rounded-full font-bold text-white">
            📋 Copy CSS
          </button>
          <button onClick={exportJSON} className="px-6 py-3 bg-slate-700 hover:bg-slate-600 rounded-full font-bold text-white">
            📋 Copy JSON
          </button>
        </div>
      </main>

      <div className="max-w-4xl mx-auto mb-8 px-4">
        <div className="bg-slate-800/50 rounded-lg h-24 flex items-center justify-center text-slate-500 text-sm border border-slate-700">
          Advertisement Banner (Google AdSense)
        </div>
      </div>

      <footer className="text-center py-8 text-slate-500 text-sm">
        <p>Built by Cyrus 🤖 | Deploy your own at Vercel</p>
      </footer>
    </div>
  )
}
