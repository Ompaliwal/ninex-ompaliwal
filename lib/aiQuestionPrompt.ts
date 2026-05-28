export const buildQuestionPrompt = (
    answers: any[],
    questionCount: number
  ) => {
    return `
  You are generating adaptive business assessment questions.
  
  Previous Answers:
  
  ${JSON.stringify(answers)}
  
  RULES:
  
  - Never repeat previous questions
  - Never repeat similar topics
  - Ask a NEW business-related question
  - Focus on Google ecosystem
  - Make the quiz feel personalized
  - Multiple choice only
  - Exactly 4 options
  
  Generate question number ${questionCount}.
  
  Return ONLY valid JSON.
  
  Example:
  
  {
    "question": "What cloud platform are you currently using?",
    "options": [
      "AWS",
      "Google Cloud",
      "Azure",
      "None"
    ]
  }
  `
  }