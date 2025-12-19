

import axios from 'axios'
import { useEffect, useMemo, useState } from 'react'

function parseDummyJsonQuote(data) {
	if (!data || typeof data !== 'object') return null
	if (typeof data.quote === 'string') {
		return { text: data.quote, author: typeof data.author === 'string' ? data.author : null }
	}
	return null
}

export default function QuoteBox({ apiUrl }) {
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState('')
	const [quote, setQuote] = useState(null)

	const resolvedUrl = useMemo(() => {
		const trimmed = typeof apiUrl === 'string' ? apiUrl.trim() : ''
		return trimmed || 'https://dummyjson.com/quotes/random'
	}, [apiUrl])

	useEffect(() => {
		const controller = new AbortController()

		const run = async () => {
			try {
				setLoading(true)
				setError('')
				const res = await axios.get(resolvedUrl, { signal: controller.signal })
				const parsed = parseDummyJsonQuote(res.data)
				if (!parsed) {
					setQuote(null)
					setError('Unexpected quote API response. Update the parser for your API shape.')
					return
				}
				setQuote(parsed)
			} catch {
				if (controller.signal.aborted) return
				setQuote(null)
				setError('Failed to fetch quote. Check network / API / CORS.')
			} finally {
				if (!controller.signal.aborted) setLoading(false)
			}
		}

		run()
		return () => controller.abort()
	}, [resolvedUrl])

	if (loading) return <p className="text-sm text-zinc-600">Loading quote...</p>
	if (error) return <p className="text-sm text-red-700">{error}</p>
	if (!quote) return <p className="text-sm text-zinc-600">No quote available.</p>

	return (
		<div>
			<p className="text-sm leading-relaxed">“{quote.text}”</p>
			{quote.author ? <p className="mt-2 text-sm text-zinc-600">— {quote.author}</p> : null}
			<p className="mt-3 text-xs text-zinc-500 break-all">Source: {resolvedUrl}</p>
		</div>
	)
}


