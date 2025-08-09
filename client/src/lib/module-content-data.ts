// Module content data following the comprehensive ILP template
import sharonicaImage from '@assets/download_1754606715402.jpg';
import susanColongeloImage from '@assets/download_1754669391272.jpg';
import kelvinAdamsImage from '@assets/download_1754673144530.jpg';
import yemiAkandeImage from '@assets/Akande_Bartsch_Yemi_1754679615337.jpg';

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
      bio: "An outspoken advocate for equity, trauma-informed practices and student voice in education, Dr. Hardin-Bartley has served as superintendent of The School District of University City since July 2016. She is a native of St. Louis who grew up in north city and is a graduate of Lafayette High School. Dr. Hardin-Bartley holds an undergraduate degree in elementary education and special education from Harris-Stowe State University, an M.A. in Education Administration from Saint Louis University, and a Ph.D. in Educational Leadership and Policy Studies from the University of Missouri-St. Louis.",
      videoUrl: "https://youtu.be/fytMEuJsDaQ?feature=shared",
      imageUrl: sharonicaImage,
      imageCitation: "University City School District Facebook",
      relevance: "Dr. Hardin-Bartley exemplifies the self-awareness principles central to this module. Her leadership journey from growing up in north St. Louis to becoming a superintendent demonstrates deep personal reflection and understanding of how one's background shapes leadership perspective. By integrating student voice and equity into every decision, she models how self-aware leaders use their understanding of themselves to create inclusive spaces where all stakeholders can thrive."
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
      "Understanding value networks as interconnected systems of mutual benefit",
      "Mapping value flows between stakeholders in your professional ecosystem",
      "Identifying hidden value exchanges and untapped network potential",
      "Building reciprocal relationships that amplify collective impact"
    ],
    activityDescription: "Create a comprehensive value network map identifying stakeholders, value exchanges, and opportunities for mutual benefit in your professional ecosystem.",
    activityPrompts: [
      "Who are the key stakeholders in your value network and what value do they contribute?",
      "What value do you provide to different parts of your network?",
      "Where are the gaps or imbalances in your current value exchanges?"
    ],
    reflectionPrompts: [
      "How has mapping your value network changed your understanding of professional relationships?",
      "What opportunities for creating mutual value have you discovered?",
      "How can you strengthen reciprocal value exchanges in your network?"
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
      name: "Susan Colangelo",
      title: "Founder and Executive Director",
      school: "Story Stitchers",
      bio: "Susan Colangelo founded Story Stitchers, an organization that amplifies the voices of youth through storytelling, film, and art. Her innovative approach to narrative leadership has transformed how young people share their experiences and build community connections. Through Story Stitchers, she creates platforms for authentic youth voices to drive social change and foster understanding across diverse communities.",
      videoUrl: "https://www.youtube.com/watch?v=rH_6uY4FsaY",
      imageUrl: susanColongeloImage,
      imageCitation: "Women's Organization for Achievement in St. Louis",
      relevance: "Susan Colangelo's work with Story Stitchers exemplifies the power of personal narratives in leadership, central to Module 1.2. Her dedication to elevating youth voices demonstrates how sharing authentic stories builds empathy, creates connections, and drives meaningful change. Through her leadership, she shows how vulnerability and storytelling become powerful tools for community transformation and inclusive leadership development."
    },
    professional: {
      name: "Marshall Ganz",
      title: "Senior Lecturer in Public Policy",
      expertise: "Public Narrative and Organizing",
      description: "Marshall Ganz teaches leadership, organizing, and civil society at Harvard Kennedy School. His framework of 'Public Narrative' - Story of Self, Story of Us, and Story of Now - has transformed how leaders use storytelling to inspire action and build movements for social change.",
      videoUrl: "https://youtu.be/g7CW_10C7lQ?feature=shared",
      videoTitle: "The Power of Story in Social Movements"
    },
    readings: [
      {
        title: "Public Narrative, Collective Action, and Power",
        author: "Marshall Ganz",
        source: "Harvard Kennedy School",
        type: "article",
        url: "https://dash.harvard.edu/server/api/core/bitstreams/7312037d-c817-6bd4-e053-0100007fdf3b/content",
        description: "Marshall Ganz's foundational framework for using narrative as a leadership practice to motivate urgent action. Learn how Story of Self, Story of Us, and Story of Now create the emotional foundation for collective action.",
        discussionPrompts: [
          "How does your Story of Self connect to your leadership purpose?",
          "What shared values emerge when we explore our Story of Us?",
          "How can we use Story of Now to inspire urgent action?"
        ]
      },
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
      "Analyzing value creation patterns in professional networks",
      "Understanding network effects and how value multiplies through connections",
      "Identifying strategic network positions that maximize value flow",
      "Leveraging weak ties to access diverse resources and opportunities"
    ],
    activityDescription: "Analyze your value network to identify strategic connections, value multipliers, and opportunities to strengthen reciprocal exchanges that benefit all stakeholders.",
    activityPrompts: [
      "Which connections in your network serve as value multipliers or bridges?",
      "How can you strengthen weak ties to access new resources and perspectives?",
      "What value exchanges could be rebalanced for greater mutual benefit?"
    ],
    reflectionPrompts: [
      "How has analyzing value flows changed your approach to professional relationships?",
      "What network positions could amplify your ability to create value?",
      "How can you foster more reciprocal value exchanges in your network?"
    ],
    starCompassValues: ["Courage", "Authenticity", "Empathy", "Connection"],
    narrativeContent: [
      "Module 1.2: The Power of Your Leadership Journey introduces a transformative approach to leadership development through the lens of personal narrative. This module recognizes that every leader's journey is unique, shaped by experiences, challenges, triumphs, and failures that form the foundation of their leadership philosophy. By examining and articulating your leadership story, you gain powerful insights into your values, motivations, and the authentic leadership style that emerges from your lived experiences.",
      
      "The concept of narrative leadership draws from extensive research in psychology, neuroscience, and organizational behavior. Stories are how humans make sense of complex experiences and transmit wisdom across generations. When leaders share their authentic stories—including vulnerabilities and failures alongside successes—they create profound connections with their teams. This module, featuring insights from Marshall Ganz's revolutionary 'Public Narrative' framework, demonstrates how the strategic use of Story of Self, Story of Us, and Story of Now builds trust, inspires collective action, and creates the emotional foundation necessary for sustainable social change and organizational transformation.",
      
      "Your leadership journey began long before your first formal leadership role. The experiences of your childhood, your early observations of authority figures, moments of injustice or inspiration—all these elements contribute to your leadership worldview. This module guides you through a structured exploration of these formative experiences, helping you identify the pivotal moments that shaped your understanding of power, influence, and responsibility. Through guided reflection exercises, you'll uncover the often-unconscious beliefs and assumptions that drive your leadership decisions today.",
      
      "A crucial aspect of examining your leadership journey involves confronting the challenges and failures that tested your resolve and shaped your character. In educational leadership, these might include initiatives that didn't succeed, difficult personnel decisions, or moments when you fell short of your own values. Rather than hiding these experiences, this module encourages you to mine them for wisdom. Research shows that leaders who openly discuss their failures and the lessons learned create environments where innovation thrives, as team members feel safe to take risks and learn from mistakes.",
      
      "The module also explores how your leadership journey intersects with issues of identity, privilege, and social justice. Your experiences of advantage or marginalization, your cultural background, and your various identities all influence how you navigate leadership challenges and opportunities. Through facilitated discussions and perspective-taking exercises, you'll examine how your journey has shaped your understanding of equity and inclusion. This awareness is essential for educational leaders working to create schools that serve all students effectively, regardless of their backgrounds or circumstances.",
      
      "Crafting your leadership narrative is both an act of self-discovery and a practical leadership tool. This module provides frameworks for organizing your experiences into a coherent narrative that can be adapted for different audiences and purposes. Whether you're inspiring your staff at the beginning of a school year, advocating for resources from the school board, or mentoring emerging leaders, your authentic story becomes a powerful vehicle for influence and connection. You'll practice telling your story in ways that inspire action while maintaining appropriate professional boundaries.",
      
      "The collaborative dimension of this module enriches the experience exponentially. As you share your journey with peers and listen to theirs, patterns emerge that transcend individual experiences. You'll discover common challenges faced by educational leaders, diverse approaches to overcoming obstacles, and the universal human elements that connect all leadership journeys. This sharing creates a learning community where vulnerability is strength, where diverse perspectives enrich understanding, and where mutual support sustains leaders through challenges.",
      
      "By the module's conclusion, you will have crafted a leadership narrative that serves multiple purposes: a source of personal clarity about your values and purpose, a tool for connecting authentically with others, and a foundation for continued growth. Your story is not static; it continues to evolve with each new experience and challenge. This module equips you with the skills to continually reflect on and integrate new chapters of your journey, ensuring that your leadership remains grounded in authenticity while responsive to changing contexts and needs.",
      
      "The insights gained from exploring your leadership journey extend far beyond personal development. Leaders who understand and can articulate their journeys create organizations with clear values and strong cultures. They make decisions aligned with their authentic selves rather than external pressures. They inspire others not through position or power but through the courage to be vulnerable and the wisdom gained from their experiences. As you move forward in the program, your leadership narrative becomes the thread that connects all subsequent learning, grounding new skills and knowledge in the authentic foundation of who you are as a leader."
    ]
  },

  "1.3": {
    educator: {
      name: "Kelvin Adams",
      title: "Superintendent",
      school: "St. Louis Public Schools",
      bio: "Kelvin Adams serves as Superintendent of St. Louis Public Schools, bringing transformative leadership focused on equity, innovation, and student success. His leadership philosophy centers on creating systems that serve all students effectively while building strong community partnerships. Adams champions data-driven decision-making and values-based leadership to drive systemic change in urban education.",
      videoUrl: "https://www.youtube.com/watch?v=mX5icEy1Nyk",
      imageUrl: kelvinAdamsImage,
      imageCitation: "St. Louis Community Foundation",
      relevance: "Kelvin Adams exemplifies the complexity navigation skills central to Module 1.3. His work leading a large urban school district demonstrates how leaders must make decisions in complex environments with multiple stakeholders, competing priorities, and uncertain outcomes. His approach to navigating these complexities while maintaining clear values provides practical insights for educational leaders working in challenging contexts."
    },
    professional: {
      name: "Dave Snowden",
      title: "Founder and Chief Scientific Officer",
      expertise: "Cynefin Framework and Complexity Science",
      description: "Dave Snowden created the Cynefin Framework, a revolutionary decision-making framework that helps leaders navigate different contexts - from simple to chaotic. His work transforms how we understand and respond to complexity in organizations.",
      videoUrl: "https://www.youtube.com/watch?v=N7oz366X0-8",
      videoTitle: "The Cynefin Framework for Decision-Making"
    },
    readings: [
      {
        title: "A Leader's Framework for Decision Making",
        author: "David J. Snowden and Mary E. Boone",
        source: "Harvard Business Review",
        type: "article",
        url: "https://hbr.org/2007/11/a-leaders-framework-for-decision-making",
        description: "Learn how the Cynefin Framework helps leaders match their actions to the context - simple, complicated, complex, chaotic, or disorder. Essential reading for navigating uncertainty in educational leadership.",
        discussionPrompts: [
          "Which domain does most of your daily work fall into?",
          "How do you shift your leadership approach across different domains?",
          "What happens when we apply simple solutions to complex problems?"
        ]
      },
      {
        title: "Managing Complexity in Schools",
        author: "Michael Fullan",
        source: "Educational Leadership",
        type: "article",
        url: "https://www.michaelfullan.ca/wp-content/uploads/2016/06/13396052090.pdf",
        description: "Practical strategies for leading in complex educational environments where cause and effect are not always clear.",
        discussionPrompts: [
          "How do you balance accountability with innovation?",
          "What emergent patterns do you see in your organization?"
        ]
      }
    ],
    learningPoints: [
      "Building collaborative value networks across organizational boundaries",
      "Creating network governance structures that ensure equitable value distribution",
      "Facilitating value co-creation between diverse stakeholders",
      "Measuring network health through reciprocity and trust indicators"
    ],
    activityDescription: "Design a collaborative value network that connects diverse stakeholders around shared goals, ensuring equitable value distribution and mutual benefit.",
    activityPrompts: [
      "How can you connect previously isolated stakeholders to create new value?",
      "What governance structures would ensure fair value distribution in your network?",
      "Where are opportunities for value co-creation between unlikely partners?"
    ],
    reflectionPrompts: [
      "How has thinking about collaborative value networks changed your leadership approach?",
      "What barriers to value sharing have you identified in your organization?",
      "How can you measure the health and reciprocity of your value networks?"
    ],
    starCompassValues: ["Adaptability", "Systems Thinking", "Pattern Recognition", "Contextual Intelligence"],
    narrativeContent: [
      "Module 1.3: Navigating Complexity with the Cynefin Framework introduces a revolutionary approach to decision-making in complex educational environments. This module equips you with Dave Snowden's Cynefin Framework, enabling you to recognize different types of problems and match your leadership response to the context, moving beyond one-size-fits-all solutions.",
      
      "Educational leadership operates in an increasingly complex world where simple cause-and-effect relationships rarely exist. The Cynefin Framework, developed by Dave Snowden, provides a powerful lens for understanding five distinct domains of problems: Simple (now called Clear), Complicated, Complex, Chaotic, and Disorder. Each domain requires fundamentally different approaches to leadership, decision-making, and action. This module teaches you to recognize which domain you're operating in and adjust your leadership accordingly.",
      
      "In the Simple domain, best practices exist and can be applied universally. These are situations where cause and effect are obvious to all - like following established safety protocols or implementing standardized testing procedures. Here, leaders can sense, categorize, and respond with known solutions. However, the danger lies in assuming all problems are simple when many educational challenges are far more nuanced.",
      
      "The Complicated domain involves problems where cause and effect exist but require analysis or expertise to understand - like designing a new curriculum or implementing a district-wide technology system. Multiple right answers may exist, and leaders must sense, analyze, and respond by engaging appropriate experts. Good practices, rather than best practices, guide action in this space.",
      
      "The Complex domain - where most transformational educational work occurs - is characterized by unknown unknowns. Cause and effect can only be perceived in retrospect, not predicted in advance. Examples include changing school culture, addressing achievement gaps, or fostering innovation. In complexity, leaders must probe first with safe-to-fail experiments, sense emerging patterns, and then respond by amplifying what works and dampening what doesn't. This is the realm of emergent practice.",
      
      "The Chaotic domain represents crisis situations where no cause-and-effect relationships are perceivable - like responding to a school shooting, sudden pandemic, or community tragedy. Here, leaders must act first to establish order, then sense where stability emerges, and finally respond to transform chaos into complexity. This requires decisive action and crisis leadership skills that prioritize immediate safety and stability.",
      
      "Disorder, the fifth domain, occurs when it's unclear which of the other four domains applies. This is often where leaders find themselves initially when confronting new challenges. The priority is gathering information to determine which domain you're actually operating in, breaking the situation down into constituent parts where different domains might apply to different aspects of the problem.",
      
      "This module transforms how you approach leadership challenges by providing a meta-framework for decision-making. You'll learn to recognize the signs of each domain, understand the dangers of applying the wrong approach, and develop the contextual intelligence to shift fluidly between domains as situations demand. The Cynefin Framework becomes particularly powerful when leading change initiatives, as it helps you identify which aspects require expertise (complicated), which need experimentation (complex), and which demand immediate action (chaotic). By module's end, you'll possess a sophisticated understanding of complexity that enables more nuanced, effective leadership in the uncertain landscape of modern education."
    ]
  },

  "1.4": {
    educator: {
      name: "Art McCoy",
      title: "Executive Director",
      school: "Gephardt Institute for Civic and Community Engagement, Washington University in St. Louis",
      bio: "Art McCoy leads the Gephardt Institute's efforts to deepen civic engagement and strengthen community partnerships. With extensive experience in educational leadership and community transformation, he brings unique insights into creating gatherings that build authentic connections and drive meaningful change.",
      videoUrl: "https://youtu.be/tNNUQHdAyrc",
      imageUrl: "/assets/download_1754677203085.jpg",
      imageCitation: "Washington University in St. Louis",
      relevance: "Art McCoy's leadership in civic engagement and community building exemplifies how intentional gatherings can transform educational communities. His work at the Gephardt Institute demonstrates the power of purposeful connections to drive social change and educational excellence."
    },
    professional: {
      name: "Priya Parker",
      title: "Conflict Facilitator and Author",
      expertise: "The Art of Gathering",
      description: "Priya Parker's revolutionary approach to gatherings helps leaders create transformative experiences that build community and drive meaningful change.",
      videoUrl: "https://www.ted.com/talks/priya_parker_3_steps_to_turn_everyday_get_togethers_into_transformative_gatherings",
      videoTitle: "3 Steps to Turn Everyday Get-Togethers into Transformative Gatherings"
    },
    readings: [
      {
        title: "The Art of Gathering: How We Meet and Why It Matters",
        author: "Priya Parker",
        source: "Riverhead Books",
        type: "book-excerpt",
        url: "https://www.priyaparker.com/book",
        description: "Learn how to turn routine meetings and gatherings into transformative experiences that build community and drive change.",
        discussionPrompts: [
          "What gatherings in your school need to be transformed?",
          "How can you create more meaningful connections in meetings?"
        ]
      },
      {
        title: "Want to Really Connect at Your Next Family Gathering? Try This",
        author: "Priya Parker",
        source: "TED Ideas",
        type: "article",
        url: "https://ideas.ted.com/want-to-really-connect-at-your-next-family-gathering-try-this/",
        description: "Practical strategies for creating deeper connections through intentional gathering design.",
        discussionPrompts: [
          "How can these principles apply to faculty meetings?",
          "What rituals could transform your team gatherings?"
        ]
      }
    ],
    learningPoints: [
      "Activating dormant ties in your value network for innovation",
      "Creating value through network diversity and bridging connections",
      "Developing network resilience through redundant value pathways",
      "Fostering generative value exchanges that create emergent opportunities"
    ],
    activityDescription: "Map and activate dormant ties in your value network, identifying untapped resources and creating new pathways for value exchange and innovation.",
    activityPrompts: [
      "Which dormant connections in your network hold untapped value?",
      "How can you bridge different value networks to create innovation?",
      "What redundant pathways can ensure network resilience?"
    ],
    reflectionPrompts: [
      "How has activating dormant ties revealed new opportunities?",
      "What value emerged from connecting previously separate networks?",
      "How can you maintain network resilience while fostering innovation?"
    ],
    starCompassValues: ["Connection", "Purpose", "Generosity", "Transformation"],
    narrativeContent: [
      "Module 1.4: The Art of Gathering - Transformative Leadership Through Meaningful Connection explores Priya Parker's revolutionary approach to creating gatherings that transform communities and drive change. This module teaches you to turn routine meetings into powerful experiences that build culture and catalyze action.",
      
      "Every school leader facilitates countless gatherings - faculty meetings, parent conferences, professional development sessions, team huddles, and community events. Yet most of these gatherings fail to achieve their potential, falling into predictable patterns that neither inspire nor transform. Priya Parker's framework reveals how to reimagine these moments as opportunities for genuine connection and meaningful change.",
      
      "The first principle of transformative gathering is embracing a specific, disputable purpose. Too often, our meetings have vague goals like 'share updates' or 'discuss the budget.' Parker challenges us to ask: What is the specific need this gathering addresses? What would be different in the world if this gathering succeeds? A faculty meeting might transform from 'reviewing policies' to 'reimagining how we support struggling students.' This specificity creates energy and focus that generic purposes never achieve.",
      
      "Generous authority represents the second pillar of meaningful gatherings. As a leader, you're not just managing logistics; you're creating and protecting the conditions for transformation. This means setting clear boundaries, making bold choices about who's included and excluded, and taking responsibility for the group's experience. Generous authority isn't about control - it's about service to the gathering's purpose and care for its participants.",
      
      "The third principle - never start with logistics - challenges conventional meeting planning. Instead of beginning with when and where, start with why and how. Design the emotional arc of your gathering. Create rituals that mark beginnings and endings. Introduce elements of surprise or vulnerability that break people out of their usual patterns. Only after you've designed the experience should you consider the practical details.",
      
      "In educational settings, transformative gatherings become particularly powerful. A back-to-school faculty meeting transformed through these principles might begin with teachers sharing stories of their own transformative learning experiences, creating emotional connection before diving into curriculum planning. A parent-teacher conference reimagined might start with both parties sharing their hopes for the child, establishing common ground before addressing challenges.",
      
      "Parker's framework extends to virtual gatherings, increasingly important in modern education. Online meetings aren't inferior versions of in-person gatherings; they're different mediums with unique possibilities. The intimacy of seeing into people's homes, the democracy of equal-sized video boxes, the creative possibilities of breakout rooms - all offer opportunities for connection that in-person meetings lack.",
      
      "The module addresses common gathering challenges in schools: the resistant participant, the dominating voice, the checked-out attendee. Through Parker's lens, these aren't problems to manage but symptoms of gatherings that lack clear purpose and generous authority. When people understand why they're gathered and trust the host's leadership, resistance transforms into engagement.",
      
      "Creating gathering rituals becomes a powerful tool for culture-building. Opening rituals that help people transition from their previous mindset into the gathering space. Closing rituals that help participants carry insights forward. These aren't empty traditions but purposeful practices that deepen impact and meaning. Schools that master the art of gathering create cultures where every interaction has the potential for transformation.",
      
      "By module's end, you'll possess a new lens for viewing every gathering as an opportunity for transformation. You'll understand how to craft purposes that inspire, exercise authority that serves, and design experiences that connect. Most importantly, you'll see gatherings not as obligations to endure but as powerful tools for building the communities and cultures that enable educational excellence."
    ]
  },

  "1.5": {
    educator: {
      name: "Dr. Yemi Akande-Bartsch",
      title: "CEO & Founder",
      school: "Focus STL",
      bio: "Dr. Yemi Akande-Bartsch is the founder and CEO of Focus STL, a leadership development organization dedicated to advancing equity and social justice through transformative leadership programs. With over 20 years of experience in organizational development, diversity, equity, and inclusion work, she brings a unique perspective on cultural transformation that centers marginalized voices and challenges traditional power structures. Her work integrates value network analysis, cultural diagnostics, and intersectional approaches to create more inclusive and equitable organizations.",
      videoUrl: "https://www.youtube.com/watch?v=nFuaR9gIe3E",
      imageUrl: yemiAkandeImage,
      imageCitation: "Focus STL",
      relevance: "Dr. Akande-Bartsch's expertise in organizational culture transformation through an intersectional lens makes her uniquely qualified to guide this module. Her work demonstrates how value network analysis, cultural diagnostics, and intersectionality frameworks can reveal hidden dynamics and create pathways for genuine cultural change in educational institutions."
    },
    professional: {
      name: "Dr. Travis Maclin",
      title: "Educational Innovator",
      expertise: "Granitification vs Assimilation",
      description: "Dr. Maclin's concept of 'granitification' challenges us to preserve and value differences rather than assimilating them, creating richer, more vibrant organizational cultures.",
      videoUrl: "https://www.youtube.com/watch?v=QXsWFgWQr_Y",
      videoTitle: "Granitification"
    },
    readings: [
      {
        title: "Value Networks Explained",
        author: "Verna Allee",
        source: "Video Presentation",
        type: "article",
        url: "https://youtu.be/-PMUvbBtpAY?feature=shared",
        description: "Watch Verna Allee explain value networks and how to map tangible and intangible value flows in organizations.",
        discussionPrompts: [
          "What invisible value exchanges did you discover in your organization?",
          "How do intangible flows (trust, knowledge, influence) differ from formal structures?"
        ]
      },
      {
        title: "Value Network Analysis & Value Conversion",
        author: "Verna Allee",
        source: "TU Delft Open CourseWare",
        type: "article",
        url: "https://ocw.tudelft.nl/wp-content/uploads/Value_Network_Analysis_and_value_conversion_of_tangible_and_intangible_assets.pdf",
        description: "Detailed guide to mapping tangible and intangible flows (information, trust, access, care) in your organization.",
        discussionPrompts: [
          "What value flows in your organization never appear on the org chart?",
          "Where do trust and information flow differently than formal structures suggest?"
        ]
      },
      {
        title: "The Leader's Guide to Corporate Culture",
        author: "Boris Groysberg et al.",
        source: "Harvard Business Review",
        type: "article",
        url: "https://hbr.org/2018/01/the-leaders-guide-to-corporate-culture",
        description: "Explore eight distinct culture styles and assess how they manifest in your organization's artifacts and behaviors.",
        discussionPrompts: [
          "Which culture styles dominate in your organization?",
          "How do espoused values align or conflict with observed behaviors?"
        ]
      },
      {
        title: "Design Justice Network Principles",
        author: "Design Justice Network",
        source: "Design Justice Network",
        type: "article",
        url: "https://designjustice.org/read-the-principles",
        description: "Actionable principles for centering marginalized voices and identifying gatekeeping nodes that block access.",
        discussionPrompts: [
          "Who is centered and who is marginalized in your organizational processes?",
          "Where do gatekeeping nodes prevent equitable participation?"
        ]
      }
    ],
    learningPoints: [
      "Understanding 'granitification' vs 'assimilation' in value networks",
      "Mapping tangible and intangible value flows using Verna Allee's framework",
      "Identifying where difference is preserved (granitified) vs flattened (assimilated)",
      "Designing network interventions that shift from assimilation to granitification"
    ],
    activityDescription: "Watch the Granitification TEDx talk, then use Verna Allee's value network mapping to identify where your organization granitifies (preserves difference) versus assimilates (flattens diversity). Design specific network tweaks to shift assimilation nodes toward granitification.",
    activityPrompts: [
      "Where do we already 'granitify'—and where do we still 'assimilate'?",
      "On your value map, mark nodes where difference is preserved and valued (granitified) vs. nodes where difference is flattened (assimilated)",
      "Name 2 specific network tweaks to shift assimilation nodes toward granitification"
    ],
    reflectionPrompts: [
      "What patterns emerged when mapping granitification vs assimilation in your network?",
      "How do tangible and intangible value flows differ between granitified and assimilated nodes?",
      "What resistance might you face when shifting from assimilation to granitification?"
    ],
    starCompassValues: ["Systems Thinking", "Intersectionality", "Value Recognition", "Equity-Centered Design"],
    narrativeContent: [
      "Module 1.5: Granitification in Value Networks - Preserving Difference While Building Unity explores a revolutionary approach to organizational culture. Through Dr. Travis Maclin's concept of 'granitification' versus 'assimilation,' combined with Verna Allee's value network analysis, this module reveals where your organization preserves and values differences (like distinct grains in granite) versus where it flattens diversity into sameness.",
      
      "Traditional organizational assessments focus on visible structures - reporting lines, departments, committees. But the real work of schools happens through invisible networks of trust, information, influence, and care. Verna Allee's value network analysis provides a revolutionary lens for mapping these intangible exchanges. You'll learn to trace how knowledge flows between teachers, how trust builds or erodes between administrators and staff, how access to resources really gets determined, and where informal mentoring relationships create or limit opportunities.",
      
      "The granitification concept transforms how we view diversity in organizations. Like granite rock where each grain maintains its distinct properties while contributing to overall strength, granitified organizations preserve individual differences while building collective power. In contrast, assimilation melts differences into sameness - like mixing colors until they become uniform gray. Your value network map will reveal both patterns: nodes where unique perspectives enrich the whole (granitification) and nodes where conformity pressure flattens diversity (assimilation).",
      
      "Edgar Schein's three-level culture analysis adds depth to your assessment. At the artifact level, you observe visible behaviors, symbols, and practices - the dress code, the staff meeting format, the celebration rituals. At the espoused values level, you examine what the organization claims to value - equity, excellence, innovation. But it's at the basic assumptions level where real culture lives - the unconscious beliefs about human nature, relationships, and reality that actually drive behavior. This module teaches you to excavate these hidden assumptions that often contradict stated values.",
      
      "The Harvard Business Review's eight culture styles framework provides a practical taxonomy for your analysis. Is your school results-driven or caring? Learning-focused or safety-oriented? Most importantly, you'll identify where multiple culture styles create friction. The principal who values results working with teachers who prioritize caring. The data-driven district mandates meeting relationship-centered school culture. Understanding these style conflicts helps explain why well-intentioned initiatives fail and how to bridge cultural divides.",
      
      "Kimberlé Crenshaw's intersectionality framework transforms how you see organizational culture by centering the experiences of those at the margins. Who thrives in your current culture? Whose voices shape decisions? Whose needs drive priorities? Intersectionality reveals how race, class, gender, language, ability, and other identities combine to create unique experiences of marginalization or privilege within your organization. This isn't about checking diversity boxes - it's about understanding how cultural norms systematically advantage some while creating barriers for others.",
      
      "The Design Justice Network principles operationalize intersectionality for organizational change. You'll learn to identify gatekeeping nodes - those points where access gets restricted, often invisibly. The informal pre-meeting where real decisions happen. The unwritten rules about who gets heard in discussions. The social capital requirements for accessing opportunities. By mapping these gatekeepers onto your value network, you see exactly where and how marginalization occurs.",
      
      "Combining these three frameworks creates a powerful diagnostic tool. Your value network map reveals who exchanges what. Schein's levels show why these patterns persist. Intersectionality highlights who benefits and who's excluded. Together, they provide a complete picture of your organizational culture - not the one in your mission statement, but the one people actually experience every day.",
      
      "The module's core activity - creating your comprehensive cultural value map - transforms analysis into action. You'll start by mapping tangible exchanges (budgets, resources, formal communications) then add intangible flows (trust, influence, care, recognition). You'll tag each flow with culture styles, noting where espoused values align or conflict with actual practice. Finally, you'll overlay an intersectional analysis, highlighting which identities have access to which value flows and where gatekeeping nodes create barriers.",
      
      "This integrated assessment reveals leverage points for systemic change. Instead of surface-level diversity training, you'll see exactly where to intervene to shift value flows toward equity. Rather than generic culture initiatives, you'll identify specific gatekeeping nodes to dismantle. Beyond aspirational statements, you'll have a clear map of how to align actual practices with espoused values. Module 1.5 doesn't just help you understand your culture - it shows you how to transform it."
    ]
  },

  "1.6": {
    educator: {
      name: "Dr. Kira Hudson Banks",
      title: "Professor of Psychology & Co-founder, Institute for Healing Justice and Equity",
      school: "Saint Louis University",
      bio: "Dr. Banks is a Professor of Psychology at Saint Louis University and co-founder of the Institute for Healing Justice and Equity. She served as a racial equity consultant for the Ferguson Commission and continues as Racial Equity Catalyst for Forward Through Ferguson. Her research focuses on discrimination experiences, racial identity, and diversity in higher education. She hosts the 'Raising Equity' podcast and YouTube series.",
      videoUrl: "https://www.youtube.com/watch?v=iXvNW2b4NHI",
      imageUrl: "/assets/educator-placeholder.jpg",
      imageCitation: "Saint Louis University",
      relevance: "Dr. Banks brings critical expertise in racial equity and bias interruption through her work with the Ferguson Commission and her consulting firm, The Mouse and the Elephant. Her research on discrimination and intergroup relations provides evidence-based strategies for creating more equitable educational environments."
    },
    professional: {
      name: "Dr. Jennifer Eberhardt",
      title: "Professor of Psychology, Stanford University",
      expertise: "Implicit Bias and Racial Disparities",
      description: "Dr. Eberhardt's groundbreaking research on implicit bias reveals how unconscious associations influence behavior and perpetuate inequity. Her TED talk provides clear science and everyday protocols for disrupting bias.",
      videoUrl: "https://www.youtube.com/watch?v=JISgLcf6sMw",
      videoTitle: "How Racial Bias Works—and How to Disrupt It"
    },
    readings: [
      {
        title: "Blindspot: Hidden Biases of Good People",
        author: "Mahzarin Banaji and Anthony Greenwald",
        source: "Delacorte Press",
        type: "book-excerpt",
        url: "https://implicit.harvard.edu/implicit/takeatest.html",
        description: "Explore the science of implicit bias and take the Implicit Association Test to uncover your own hidden biases.",
        discussionPrompts: [
          "What biases surprised you when you took the IAT?",
          "How might these biases influence your leadership decisions?"
        ]
      },
      {
        title: "Bias Interrupters Toolkit",
        author: "Joan C. Williams",
        source: "Center for WorkLife Law",
        type: "article",
        url: "https://biasinterrupters.org",
        description: "Practical checklists and protocols for interrupting bias in hiring, evaluations, and meetings.",
        discussionPrompts: [
          "Which bias interrupters could you implement immediately?",
          "How will you measure the impact of these interventions?"
        ]
      }
    ],
    learningPoints: [
      "Understanding cognitive heuristics and thinking traps",
      "Recognizing implicit bias across multiple dimensions",
      "Applying neuroscience insights to bias interruption",
      "Designing systematic protocols for key decision points",
      "Building organizational capacity for bias awareness"
    ],
    activityDescription: "Design comprehensive bias interruption protocols for three critical areas: hiring/staffing, student discipline, and resource allocation. Create if-then implementation plans and decision trees to automate bias checks.",
    activityPrompts: [
      "What heuristics and cognitive distortions affect your decisions?",
      "Where do disparate outcomes reveal systematic bias?",
      "How can you build structured decision processes that reduce bias?",
      "What implementation intentions will you create for bias-prone situations?"
    ],
    reflectionPrompts: [
      "What biases have you become aware of in yourself?",
      "How will you maintain vigilance against bias?",
      "What systemic changes will you implement to reduce bias?"
    ],
    starCompassValues: ["Equity", "Justice", "Awareness", "Accountability"],
    narrativeContent: [
      "Module 1.6: Bias Interruption—From Neuroscience to Practice transforms how you recognize and disrupt bias in educational settings. Through cutting-edge neuroscience, cognitive behavioral insights, and systematic protocols, this module equips you with evidence-based tools to interrupt bias at both individual and organizational levels.",
      
      "Your brain makes 35,000 decisions daily, most through automatic shortcuts called heuristics. The representativeness heuristic causes you to judge based on stereotypes. The availability heuristic overweights recent or memorable examples. The anchoring heuristic locks onto first impressions. These mental shortcuts evolved for survival but now perpetuate systematic biases that undermine equity. Understanding these mechanisms—and their neuroscience—is essential for interrupting their influence.",
      
      "The neuroscience reveals a fascinating interplay: rapid amygdala responses trigger category-based reactions before conscious thought engages. Your anterior cingulate cortex (ACC) flags conflicts between intentions and impulses—that uncomfortable feeling when bias contradicts your values. Meanwhile, your prefrontal cortex (dlPFC/vlPFC) acts as the brake system, enabling conscious override of automatic responses. This module teaches you to strengthen these neural brakes through structured practice and environmental design.",
      
      "Cognitive Behavioral Therapy offers powerful tools for catching bias in action. Mind-reading ('I know what they're thinking'), catastrophizing ('This will be a disaster'), and overgeneralizing ('They always do this') aren't just thinking errors—they're bias accelerators. You'll learn to use thought records to capture hot thoughts, examine evidence, and generate balanced alternatives. The simple act of naming the cognitive distortion ('That's mind-reading') activates your prefrontal regulation, creating space between impulse and action.",
      
      "Implicit bias extends far beyond race to encompass gender, disability, age, language, accent, religion, socioeconomic status, and sexual orientation. Research shows evaluators consistently rate received pronunciation accents as 'more competent.' Students with disabilities face discipline at twice the rate of their peers. Girls receive less airtime in STEM discussions. These aren't individual failings but systematic patterns requiring systematic solutions. The Implicit Association Test provides one window into these unconscious associations—use it for insight, not labeling.",
      
      "The transition from bias to discrimination happens at predictable decision points. In hiring, unstructured interviews and 'cultural fit' assessments open doors to bias. In student discipline, subjective categories like 'defiance' and 'disruption' show the largest racial disparities. In resource allocation, the loudest voices often prevail over greatest needs. This module teaches you to map these vulnerable moments and install bias interruption protocols precisely where they're needed most.",
      
      "Your core activity—designing bias interruption protocols—focuses on three critical areas. For hiring and staffing, you'll implement structured interviews with anchored rubrics, blind resume reviews, diverse slate requirements, and work sample assessments. Each element targets specific bias mechanisms: structure reduces halo effects, blinding prevents stereotype activation, diverse slates disrupt homogeneity bias, and work samples prioritize performance over perception.",
      
      "For student discipline, you'll create decision trees requiring specific evidence before any removal. A 60-second pause protocol engages prefrontal regulation. Three mandatory questions (What rule? What evidence? What alternatives?) force systematic thinking. Second-reader requirements for subjective referrals add accountability. Weekly disparity checks with automatic escalation ensure patterns don't persist. These aren't bureaucratic hurdles but neural circuit trainers, strengthening the pathways that override bias.",
      
      "Resource allocation protocols address different bias patterns. Publishing equity-weighted criteria prevents favoritism. Running premortems ('How could this widen gaps?') surfaces hidden assumptions. 'Consider the opposite' rounds force perspective-taking. Noise audits—having multiple raters score the same proposals—reveal inconsistency beyond bias. Transparent decision matrices show exactly how choices connect to values. Together, these tools transform resource distribution from political process to equity practice.",
      
      "Implementation intentions—'if-then' plans—automate bias interruption at the neural level. 'If I start writing a referral for defiance, then I will pause and consult a colleague.' 'If I'm evaluating a candidate, then I will review the rubric before forming impressions.' These pre-commitments bypass the need for constant vigilance, encoding bias interruption directly into behavioral routines. Research shows implementation intentions significantly reduce biased responses even under cognitive load.",
      
      "Beyond individual tools, this module addresses systemic transformation. You'll learn to conduct equity audits that reveal how bias compounds across multiple decision points. You'll design accountability systems that make bias patterns visible and actionable. Most importantly, you'll create cultures where bias awareness becomes strength, not shame—where 'I might be biased here' opens productive dialogue rather than defensive denial. Module 1.6 doesn't eliminate bias—that's impossible. Instead, it gives you the neuroscience knowledge, cognitive tools, and systematic protocols to interrupt bias before it becomes discrimination."
    ]
  },

  "1.7": {
    educator: {
      name: "Dr. Marcus Johnson",
      title: "Executive Director of Leadership Development",
      school: "Special School District of St. Louis County",
      bio: "Dr. Johnson specializes in adaptive leadership and change management in educational settings. With over 20 years in education and a doctorate from Harvard's Graduate School of Education, he helps leaders navigate complexity and continuous change.",
      videoUrl: "https://www.youtube.com/watch?v=QCsNgqP5XL8",
      imageUrl: "/assets/educator-placeholder.jpg",
      imageCitation: "Special School District",
      relevance: "Dr. Johnson's expertise in personal leadership models aligns with this module's focus on developing your unique leadership approach. His frameworks help leaders create authentic, sustainable leadership practices rooted in self-knowledge."
    },
    professional: {
      name: "Bill George",
      title: "Former CEO of Medtronic, Harvard Professor",
      expertise: "Authentic Leadership",
      description: "Bill George's work on authentic leadership emphasizes leading from your true self rather than trying to emulate others.",
      videoUrl: "https://www.youtube.com/watch?v=kr88ioCenTc",
      videoTitle: "Discover Your True North: Authentic Leadership"
    },
    readings: [
      {
        title: "True North: Discover Your Authentic Leadership",
        author: "Bill George",
        source: "Jossey-Bass",
        type: "book-excerpt",
        url: "https://www.billgeorge.org/true-north/",
        description: "Learn how to develop your authentic leadership style based on your life story, values, and unique strengths.",
        discussionPrompts: [
          "What life experiences have shaped your leadership style?",
          "How can you lead more authentically from your True North?"
        ]
      }
    ],
    learningPoints: [
      "Defining your leadership philosophy",
      "Identifying leadership strengths and gaps",
      "Creating a personal leadership framework",
      "Developing leadership practices"
    ],
    activityDescription: "Develop your Personal Leadership Canvas, mapping your values, strengths, growth edges, leadership style, and signature practices.",
    activityPrompts: [
      "What are your core leadership strengths?",
      "What leadership challenges do you consistently face?",
      "What unique value do you bring to leadership?"
    ],
    reflectionPrompts: [
      "How has your understanding of your leadership evolved?",
      "What aspects of your leadership model feel most authentic?",
      "How will you continue developing your leadership practice?"
    ],
    starCompassValues: ["Authenticity", "Integration", "Purpose", "Growth"],
    narrativeContent: [
      "Module 1.7: Building Your Personal Leadership Model guides you in creating a coherent, authentic approach to leadership that integrates your values, strengths, and growth areas. This module helps you develop a sustainable leadership practice uniquely suited to your context.",
      
      "Effective leadership emerges not from copying others' styles but from developing an authentic approach grounded in self-knowledge and aligned with your unique strengths, values, and purpose. This module guides you through the process of constructing a personal leadership model that serves as both a framework for action and a touchstone for continued growth throughout your leadership journey.",
      
      "The foundation of your personal leadership model rests on a clear understanding of your leadership purpose—your 'why.' Through guided reflection exercises, you'll articulate the deeper purpose that drives your commitment to educational leadership. This purpose transcends job descriptions and organizational goals, connecting to your fundamental beliefs about education's transformative power and your role in realizing that potential.",
      
      "Leadership strengths assessment reveals the unique capabilities you bring to leadership. Using evidence-based assessment tools and 360-degree feedback processes, you'll identify your signature strengths—those qualities that energize you and produce exceptional results. Rather than trying to be good at everything, you'll learn to lead from your strengths while managing around your limitations.",
      
      "The module addresses the crucial distinction between leadership style and leadership substance. While style concerns how you lead (collaborative vs. directive, formal vs. informal), substance involves what you stand for and what you're trying to achieve. Your personal leadership model integrates both dimensions, creating alignment between your approach and your purpose.",
      
      "Shadow work—exploring the less developed or hidden aspects of your leadership—provides essential insights for authentic leadership development. You'll examine your leadership shadows: the fears, insecurities, and unexamined assumptions that can sabotage effectiveness. This honest exploration, while challenging, prevents these shadows from unconsciously driving your behavior.",
      
      "The module introduces various leadership frameworks—servant leadership, transformational leadership, adaptive leadership, distributed leadership—not as prescriptions but as lenses through which to understand your own approach. You'll identify elements from different models that resonate with your values and context, creating an integrated approach uniquely your own.",
      
      "Developing signature leadership practices translates your model from concept to action. These practices—regular behaviors and routines that embody your leadership values—might include morning reflection rituals, structured listening tours, weekly recognition practices, or monthly learning conversations. These practices become the daily expression of your leadership model.",
      
      "The module addresses the challenge of leadership consistency across different contexts. How do you maintain authenticity while adapting to different stakeholder groups, crisis situations, or organizational cultures? You'll develop strategies for contextual flexibility without compromising core values, learning to be a chameleon without losing your true colors.",
      
      "Your Personal Leadership Canvas, the module's culminating creation, visualizes your leadership model in a format that supports ongoing reflection and development. This canvas maps the interconnections between your purpose, values, strengths, practices, and impact measures. It becomes a living document, evolving as you gain experience and insight, always pointing toward your True North while adapting to changing contexts."
    ]
  },

  "1.8": {
    educator: {
      name: "Dr. Sarah Thompson",
      title: "Superintendent",
      school: "Rockwood School District",
      bio: "Dr. Thompson has successfully led one of Missouri's largest school districts for over a decade. She earned her Ed.D. from SLU and is recognized for her ability to maintain personal well-being while leading complex organizations through significant challenges.",
      videoUrl: "https://www.youtube.com/watch?v=L6sYXNDYD-I",
      imageUrl: "/assets/educator-placeholder.jpg",
      imageCitation: "Rockwood School District",
      relevance: "Dr. Thompson's long-term success in educational leadership while maintaining balance makes her an exemplary guide for this module. Her practical strategies for self-care and renewal have enabled sustained, effective leadership throughout her career."
    },
    professional: {
      name: "Dr. Richard Boyatzis",
      title: "Professor of Organizational Behavior",
      expertise: "Resonant Leadership and Renewal",
      description: "Dr. Boyatzis' research on sustainable leadership reveals how leaders can maintain effectiveness through renewal cycles.",
      videoUrl: "https://www.youtube.com/watch?v=UBwHgnPwSIs",
      videoTitle: "The Power of Positive Leadership and Renewal"
    },
    readings: [
      {
        title: "Resonant Leadership: Renewing Yourself and Connecting with Others",
        author: "Richard Boyatzis and Annie McKee",
        source: "Harvard Business Review Press",
        type: "book-excerpt",
        url: "https://hbr.org/2005/12/resonant-leadership",
        description: "Discover how to sustain leadership excellence through mindfulness, hope, and compassion while avoiding burnout.",
        discussionPrompts: [
          "What are your early warning signs of burnout?",
          "How can you build renewal into your daily leadership practice?"
        ]
      }
    ],
    learningPoints: [
      "Understanding leadership sustainability",
      "Developing self-care practices",
      "Managing stress and preventing burnout",
      "Creating renewal rituals"
    ],
    activityDescription: "Design a comprehensive self-care plan including daily practices, weekly rhythms, and seasonal renewal activities.",
    activityPrompts: [
      "What depletes your energy and what restores it?",
      "What boundaries do you need to establish?",
      "How will you protect time for renewal?"
    ],
    reflectionPrompts: [
      "How has your relationship with self-care evolved?",
      "What renewal practices will you commit to maintaining?",
      "How will you model sustainable leadership for others?"
    ],
    starCompassValues: ["Balance", "Sustainability", "Renewal", "Wholeness"],
    narrativeContent: [
      "Module 1.8: Self-Care and Renewal addresses the critical need for leaders to maintain their own well-being while serving others. This module develops sustainable practices that enable you to lead effectively over the long term without sacrificing your health or personal life.",
      
      "The myth of the self-sacrificing leader who works tirelessly without regard for personal well-being has created a culture of burnout in educational leadership. This unsustainable approach not only damages leaders' health and relationships but also diminishes their effectiveness and models unhealthy behaviors for their communities. This module reframes self-care not as selfish indulgence but as essential leadership responsibility.",
      
      "The neuroscience of stress and renewal reveals why self-care is not optional but essential for sustained leadership effectiveness. Chronic stress hijacks the brain's executive functions, impairs decision-making, reduces empathy, and limits creativity—all core leadership capabilities. Understanding these physiological impacts motivates a more strategic approach to managing your energy and attention.",
      
      "Energy management supersedes time management as the key to sustainable leadership. This module introduces the concept of energy renewal across four dimensions: physical (health and vitality), emotional (positive feelings and relationships), mental (focus and creativity), and spiritual (purpose and meaning). You'll assess your current energy patterns and design renewal strategies for each dimension.",
      
      "The module addresses the unique stressors of educational leadership: the emotional labor of supporting struggling students and staff, the political pressures from multiple stakeholders, the weight of decisions affecting young lives, and the relentless pace of the academic calendar. You'll develop targeted strategies for managing these specific challenges while maintaining your equilibrium.",
      
      "Boundary setting emerges as a crucial skill for sustainable leadership. You'll learn to differentiate between urgent and important, establish clear work-life boundaries, delegate effectively, and say no to requests that don't align with your priorities. These boundaries protect not just your time but your energy and focus for what matters most.",
      
      "The module explores various renewal practices, from ancient wisdom traditions to cutting-edge research. You'll experiment with mindfulness meditation, physical exercise, creative expression, time in nature, and meaningful social connections. The goal is not to adopt every practice but to identify those that resonate with your personality and lifestyle.",
      
      "Creating renewal rituals transforms self-care from sporadic crisis management to proactive practice. You'll design daily micro-practices (five-minute morning meditation), weekly rhythms (technology sabbaths), monthly renewals (retreat days), and seasonal cycles (summer restoration). These rituals create predictable renewal opportunities that sustain you through challenging periods.",
      
      "The module addresses the challenge of maintaining self-care during crisis periods when it's most needed but least convenient. You'll develop emergency self-care protocols—minimum viable practices that maintain basic well-being even during intense periods. These protocols prevent complete depletion and enable faster recovery when the crisis passes.",
      
      "Your comprehensive self-care plan integrates all module learnings into a practical, personalized approach to sustainable leadership. This plan identifies your unique stressors and renewal needs, establishes non-negotiable self-care practices, creates accountability structures, and includes contingency plans for high-stress periods. Most importantly, it frames self-care as an act of service, recognizing that your well-being directly impacts your ability to serve others effectively."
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
  },

  "2.2": {
    educator: {
      name: "Dr. Maria Rodriguez",
      title: "Chief Academic Officer",
      school: "Affton School District",
      bio: "Dr. Rodriguez has pioneered innovative approaches to building trust in diverse educational communities. With 20 years of experience and a doctorate from WashU, she specializes in creating transparent, trust-based organizational cultures.",
      videoUrl: "https://www.youtube.com/watch?v=V9KZGs1MtP4",
      imageUrl: "/assets/educator-placeholder.jpg",
      imageCitation: "Affton School District",
      relevance: "Dr. Rodriguez's expertise in trust-building directly supports this module's focus on creating psychological safety and authentic connections in educational settings."
    },
    professional: {
      name: "Frances Frei",
      title: "Professor, Harvard Business School",
      expertise: "Trust and Leadership",
      description: "Frances Frei's research on trust reveals the three core drivers: authenticity, logic, and empathy.",
      videoUrl: "https://www.youtube.com/watch?v=pVeq-0dIqpk",
      videoTitle: "How to Build (and Rebuild) Trust"
    },
    readings: [
      {
        title: "The Trust Triangle",
        author: "Frances Frei and Anne Morriss",
        source: "Harvard Business Review",
        type: "article",
        url: "https://hbr.org/2020/05/begin-with-trust",
        description: "Learn the three core drivers of trust and how to strengthen each one in your leadership.",
        discussionPrompts: [
          "Which driver of trust is your strongest? Your weakest?",
          "How can you rebuild trust after it's been broken?"
        ]
      }
    ],
    learningPoints: [
      "Understanding the components of trust",
      "Building psychological safety",
      "Repairing broken trust",
      "Creating trust-based cultures"
    ],
    activityDescription: "Conduct a trust audit of your key relationships, identifying where trust is strong and where it needs strengthening.",
    activityPrompts: [
      "Map your trust levels with different stakeholder groups",
      "Identify specific trust gaps to address",
      "Create action plans for strengthening trust"
    ],
    reflectionPrompts: [
      "How has your understanding of trust evolved?",
      "What trust-building practices will you implement?",
      "How will you model trustworthiness for others?"
    ],
    starCompassValues: ["Trust", "Authenticity", "Reliability", "Transparency"],
    narrativeContent: [
      "Module 2.2: Building Trust and Psychological Safety explores the foundational role of trust in effective leadership and organizational success. This module develops your capacity to create environments where people feel safe to take risks, make mistakes, and bring their authentic selves to work."
    ]
  },

  "2.3": {
    educator: {
      name: "Dr. William Chen",
      title: "Assistant Superintendent",
      school: "Mehlville School District",
      bio: "Dr. Chen brings expertise in communication strategies and stakeholder engagement. With an Ed.D. from Mizzou, he has transformed communication practices across multiple districts, fostering transparency and collaboration.",
      videoUrl: "https://www.youtube.com/watch?v=eIho2S0ZahI",
      imageUrl: "/assets/educator-placeholder.jpg",
      imageCitation: "Mehlville School District",
      relevance: "Dr. Chen's work in transparent communication and active listening aligns with this module's focus on developing advanced communication skills for inclusive leadership."
    },
    learningPoints: [
      "Mastering active listening techniques",
      "Communicating across differences",
      "Facilitating difficult conversations",
      "Building communication systems"
    ],
    narrativeContent: [
      "Module 2.3: Communication and Active Listening develops advanced communication skills essential for inclusive leadership. This module enhances your ability to listen deeply, communicate clearly, and facilitate meaningful dialogue across diverse perspectives."
    ]
  },

  "2.4": {
    educator: {
      name: "Dr. Jennifer Park",
      title: "Director of Professional Development",
      school: "Francis Howell School District",
      bio: "Dr. Park specializes in collaborative leadership and team dynamics. With 18 years in education and extensive training in facilitation, she helps leaders build high-performing, inclusive teams.",
      videoUrl: "https://www.youtube.com/watch?v=xWFRbFt2KgU",
      imageUrl: "/assets/educator-placeholder.jpg",
      imageCitation: "Francis Howell School District",
      relevance: "Dr. Park's expertise in collaboration and team building directly supports this module's focus on creating inclusive, high-performing teams."
    },
    learningPoints: [
      "Building collaborative cultures",
      "Facilitating inclusive meetings",
      "Managing team dynamics",
      "Leveraging diverse perspectives"
    ],
    narrativeContent: [
      "Module 2.4: Collaboration and Team Building explores strategies for creating inclusive, high-performing teams. This module develops your ability to foster collaboration, leverage diversity, and build teams that achieve exceptional results."
    ]
  },

  "2.5": {
    educator: {
      name: "Dr. Thomas Wright",
      title: "Superintendent",
      school: "Valley Park School District",
      bio: "Dr. Wright has led successful conflict resolution initiatives across diverse school communities. With expertise in restorative practices and mediation, he transforms conflict into opportunities for growth and understanding.",
      videoUrl: "https://www.youtube.com/watch?v=wT5Zr6CmJqQ",
      imageUrl: "/assets/educator-placeholder.jpg",
      imageCitation: "Valley Park School District",
      relevance: "Dr. Wright's approach to conflict as opportunity aligns with this module's focus on transforming conflict into productive dialogue and growth."
    },
    learningPoints: [
      "Understanding conflict dynamics",
      "Practicing restorative approaches",
      "Mediating difficult situations",
      "Building conflict-resilient cultures"
    ],
    narrativeContent: [
      "Module 2.5: Conflict Resolution and Mediation develops skills for transforming conflict into opportunity. This module teaches you to navigate disagreements constructively, facilitate resolution, and build cultures that handle conflict productively."
    ]
  },

  "2.6": {
    educator: {
      name: "Dr. Rachel Green",
      title: "Assistant Superintendent for Student Services",
      school: "Lindbergh School District",
      bio: "Dr. Green champions student voice and youth leadership development. With a doctorate in Educational Psychology, she has created innovative programs that center student perspectives in decision-making.",
      videoUrl: "https://www.youtube.com/watch?v=HrqNYNpXCHI",
      imageUrl: "/assets/educator-placeholder.jpg",
      imageCitation: "Lindbergh School District",
      relevance: "Dr. Green's commitment to empowering others, especially students, exemplifies this module's focus on distributed leadership and empowerment."
    },
    learningPoints: [
      "Developing others' leadership capacity",
      "Creating empowerment structures",
      "Delegating with support",
      "Building leadership pipelines"
    ],
    narrativeContent: [
      "Module 2.6: Empowering Others explores how to develop leadership capacity throughout your organization. This module teaches you to identify potential, provide growth opportunities, and create systems that empower others to lead."
    ]
  },

  "2.7": {
    educator: {
      name: "Dr. David Kim",
      title: "Executive Director of Innovation",
      school: "Pattonville School District",
      bio: "Dr. Kim leads innovation initiatives that balance creativity with accountability. With expertise in design thinking and continuous improvement, he helps schools innovate while maintaining focus on outcomes.",
      videoUrl: "https://www.youtube.com/watch?v=Mtjatz9r-Vc",
      imageUrl: "/assets/educator-placeholder.jpg",
      imageCitation: "Pattonville School District",
      relevance: "Dr. Kim's work in fostering innovation while maintaining accountability directly supports this module's dual focus on creativity and results."
    },
    learningPoints: [
      "Fostering innovation cultures",
      "Balancing creativity and structure",
      "Encouraging calculated risk-taking",
      "Learning from failure"
    ],
    narrativeContent: [
      "Module 2.7: Fostering Innovation and Creativity develops your ability to create cultures of innovation. This module teaches you to encourage creative thinking, support experimentation, and build systems that generate breakthrough solutions."
    ]
  },

  "2.8": {
    educator: {
      name: "Dr. Sandra Mitchell",
      title: "Chief Operations Officer",
      school: "Ritenour School District",
      bio: "Dr. Mitchell excels at creating accountability systems that support rather than punish. With 25 years in educational leadership, she has developed frameworks that balance high expectations with developmental support.",
      videoUrl: "https://www.youtube.com/watch?v=O7B6dMTqJP8",
      imageUrl: "/assets/educator-placeholder.jpg",
      imageCitation: "Ritenour School District",
      relevance: "Dr. Mitchell's approach to supportive accountability aligns with this module's focus on creating systems that drive results while maintaining trust and growth."
    },
    learningPoints: [
      "Designing accountability systems",
      "Setting clear expectations",
      "Providing developmental feedback",
      "Celebrating progress and results"
    ],
    narrativeContent: [
      "Module 2.8: Accountability and Results explores how to create accountability systems that drive performance while supporting growth. This module teaches you to set clear expectations, track progress, and achieve results through supportive accountability."
    ]
  },

  "3.2": {
    educator: {
      name: "Dr. Amanda Foster",
      title: "Assistant Superintendent for Curriculum",
      school: "Webster Groves School District",
      bio: "Dr. Foster specializes in strategic planning and vision development. With an Ed.D. from SLU, she has guided multiple districts through comprehensive strategic planning processes that engage entire communities.",
      videoUrl: "https://www.youtube.com/watch?v=Tfw8KQBU5gQ",
      imageUrl: "/assets/educator-placeholder.jpg",
      imageCitation: "Webster Groves School District",
      relevance: "Dr. Foster's expertise in collaborative strategic planning directly supports this module's focus on creating shared vision and direction."
    },
    learningPoints: [
      "Developing compelling visions",
      "Engaging stakeholders in planning",
      "Creating strategic alignment",
      "Implementing with fidelity"
    ],
    narrativeContent: [
      "Module 3.2: Strategic Planning and Vision develops your ability to create and implement compelling organizational visions. This module teaches you to engage stakeholders, develop strategic plans, and align resources for maximum impact."
    ]
  },

  "3.3": {
    educator: {
      name: "Dr. Michael Turner",
      title: "Director of Data and Assessment",
      school: "Kirkwood School District",
      bio: "Dr. Turner transforms data into actionable insights for equity-focused decision making. With expertise in data analytics and program evaluation, he helps leaders use evidence to drive improvement.",
      videoUrl: "https://www.youtube.com/watch?v=KyOHV8NbOS4",
      imageUrl: "/assets/educator-placeholder.jpg",
      imageCitation: "Kirkwood School District",
      relevance: "Dr. Turner's work in data-driven decision making supports this module's focus on using evidence to guide leadership actions and measure impact."
    },
    learningPoints: [
      "Building data literacy",
      "Using data for equity",
      "Making evidence-based decisions",
      "Measuring what matters"
    ],
    narrativeContent: [
      "Module 3.3: Data-Driven Decision Making develops your capacity to use data effectively in leadership. This module teaches you to gather, analyze, and act on data to improve outcomes and advance equity."
    ]
  },

  "3.4": {
    educator: {
      name: "Dr. Nicole Williams",
      title: "Chief Financial Officer",
      school: "Brentwood School District",
      bio: "Dr. Williams excels at aligning resources with educational priorities. With expertise in school finance and resource optimization, she ensures that budgets reflect and support organizational values.",
      videoUrl: "https://www.youtube.com/watch?v=B4daSoI0AxE",
      imageUrl: "/assets/educator-placeholder.jpg",
      imageCitation: "Brentwood School District",
      relevance: "Dr. Williams' approach to values-based resource allocation aligns with this module's focus on strategic resource management for maximum impact."
    },
    learningPoints: [
      "Aligning resources with priorities",
      "Maximizing limited resources",
      "Building sustainable funding",
      "Ensuring equitable distribution"
    ],
    narrativeContent: [
      "Module 3.4: Resource Allocation and Management explores how to strategically manage resources for maximum impact. This module teaches you to align budgets with values, optimize resource use, and ensure equitable distribution."
    ]
  },

  "3.5": {
    educator: {
      name: "Dr. Christopher Lee",
      title: "Director of Human Resources",
      school: "Maplewood Richmond Heights School District",
      bio: "Dr. Lee has transformed HR practices to center equity and inclusion. With 20 years in education, he specializes in creating talent management systems that develop and retain diverse educators.",
      videoUrl: "https://www.youtube.com/watch?v=DU2tVp5l4nU",
      imageUrl: "/assets/educator-placeholder.jpg",
      imageCitation: "Maplewood Richmond Heights School District",
      relevance: "Dr. Lee's expertise in equitable talent management directly supports this module's focus on building and developing diverse, high-performing teams."
    },
    learningPoints: [
      "Recruiting diverse talent",
      "Developing people strategically",
      "Creating retention strategies",
      "Building succession plans"
    ],
    narrativeContent: [
      "Module 3.5: Talent Development and Management explores how to build and develop exceptional teams. This module teaches you to recruit, develop, and retain diverse talent that drives organizational success."
    ]
  },

  "3.6": {
    educator: {
      name: "Dr. Jessica Martinez",
      title: "Assistant Superintendent for Teaching and Learning",
      school: "Jennings School District",
      bio: "Dr. Martinez leads systemic change initiatives focused on equity and excellence. With expertise in change management and implementation science, she helps organizations navigate complex transformations.",
      videoUrl: "https://www.youtube.com/watch?v=bs6U_fZRxPg",
      imageUrl: "/assets/educator-placeholder.jpg",
      imageCitation: "Jennings School District",
      relevance: "Dr. Martinez's experience leading systemic change aligns with this module's focus on managing complex organizational transformations."
    },
    learningPoints: [
      "Understanding change dynamics",
      "Building change readiness",
      "Managing resistance",
      "Sustaining change over time"
    ],
    narrativeContent: [
      "Module 3.6: Leading Systemic Change develops your ability to guide organizations through transformation. This module teaches you to understand change dynamics, build buy-in, and sustain improvements over time."
    ]
  },

  "3.7": {
    educator: {
      name: "Dr. Daniel Robinson",
      title: "Superintendent",
      school: "Hancock Place School District",
      bio: "Dr. Robinson has successfully navigated multiple crisis situations while maintaining community trust. With expertise in crisis management and communication, he helps leaders prepare for and respond to challenges.",
      videoUrl: "https://www.youtube.com/watch?v=ZYOHjBqqZlw",
      imageUrl: "/assets/educator-placeholder.jpg",
      imageCitation: "Hancock Place School District",
      relevance: "Dr. Robinson's crisis leadership experience directly supports this module's focus on leading effectively through challenging and uncertain times."
    },
    learningPoints: [
      "Preparing for crisis situations",
      "Leading through uncertainty",
      "Communicating during crisis",
      "Learning from crisis experiences"
    ],
    narrativeContent: [
      "Module 3.7: Crisis Management and Resilience develops your capacity to lead through crisis and uncertainty. This module teaches you to prepare for challenges, respond effectively, and build organizational resilience."
    ]
  },

  "3.8": {
    educator: {
      name: "Dr. Laura Chen",
      title: "Deputy Superintendent",
      school: "Bayless School District",
      bio: "Dr. Chen specializes in building sustainable systems and cultures. With 22 years in education, she helps organizations create lasting change that survives leadership transitions.",
      videoUrl: "https://www.youtube.com/watch?v=QoNIsF3MMIc",
      imageUrl: "/assets/educator-placeholder.jpg",
      imageCitation: "Bayless School District",
      relevance: "Dr. Chen's focus on sustainability and systems thinking aligns with this module's emphasis on creating lasting organizational impact."
    },
    learningPoints: [
      "Building sustainable systems",
      "Creating institutional memory",
      "Planning succession",
      "Measuring long-term impact"
    ],
    narrativeContent: [
      "Module 3.8: Sustainability and Long-term Impact explores how to create lasting change that endures beyond your tenure. This module teaches you to build sustainable systems, develop future leaders, and ensure long-term organizational success."
    ]
  },

  "4.2": {
    educator: {
      name: "Dr. Benjamin Adams",
      title: "Executive Director of Community Partnerships",
      school: "Normandy Schools Collaborative",
      bio: "Dr. Adams has built extensive community partnerships that transform educational outcomes. With expertise in community engagement and collective impact, he helps schools become true community hubs.",
      videoUrl: "https://www.youtube.com/watch?v=ZcDshNbPQHo",
      imageUrl: "/assets/educator-placeholder.jpg",
      imageCitation: "Normandy Schools Collaborative",
      relevance: "Dr. Adams' work in community partnerships directly supports this module's focus on building bridges between schools and communities."
    },
    learningPoints: [
      "Building community partnerships",
      "Engaging diverse stakeholders",
      "Creating collective impact",
      "Sustaining community connections"
    ],
    narrativeContent: [
      "Module 4.2: Community Engagement and Partnerships explores how to build meaningful connections between schools and communities. This module teaches you to engage stakeholders, build partnerships, and create collective impact for student success."
    ]
  },

  "4.3": {
    educator: {
      name: "Dr. Rebecca Foster",
      title: "Director of Family Engagement",
      school: "Riverview Gardens School District",
      bio: "Dr. Foster champions authentic family engagement that honors diverse perspectives. With 19 years in education, she has developed innovative approaches to partnering with families as true collaborators.",
      videoUrl: "https://www.youtube.com/watch?v=LaKr4kpZ3ns",
      imageUrl: "/assets/educator-placeholder.jpg",
      imageCitation: "Riverview Gardens School District",
      relevance: "Dr. Foster's expertise in family engagement aligns with this module's focus on building authentic partnerships with families and caregivers."
    },
    learningPoints: [
      "Understanding family perspectives",
      "Building trust with families",
      "Creating engagement opportunities",
      "Honoring family expertise"
    ],
    narrativeContent: [
      "Module 4.3: Family and Caregiver Partnerships develops your ability to engage families as true partners in education. This module teaches you to build trust, create meaningful engagement, and honor family wisdom and expertise."
    ]
  },

  "4.4": {
    educator: {
      name: "Dr. Charles Washington",
      title: "Assistant Superintendent for Equity",
      school: "Wellston School District",
      bio: "Dr. Washington leads equity initiatives that address systemic barriers and promote inclusive excellence. With a doctorate in Social Justice Education, he helps schools dismantle inequitable practices.",
      videoUrl: "https://www.youtube.com/watch?v=MUvwCcWtYs0",
      imageUrl: "/assets/educator-placeholder.jpg",
      imageCitation: "Wellston School District",
      relevance: "Dr. Washington's commitment to equity and inclusion exemplifies this module's focus on creating just and inclusive educational environments."
    },
    learningPoints: [
      "Understanding systemic inequity",
      "Implementing equity strategies",
      "Measuring equity progress",
      "Building inclusive cultures"
    ],
    narrativeContent: [
      "Module 4.4: Equity and Inclusion in Practice explores how to create truly equitable and inclusive schools. This module teaches you to identify and address systemic barriers, implement equity strategies, and build cultures where all students thrive."
    ]
  },

  "4.5": {
    educator: {
      name: "Dr. Emily Zhang",
      title: "Director of Social-Emotional Learning",
      school: "Valley Park School District",
      bio: "Dr. Zhang integrates social-emotional learning throughout educational systems. With expertise in trauma-informed practices and restorative justice, she helps schools support the whole child.",
      videoUrl: "https://www.youtube.com/watch?v=ikehX4Ccw6I",
      imageUrl: "/assets/educator-placeholder.jpg",
      imageCitation: "Valley Park School District",
      relevance: "Dr. Zhang's holistic approach to student development aligns with this module's focus on supporting social-emotional learning and well-being."
    },
    learningPoints: [
      "Implementing SEL frameworks",
      "Creating trauma-informed systems",
      "Building emotional support structures",
      "Measuring social-emotional growth"
    ],
    narrativeContent: [
      "Module 4.5: Social-Emotional Learning and Well-being develops your capacity to support the whole child. This module teaches you to implement SEL frameworks, create trauma-informed practices, and build systems that support emotional well-being."
    ]
  },

  "4.6": {
    educator: {
      name: "Dr. Marcus Thompson",
      title: "Superintendent",
      school: "Confluence Academy",
      bio: "Dr. Thompson advocates for educational justice and systemic reform. With 25 years fighting for equitable education, he helps leaders become advocates for policy changes that benefit all students.",
      videoUrl: "https://www.youtube.com/watch?v=WD7XoQdRXWo",
      imageUrl: "/assets/educator-placeholder.jpg",
      imageCitation: "Confluence Academy",
      relevance: "Dr. Thompson's advocacy work directly supports this module's focus on becoming an effective advocate for educational justice and systemic change."
    },
    learningPoints: [
      "Understanding policy landscapes",
      "Building advocacy strategies",
      "Mobilizing stakeholders",
      "Influencing systemic change"
    ],
    narrativeContent: [
      "Module 4.6: Advocacy and Policy Influence develops your ability to advocate for educational justice. This module teaches you to understand policy contexts, build advocacy coalitions, and influence systemic change."
    ]
  },

  "4.7": {
    educator: {
      name: "Dr. Patricia Wilson",
      title: "Executive Director of Professional Learning",
      school: "St. Louis Public Schools",
      bio: "Dr. Wilson designs professional learning that transforms practice and builds collective efficacy. With expertise in adult learning and organizational development, she helps schools become learning organizations.",
      videoUrl: "https://www.youtube.com/watch?v=VcKxZoNaXxU",
      imageUrl: "/assets/educator-placeholder.jpg",
      imageCitation: "St. Louis Public Schools",
      relevance: "Dr. Wilson's focus on continuous learning aligns with this module's emphasis on creating cultures of ongoing professional growth and development."
    },
    learningPoints: [
      "Creating learning cultures",
      "Designing effective professional development",
      "Building collective efficacy",
      "Measuring professional growth"
    ],
    narrativeContent: [
      "Module 4.7: Professional Learning Communities explores how to build cultures of continuous learning. This module teaches you to design professional development, foster collaboration, and create organizations that continuously improve."
    ]
  },

  "4.8": {
    educator: {
      name: "Dr. Richard Coleman",
      title: "Superintendent Emeritus",
      school: "Multiple Districts",
      bio: "Dr. Coleman brings 40 years of educational leadership experience, having led five districts through significant transformations. Now mentoring new leaders, he shares wisdom about leaving lasting legacies.",
      videoUrl: "https://www.youtube.com/watch?v=JcJkhSUSnek",
      imageUrl: "/assets/educator-placeholder.jpg",
      imageCitation: "Missouri Leadership Academy",
      relevance: "Dr. Coleman's extensive experience and focus on legacy perfectly conclude this program's journey, helping leaders think about their long-term impact and contribution."
    },
    learningPoints: [
      "Defining your leadership legacy",
      "Mentoring future leaders",
      "Creating lasting impact",
      "Transitioning with grace"
    ],
    narrativeContent: [
      "Module 4.8: Legacy and Succession Planning explores how to create lasting impact and prepare the next generation of leaders. This module teaches you to define your legacy, mentor successors, and ensure your work continues beyond your tenure."
    ]
  }
};

// Helper function to get content for any module
export function getModuleContentData(moduleId: string): ModuleContentData {
  // Return specific content if available, otherwise return default structure
  return moduleContentMap[moduleId] || {
    learningPoints: [
      "Understanding value networks and their role in creating mutual benefit",
      "Mapping tangible and intangible value flows in your ecosystem", 
      "Building reciprocal relationships that amplify collective impact",
      "Leveraging network effects for sustainable value creation"
    ],
    activityDescription: "Map your value network to identify key stakeholders, value exchanges, and opportunities for creating mutual benefit through strategic connections.",
    reflectionPrompts: [
      "What hidden value exchanges did you discover in your network?",
      "How can you strengthen reciprocal value flows with key stakeholders?",
      "What opportunities exist for connecting different parts of your value network?"
    ]
  };
}