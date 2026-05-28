export const staticQuestions = {
    start: {
      id: 'start',
      question: 'What type of business do you run?',
      options: [
        {
          label: 'Startup',
          next: 'startup_goal',
        },
        {
          label: 'Enterprise',
          next: 'enterprise_goal',
        },
        {
          label: 'Agency',
          next: 'agency_goal',
        },
      ],
    },
  
    startup_goal: {
      id: 'startup_goal',
      question: 'What is your startup focused on?',
      options: [
        {
          label: 'AI Product',
          next: 'startup_team',
        },
        {
          label: 'Mobile App',
          next: 'startup_team',
        },
        {
          label: 'Marketing SaaS',
          next: 'startup_team',
        },
      ],
    },
  
    enterprise_goal: {
      id: 'enterprise_goal',
      question: 'What is your enterprise priority?',
      options: [
        {
          label: 'Cloud Infrastructure',
          next: 'enterprise_team',
        },
        {
          label: 'Security',
          next: 'enterprise_team',
        },
      ],
    },
  
    agency_goal: {
      id: 'agency_goal',
      question: 'What service does your agency provide?',
      options: [
        {
          label: 'Marketing',
          next: 'agency_team',
        },
        {
          label: 'Development',
          next: 'agency_team',
        },
      ],
    },
  
    startup_team: {
      id: 'startup_team',
      question: 'How large is your startup team?',
      options: [
        {
          label: '1-10',
          next: 'AI_PHASE',
        },
        {
          label: '10-50',
          next: 'AI_PHASE',
        },
      ],
    },
  
    enterprise_team: {
      id: 'enterprise_team',
      question: 'How large is your enterprise team?',
      options: [
        {
          label: '50-200',
          next: 'AI_PHASE',
        },
        {
          label: '200+',
          next: 'AI_PHASE',
        },
      ],
    },
  
    agency_team: {
      id: 'agency_team',
      question: 'How large is your agency team?',
      options: [
        {
          label: '1-20',
          next: 'AI_PHASE',
        },
        {
          label: '20-100',
          next: 'AI_PHASE',
        },
      ],
    },
  }