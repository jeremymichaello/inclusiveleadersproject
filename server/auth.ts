import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { Express } from "express";
import session from "express-session";
import { scrypt, randomBytes, timingSafeEqual } from "crypto";
import { promisify } from "util";
import { storage } from "./storage";
import { User, InsertUser } from "@shared/schema";
import connectPg from "connect-pg-simple";

declare global {
  namespace Express {
    interface User {
      id: string;
      email: string;
      username: string;
      firstName: string;
      lastName: string;
      hasCompletedLeadershipTest: boolean | null;
    }
  }
}

const scryptAsync = promisify(scrypt);

async function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const buf = (await scryptAsync(password, salt, 64)) as Buffer;
  return `${buf.toString("hex")}.${salt}`;
}

async function comparePasswords(supplied: string, stored: string) {
  const [hashed, salt] = stored.split(".");
  const hashedBuf = Buffer.from(hashed, "hex");
  const suppliedBuf = (await scryptAsync(supplied, salt, 64)) as Buffer;
  return timingSafeEqual(hashedBuf, suppliedBuf);
}

// Leadership test questions and scoring
export const leadershipTestQuestions = [
  {
    id: 1,
    question: "When faced with a challenging decision, I prefer to:",
    options: [
      { value: "north", text: "Take charge and make the decision quickly", weight: 4 },
      { value: "east", text: "Gather detailed information and analyze all options", weight: 3 },
      { value: "south", text: "Consider how it affects team morale and relationships", weight: 2 },
      { value: "west", text: "Think creatively about innovative solutions", weight: 3 }
    ]
  },
  {
    id: 2,
    question: "In team meetings, I typically:",
    options: [
      { value: "north", text: "Lead the discussion and keep everyone focused", weight: 4 },
      { value: "east", text: "Prepare thoroughly and contribute facts and data", weight: 3 },
      { value: "south", text: "Ensure everyone feels heard and valued", weight: 4 },
      { value: "west", text: "Suggest new ideas and alternative approaches", weight: 3 }
    ]
  },
  {
    id: 3,
    question: "When working under pressure, I:",
    options: [
      { value: "north", text: "Become more decisive and action-oriented", weight: 4 },
      { value: "east", text: "Focus on organizing and systematizing my approach", weight: 3 },
      { value: "south", text: "Try to maintain team harmony and reduce stress", weight: 2 },
      { value: "west", text: "Look for creative solutions to breakthrough barriers", weight: 4 }
    ]
  },
  {
    id: 4,
    question: "My communication style is best described as:",
    options: [
      { value: "north", text: "Direct, clear, and to the point", weight: 4 },
      { value: "east", text: "Structured, detailed, and methodical", weight: 3 },
      { value: "south", text: "Warm, supportive, and collaborative", weight: 4 },
      { value: "west", text: "Energetic, inspiring, and visionary", weight: 3 }
    ]
  },
  {
    id: 5,
    question: "When implementing change, I prioritize:",
    options: [
      { value: "north", text: "Speed and results-oriented execution", weight: 3 },
      { value: "east", text: "Careful planning and risk management", weight: 4 },
      { value: "south", text: "Team buy-in and smooth transitions", weight: 4 },
      { value: "west", text: "Innovation and adaptability", weight: 3 }
    ]
  }
];

export function calculateLeadershipProfile(responses: Record<number, string>) {
  const scores = { north: 0, east: 0, south: 0, west: 0 };
  
  // Calculate scores based on responses
  leadershipTestQuestions.forEach(question => {
    const response = responses[question.id];
    if (response) {
      const option = question.options.find(opt => opt.value === response);
      if (option) {
        scores[response as keyof typeof scores] += option.weight;
      }
    }
  });

  // Determine primary and secondary directions
  const sortedScores = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const [primary, secondary] = sortedScores;

  const profileType = `${primary[0].charAt(0).toUpperCase()}/${secondary[0].charAt(0).toUpperCase()}`;
  const totalScore = Object.values(scores).reduce((sum, score) => sum + score, 0);

  return {
    profileType,
    primaryDirection: primary[0].toUpperCase(),
    secondaryDirection: secondary[0].toUpperCase(),
    scores,
    totalScore,
    traits: getTraitsByProfile(profileType),
    strengths: getStrengthsByProfile(profileType),
    challenges: getChallengesByProfile(profileType)
  };
}

function getTraitsByProfile(profileType: string): string[] {
  const traits: Record<string, string[]> = {
    "N/E": ["Results-driven", "Analytical", "Strategic", "Decisive"],
    "N/S": ["Assertive", "People-focused", "Goal-oriented", "Collaborative"],
    "N/W": ["Visionary", "Action-oriented", "Innovative", "Dynamic"],
    "E/N": ["Detail-oriented", "Leadership-minded", "Systematic", "Ambitious"],
    "E/S": ["Methodical", "Supportive", "Reliable", "Process-focused"],
    "E/W": ["Creative analyst", "Innovative planner", "Adaptable organizer", "Strategic thinker"],
    "S/N": ["Collaborative leader", "Empathetic achiever", "Team-focused", "Relationship-builder"],
    "S/E": ["Caring organizer", "Structured supporter", "Reliable team player", "Process-minded"],
    "S/W": ["Creative collaborator", "Inspirational supporter", "Flexible team builder", "Innovative helper"],
    "W/N": ["Visionary leader", "Creative director", "Innovative achiever", "Dynamic pioneer"],
    "W/E": ["Systematic innovator", "Organized creative", "Strategic visionary", "Methodical inventor"],
    "W/S": ["Collaborative innovator", "People-centered creative", "Supportive visionary", "Team-focused inventor"]
  };
  
  return traits[profileType] || ["Adaptable", "Balanced", "Versatile", "Multi-dimensional"];
}

function getStrengthsByProfile(profileType: string): string[] {
  const strengths: Record<string, string[]> = {
    "N/E": ["Strategic planning", "Data-driven decisions", "Efficient execution", "Problem-solving"],
    "N/S": ["Team motivation", "Relationship building", "Conflict resolution", "Goal achievement"],
    "N/W": ["Innovation leadership", "Change management", "Inspiring vision", "Entrepreneurial thinking"],
    "E/N": ["Project management", "Quality control", "Leadership development", "Risk assessment"],
    "E/S": ["Process improvement", "Team support", "Attention to detail", "Consensus building"],
    "E/W": ["Creative problem-solving", "Adaptive planning", "Innovation management", "Strategic creativity"],
    "S/N": ["People development", "Team coordination", "Emotional intelligence", "Collaborative leadership"],
    "S/E": ["Team organization", "Supportive processes", "Reliable execution", "Structured collaboration"],
    "S/W": ["Creative facilitation", "Inspirational support", "Flexible teamwork", "Innovative collaboration"],
    "W/N": ["Visionary leadership", "Creative direction", "Innovation strategy", "Dynamic execution"],
    "W/E": ["Systematic innovation", "Creative organization", "Strategic invention", "Methodical creativity"],
    "W/S": ["Collaborative innovation", "Team creativity", "Supportive vision", "People-centered invention"]
  };
  
  return strengths[profileType] || ["Adaptability", "Balance", "Versatility", "Integration"];
}

function getChallengesByProfile(profileType: string): string[] {
  const challenges: Record<string, string[]> = {
    "N/E": ["May be too task-focused", "Could overlook emotions", "Might resist rapid changes", "Can be overly critical"],
    "N/S": ["Balancing results and relationships", "Managing competing priorities", "Avoiding people-pleasing", "Maintaining assertiveness"],
    "N/W": ["Following through on details", "Maintaining focus", "Managing impatience", "Consistent execution"],
    "E/N": ["Balancing perfection and speed", "Embracing ambiguity", "Taking calculated risks", "Flexible leadership"],
    "E/S": ["Making tough decisions", "Managing conflict", "Pushing for results", "Embracing change"],
    "E/W": ["Managing creative chaos", "Balancing structure and flexibility", "Prioritizing innovations", "Consistent processes"],
    "S/N": ["Making unpopular decisions", "Managing difficult conversations", "Balancing empathy and results", "Assertive leadership"],
    "S/E": ["Embracing ambiguity", "Taking risks", "Managing rapid change", "Bold decision-making"],
    "S/W": ["Maintaining focus", "Managing creative energy", "Structured innovation", "Consistent follow-through"],
    "W/N": ["Attention to detail", "Following procedures", "Patient implementation", "Systematic execution"],
    "W/E": ["Managing competing ideas", "Balancing creativity and structure", "Prioritizing innovations", "Consistent methodology"],
    "W/S": ["Making tough decisions", "Managing creative conflicts", "Balancing innovation and harmony", "Structured creativity"]
  };
  
  return challenges[profileType] || ["Finding balance", "Managing complexity", "Maintaining consistency", "Integrating approaches"];
}

export function setupAuth(app: Express) {
  const PostgresSessionStore = connectPg(session);
  
  const sessionSettings: session.SessionOptions = {
    secret: process.env.SESSION_SECRET || 'your-secret-key-here',
    resave: false,
    saveUninitialized: false,
    store: new PostgresSessionStore({
      conString: process.env.DATABASE_URL,
      createTableIfMissing: true,
      tableName: 'sessions'
    }),
    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    }
  };

  app.set("trust proxy", 1);
  app.use(session(sessionSettings));
  app.use(passport.initialize());
  app.use(passport.session());

  passport.use(
    new LocalStrategy(async (username, password, done) => {
      try {
        const user = await storage.getUserByUsername(username);
        if (!user) {
          return done(null, false, { message: "Invalid username or password" });
        }
        
        if (!(await comparePasswords(password, user.password))) {
          return done(null, false, { message: "Invalid username or password" });
        }

        if (user.accountStatus !== "active") {
          return done(null, false, { message: "Account not activated. Please complete the leadership test." });
        }

        return done(null, user);
      } catch (error) {
        return done(error);
      }
    }),
  );

  passport.serializeUser((user, done) => done(null, user.id));
  passport.deserializeUser(async (id: string, done) => {
    try {
      const user = await storage.getUser(id);
      done(null, user);
    } catch (error) {
      done(error);
    }
  });

  // Registration route
  app.post("/api/register", async (req, res, next) => {
    try {
      const { email, username, password, firstName, lastName } = req.body;

      // Check if user already exists
      const existingUser = await storage.getUserByUsername(username);
      if (existingUser) {
        return res.status(400).json({ message: "Username already exists" });
      }

      const existingEmail = await storage.getUserByEmail(email);
      if (existingEmail) {
        return res.status(400).json({ message: "Email already registered" });
      }

      // Create user with pending status
      const hashedPassword = await hashPassword(password);
      const userData: InsertUser = {
        email,
        username,
        password: hashedPassword,
        firstName,
        lastName,
        accountStatus: "pending",
        hasCompletedLeadershipTest: false
      };

      const user = await storage.createUser(userData);
      res.status(201).json({ 
        message: "Registration successful. Please complete the leadership test to activate your account.",
        userId: user.id,
        requiresLeadershipTest: true
      });
    } catch (error) {
      console.error("Registration error:", error);
      res.status(500).json({ message: "Registration failed" });
    }
  });

  // Leadership test submission route
  app.post("/api/leadership-test", async (req, res) => {
    try {
      const { userId, responses } = req.body;

      if (!userId || !responses) {
        return res.status(400).json({ message: "User ID and test responses are required" });
      }

      const user = await storage.getUser(userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      if (user.hasCompletedLeadershipTest) {
        return res.status(400).json({ message: "Leadership test already completed" });
      }

      // Calculate leadership profile
      const profile = calculateLeadershipProfile(responses);

      // Update user with leadership test data and activate account
      await storage.updateUser(userId, {
        hasCompletedLeadershipTest: true,
        leadershipTestScore: profile.totalScore,
        leadershipTestData: { responses, profile },
        accountStatus: "active"
      });

      // Create leadership profile
      await storage.createLeadershipProfile({
        userId: userId,
        profileType: profile.profileType,
        primaryDirection: profile.primaryDirection,
        secondaryDirection: profile.secondaryDirection,
        traits: profile.traits,
        strengths: profile.strengths,
        challenges: profile.challenges,
        naturalTendencies: [],
        stressResponses: [],
        growthAreas: [],
        decisionMakingStyle: `${profile.primaryDirection}-oriented with ${profile.secondaryDirection} support`,
        overallImpact: `Strong ${profile.primaryDirection} leadership with ${profile.secondaryDirection} capabilities`,
        assessmentScore: profile.totalScore
      });

      res.json({
        message: "Leadership test completed successfully. Your account is now active!",
        profile: profile,
        accountActivated: true
      });
    } catch (error) {
      console.error("Leadership test submission error:", error);
      res.status(500).json({ message: "Failed to process leadership test" });
    }
  });

  // Get leadership test questions route
  app.get("/api/leadership-test/questions", (req, res) => {
    res.json({ questions: leadershipTestQuestions });
  });

  // Login route
  app.post("/api/login", (req, res, next) => {
    passport.authenticate("local", (err: any, user: any, info: any) => {
      if (err) {
        return res.status(500).json({ message: "Login failed" });
      }
      if (!user) {
        return res.status(401).json({ message: info?.message || "Invalid credentials" });
      }

      req.login(user, (err) => {
        if (err) {
          return res.status(500).json({ message: "Login failed" });
        }
        
        res.status(200).json({
          user: {
            id: user.id,
            email: user.email,
            username: user.username,
            firstName: user.firstName,
            lastName: user.lastName,
            hasCompletedLeadershipTest: user.hasCompletedLeadershipTest
          }
        });
      });
    })(req, res, next);
  });

  // Logout route - handles both password and Replit auth
  app.get("/api/logout", (req, res) => {
    console.log('Logout route hit, user authenticated:', !!req.user);
    
    if (req.user) {
      req.logout((err) => {
        if (err) {
          console.error('Passport logout error:', err);
          return res.status(500).json({ message: "Logout failed" });
        }
        
        // Destroy the session completely
        req.session.destroy((err) => {
          if (err) {
            console.error('Session destroy error:', err);
            return res.status(500).json({ message: "Session destruction failed" });
          }
          
          // Clear the session cookie
          res.clearCookie('connect.sid', {
            path: '/',
            domain: req.headers.host?.split(':')[0] // Remove port if present
          });
          
          console.log('Logout successful, redirecting to exit page');
          // Redirect to beautiful exit page
          res.redirect('/exit');
        });
      });
    } else {
      // User not logged in, redirect to exit page anyway
      console.log('User not logged in, redirecting to exit page');
      res.redirect('/exit');
    }
  });

  // Get current user route
  app.get("/api/user", (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    
    const user = req.user as User;
    res.json({
      id: user.id,
      email: user.email,
      username: user.username,
      firstName: user.firstName,
      lastName: user.lastName,
      hasCompletedLeadershipTest: user.hasCompletedLeadershipTest
    });
  });
}

// Authentication middleware
export function isAuthenticated(req: any, res: any, next: any) {
  if (req.isAuthenticated()) {
    return next();
  }
  res.status(401).json({ message: "Authentication required" });
}