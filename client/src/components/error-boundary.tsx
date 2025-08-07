import React, { Component, ReactNode } from 'react';
import { AlertTriangle, RefreshCw, Home, Sparkles, Feather, BookOpen, Compass } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { errorHandler, logErrorToService } from '@/lib/errorHandler';
import parchmentBackground from '@assets/10c3f30c-3075-42e0-823c-1916d43780e3_1754433381841.png';
import leatherTexture from '@assets/image_1754388545134.png';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
  errorAnimation: boolean;
  quillWriting: boolean;
  errorType: 'critical' | 'warning' | 'info';
  retryCount: number;
}

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { 
      hasError: false,
      errorAnimation: false,
      quillWriting: false,
      errorType: 'warning',
      retryCount: 0
    };
  }

  static getDerivedStateFromError(error: Error): Partial<State> {
    const errorType = error.message.includes('critical') ? 'critical' : 
                     error.message.includes('info') ? 'info' : 'warning';
    return { 
      hasError: true, 
      error, 
      errorAnimation: true,
      quillWriting: true,
      errorType 
    };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // Log to error monitoring service
    logErrorToService(error, errorInfo);
    
    // Log in development
    if (process.env.NODE_ENV === 'development') {
      console.error('Error Boundary caught an error:', error, errorInfo);
    }
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      // Victorian Error Messages
      const errorMessages = {
        critical: {
          title: "A Most Unfortunate Occurrence",
          message: "The quill has broken and the parchment torn. Our scribes are hastily working to mend this grievous error.",
          icon: <AlertTriangle className="h-20 w-20" />
        },
        warning: {
          title: "A Minor Impediment Encountered",
          message: "The ink has run slightly, but fear not - our master calligraphers shall restore order to these pages momentarily.",
          icon: <Feather className="h-20 w-20" />
        },
        info: {
          title: "A Gentle Interruption",
          message: "The compass rose requires recalibration. Please allow a moment for the Victorian machinery to realign.",
          icon: <Compass className="h-20 w-20" />
        }
      };

      const currentError = errorMessages[this.state.errorType];

      return (
        <div 
          className="min-h-screen flex items-center justify-center p-8 relative overflow-hidden"
          style={{
            backgroundImage: `url(${parchmentBackground})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed'
          }}
        >
          {/* Animated Victorian Border */}
          <div 
            className="absolute inset-0 pointer-events-none"
            style={{
              border: '20px solid transparent',
              borderImage: `url(${leatherTexture}) 30 round`,
              animation: 'borderGlow 3s ease-in-out infinite',
              filter: 'drop-shadow(0 0 20px rgba(139, 69, 19, 0.6))'
            }}
          />
          
          {/* Floating Victorian Elements */}
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="absolute animate-float"
                style={{
                  left: `${20 + i * 15}%`,
                  top: `${10 + i * 20}%`,
                  animation: `float ${3 + i}s ease-in-out infinite`,
                  animationDelay: `${i * 0.5}s`
                }}
              >
                <Sparkles 
                  className="text-amber-600/30" 
                  style={{ 
                    width: `${30 + i * 10}px`, 
                    height: `${30 + i * 10}px`,
                    filter: 'blur(1px)'
                  }} 
                />
              </div>
            ))}
          </div>

          <div 
            className="relative z-10 text-center space-y-6 max-w-2xl p-12 rounded-lg backdrop-blur-sm"
            style={{
              backgroundColor: 'rgba(255, 248, 230, 0.95)',
              border: '4px solid #8B4513',
              boxShadow: '0 20px 60px rgba(139, 69, 19, 0.6)',
              background: 'linear-gradient(135deg, rgba(255, 248, 230, 0.98) 0%, rgba(255, 243, 210, 0.95) 100%)',
              animation: this.state.errorAnimation ? 'errorSlideIn 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55)' : 'none'
            }}
          >
            {/* Animated Icon */}
            <div 
              className="mx-auto mb-6 relative"
              style={{
                color: this.state.errorType === 'critical' ? '#DC2626' : 
                       this.state.errorType === 'warning' ? '#F59E0B' : '#3B82F6',
                animation: 'iconPulse 2s ease-in-out infinite',
                filter: 'drop-shadow(0 4px 12px currentColor)'
              }}
            >
              {currentError.icon}
              {/* Quill Writing Animation */}
              {this.state.quillWriting && (
                <Feather 
                  className="absolute -right-4 -top-4 h-8 w-8 text-amber-700"
                  style={{
                    animation: 'quillWrite 2s ease-in-out infinite',
                    transformOrigin: 'bottom left'
                  }}
                />
              )}
            </div>
            
            <h2 
              style={{ 
                fontFamily: 'Playfair Display, serif',
                fontSize: '2.5rem',
                fontWeight: 700,
                color: '#5D2E0F',
                textShadow: '2px 2px 4px rgba(139, 69, 19, 0.3)',
                letterSpacing: '0.05em'
              }}
            >
              {currentError.title}
            </h2>
            
            <p 
              style={{ 
                fontFamily: 'serif',
                fontSize: '1.125rem',
                color: '#8B4513',
                fontStyle: 'italic',
                lineHeight: '1.8'
              }}
            >
              {currentError.message}
            </p>
            
            {this.state.retryCount > 0 && (
              <p className="text-sm" style={{ color: '#A0522D' }}>
                Retry attempt {this.state.retryCount} of 3
              </p>
            )}
            
            <div className="flex gap-4 justify-center mt-8">
              <button
                onClick={() => {
                  this.setState({ 
                    hasError: false, 
                    error: undefined,
                    retryCount: this.state.retryCount + 1,
                    errorAnimation: false
                  });
                }}
                className="px-6 py-3 rounded-lg transition-all hover:scale-105 flex items-center gap-2"
                style={{ 
                  backgroundColor: 'rgba(255, 243, 210, 0.9)',
                  border: '2px solid #8B4513',
                  color: '#5D2E0F',
                  fontFamily: 'Playfair Display, serif',
                  fontWeight: 600,
                  boxShadow: '0 4px 12px rgba(139, 69, 19, 0.3)'
                }}
                disabled={this.state.retryCount >= 3}
              >
                <RefreshCw className="h-5 w-5" />
                Retry with Grace
              </button>
              
              <button
                onClick={() => window.location.href = '/'}
                className="px-6 py-3 rounded-lg transition-all hover:scale-105 flex items-center gap-2"
                style={{ 
                  backgroundColor: '#8B4513',
                  color: '#FFF8E6',
                  fontFamily: 'Playfair Display, serif',
                  fontWeight: 600,
                  border: '2px solid #5D2E0F',
                  boxShadow: '0 4px 12px rgba(93, 46, 15, 0.4)'
                }}
              >
                <Home className="h-5 w-5" />
                Return to Compass
              </button>
              
              <button
                onClick={() => window.location.reload()}
                className="px-6 py-3 rounded-lg transition-all hover:scale-105 flex items-center gap-2"
                style={{ 
                  backgroundColor: '#5D2E0F',
                  color: '#FFF8E6',
                  fontFamily: 'Playfair Display, serif',
                  fontWeight: 600,
                  border: '2px solid #3D1E0F',
                  boxShadow: '0 4px 12px rgba(61, 30, 15, 0.5)'
                }}
              >
                <BookOpen className="h-5 w-5" />
                Refresh Manuscript
              </button>
            </div>
            
            {process.env.NODE_ENV === 'development' && this.state.error && (
              <details 
                className="mt-6 p-6 rounded-lg text-left"
                style={{
                  backgroundColor: 'rgba(139, 69, 19, 0.1)',
                  border: '2px solid rgba(139, 69, 19, 0.3)'
                }}
              >
                <summary 
                  className="cursor-pointer mb-3"
                  style={{ 
                    fontFamily: 'Playfair Display, serif',
                    color: '#5D2E0F',
                    fontWeight: 600
                  }}
                >
                  Scribe's Technical Notes (Development)
                </summary>
                <pre 
                  className="text-xs whitespace-pre-wrap overflow-auto"
                  style={{ 
                    color: '#8B4513',
                    fontFamily: 'monospace',
                    maxHeight: '200px'
                  }}
                >
                  {this.state.error.stack}
                </pre>
              </details>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;