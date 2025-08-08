import { X, GraduationCap, Award, Target, PlayCircle } from "lucide-react";
import { getModuleContentData } from "../lib/module-content-data";

interface EducatorSpotlightModalProps {
  moduleId: string;
  onClose: () => void;
}

export default function EducatorSpotlightModal({ moduleId, onClose }: EducatorSpotlightModalProps) {
  const moduleContent = getModuleContentData(moduleId);
  const educator = moduleContent?.educator;
  const professional = moduleContent?.professional;

  if (!educator) {
    return null;
  }

  // Get module number prefix based on unit
  const getModulePrefix = () => {
    const unitNumber = moduleId.split('.')[0];
    return unitNumber;
  };
  const modulePrefix = getModulePrefix();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
         style={{ 
           backgroundColor: 'rgba(0, 0, 0, 0.7)',
           backdropFilter: 'blur(8px)'
         }}
         onClick={onClose}>
      
      <div className="relative w-full max-w-3xl max-h-[85vh] rounded-lg shadow-2xl"
           style={{
             backgroundColor: 'rgba(255, 248, 230, 0.98)',
             border: '3px solid #8B4513',
             boxShadow: '0 20px 40px rgba(139, 69, 19, 0.8)'
           }}
           onClick={(e) => e.stopPropagation()}>
        
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between p-6 border-b-2"
             style={{ 
               borderColor: '#8B4513',
               backgroundColor: 'rgba(255, 248, 230, 0.98)',
               background: `linear-gradient(135deg, rgba(255, 248, 230, 0.98) 0%, rgba(255, 243, 210, 0.95) 100%)`
             }}>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full flex items-center justify-center"
                 style={{
                   backgroundColor: '#8B4513',
                   border: '3px solid #5D2E0F'
                 }}>
              <GraduationCap className="h-6 w-6" style={{ color: '#FFF8E6' }} />
            </div>
            <h2 style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: '1.75rem',
              fontWeight: 700,
              color: '#5D2E0F'
            }}>
              Educator Spotlight
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:scale-110 transition-all"
            style={{
              backgroundColor: 'rgba(139, 69, 19, 0.1)',
              border: '2px solid #8B4513'
            }}
          >
            <X className="h-5 w-5" style={{ color: '#8B4513' }} />
          </button>
        </div>

        {/* Content with Vertical Scrollbar */}
        <div className="overflow-y-auto custom-vertical-scrollbar p-6" 
             style={{ 
               maxHeight: 'calc(85vh - 100px)',
               paddingRight: '20px'
             }}>
          
          {/* Educator Name and Title */}
          <div className="text-center mb-6">
            <h3 style={{ 
              fontFamily: 'Playfair Display, serif',
              fontSize: '2rem',
              fontWeight: 700,
              color: '#5D2E0F',
              marginBottom: '0.5rem'
            }}>{educator.name}</h3>
            
            <p style={{ 
              fontFamily: 'serif',
              fontSize: '1.1rem',
              color: '#8B4513',
              fontStyle: 'italic',
              marginBottom: '0.25rem'
            }}>{educator.title}</p>
            
            <p style={{ 
              fontFamily: 'serif',
              fontSize: '1rem',
              color: '#8B4513'
            }}>{educator.school}</p>
          </div>

          {/* Educator Image if available */}
          {educator.imageUrl && (
            <div className="mb-6 rounded-lg overflow-hidden mx-auto" 
                 style={{ 
                   backgroundColor: 'rgba(139, 69, 19, 0.05)',
                   maxWidth: '500px'
                 }}>
              <img 
                src={educator.imageUrl}
                alt={educator.name}
                className="w-full h-auto object-cover"
                style={{ maxHeight: '300px' }}
              />
              {educator.imageCitation && (
                <p style={{
                  padding: '0.75rem',
                  fontSize: '0.75rem',
                  color: '#8B7355',
                  fontStyle: 'italic',
                  textAlign: 'right',
                  backgroundColor: 'rgba(139, 69, 19, 0.03)'
                }}>
                  Source: {educator.imageCitation}
                </p>
              )}
            </div>
          )}

          {/* Module Overview */}
          {moduleContent?.narrativeContent && moduleContent.narrativeContent.length > 0 && (
            <div className="mb-6 p-4 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)' }}>
              <h4 className="flex items-center gap-2 mb-3" style={{
                fontSize: '1.25rem',
                fontWeight: 'bold',
                color: '#8B4513',
                fontFamily: 'Playfair Display, serif'
              }}>
                <Target className="h-5 w-5" />
                Module Overview
              </h4>
              <p style={{
                color: '#5D2E0F',
                fontSize: '0.95rem',
                lineHeight: '1.7',
                fontFamily: 'serif'
              }}>
                {moduleContent.narrativeContent[0]}
              </p>
            </div>
          )}

          {/* Biography */}
          <div className="mb-6 p-4 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.03)' }}>
            <h4 className="flex items-center gap-2 mb-3" style={{
              fontSize: '1.25rem',
              fontWeight: 'bold',
              color: '#8B4513',
              fontFamily: 'Playfair Display, serif'
            }}>
              <GraduationCap className="h-5 w-5" />
              Educator Biography
            </h4>
            <p style={{
              color: '#5D2E0F',
              fontSize: '0.95rem',
              lineHeight: '1.7',
              fontFamily: 'serif'
            }}>
              {educator.bio}
            </p>
          </div>

          {/* Relevance to Module */}
          {educator.relevance && (
            <div className="mb-6 p-4 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)' }}>
              <h4 className="flex items-center gap-2 mb-3" style={{
                fontSize: '1.25rem',
                fontWeight: 'bold',
                color: '#8B4513',
                fontFamily: 'Playfair Display, serif'
              }}>
                <Award className="h-5 w-5" />
                Relevance to Module {moduleId}
              </h4>
              <p style={{
                color: '#5D2E0F',
                fontSize: '0.95rem',
                lineHeight: '1.7',
                fontFamily: 'serif'
              }}>
                {educator.relevance}
              </p>
            </div>
          )}

          {/* Module Learning Objectives */}
          {moduleContent?.learningPoints && (
            <div className="mb-6 p-4 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.03)' }}>
              <h4 className="flex items-center gap-2 mb-3" style={{
                fontSize: '1.25rem',
                fontWeight: 'bold',
                color: '#8B4513',
                fontFamily: 'Playfair Display, serif'
              }}>
                <Target className="h-5 w-5" />
                Module Learning Objectives
              </h4>
              <ul style={{
                color: '#5D2E0F',
                fontSize: '0.95rem',
                lineHeight: '1.8',
                paddingLeft: '1.5rem',
                fontFamily: 'serif'
              }}>
                {moduleContent.learningPoints.map((point: string, idx: number) => (
                  <li key={idx} style={{ marginBottom: '0.5rem' }}>• {point}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Module Activity */}
          {moduleContent?.activityDescription && (
            <div className="mb-6 p-4 rounded-lg" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)' }}>
              <h4 className="flex items-center gap-2 mb-3" style={{
                fontSize: '1.25rem',
                fontWeight: 'bold',
                color: '#8B4513',
                fontFamily: 'Playfair Display, serif'
              }}>
                <Target className="h-5 w-5" />
                Module Activity
              </h4>
              <p style={{
                color: '#5D2E0F',
                fontSize: '0.95rem',
                lineHeight: '1.7',
                fontFamily: 'serif'
              }}>
                {moduleContent.activityDescription}
              </p>
            </div>
          )}

          {/* Educator Video Link if available */}
          {educator.videoUrl && (
            <div className="mb-6 p-4 rounded-lg text-center" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)' }}>
              <h4 className="flex items-center justify-center gap-2 mb-3" style={{
                fontSize: '1.25rem',
                fontWeight: 'bold',
                color: '#8B4513',
                fontFamily: 'Playfair Display, serif'
              }}>
                <PlayCircle className="h-5 w-5" />
                Educator Video Presentation
              </h4>
              <a 
                href={educator.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-6 py-3 rounded-lg transition-all hover:scale-105"
                style={{
                  backgroundColor: '#8B4513',
                  color: '#FFF8E6',
                  fontFamily: 'Playfair Display, serif',
                  fontSize: '1rem',
                  fontWeight: 600,
                  textDecoration: 'none',
                  border: '2px solid #5D2E0F',
                  boxShadow: '0 2px 8px rgba(139, 69, 19, 0.3)'
                }}
              >
                Watch {educator.name}'s Presentation
              </a>
            </div>
          )}

          {/* Professional Content Section */}
          {professional && (
            <>
              {/* Professional Header */}
              <div className="mb-6 p-6 rounded-lg" style={{ 
                backgroundColor: 'rgba(139, 69, 19, 0.08)',
                border: '2px solid rgba(139, 69, 19, 0.3)'
              }}>
                <h3 className="text-center mb-4" style={{
                  fontFamily: 'Playfair Display, serif',
                  fontSize: '1.75rem',
                  fontWeight: 700,
                  color: '#5D2E0F'
                }}>
                  Featured Expert: {professional.name}
                </h3>
                
                <p className="text-center mb-2" style={{
                  fontFamily: 'serif',
                  fontSize: '1.1rem',
                  color: '#8B4513',
                  fontStyle: 'italic'
                }}>
                  {professional.title}
                </p>
                
                <p className="text-center mb-4" style={{
                  fontFamily: 'serif',
                  fontSize: '1rem',
                  color: '#8B4513',
                  fontWeight: 600
                }}>
                  Expertise: {professional.expertise}
                </p>
                
                <p style={{
                  fontFamily: 'serif',
                  fontSize: '0.95rem',
                  color: '#5D2E0F',
                  lineHeight: '1.7',
                  textAlign: 'center'
                }}>
                  {professional.description}
                </p>
              </div>

              {/* Professional Video */}
              {professional.videoUrl && (
                <div className="mb-6 p-4 rounded-lg text-center" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)' }}>
                  <h4 className="flex items-center justify-center gap-2 mb-3" style={{
                    fontSize: '1.25rem',
                    fontWeight: 'bold',
                    color: '#8B4513',
                    fontFamily: 'Playfair Display, serif'
                  }}>
                    <PlayCircle className="h-5 w-5" />
                    Expert Video: {professional.videoTitle || 'Featured Presentation'}
                  </h4>
                  <a 
                    href={professional.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block px-6 py-3 rounded-lg transition-all hover:scale-105"
                    style={{
                      backgroundColor: '#5D2E0F',
                      color: '#FFF8E6',
                      fontFamily: 'Playfair Display, serif',
                      fontSize: '1rem',
                      fontWeight: 600,
                      textDecoration: 'none',
                      border: '2px solid #8B4513',
                      boxShadow: '0 2px 8px rgba(93, 46, 15, 0.3)'
                    }}
                  >
                    Watch {professional.name}'s TED Talk
                  </a>
                </div>
              )}
            </>
          )}

        </div>
      </div>
    </div>
  );
}