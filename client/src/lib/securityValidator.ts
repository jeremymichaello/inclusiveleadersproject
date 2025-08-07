/**
 * Victorian Security Validation System
 * Protects the application with elegant input validation and sanitization
 */

// XSS Protection
export function sanitizeHTML(input: string): string {
  const div = document.createElement('div');
  div.textContent = input;
  return div.innerHTML;
}

// SQL Injection Protection
export function sanitizeSQL(input: string): string {
  return input
    .replace(/'/g, "''")
    .replace(/;/g, '')
    .replace(/--/g, '')
    .replace(/\/\*/g, '')
    .replace(/\*\//g, '')
    .replace(/xp_/gi, '')
    .replace(/sp_/gi, '');
}

// Input Validation
export class VictorianValidator {
  private static emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  private static phoneRegex = /^[\d\s\-\+\(\)]+$/;
  private static alphanumericRegex = /^[a-zA-Z0-9\s]+$/;
  
  static validateEmail(email: string): { valid: boolean; message?: string } {
    if (!email) {
      return { valid: false, message: "Email address is required" };
    }
    if (!this.emailRegex.test(email)) {
      return { valid: false, message: "Please enter a valid email address" };
    }
    if (email.length > 254) {
      return { valid: false, message: "Email address is too long" };
    }
    return { valid: true };
  }
  
  static validatePassword(password: string): { valid: boolean; message?: string; strength: 'weak' | 'medium' | 'strong' } {
    if (!password) {
      return { valid: false, message: "Password is required", strength: 'weak' };
    }
    if (password.length < 8) {
      return { valid: false, message: "Password must be at least 8 characters", strength: 'weak' };
    }
    
    let strength: 'weak' | 'medium' | 'strong' = 'weak';
    let score = 0;
    
    if (/[a-z]/.test(password)) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^a-zA-Z0-9]/.test(password)) score++;
    if (password.length >= 12) score++;
    
    if (score >= 4) strength = 'strong';
    else if (score >= 3) strength = 'medium';
    
    if (strength === 'weak') {
      return { 
        valid: false, 
        message: "Password must contain uppercase, lowercase, numbers and symbols", 
        strength 
      };
    }
    
    return { valid: true, strength };
  }
  
  static validateUsername(username: string): { valid: boolean; message?: string } {
    if (!username) {
      return { valid: false, message: "Username is required" };
    }
    if (username.length < 3) {
      return { valid: false, message: "Username must be at least 3 characters" };
    }
    if (username.length > 30) {
      return { valid: false, message: "Username must be less than 30 characters" };
    }
    if (!/^[a-zA-Z0-9_-]+$/.test(username)) {
      return { valid: false, message: "Username can only contain letters, numbers, underscores and hyphens" };
    }
    return { valid: true };
  }
  
  static validatePhone(phone: string): { valid: boolean; message?: string } {
    if (!phone) {
      return { valid: false, message: "Phone number is required" };
    }
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length < 10 || cleaned.length > 15) {
      return { valid: false, message: "Please enter a valid phone number" };
    }
    return { valid: true };
  }
  
  static validateURL(url: string): { valid: boolean; message?: string } {
    try {
      new URL(url);
      return { valid: true };
    } catch {
      return { valid: false, message: "Please enter a valid URL" };
    }
  }
  
  static validateDate(date: string | Date): { valid: boolean; message?: string } {
    const d = new Date(date);
    if (isNaN(d.getTime())) {
      return { valid: false, message: "Please enter a valid date" };
    }
    return { valid: true };
  }
  
  static validateLength(input: string, min: number, max: number): { valid: boolean; message?: string } {
    if (input.length < min) {
      return { valid: false, message: `Must be at least ${min} characters` };
    }
    if (input.length > max) {
      return { valid: false, message: `Must be less than ${max} characters` };
    }
    return { valid: true };
  }
  
  static validateRequired(input: any): { valid: boolean; message?: string } {
    if (input === null || input === undefined || input === '') {
      return { valid: false, message: "This field is required" };
    }
    return { valid: true };
  }
  
  static validateNumber(input: string | number, min?: number, max?: number): { valid: boolean; message?: string } {
    const num = typeof input === 'string' ? parseFloat(input) : input;
    
    if (isNaN(num)) {
      return { valid: false, message: "Please enter a valid number" };
    }
    
    if (min !== undefined && num < min) {
      return { valid: false, message: `Must be at least ${min}` };
    }
    
    if (max !== undefined && num > max) {
      return { valid: false, message: `Must be less than ${max}` };
    }
    
    return { valid: true };
  }
}

// Rate Limiting
export class RateLimiter {
  private attempts: Map<string, { count: number; firstAttempt: number }> = new Map();
  private readonly maxAttempts: number;
  private readonly windowMs: number;
  
  constructor(maxAttempts: number = 5, windowMs: number = 60000) {
    this.maxAttempts = maxAttempts;
    this.windowMs = windowMs;
  }
  
  checkLimit(identifier: string): { allowed: boolean; remaining: number; resetIn?: number } {
    const now = Date.now();
    const attempt = this.attempts.get(identifier);
    
    if (!attempt) {
      this.attempts.set(identifier, { count: 1, firstAttempt: now });
      return { allowed: true, remaining: this.maxAttempts - 1 };
    }
    
    if (now - attempt.firstAttempt > this.windowMs) {
      this.attempts.set(identifier, { count: 1, firstAttempt: now });
      return { allowed: true, remaining: this.maxAttempts - 1 };
    }
    
    if (attempt.count >= this.maxAttempts) {
      const resetIn = this.windowMs - (now - attempt.firstAttempt);
      return { allowed: false, remaining: 0, resetIn };
    }
    
    attempt.count++;
    return { allowed: true, remaining: this.maxAttempts - attempt.count };
  }
  
  reset(identifier: string) {
    this.attempts.delete(identifier);
  }
  
  cleanup() {
    const now = Date.now();
    for (const [key, value] of this.attempts.entries()) {
      if (now - value.firstAttempt > this.windowMs) {
        this.attempts.delete(key);
      }
    }
  }
}

// CSRF Token Management
export class CSRFProtection {
  private static tokens: Map<string, { token: string; expires: number }> = new Map();
  
  static generateToken(sessionId: string): string {
    const token = Math.random().toString(36).substring(2) + Date.now().toString(36);
    const expires = Date.now() + 3600000; // 1 hour
    
    this.tokens.set(sessionId, { token, expires });
    return token;
  }
  
  static validateToken(sessionId: string, token: string): boolean {
    const stored = this.tokens.get(sessionId);
    
    if (!stored) return false;
    if (Date.now() > stored.expires) {
      this.tokens.delete(sessionId);
      return false;
    }
    
    return stored.token === token;
  }
  
  static cleanup() {
    const now = Date.now();
    for (const [key, value] of this.tokens.entries()) {
      if (now > value.expires) {
        this.tokens.delete(key);
      }
    }
  }
}

// Content Security Policy Headers
export function getSecurityHeaders(): Record<string, string> {
  return {
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'X-XSS-Protection': '1; mode=block',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'geolocation=(), microphone=(), camera=()',
    'Content-Security-Policy': [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: https:",
      "font-src 'self' data:",
      "connect-src 'self' https:",
      "frame-ancestors 'none'"
    ].join('; ')
  };
}

// Session Security
export class SessionSecurity {
  static generateSessionId(): string {
    return Array.from(crypto.getRandomValues(new Uint8Array(32)))
      .map(b => b.toString(16).padStart(2, '0'))
      .join('');
  }
  
  static hashPassword(password: string): Promise<string> {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    return crypto.subtle.digest('SHA-256', data).then(buffer => {
      return Array.from(new Uint8Array(buffer))
        .map(b => b.toString(16).padStart(2, '0'))
        .join('');
    });
  }
  
  static generateSecureToken(length: number = 32): string {
    const array = new Uint8Array(length);
    crypto.getRandomValues(array);
    return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
  }
}

// File Upload Security
export class FileUploadSecurity {
  private static allowedTypes = [
    'image/jpeg',
    'image/png',
    'image/gif',
    'image/webp',
    'application/pdf',
    'text/plain',
    'text/csv'
  ];
  
  private static maxFileSize = 10 * 1024 * 1024; // 10MB
  
  static validateFile(file: File): { valid: boolean; message?: string } {
    if (!file) {
      return { valid: false, message: "No file selected" };
    }
    
    if (!this.allowedTypes.includes(file.type)) {
      return { valid: false, message: "File type not allowed" };
    }
    
    if (file.size > this.maxFileSize) {
      return { valid: false, message: "File size exceeds 10MB limit" };
    }
    
    // Check for suspicious file names
    const suspiciousPatterns = [
      /\.exe$/i,
      /\.bat$/i,
      /\.cmd$/i,
      /\.sh$/i,
      /\.php$/i,
      /\.js$/i
    ];
    
    for (const pattern of suspiciousPatterns) {
      if (pattern.test(file.name)) {
        return { valid: false, message: "Suspicious file name detected" };
      }
    }
    
    return { valid: true };
  }
  
  static sanitizeFileName(fileName: string): string {
    return fileName
      .replace(/[^a-zA-Z0-9.-]/g, '_')
      .replace(/\.{2,}/g, '.')
      .substring(0, 255);
  }
}

export default {
  sanitizeHTML,
  sanitizeSQL,
  VictorianValidator,
  RateLimiter,
  CSRFProtection,
  getSecurityHeaders,
  SessionSecurity,
  FileUploadSecurity
};