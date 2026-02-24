'use client'

import { useState } from 'react'

export default function Home() {
  const [url, setUrl] = useState('')
  const [shortUrl, setShortUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [history, setHistory] = useState<{original: string; short: string}[]>([])

  const shorten = async () => {
    if (!url) return
    setLoading(true)
    setError('')
    try {
      const res = await fetch(`https://is.gd/create.php?format=json&url=${encodeURIComponent(url)}`)
      const data = await res.json()
      if (data.shorturl) {
        setShortUrl(data.shorturl)
        setHistory([{ original: url, short: data.shorturl }, ...history])
      } else {
        setError(data.error)
      }
    } catch (e) {
      setError('Failed to shorten URL')
    }
    setLoading(false)
  }

  const copy = () => shortUrl && navigator.clipboard.writeText(shortUrl)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <header className="p-6 text-center">
        <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
          Link Forge
        </h1>
        <p className="text-slate-400 mt-2">Free URL Shortener</p>
      </header>

      <div className="max-w-4xl mx-auto mb-8 px-4">
        <div className="bg-slate-800/50 rounded-lg h-24 flex items-center justify-center text-slate-500 text-sm border border-slate-700">
          Advertisement Banner (Google AdSense)
        </div>
      </div>

      <main className="max-w-2xl mx-auto px-4 pb-8">
        <div className="bg-slate-800 rounded-2xl p-6">
          <label className="block text-slate-300 mb-2 font-medium">Enter URL to shorten</label>
          <div className="flex gap-4">
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com/very/long/url"
              className="flex-1 p-4 bg-slate-900 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none"
            />
            <button
              onClick={shorten}
              disabled={loading || !url}
              className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl font-bold text-white disabled:opacity-50 hover:scale-105 transition-all"
            >
              {loading ? '...' : 'Shorten'}
            </button>
          </div>
        </div>

        {error && (
          <div className="mt-4 p-4 bg-red-900/50 border border-red-700 rounded-xl text-red-300">
            {error}
          </div>
        )}

        {shortUrl && (
          <div className="mt-6 p-6 bg-slate-800 rounded-2xl text-center">
            <p className="text-slate-400 mb-2">Your shortened URL:</p>
            <a href={shortUrl} target="_blank" rel="noopener noreferrer" className="text-3xl font-bold text-cyan-400 hover:underline">
              {shortUrl}
            </a>
            <div className="flex gap-4 justify-center mt-4">
              <button onClick={copy} className="px-6 py-2 bg-slate-700 hover:bg-slate-600 rounded-full font-bold text-white">
                📋 Copy
              </button>
              <a href={shortUrl} target="_blank" className="px-6 py-2 bg-green-600 hover:bg-green-700 rounded-full font-bold text-white">
                🚀 Open
              </a>
            </div>
          </div>
        )}

        {history.length > 0 && (
          <div className="mt-8">
            <h3 className="text-slate-400 font-medium mb-4">Recent Links</h3>
            <div className="space-y-2">
              {history.slice(0, 5).map((h, i) => (
                <div key={i} className="bg-slate-800/50 rounded-lg p-3 flex justify-between items-center">
                  <span className="text-slate-400 truncate max-w-xs">{h.original}</span>
                  <a href={h.short} target="_blank" className="text-cyan-400 hover:underline">{h.short}</a>
                </div>
              ))}
            </div>
          </div>
        )}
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
