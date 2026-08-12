import { useState } from 'react'

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions'
const API_KEY = import.meta.env.VITE_GROQ_API_KEY

async function fetchArticleText(url) {
  const res = await fetch(`https://r.jina.ai/${url}`)
  if (!res.ok) throw new Error('Could not fetch article. Check the URL and try again.')
  const text = await res.text()
  return text.slice(0, 6000)
}

const SYSTEM_PROMPT = `You are a content summarization engine. Given an article or text, return ONLY a valid JSON object with exactly these three keys:

{
  "bullets": ["point 1", "point 2", "point 3"],
  "paragraph": "A single executive-summary paragraph (3-5 sentences).",
  "tweet": "A tweet-length summary under 280 characters. No hashtags unless essential."
}

Rules:
- bullets: exactly 3 items, each a concise key insight
- paragraph: 3-5 sentences, professional tone, no fluff. MUST be a quoted JSON string on one line.
- tweet: MUST be under 280 characters
- Return ONLY the JSON object. No markdown, no code fences, no preamble, no line breaks inside string values.`

export function useSummarizer() {
  const [state, setState] = useState({
    loading: false,
    error: null,
    result: null,
  })

  async function summarize(input) {
    setState({ loading: true, error: null, result: null })

    try {
      let content = input.trim()

      const isUrl = /^https?:\/\//i.test(content)
      if (isUrl) {
        content = await fetchArticleText(content)
      }

      if (content.length < 50) {
        throw new Error('Content is too short to summarize.')
      }

      const res = await fetch(GROQ_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${API_KEY}`,
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          temperature: 0.3,
          max_tokens: 600,
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            { role: 'user', content: `Summarize this:\n\n${content}` },
          ],
        }),
      })

      if (!res.ok) {
        const err = await res.json()
        throw new Error(err?.error?.message || 'Groq API error')
      }

      const data = await res.json()
      const raw = data.choices[0].message.content.trim()
      console.log('RAW RESPONSE:', raw)

      let parsed

      try {
        // First attempt: clean and standard JSON.parse
        const clean = raw.replace(/```json|```/g, '').trim()
        const jsonMatch = clean.match(/\{[\s\S]*\}/)
        if (jsonMatch) parsed = JSON.parse(jsonMatch[0])
      } catch (_) {
        // Second attempt: manually extract each field with regex
        const bulletsMatch = raw.match(/"bullets"\s*:\s*\[([\s\S]*?)\]/)
        const paragraphMatch = raw.match(/"paragraph"\s*:\s*[\n\r\s]*([^\n{}"]+(?:\n(?!\s*")[^\n{}"]+)*)/)
        const tweetMatch = raw.match(/"tweet"\s*:\s*"([^"]+)"/)

        if (!bulletsMatch || !tweetMatch) {
          throw new Error('Could not parse AI response. Please try again.')
        }

        const bulletStrings = [...bulletsMatch[1].matchAll(/"([^"]+)"/g)].map(m => m[1])

        parsed = {
          bullets: bulletStrings,
          paragraph: paragraphMatch ? paragraphMatch[1].trim() : '',
          tweet: tweetMatch[1].trim(),
        }
      }

      if (!parsed) throw new Error('Could not parse AI response. Please try again.')

      if (parsed.tweet.length > 280) {
        parsed.tweet = parsed.tweet.slice(0, 277) + '...'
      }

      setState({ loading: false, error: null, result: parsed })
    } catch (err) {
      setState({ loading: false, error: err.message, result: null })
    }
  }

  function reset() {
    setState({ loading: false, error: null, result: null })
  }

  return { ...state, summarize, reset }
}