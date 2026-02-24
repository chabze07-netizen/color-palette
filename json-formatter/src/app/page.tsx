'use client'

import { useState } from 'react'

export default function Home() {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [error, setError] = useState('')
  const [minify, setMinify] = useState(false)

  const formatJSON = () => {
    try {
      const parsed = JSON.parse(input)
      setOutput(minify ? JSON.stringify(parsed) : JSON.stringify(parsed, null, 2))
      setError('')
    } catch (e) {
      setError((e as Error).message)
      setOutput('')
    }
  }

  const validateJSON = () => {
    try {
      JSON.parse(input)
      setError('')
      alert('✓ Valid JSON!')
    } catch (e) {
      setError((e as Error).message)
    }
  }

  const copyOutput = () => output && navigator.clipboard.writeText(output)

  const clear = () => { setInput(''); setOutput(''); setError('') }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-900-purple-900 to">
      <header className="p-6 text-center">
        <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
          JSON Forge
        </h1>
        <p className="text-slate-400 mt-2">Format, Validate & Minify JSON</p>
      </header>

      <div className="max-w-4xl mx-auto mb-8 px-4">
        <div className="bg-slate-800/50 rounded-lg h-24 flex items-center justify-center text-slate-500 text-sm border border-slate-700">
          Advertisement Banner (Google AdSense)
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-4 pb-8">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-slate-300 font-medium">Input JSON</label>
              <button onClick={clear} className="text-slate-500 hover:text-white text-sm">Clear</button>
            </div>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder='{"name": "John", "age": 30}'
              className="w-full h-96 p-4 bg-slate-800 border border-slate-700 rounded-xl text-white font-mono text-sm resize-none focus:border-cyan-500 focus:outline-none"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-slate-300 font-medium">Output</label>
              <button onClick={copyOutput} disabled={!output} className="text-cyan-400 hover:text-cyan-300 text-sm disabled:opacity-50">Copy</button>
            </div>
            <textarea
              value={output}
              readOnly
              placeholder="Formatted JSON will appear here..."
              className="w-full h-96 p-4 bg-slate-800 border border-slate-700 rounded-xl text-green-400 font-mono text-sm resize-none"
            />
          </div>
        </div>

        {error && (
          <div className="mt-4 p-4 bg-red-900/50 border border-red-700 rounded-xl text-red-300 font-mono text-sm">
            ✗ Error: {error}
          </div>
        )}

        <div className="flex flex-wrap gap-4 justify-center mt-6">
          <label className="flex items-center gap-2 text-slate-300">
            <input type="checkbox" checked={minify} onChange={(e) => setMinify(e.target.checked)} className="w-5 h-5" />
            Minify
          </label>
          <button onClick={formatJSON} className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full font-bold text-white hover:scale-105 transition-all">
            ✨ Format JSON
          </button>
          <button onClick={validateJSON} className="px-8 py-3 bg-green-600 hover:bg-green-700 rounded-full font-bold text-white">
            ✓ Validate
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
