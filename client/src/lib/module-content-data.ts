// Module content data following the comprehensive ILP template

interface ModuleContentData {
  educator?: {
    name: string;
    title: string;
    school: string;
    bio: string;
    videoUrl: string;
    imageUrl?: string;
  };
  professional?: {
    name: string;
    title: string;
    expertise: string;
    description: string;
    videoUrl: string;
    videoTitle: string;
  };
  readings?: Array<{
    title: string;
    author: string;
    source: string;
    type: "research" | "article" | "book-excerpt";
    url: string;
    description: string;
    discussionPrompts?: string[];
  }>;
  learningPoints?: string[];
  activityDescription?: string;
  activityPrompts?: string[];
  reflectionPrompts?: string[];
  starCompassValues?: string[];
}

const moduleContentMap: Record<string, ModuleContentData> = {
  "1.1": {
    educator: {
      name: "Dr. Sarah Johnson",
      title: "Principal",
      school: "Gateway Elementary School",
      bio: "Dr. Johnson has led Gateway Elementary for 10 years, transforming it into a model of inclusive education. Her focus on building self-awareness among educators has created a culture of continuous growth and reflection.",
      videoUrl: "https://www.youtube.com/watch?v=example1",
    },
    professional: {
      name: "Daniel Goleman",
      title: "Psychologist and Author",
      expertise: "Emotional Intelligence",
      description: "Daniel Goleman's groundbreaking work on emotional intelligence has revolutionized how we understand leadership and self-awareness.",
      videoUrl: "https://www.youtube.com/watch?v=Y7m9eNoB3NU",
      videoTitle: "Why aren't we more compassionate?"
    },
    readings: [
      {
        title: "Emotional Intelligence in Leadership",
        author: "Daniel Goleman",
        source: "Harvard Business Review",
        type: "article",
        url: "https://hbr.org/2004/01/what-makes-a-leader",
        description: "This seminal article explores how emotional intelligence distinguishes great leaders from merely good ones.",
        discussionPrompts: [
          "How does self-awareness contribute to effective leadership?",
          "What strategies can you use to develop greater emotional intelligence?"
        ]
      }
    ],
    learningPoints: [
      "Understanding the foundations of self-awareness",
      "Recognizing emotional patterns and triggers",
      "Building a practice of mindful reflection",
      "Connecting self-awareness to inclusive leadership"
    ],
    activityDescription: "Create a personal awareness map identifying your leadership strengths, growth areas, and emotional patterns.",
    activityPrompts: [
      "What situations trigger strong emotional responses in you?",
      "When do you feel most effective as a leader?",
      "What feedback have you received that surprised you?"
    ],
    reflectionPrompts: [
      "How has your understanding of self-awareness evolved through this module?",
      "What specific practices will you implement to maintain awareness?",
      "How might increased self-awareness impact your leadership?"
    ],
    starCompassValues: ["Self-Awareness", "Emotional Intelligence", "Mindfulness", "Growth Mindset"]
  },
  
  "1.2": {
    educator: {
      name: "Michael Chen",
      title: "Assistant Superintendent",
      school: "St. Louis Public Schools",
      bio: "Michael Chen champions narrative-based learning and believes that sharing our stories builds stronger, more inclusive communities. His work focuses on creating safe spaces for authentic dialogue.",
      videoUrl: "https://www.youtube.com/watch?v=example2",
    },
    professional: {
      name: "Brené Brown",
      title: "Research Professor",
      expertise: "Vulnerability and Courage",
      description: "Dr. Brown's research on vulnerability, courage, and empathy provides essential insights for leaders seeking to build inclusive environments.",
      videoUrl: "https://www.youtube.com/watch?v=iCvmsMzlF7o",
      videoTitle: "The Power of Vulnerability"
    },
    readings: [
      {
        title: "Daring to Lead",
        author: "Brené Brown",
        source: "Random House",
        type: "book-excerpt",
        url: "https://daretolead.brenebrown.com/",
        description: "Key excerpts on how vulnerability and courage intersect in leadership contexts.",
        discussionPrompts: [
          "How can sharing our stories build team cohesion?",
          "What role does vulnerability play in inclusive leadership?"
        ]
      }
    ],
    learningPoints: [
      "The power of personal narratives in leadership",
      "Building empathy through shared stories",
      "Creating psychological safety for authentic expression",
      "Connecting individual experiences to collective purpose"
    ],
    activityDescription: "Gather and share key moments from your leadership journey that have shaped who you are today.",
    activityPrompts: [
      "What pivotal moments defined your leadership path?",
      "Which experiences taught you the most about inclusion?",
      "How have challenges shaped your leadership philosophy?"
    ],
    reflectionPrompts: [
      "What patterns emerged from examining your leadership journey?",
      "How do your experiences influence your current leadership approach?",
      "What stories will you carry forward to inspire others?"
    ],
    starCompassValues: ["Courage", "Authenticity", "Empathy", "Connection"]
  },

  "2.1": {
    educator: {
      name: "Dr. Lisa Thompson",
      title: "Director of Curriculum",
      school: "Parkway School District",
      bio: "Dr. Thompson specializes in systems thinking and data-driven decision making. She has pioneered approaches that balance analytical rigor with human-centered design in education.",
      videoUrl: "https://www.youtube.com/watch?v=example3",
    },
    professional: {
      name: "Peter Senge",
      title: "Systems Scientist",
      expertise: "Organizational Learning",
      description: "Peter Senge's work on learning organizations and systems thinking provides frameworks for understanding complex educational environments.",
      videoUrl: "https://www.youtube.com/watch?v=HOPfVVMCw5w",
      videoTitle: "Systems Thinking and The Learning Organization"
    },
    readings: [
      {
        title: "The Fifth Discipline",
        author: "Peter Senge",
        source: "Currency Doubleday",
        type: "book-excerpt",
        url: "https://www.penguinrandomhouse.com/books/163984/the-fifth-discipline-by-peter-senge/",
        description: "Core concepts of systems thinking applied to organizational learning and leadership.",
        discussionPrompts: [
          "How do systems perspectives change your approach to problems?",
          "What interconnections do you see in your organization?"
        ]
      }
    ],
    learningPoints: [
      "Understanding systems and interconnections",
      "Analyzing patterns and feedback loops",
      "Data-informed decision making",
      "Balancing analysis with intuition"
    ],
    starCompassValues: ["Systems Thinking", "Analysis", "Strategic Planning", "Pattern Recognition"]
  },

  "3.1": {
    educator: {
      name: "Maria Rodriguez",
      title: "Principal",
      school: "Confluence Academy",
      bio: "Maria Rodriguez has built a school culture centered on belonging and community. Her leadership demonstrates how aligning values with action creates transformative educational environments.",
      videoUrl: "https://www.youtube.com/watch?v=example4",
    },
    professional: {
      name: "Simon Sinek",
      title: "Author and Speaker",
      expertise: "Purpose-Driven Leadership",
      description: "Simon Sinek's work on finding your 'why' and building trust has influenced leaders worldwide to create more meaningful and aligned organizations.",
      videoUrl: "https://www.youtube.com/watch?v=u4ZoJKF_VuA",
      videoTitle: "How Great Leaders Inspire Action"
    },
    readings: [
      {
        title: "Start With Why",
        author: "Simon Sinek",
        source: "Portfolio",
        type: "book-excerpt",
        url: "https://simonsinek.com/books/start-with-why/",
        description: "Understanding how great leaders inspire action by starting with purpose.",
        discussionPrompts: [
          "What is your personal 'why' as a leader?",
          "How does purpose alignment affect team performance?"
        ]
      }
    ],
    learningPoints: [
      "Discovering and articulating your leadership purpose",
      "Aligning actions with core values",
      "Building trust through consistency",
      "Creating shared vision and buy-in"
    ],
    starCompassValues: ["Purpose", "Alignment", "Trust", "Inspiration"]
  },

  "4.1": {
    educator: {
      name: "Dr. James Wilson",
      title: "Superintendent",
      school: "Normandy Schools Collaborative",
      bio: "Dr. Wilson leads with a focus on healing-centered engagement and restorative practices. His work demonstrates how addressing trauma and building resilience creates stronger learning communities.",
      videoUrl: "https://www.youtube.com/watch?v=example5",
    },
    professional: {
      name: "Dr. Shawn Ginwright",
      title: "Professor and Author",
      expertise: "Healing-Centered Engagement",
      description: "Dr. Ginwright's pioneering work on healing-centered engagement offers transformative approaches to supporting youth and communities.",
      videoUrl: "https://www.youtube.com/watch?v=example6",
      videoTitle: "The Future of Healing: Shifting From Trauma-Informed Care to Healing-Centered Engagement"
    },
    readings: [
      {
        title: "The Future of Healing",
        author: "Shawn Ginwright",
        source: "Medium",
        type: "article",
        url: "https://medium.com/@ginwright/the-future-of-healing-shifting-from-trauma-informed-care-to-healing-centered-engagement-634f557ce69c",
        description: "A paradigm shift from trauma-informed care to healing-centered engagement in education.",
        discussionPrompts: [
          "How can we move from fixing problems to fostering healing?",
          "What role does joy play in educational leadership?"
        ]
      }
    ],
    learningPoints: [
      "Understanding healing-centered approaches",
      "Building resilience in yourself and others",
      "Creating cultures of care and restoration",
      "Celebrating growth and transformation"
    ],
    starCompassValues: ["Healing", "Resilience", "Joy", "Transformation"]
  }
};

// Helper function to get content for any module
export function getModuleContentData(moduleId: string): ModuleContentData {
  // Return specific content if available, otherwise return default structure
  return moduleContentMap[moduleId] || {
    learningPoints: [
      "Core concepts and theoretical frameworks",
      "Practical tools and actionable techniques", 
      "Real-world application examples",
      "Effective team collaboration strategies"
    ],
    activityDescription: "Engage with the content through this interactive exercise designed to deepen your understanding and build connections with your team.",
    reflectionPrompts: [
      "What insights or questions emerged for you during this module?",
      "How will you apply these concepts in your leadership practice?",
      "What connections do you see between this content and your experiences?"
    ]
  };
}