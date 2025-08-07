// Module content data following the comprehensive ILP template

interface ModuleContentData {
  educator?: {
    name: string;
    title: string;
    school: string;
    bio: string;
    videoUrl: string;
    imageUrl?: string;
    imageCitation?: string;
    relevance?: string;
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
  narrativeContent?: string[];
}

const moduleContentMap: Record<string, ModuleContentData> = {
  "1.1": {
    educator: {
      name: "Dr. Sharonica Hardin-Bartley",
      title: "Superintendent",
      school: "University City School District",
      bio: "An outspoken advocate for equity, trauma-informed practices and student voice in education, Dr. Hardin-Bartley has served as superintendent of The School District of University City since July 2016. She is a native of St. Louis who grew up in north city and is a graduate of Lafayette High School. Dr. Hardin-Bartley holds an undergraduate degree in elementary education and special education from Harris-Stowe State University, an M.A. in Education Administration from Saint Louis University, and a Ph.D. in Educational Leadership and Policy Studies from the University of Missouri-St. Louis. She is a regional and national speaker on integrating health and well-being, student equity, restorative practices, and student voice in the school community.",
      videoUrl: "https://youtu.be/fytMEuJsDaQ?feature=shared",
      imageUrl: "/assets/download_1754606715402.jpg",
      imageCitation: "University City School District Facebook",
      relevance: "Dr. Hardin-Bartley exemplifies the self-awareness principles central to this module. Her leadership journey from growing up in north St. Louis to becoming a superintendent demonstrates deep personal reflection and understanding of how one's background shapes leadership perspective. Her advocacy for trauma-informed practices requires exceptional self-awareness to recognize how personal and collective trauma impacts educational environments. By integrating student voice and equity into every decision, she models how self-aware leaders use their understanding of themselves to create inclusive spaces where all stakeholders can thrive."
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
        title: "The Golden Circle",
        author: "Simon Sinek",
        source: "SimonSinek.com",
        type: "article",
        url: "https://simonsinek.com/golden-circle/",
        description: "Discover the Golden Circle framework - how great leaders inspire action by starting with WHY rather than WHAT they do.",
        discussionPrompts: [
          "How does starting with 'why' change your approach to leadership?",
          "What is your personal 'why' as a leader?"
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
    starCompassValues: ["Self-Awareness", "Emotional Intelligence", "Mindfulness", "Growth Mindset"],
    narrativeContent: [
      "Welcome to Module 1.1: Introduction to Self-Awareness, the foundational module in your journey toward inclusive leadership. This module establishes the critical importance of self-awareness as the cornerstone of effective leadership, particularly in educational settings where your influence shapes not only organizational culture but also the lives of students, educators, and communities. Through this module, you will explore how deepening your understanding of yourself—your emotions, reactions, biases, and patterns—directly enhances your ability to lead with authenticity, empathy, and impact.",
      
      "Self-awareness in leadership extends far beyond simple introspection. It encompasses a sophisticated understanding of how your internal states influence your external actions, decisions, and relationships. Research consistently demonstrates that leaders with high self-awareness create more innovative, productive, and psychologically safe environments. In educational contexts, this translates to schools where diversity is celebrated, challenges are met with resilience, and every member of the community feels valued and heard. This module will guide you through evidence-based practices for developing this crucial leadership capacity.",
      
      "The journey begins with understanding the neuroscience of self-awareness. Our brains are constantly processing vast amounts of information, much of it below the threshold of consciousness. Emotional reactions often occur milliseconds before rational thought engages, influencing our perceptions and decisions in ways we may not recognize. By developing what Daniel Goleman calls 'emotional intelligence,' leaders can create a pause between stimulus and response, allowing for more intentional, values-aligned actions. This neurological understanding provides the foundation for the practical techniques you'll explore throughout the module.",
      
      "A critical component of self-awareness is recognizing and managing your emotional triggers—those situations, words, or behaviors that provoke strong emotional responses. In educational leadership, these triggers might include resistance to change, criticism of your initiatives, or challenges to your authority. Rather than viewing these triggers as weaknesses to hide, this module reframes them as valuable data points that reveal areas for growth and development. You'll learn to map your trigger patterns, understand their origins, and develop strategies for responding constructively when activated.",
      
      "The module also addresses the vital connection between self-awareness and inclusive leadership. Our unconscious biases, shaped by our experiences and cultural contexts, influence how we perceive and interact with others. Without awareness of these biases, even well-intentioned leaders can perpetuate systems of inequity. Through structured reflection exercises and perspective-taking activities, you'll begin to identify your own biases and understand how they might impact your leadership decisions, from hiring practices to student discipline policies.",
      
      "Building a sustainable practice of self-awareness requires more than occasional reflection; it demands the integration of mindfulness practices into your daily leadership routine. This module introduces evidence-based mindfulness techniques specifically adapted for busy educational leaders. These practices, ranging from brief breathing exercises to structured reflection protocols, help you maintain awareness even in high-pressure situations. You'll learn to create 'mindful moments' throughout your day, transforming routine activities into opportunities for increased awareness.",
      
      "The culminating activity of this module—creating your personal awareness map—synthesizes your learning into a practical tool for ongoing development. This visual representation of your leadership patterns, emotional triggers, strengths, and growth areas serves as both a snapshot of your current self-awareness and a roadmap for continued growth. Through guided exercises, you'll identify patterns in your leadership behavior, map the connections between your emotions and actions, and establish concrete practices for maintaining and deepening your self-awareness.",
      
      "As you complete this foundational module, you'll possess not only a deeper understanding of yourself but also a toolkit of practices for maintaining and expanding that awareness. The insights gained here will inform every subsequent module in your leadership journey, as self-awareness provides the lens through which all other leadership competencies are developed and refined. Remember, self-awareness is not a destination but a continuous journey of discovery, growth, and transformation that enriches both your leadership practice and your life as a whole."
    ]
  },
  
  "1.2": {
    educator: {
      name: "Michael Chen",
      title: "Assistant Superintendent",
      school: "St. Louis Public Schools",
      bio: "Michael Chen champions narrative-based learning and believes that sharing our stories builds stronger, more inclusive communities. His work focuses on creating safe spaces for authentic dialogue.",
      videoUrl: "https://www.youtube.com/watch?v=iCvmsMzlF7o",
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
    starCompassValues: ["Courage", "Authenticity", "Empathy", "Connection"],
    narrativeContent: [
      "Module 1.2: The Power of Your Leadership Journey introduces a transformative approach to leadership development through the lens of personal narrative. This module recognizes that every leader's journey is unique, shaped by experiences, challenges, triumphs, and failures that form the foundation of their leadership philosophy. By examining and articulating your leadership story, you gain powerful insights into your values, motivations, and the authentic leadership style that emerges from your lived experiences.",
      
      "The concept of narrative leadership draws from extensive research in psychology, neuroscience, and organizational behavior. Stories are how humans make sense of complex experiences and transmit wisdom across generations. When leaders share their authentic stories—including vulnerabilities and failures alongside successes—they create profound connections with their teams. This module, featuring insights from Brené Brown's groundbreaking work on vulnerability and courage, demonstrates how sharing your leadership journey builds trust, inspires others, and creates cultures of psychological safety essential for innovation and growth.",
      
      "Your leadership journey began long before your first formal leadership role. The experiences of your childhood, your early observations of authority figures, moments of injustice or inspiration—all these elements contribute to your leadership worldview. This module guides you through a structured exploration of these formative experiences, helping you identify the pivotal moments that shaped your understanding of power, influence, and responsibility. Through guided reflection exercises, you'll uncover the often-unconscious beliefs and assumptions that drive your leadership decisions today.",
      
      "A crucial aspect of examining your leadership journey involves confronting the challenges and failures that tested your resolve and shaped your character. In educational leadership, these might include initiatives that didn't succeed, difficult personnel decisions, or moments when you fell short of your own values. Rather than hiding these experiences, this module encourages you to mine them for wisdom. Research shows that leaders who openly discuss their failures and the lessons learned create environments where innovation thrives, as team members feel safe to take risks and learn from mistakes.",
      
      "The module also explores how your leadership journey intersects with issues of identity, privilege, and social justice. Your experiences of advantage or marginalization, your cultural background, and your various identities all influence how you navigate leadership challenges and opportunities. Through facilitated discussions and perspective-taking exercises, you'll examine how your journey has shaped your understanding of equity and inclusion. This awareness is essential for educational leaders working to create schools that serve all students effectively, regardless of their backgrounds or circumstances.",
      
      "Crafting your leadership narrative is both an act of self-discovery and a practical leadership tool. This module provides frameworks for organizing your experiences into a coherent narrative that can be adapted for different audiences and purposes. Whether you're inspiring your staff at the beginning of a school year, advocating for resources from the school board, or mentoring emerging leaders, your authentic story becomes a powerful vehicle for influence and connection. You'll practice telling your story in ways that inspire action while maintaining appropriate professional boundaries.",
      
      "The collaborative dimension of this module enriches the experience exponentially. As you share your journey with peers and listen to theirs, patterns emerge that transcend individual experiences. You'll discover common challenges faced by educational leaders, diverse approaches to overcoming obstacles, and the universal human elements that connect all leadership journeys. This sharing creates a learning community where vulnerability is strength, where diverse perspectives enrich understanding, and where mutual support sustains leaders through challenges.",
      
      "By the module's conclusion, you will have crafted a leadership narrative that serves multiple purposes: a source of personal clarity about your values and purpose, a tool for connecting authentically with others, and a foundation for continued growth. Your story is not static; it continues to evolve with each new experience and challenge. This module equips you with the skills to continually reflect on and integrate new chapters of your journey, ensuring that your leadership remains grounded in authenticity while responsive to changing contexts and needs.",
      
      "The insights gained from exploring your leadership journey extend far beyond personal development. Leaders who understand and can articulate their journeys create organizations with clear values and strong cultures. They make decisions aligned with their authentic selves rather than external pressures. They inspire others not through position or power but through the courage to be vulnerable and the wisdom gained from their experiences. As you move forward in the program, your leadership narrative becomes the thread that connects all subsequent learning, grounding new skills and knowledge in the authentic foundation of who you are as a leader."
    ]
  },

  "2.1": {
    educator: {
      name: "Dr. Lisa Thompson",
      title: "Director of Curriculum",
      school: "Parkway School District",
      bio: "Dr. Thompson specializes in systems thinking and data-driven decision making. She has pioneered approaches that balance analytical rigor with human-centered design in education.",
      videoUrl: "https://www.youtube.com/watch?v=HOPfVVMCw5w",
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
    starCompassValues: ["Systems Thinking", "Analysis", "Strategic Planning", "Pattern Recognition"],
    narrativeContent: [
      "Module 2.1: Systems Thinking and Data Analysis introduces you to the powerful frameworks that enable leaders to understand and navigate the complex, interconnected nature of educational organizations. In today's educational landscape, challenges rarely exist in isolation. A decrease in student achievement might connect to teacher morale, community economics, district policies, and societal trends. This module equips you with the analytical tools and systemic perspectives necessary to identify these connections, understand their implications, and develop interventions that address root causes rather than symptoms.",
      
      "Systems thinking represents a fundamental shift from linear, cause-and-effect reasoning to understanding circular causality, feedback loops, and emergent properties. Drawing from Peter Senge's seminal work on learning organizations, this module demonstrates how educational systems are living entities where changes in one area ripple throughout the organization in both predictable and surprising ways. You'll learn to map these systems, identify leverage points where small changes can yield significant impacts, and anticipate unintended consequences of well-intentioned interventions.",
      
      "The integration of data analysis with systems thinking creates a powerful leadership approach that balances intuition with evidence. Modern educational leaders have access to unprecedented amounts of data—from standardized test scores to attendance patterns, from classroom observations to community demographics. However, data without systemic understanding can lead to misguided decisions. This module teaches you to use data as a lens for understanding system dynamics, identifying patterns that reveal underlying structures, and measuring the impact of systemic interventions over time.",
      
      "A critical component of this module involves understanding feedback loops—the mechanisms through which systems self-regulate and evolve. In schools, positive feedback loops might include how teacher collaboration leads to improved instruction, which increases student engagement, which in turn energizes teachers. Negative feedback loops might involve how punitive discipline policies lead to disengagement, increased behavioral issues, and further punitive responses. By mapping these loops, leaders can identify intervention points that shift systems toward positive, self-reinforcing cycles of improvement.",
      
      "The module also addresses the human dimension of systems and data. Behind every data point is a student, a teacher, a family with hopes, struggles, and potential. Effective leaders use data to illuminate human experiences, not obscure them. You'll learn to disaggregate data to reveal inequities, to look beyond averages to understand individual trajectories, and to use quantitative insights to inform qualitative understanding. This humanistic approach to data ensures that systemic improvements serve the real needs of your educational community.",
      
      "Practical application is central to mastering systems thinking and data analysis. Through case studies drawn from real educational contexts, you'll practice identifying system boundaries, mapping stakeholder relationships, and analyzing data patterns. You'll learn to use tools like causal loop diagrams, stock and flow models, and statistical analysis techniques adapted for educational settings. These exercises build your capacity to quickly assess complex situations, identify key variables, and develop strategic responses based on systemic understanding.",
      
      "The module culminates in applying systems thinking to a challenge within your own educational context. You'll select a persistent issue—perhaps chronic absenteeism, achievement gaps, or teacher retention—and apply the frameworks learned to develop a comprehensive analysis. This includes mapping the system surrounding the issue, identifying data sources that illuminate system dynamics, analyzing feedback loops that maintain the current state, and proposing interventions designed to shift the system toward improved outcomes.",
      
      "As you complete this module, you'll possess a transformed perspective on educational leadership. Problems that once seemed isolated will reveal their systemic nature. Data that once seemed overwhelming will organize into meaningful patterns. Most importantly, you'll understand how to lead change efforts that account for system complexity, leverage feedback loops for sustainable improvement, and use evidence to guide decisions while maintaining focus on human outcomes. These capabilities position you to lead educational transformation that is both strategic and sustainable."
    ]
  },

  "3.1": {
    educator: {
      name: "Maria Rodriguez",
      title: "Principal",
      school: "Confluence Academy",
      bio: "Maria Rodriguez has built a school culture centered on belonging and community. Her leadership demonstrates how aligning values with action creates transformative educational environments.",
      videoUrl: "https://www.youtube.com/watch?v=u4ZoJKF_VuA",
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
    starCompassValues: ["Purpose", "Alignment", "Trust", "Inspiration"],
    narrativeContent: [
      "Module 3.1: Values Alignment and Purpose-Driven Leadership explores the fundamental question at the heart of authentic leadership: Why do you lead? This module guides you through a deep exploration of your core values, helps you articulate a compelling leadership purpose, and demonstrates how aligning actions with values creates the foundation for sustained impact and fulfillment. In educational settings, where the stakes involve shaping young lives and communities, purpose-driven leadership becomes not just beneficial but essential for creating meaningful, lasting change.",
      
      "The journey begins with understanding the distinction between surface-level goals and deep-seated values. While goals focus on what you want to achieve, values represent who you want to be in the process. Educational leaders often cite goals like 'improving test scores' or 'increasing graduation rates,' but these metrics only gain meaning when connected to deeper values like equity, human potential, or social justice. This module employs evidence-based frameworks to help you excavate your authentic values from beneath layers of professional expectations and societal pressures.",
      
      "Simon Sinek's concept of 'Starting with Why' provides a cornerstone framework for this exploration. Great leaders, Sinek argues, inspire action not by focusing on what they do or how they do it, but by clearly articulating why they do it. In education, this 'why' might center on beliefs about human potential, commitments to social justice, or visions of community transformation. Through structured exercises and peer dialogue, you'll craft your own 'why' statement—a clear, compelling articulation of your leadership purpose that will guide decisions and inspire others throughout your career.",
      
      "Values alignment extends beyond personal clarity to organizational coherence. Many educational institutions suffer from a disconnect between stated values and daily practices. Schools may proclaim commitment to 'every child's success' while maintaining systems that predictably fail certain groups of students. This module teaches you to conduct values audits, identifying gaps between espoused and enacted values within your organization. You'll learn strategies for facilitating difficult conversations about these gaps and leading change efforts that bring practices into alignment with stated values.",
      
      "The module addresses a critical challenge in values-based leadership: navigating situations where values conflict. Educational leaders regularly face dilemmas where equally important values pull in different directions—individual student needs versus collective resources, innovation versus stability, accountability versus autonomy. Rather than viewing these as problems to solve, this module reframes values conflicts as creative tensions that, when skillfully managed, drive organizational growth and innovation. You'll develop frameworks for making decisions when values collide while maintaining integrity and transparency.",
      
      "Building trust through consistent values alignment forms another crucial component of this module. Research consistently shows that trust is the foundation of effective leadership, particularly in educational settings where collaboration and vulnerability are essential for growth. When leaders consistently act in alignment with their stated values—especially when it's difficult or costly—they build reservoirs of trust that sustain organizations through challenges. You'll examine case studies of leaders who built or broke trust through their alignment or misalignment with values, extracting principles for your own practice.",
      
      "The practical application of purpose-driven leadership requires translating abstract values into concrete behaviors and systems. This module provides tools for operationalizing values through decision-making frameworks, communication strategies, and organizational structures. You'll learn to use your values as criteria for evaluating initiatives, as foundations for difficult conversations, and as north stars during organizational turbulence. The goal is not perfection but rather conscious, continuous effort to close the gap between values and actions.",
      
      "The module culminates in creating your Leadership Purpose Statement and Values Action Plan. This comprehensive document articulates your core values, your leadership 'why,' and specific commitments for living these values in your daily practice. Through peer feedback and iterative refinement, you'll develop a statement that is both personally authentic and professionally powerful. This becomes a living document that you'll revisit throughout your career, updating as you grow while maintaining connection to your core purpose.",
      
      "Completing this module provides you with an unshakeable foundation for leadership decisions and actions. When faced with political pressures, resource constraints, or resistant stakeholders, your clear purpose and values serve as guideposts for navigating complexity with integrity. Moreover, your ability to articulate and model values-based leadership inspires others to connect with their own purposes, creating ripple effects that transform organizational culture. As you progress through subsequent modules, this clarity of purpose infuses all other leadership competencies with meaning and direction."
    ]
  },

  "4.1": {
    educator: {
      name: "Dr. James Wilson",
      title: "Superintendent",
      school: "Normandy Schools Collaborative",
      bio: "Dr. Wilson leads with a focus on healing-centered engagement and restorative practices. His work demonstrates how addressing trauma and building resilience creates stronger learning communities.",
      videoUrl: "https://www.youtube.com/watch?v=CbsqlGNL2Hk",
    },
    professional: {
      name: "Dr. Shawn Ginwright",
      title: "Professor and Author",
      expertise: "Healing-Centered Engagement",
      description: "Dr. Ginwright's pioneering work on healing-centered engagement offers transformative approaches to supporting youth and communities.",
      videoUrl: "https://www.youtube.com/watch?v=bS8ZPcHINEM",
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
    starCompassValues: ["Healing", "Resilience", "Joy", "Transformation"],
    narrativeContent: [
      "Module 4.1: Healing-Centered Leadership and Resilience represents a paradigm shift in educational leadership, moving beyond merely managing trauma to actively fostering healing, joy, and collective resilience. This module, grounded in Dr. Shawn Ginwright's revolutionary framework of healing-centered engagement, recognizes that educational communities—particularly those serving marginalized populations—need leaders who understand trauma's impact while focusing on strengths, possibilities, and restoration. You'll explore how to create educational environments that don't just help people cope but enable them to thrive.",
      
      "Traditional approaches to trauma in education often focus on deficits—what's wrong, what's broken, what needs fixing. While understanding trauma's impact remains important, healing-centered leadership takes a fundamentally different approach. It asks not 'What's wrong with you?' but 'What's right with you?' and 'What happened to you?' This asset-based perspective recognizes that the same communities that experience trauma also possess tremendous wisdom, resilience, and capacity for healing. Your role as a leader is to create conditions where these strengths can flourish.",
      
      "The neuroscience of healing and resilience provides crucial insights for educational leaders. Chronic stress and trauma create physiological changes that impact learning, behavior, and relationships. However, research also reveals the brain's remarkable plasticity—its ability to form new neural pathways throughout life. This module explores evidence-based practices that promote healing at the neurological level, including the power of positive relationships, predictable environments, and opportunities for joy and play. You'll learn to design educational experiences that actively rewire brains toward resilience and growth.",
      
      "A distinguishing feature of healing-centered leadership is its emphasis on collective rather than individual healing. While individual therapy and support remain important, this approach recognizes that healing happens in community. The module explores how to facilitate healing circles, create rituals that process collective grief and celebrate collective joy, and build networks of mutual support. You'll learn from indigenous wisdom traditions that have long understood healing as a communal practice, adapting these insights for contemporary educational settings.",
      
      "Joy and celebration, often overlooked in discussions of educational leadership, take center stage in this module. Dr. Ginwright's framework emphasizes that healing requires more than processing pain—it demands active cultivation of joy, creativity, and possibility. You'll explore how to integrate celebration into school culture, create opportunities for creative expression, and use humor and play as tools for building resilience. This isn't about toxic positivity or ignoring real challenges, but rather about ensuring that joy coexists with struggle, providing the emotional resources necessary for sustained transformation.",
      
      "The module addresses the crucial topic of leader self-care and collective care. Educational leaders, particularly those working in high-stress environments, often experience secondary trauma and burnout. Traditional self-care advice—take a bath, practice yoga—fails to address systemic issues that create unsustainable conditions. This module introduces concepts of collective care, where communities create structures that support everyone's wellbeing. You'll develop personal practices for maintaining your own resilience while also learning to build organizational cultures that sustain rather than deplete their members.",
      
      "Practical application focuses on conducting a healing-centered assessment of your educational environment. You'll learn to identify both sources of harm and existing assets for healing within your community. This includes mapping relationships that provide support, spaces that offer respite, practices that build resilience, and cultural traditions that foster healing. Based on this assessment, you'll develop a healing-centered action plan that builds on existing strengths while addressing areas where additional support is needed.",
      
      "The culmination of this module involves designing a signature healing-centered practice for your educational community. This might be a regular celebration ritual, a peer support program, a creative expression initiative, or a restorative justice circle. The key is that it emerges from your community's specific needs and strengths, incorporates joy alongside processing difficulty, and creates sustainable structures for ongoing healing. You'll pilot this practice and refine it based on community feedback.",
      
      "As you complete this module, you emerge with a transformed understanding of educational leadership. Rather than seeing yourself primarily as a manager of systems or instructor of content, you understand your role as a curator of healing spaces, a facilitator of collective resilience, and a champion of joy alongside justice. This healing-centered approach doesn't ignore the real challenges facing educational communities—poverty, racism, trauma—but it refuses to let these challenges define the entirety of the narrative. You lead from a place of hope, grounded in evidence that healing is possible and that educational spaces can be sites of restoration and transformation.",
      
      "The impact of healing-centered leadership extends far beyond individual wellbeing. Schools led through this framework show improved academic outcomes, reduced disciplinary issues, increased staff retention, and stronger community partnerships. More importantly, they become spaces where young people learn not just academic content but also how to heal, how to support others' healing, and how to create more just and joyful communities. As you integrate healing-centered practices with the self-awareness, systems thinking, and values alignment developed in previous modules, you become a leader capable of transforming not just schools but entire communities."
    ]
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