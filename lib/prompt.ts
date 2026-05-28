export const buildPrompt = (
  answers: any[]
) => {
  return `
You are an AI business consultant.

Analyze these business assessment answers:

${JSON.stringify(answers)}

Generate:
1. Business summary
2. Top 3 Google product recommendations
3. Recommendation scores
4. Short reasoning for each recommendation

IMPORTANT RULES:

- Return ONLY valid JSON
- No markdown
- No code blocks
- No explanations
- No extra text

FORMAT:

{
  "summary": "string",

  "recommendations": [
    {
      "name": "string",
      "reason": "string",
      "score": "string"
    }
  ]
}
`
}