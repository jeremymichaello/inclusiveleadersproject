// Educator spotlight data for each module
export const getEducatorSpotlight = (moduleId: string) => {
  const educators: Record<string, any> = {
    // NORTH modules
    "1.1": {
      name: "Daniel Goleman",
      title: "Psychologist & Science Journalist",
      expertise: "Emotional Intelligence",
      description: "Daniel Goleman brought the concept of emotional intelligence to the forefront of business and education. His research shows that EI is twice as important as technical skills for leadership success.",
      videoUrl: "https://www.youtube.com/watch?v=Y7m9eNoB3NU",
      videoTitle: "Emotional Intelligence in Leadership"
    },
    "1.2": {
      name: "Jon Kabat-Zinn",
      title: "Professor of Medicine Emeritus",
      expertise: "Mindfulness-Based Stress Reduction",
      description: "Creator of the Mindfulness-Based Stress Reduction program, Kabat-Zinn has been instrumental in bringing mindfulness into mainstream medicine and society.",
      videoUrl: "https://www.youtube.com/watch?v=3nwwKbM_vJc",
      videoTitle: "Mindfulness for Beginners"
    },
    "1.3": {
      name: "Amy Cuddy",
      title: "Social Psychologist",
      expertise: "Body Language & Presence",
      description: "Amy Cuddy's research on body language reveals that we can change other people's perceptions — and our own body chemistry — simply by changing body positions.",
      videoUrl: "https://www.ted.com/talks/amy_cuddy_your_body_language_may_shape_who_you_are",
      videoTitle: "Your Body Language May Shape Who You Are"
    },
    "1.4": {
      name: "Viktor Frankl",
      title: "Neurologist & Psychiatrist",
      expertise: "Meaning and Purpose",
      description: "Holocaust survivor and author of 'Man's Search for Meaning,' Frankl's work emphasizes finding purpose even in the most difficult circumstances.",
      videoUrl: "https://www.youtube.com/watch?v=KiWJ5gMq6nY",
      videoTitle: "Man's Search for Meaning"
    },
    "1.5": {
      name: "Carol Dweck",
      title: "Stanford Professor of Psychology",
      expertise: "Growth Mindset",
      description: "Carol Dweck's groundbreaking work on the growth mindset has transformed how we think about learning, intelligence, and personal development.",
      videoUrl: "https://www.ted.com/talks/carol_dweck_the_power_of_believing_that_you_can_improve",
      videoTitle: "The Power of Believing You Can Improve"
    },
    "1.6": {
      name: "Susan David",
      title: "Harvard Medical School Psychologist",
      expertise: "Emotional Agility",
      description: "Susan David's concept of emotional agility helps leaders navigate their inner world with skill and compassion, leading to better decision-making.",
      videoUrl: "https://www.ted.com/talks/susan_david_the_gift_and_power_of_emotional_courage",
      videoTitle: "The Gift and Power of Emotional Courage"
    },
    "1.7": {
      name: "Marshall Rosenberg",
      title: "Psychologist & Mediator",
      expertise: "Nonviolent Communication",
      description: "Creator of Nonviolent Communication, Rosenberg's work helps leaders communicate with empathy and resolve conflicts peacefully.",
      videoUrl: "https://www.youtube.com/watch?v=l7TONauJGfc",
      videoTitle: "Nonviolent Communication Basics"
    },
    "1.8": {
      name: "Kristin Neff",
      title: "Associate Professor of Psychology",
      expertise: "Self-Compassion",
      description: "Pioneering researcher in self-compassion, Neff shows how treating ourselves with kindness improves resilience and leadership effectiveness.",
      videoUrl: "https://www.ted.com/talks/kristin_neff_the_space_between_self_esteem_and_self_compassion",
      videoTitle: "The Space Between Self-Esteem and Self-Compassion"
    },
    
    // EAST modules
    "2.1": {
      name: "Peter Senge",
      title: "MIT Senior Lecturer",
      expertise: "Systems Thinking & Learning Organizations",
      description: "Author of 'The Fifth Discipline,' Senge revolutionized how we understand organizations as living systems that can learn and adapt.",
      videoUrl: "https://www.youtube.com/watch?v=0QtQqZ6Q5-o",
      videoTitle: "Systems Thinking for a Better World"
    },
    "2.2": {
      name: "Thomas Davenport",
      title: "Distinguished Professor",
      expertise: "Analytics and Business Intelligence",
      description: "A world authority on analytics and data-driven decision making, Davenport shows how leaders can compete on analytics.",
      videoUrl: "https://www.youtube.com/watch?v=3YcpJK-2O4s",
      videoTitle: "Competing on Analytics"
    },
    "2.3": {
      name: "Edward Tufte",
      title: "Professor Emeritus of Statistics",
      expertise: "Data Visualization",
      description: "The 'Leonardo da Vinci of data,' Tufte teaches how to present complex information clearly and beautifully.",
      videoUrl: "https://www.youtube.com/watch?v=Th_aBqjBtT8",
      videoTitle: "The Art of Data Visualization"
    },
    "2.4": {
      name: "Nate Silver",
      title: "Statistician & Writer",
      expertise: "Predictive Analytics",
      description: "Founder of FiveThirtyEight, Silver demonstrates how probabilistic thinking improves prediction and decision-making.",
      videoUrl: "https://www.youtube.com/watch?v=g4RNxWqXRc4",
      videoTitle: "The Signal and the Noise"
    },
    "2.5": {
      name: "Hans Rosling",
      title: "Professor of International Health",
      expertise: "Global Data & Statistics",
      description: "Rosling's innovative data presentations reveal surprising truths about global development and challenge our preconceptions.",
      videoUrl: "https://www.ted.com/talks/hans_rosling_the_best_stats_you_ve_ever_seen",
      videoTitle: "The Best Stats You've Ever Seen"
    },
    "2.6": {
      name: "DJ Patil",
      title: "Former U.S. Chief Data Scientist",
      expertise: "Data Science Leadership",
      description: "First U.S. Chief Data Scientist, Patil shows how data science can transform organizations and solve complex problems.",
      videoUrl: "https://www.youtube.com/watch?v=X7h6kPFLmhg",
      videoTitle: "Building Data Science Teams"
    },
    "2.7": {
      name: "Cathy O'Neil",
      title: "Data Scientist & Author",
      expertise: "Algorithmic Accountability",
      description: "Author of 'Weapons of Math Destruction,' O'Neil reveals the dark side of big data and advocates for ethical algorithms.",
      videoUrl: "https://www.ted.com/talks/cathy_o_neil_the_era_of_blind_faith_in_big_data_must_end",
      videoTitle: "The Era of Blind Faith in Big Data Must End"
    },
    "2.8": {
      name: "Alberto Cairo",
      title: "Knight Chair in Visual Journalism",
      expertise: "Information Graphics",
      description: "Cairo teaches how to create truthful, functional, and beautiful data visualizations that inform rather than mislead.",
      videoUrl: "https://www.youtube.com/watch?v=5Xx4tszZ-DE",
      videoTitle: "How Charts Lie"
    },
    
    // SOUTH modules
    "3.1": {
      name: "Brené Brown",
      title: "Research Professor",
      expertise: "Vulnerability & Courage",
      description: "Brené Brown's research on vulnerability, courage, and authenticity has transformed how leaders build trust and connection.",
      videoUrl: "https://www.ted.com/talks/brene_brown_the_power_of_vulnerability",
      videoTitle: "The Power of Vulnerability"
    },
    "3.2": {
      name: "Patrick Lencioni",
      title: "Founder of The Table Group",
      expertise: "Team Dynamics",
      description: "Author of 'The Five Dysfunctions of a Team,' Lencioni provides practical tools for building cohesive, high-performing teams.",
      videoUrl: "https://www.youtube.com/watch?v=jM6mGPX0M8U",
      videoTitle: "The Five Dysfunctions of a Team"
    },
    "3.3": {
      name: "Frances Frei",
      title: "Harvard Business School Professor",
      expertise: "Trust & Leadership",
      description: "Frei's trust triangle framework shows how authenticity, logic, and empathy combine to build or break trust in organizations.",
      videoUrl: "https://www.ted.com/talks/frances_frei_how_to_build_and_rebuild_trust",
      videoTitle: "How to Build (and Rebuild) Trust"
    },
    "3.4": {
      name: "Adam Grant",
      title: "Organizational Psychologist",
      expertise: "Giving and Collaboration",
      description: "Grant's research reveals how helping others drives our success and why the most meaningful way to succeed is to help others succeed.",
      videoUrl: "https://www.ted.com/talks/adam_grant_are_you_a_giver_or_a_taker",
      videoTitle: "Are You a Giver or a Taker?"
    },
    "3.5": {
      name: "Juliet Bourke",
      title: "Partner at Deloitte",
      expertise: "Inclusive Leadership",
      description: "Bourke's research identifies the six signature traits of inclusive leaders and shows how inclusion drives innovation.",
      videoUrl: "https://www.youtube.com/watch?v=mrFSKCwMeVY",
      videoTitle: "The Six Signature Traits of Inclusive Leadership"
    },
    "3.6": {
      name: "Margaret Heffernan",
      title: "CEO & Author",
      expertise: "Collaborative Leadership",
      description: "Heffernan explores how the best teams and organizations think together and why social capital beats competitive intelligence.",
      videoUrl: "https://www.ted.com/talks/margaret_heffernan_why_it_s_time_to_forget_the_pecking_order_at_work",
      videoTitle: "Forget the Pecking Order at Work"
    },
    "3.7": {
      name: "Dolly Chugh",
      title: "NYU Stern Professor",
      expertise: "Unconscious Bias",
      description: "Chugh's work on being a 'good-ish' person helps leaders acknowledge and address their biases to create more inclusive environments.",
      videoUrl: "https://www.youtube.com/watch?v=uRqXzZdlhN8",
      videoTitle: "How to Let Go of Being a Good Person"
    },
    "3.8": {
      name: "Claude Steele",
      title: "Social Psychologist",
      expertise: "Stereotype Threat",
      description: "Steele's research on stereotype threat reveals how negative stereotypes affect performance and how leaders can create identity-safe environments.",
      videoUrl: "https://www.youtube.com/watch?v=failylROnrY",
      videoTitle: "Whistling Vivaldi and Stereotype Threat"
    },
    
    // WEST modules
    "4.1": {
      name: "Martin Seligman",
      title: "Director of Penn Positive Psychology Center",
      expertise: "Positive Psychology & Resilience",
      description: "Father of positive psychology, Seligman's research on learned optimism and resilience helps leaders thrive through challenges.",
      videoUrl: "https://www.ted.com/talks/martin_seligman_the_new_era_of_positive_psychology",
      videoTitle: "The New Era of Positive Psychology"
    },
    "4.2": {
      name: "Angela Duckworth",
      title: "Professor of Psychology",
      expertise: "Grit and Perseverance",
      description: "Duckworth's research reveals that grit—passion and perseverance for long-term goals—is the key to achievement.",
      videoUrl: "https://www.ted.com/talks/angela_lee_duckworth_grit_the_power_of_passion_and_perseverance",
      videoTitle: "Grit: The Power of Passion and Perseverance"
    },
    "4.3": {
      name: "Tony Schwartz",
      title: "CEO of The Energy Project",
      expertise: "Energy Management",
      description: "Schwartz shows how managing energy, not time, is the key to high performance and personal renewal.",
      videoUrl: "https://www.youtube.com/watch?v=q0RZN6gVBIo",
      videoTitle: "The Way We're Working Isn't Working"
    },
    "4.4": {
      name: "Tal Ben-Shahar",
      title: "Author & Lecturer",
      expertise: "Happiness Studies",
      description: "Former Harvard professor who taught the most popular course on happiness, showing how wellbeing drives success.",
      videoUrl: "https://www.youtube.com/watch?v=eHg9yx6HQ2Q",
      videoTitle: "The Science of Happiness"
    },
    "4.5": {
      name: "Shawn Achor",
      title: "Positive Psychology Researcher",
      expertise: "Happiness Advantage",
      description: "Achor's research proves that happiness fuels success, not the other way around, and provides practical strategies for positive change.",
      videoUrl: "https://www.ted.com/talks/shawn_achor_the_happy_secret_to_better_work",
      videoTitle: "The Happy Secret to Better Work"
    },
    "4.6": {
      name: "Jim Loehr",
      title: "Performance Psychologist",
      expertise: "Mental Toughness",
      description: "Co-author of 'The Power of Full Engagement,' Loehr pioneered the science of energy management for sustained high performance.",
      videoUrl: "https://www.youtube.com/watch?v=A2sS00egAzg",
      videoTitle: "The Power of Story"
    },
    "4.7": {
      name: "Kelly McGonigal",
      title: "Health Psychologist",
      expertise: "Stress & Resilience",
      description: "McGonigal's research reveals how to make stress your friend and use it as a catalyst for growth and connection.",
      videoUrl: "https://www.ted.com/talks/kelly_mcgonigal_how_to_make_stress_your_friend",
      videoTitle: "How to Make Stress Your Friend"
    },
    "4.8": {
      name: "Simon Sinek",
      title: "Author & Inspirational Speaker",
      expertise: "Leadership & Purpose",
      description: "Sinek's concept of 'Start with Why' and the infinite game mindset helps leaders build organizations that last and inspire.",
      videoUrl: "https://www.ted.com/talks/simon_sinek_how_great_leaders_inspire_action",
      videoTitle: "How Great Leaders Inspire Action"
    }
  };
  
  // Return the educator for the specific module, or Simon Sinek as default
  return educators[moduleId] || educators["4.8"];
};