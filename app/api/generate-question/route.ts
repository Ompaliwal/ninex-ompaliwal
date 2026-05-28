import { groq } from '@/lib/groq'

import {
  buildQuestionPrompt,
} from '@/lib/aiQuestionPrompt'

export async function POST(req: Request) {
  try {
    const body = await req.json()

    const prompt =
      buildQuestionPrompt(
        body.answers,
        body.questionCount
      )

    const completion =
      await groq.chat.completions.create({
        model:
          'llama-3.3-70b-versatile',

        messages: [
          {
            role: 'system',

            content: `
You are an AI business consultant.

IMPORTANT:
Return ONLY valid JSON.

No markdown.
No code blocks.
No explanation.
`,
          },

          {
            role: 'user',
            content: prompt,
          },
        ],

        temperature: 1,
      })

    const raw =
      completion.choices[0]?.message
        ?.content || ''

    // console.log('RAW RESPONSE:')
    // console.log(raw)

    const cleaned = raw
      .replace(/```json/g, '')
      .replace(/```/g, '')
      .trim()

    const parsed =
      JSON.parse(cleaned)

    return Response.json(parsed)

  } catch (error) {
    // console.log(
    //   'AI QUESTION ERROR:',
    //   error
    // )

    return Response.json({
      question:
        'Which Google solution interests you the most?',

      options: [
        'Google Cloud',
        'Gemini AI',
        'BigQuery',
        'Google Ads',
      ],
    })
  }
}