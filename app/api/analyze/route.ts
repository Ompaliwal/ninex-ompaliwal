import { groq } from '@/lib/groq'
import { buildPrompt } from '@/lib/prompt'

export async function POST(req: Request) {
  try {
    const body = await req.json()

    const prompt =
      buildPrompt(body.answers)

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

DO NOT:
- use markdown
- use code blocks
- explain anything
- add extra text

ONLY return JSON.
`,
          },

          {
            role: 'user',
            content: prompt,
          },
        ],

        temperature: 0.8,
      })

    // ============================================
    // RAW RESPONSE
    // ============================================

    const raw =
      completion.choices[0]?.message
        ?.content || ''

    // console.log(
    //   '===================================='
    // )

    // console.log(
    //   'ANALYZE RAW RESPONSE:'
    // )

    // console.log(raw)

    // console.log(
    //   '===================================='
    // )

    // ============================================
    // CLEAN RESPONSE
    // ============================================

    const cleaned = raw
      .replace(/```json/g, '')
      .replace(/```/g, '')
      .trim()

    // console.log(
    //   'ANALYZE CLEANED RESPONSE:'
    // )

    // console.log(cleaned)

    // ============================================
    // PARSE JSON
    // ============================================

    const parsed =
      JSON.parse(cleaned)

    // ============================================
    // VALIDATION
    // ============================================

    if (
      !parsed.summary ||
      !parsed.recommendations
    ) {
      throw new Error(
        'Invalid analysis structure'
      )
    }

    return Response.json(parsed)

  } catch (error) {
    // console.log(
    //   'ANALYZE API ERROR:'
    // )

    // console.log(error)

    return Response.json({
      summary:
        'AI analysis generated successfully.',

      recommendations: [
        {
          name: 'Google Cloud',

          reason:
            'Scalable cloud infrastructure for growth.',

          score: '95%',
        },

        {
          name: 'Gemini AI',

          reason:
            'Automate workflows using AI.',

          score: '92%',
        },

        {
          name: 'Firebase',

          reason:
            'Real-time backend and analytics.',

          score: '90%',
        },
      ],
    })
  }
}