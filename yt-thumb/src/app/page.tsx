'use client'

import { useState } from 'react'

function extractVideoId(url: string): string | null {
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\s?]+)/,
    /youtube\.com\/shorts\/([^&\s?]+)/
  ]
  for (const pattern of patterns) {
    const match = url.match(pattern)
    if (match) return match[1]
  }
  return null
}

const qualities = [
  { name: 'Max Res', key: 'maxresdefault', label: '1920×1080' },
  { name: 'HD', key: 'sddefault', label: '1280×720' },
  { name: 'Medium', key: 'mqdefault', label: '640×360' },
  { name: 'Small', key: 'default', label: '120×90' },
]

export default function Home() {
  const [url, setUrl] = useState('')
  const [videoId, setVideoId] = useState('')
  const [error, setError] = useState('')

  const processUrl = () => {
    setError('')
    const id = extractVideoId(url)
    if (id) {
      setVideoId(id)
    } else {
      setError('Invalid YouTube URL')
      setVideoId('')
    }
  }

  const getThumbnailUrl = (quality: string) => 
    `https://img.youtube.com/vi/${videoId}/${quality}.jpg`

  const download = async (quality: string) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = img.width
      canvas.height = img.height
      const ctx = canvas.getContext('2d')
      ctx?.drawImage(img, 0, 0)
      const link = document.createElement('a')
      link.download = `thumbnail-${quality}.jpg`
      link.href = canvas.toDataURL('image/jpeg')
      link.click()
    }
    img.src = getThumbnailUrl(quality)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <header className="p-6 text-center">
        <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-red-500 via-pink-500 to-purple-500 bg-clip-text text-transparent">
          YT Thumbnail
        </h1>
        <p className="text-slate-400 mt-2">Download YouTube Thumbnails</p>
      </header>

      <div className="max-w-4xl mx-auto mb-8 px-4">
        <div className="bg-slate-800/50 rounded-lg h-24 flex items-center justify-center text-slate-500 text-sm border border-slate-700">
          Advertisement Banner (Google AdSense)
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-4 pb-8">
        <div className="bg-slate-800 rounded-2xl p-6 mb-8">
          <label className="block text-slate-300 mb-2 font-medium">YouTube Video URL</label>
          <div className="flex gap-4">
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://youtube.com/watch?v=..."
              className="flex-1 p-4 bg-slate-900 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:border-red-500 focus:outline-none"
            />
            <button
              onClick={processUrl}
              className="px-8 py-4 bg-gradient-to-r from-red-500 to-pink-500 rounded-xl font-bold text-white hover:scale-105 transition-all"
            >
              Get Thumbnails
            </button>
          </div>
          {error && <p className="text-red-400 mt-2">{error}</p>}
        </div>

        {videoId && (
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-slate-300 font-medium mb-4">Preview</h3>
              <img 
                src={getThumbnailUrl('maxresdefault')} 
                alt="Preview"
                className="w-full rounded-xl"
                onError={(e) => { (e.target as HTMLImageElement).src = getThumbnailUrl('sddefault') }}
              />
            </div>
            <div>
              <h3 className="text-slate-300 font-medium mb-4">Download Quality</h3>
              <div className="space-y-3">
                {qualities.map((q) => (
                  <div key={q.key} className="flex items-center gap-4 bg-slate-800 p-4 rounded-xl">
                    <img src={getThumbnailUrl(q.key)} alt={q.name} className="w-32 rounded" />
                    <div className="flex-1">
                      <p className="text-white font-medium">{q.name}</p>
                      <p className="text-slate-500 text-sm">{q.label}</p>
                    </div>
                    <button
                      onClick={() => download(q.key)}
                      className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg font-bold text-white"
                    >
                      ↓
                    </button>
                  </div>
                ))}
              </div>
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
