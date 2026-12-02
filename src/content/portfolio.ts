export type PortfolioEntry = {
  title: string;
  date?: string;
  role?: string;
  description: string[];
  links?: { label: string; href: string }[];
};

export const projects: PortfolioEntry[] = [
  {
    title: 'Cathlete AI Chatbot',
    date: 'August 2025',
    description: [
      'Designed and launched a faith-based AI chatbot offering motivational support and anxiety management tools for collegiate student-athletes.',
      'Built custom prompt pipelines with the OpenAI API and a responsive integration layer for context-specific, low-latency responses.',
    ],
    links: [
      { label: 'Try Cathlete', href: 'https://huggingface.co/spaces/alexcaldwelll/Cathlete' },
      { label: 'GitHub', href: 'https://github.com/alexcaldwelll/Cathlete-Project' },
    ],
  },
  {
    title: 'Migraine & Headache Tracker',
    date: 'August 2026',
    description: [
      'Built a full-stack health tracking app with Supabase, Netlify, and JavaScript to log diet, sleep, and headaches and surface potential migraine triggers over rolling two-week windows.',
      'Added screenshot-based auto-fill for Whoop and Cronometer data through a serverless Anthropic API proxy. The public demo uses fictional sample data.',
    ],
    links: [
      { label: 'Explore the demo', href: 'https://migraine-website.netlify.app/?demo' },
      { label: 'GitHub', href: 'https://github.com/alexcaldwelll/MigraineTracker' },
    ],
  },
  {
    title: 'Endurance Training Planner',
    date: 'In development',
    description: [
      'Developing a personalized training platform with an adaptive questionnaire about fitness, goals, and availability. The first planned module supports half-marathon preparation, with marathon, half Ironman, and full Ironman training planned for later.',
    ],
  },
  {
    title: 'LabelTrace',
    date: 'In development',
    description: [
      'An AI question-answering project grounded in official FDA labels for Emgality and Reyvow. It focuses on explaining label information and is currently available for local testing.',
    ],
    links: [{ label: 'GitHub', href: 'https://github.com/alexcaldwelll/labeltrace' }],
  },
  {
    title: 'Portfolio Insights',
    description: [
      'An independent educational portfolio reporting prototype built with Python, pandas, Streamlit, and Plotly. Uses fictional client data to make performance calculations, explanations, and an analyst review workflow inspectable.',
    ],
    links: [
      { label: 'Explore the demo', href: 'https://ab-portfolio-insights-demo.streamlit.app/' },
      { label: 'GitHub', href: 'https://github.com/alexcaldwelll/alliancebernstein-portfolio-insights' },
    ],
  },
];

export const research: PortfolioEntry[] = [
  {
    title: 'Tovar Brain-Inspired AI Lab',
    role: 'Research Assistant · Vanderbilt University',
    date: 'Fall 2026 – Present',
    description: [
      'Investigating the semantic binding window, the range within latent semantic space in which visual and auditory stimuli are perceptually integrated, drawing parallels to the temporal binding window in multisensory integration.',
      'Leading programming and implementation for the team, building multimodal embedding pipelines and computational models in Python with Claude Code as a core part of the workflow.',
      'Writing analysis pipelines for fMRI and MEG data to test alignment between embeddings and neural signals during cross-modal integration.',
    ],
  },
  {
    title: 'SynAthlete',
    role: 'Independent Research Project',
    date: 'Summer 2026',
    description: [
      'Building a brain digital twin with finite element analysis and training a PyTorch convolutional neural network on public head-impact data to predict brain-tissue strain from impact kinematics.',
      'Exploring a triaxial accelerometer paired with a microfluidic sweat-sensor array for GFAP and IL-6 biomarkers, with the goal of reducing false positives from impact data alone.',
    ],
  },
];

export const leadership: PortfolioEntry[] = [
  {
    title: 'NCAA Division I Women’s Soccer',
    role: 'Student-Athlete · George Washington University',
    date: 'January 2024 – May 2026',
    description: [
      'Committed 20–40 hours each week to training, lifting, and competition while maintaining a 16-credit course load. Created and led a pre-game ritual to strengthen team unity and competitive focus, and helped organize team documents and schedules.',
    ],
  },
  {
    title: 'GWU Soccer Faith and Fellowship Group',
    role: 'Founder',
    date: '2025',
    description: [
      'Founded and led a student organization for GWU soccer players in Washington, DC.',
    ],
  },
  {
    title: 'Teach For America — Ignite',
    role: 'Virtual Tutor',
    date: 'Fall 2026 – Present',
    description: [
      'Tutoring sixth-grade students virtually four days a week through Teach For America’s Ignite program.',
    ],
  },
];
