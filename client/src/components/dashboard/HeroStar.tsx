/* ==========================================================================
   HERO STAR - Interactive Star Section with Call-to-Action
   ========================================================================== */

import { memo, useCallback } from 'react';

const HeroStar = memo(function HeroStar() {
  return (
    <section 
      className="relative z-10 section-padding-large"
      role="region"
      aria-labelledby="star-heading"
    >
      <div className="container-content">
        {/* Enhanced radiant glow with professional colors */}
        <div className="absolute -inset-36 bg-gradient-radial from-brand-gold/8 via-brand-gold/4 to-transparent rounded-full blur-[8rem]"></div>
        <div className="absolute -inset-24 bg-gradient-radial from-brand-gold-light/6 via-brand-gold-light/3 to-transparent rounded-full blur-[5rem]"></div>
        <div className="absolute -inset-12 bg-gradient-radial from-brand-accent/5 via-brand-accent/2 to-transparent rounded-full blur-[3rem]"></div>
        
        <div className="relative flex flex-col items-center space-y-12">
          {/* Professional Interactive Star */}
          <div 
            className="relative group cursor-pointer transition-opacity duration-500 hover:opacity-95"
            onClick={useCallback(() => {
              // Gentle feedback without motion
              const element = document.querySelector('.star-container') as HTMLElement;
              if (element) {
                element.style.filter = 'brightness(1.1)';
                setTimeout(() => element.style.filter = '', 1000);
              }
            }, [])}
          >
            <div className="star-container relative">
              <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-2xl overflow-hidden border-2 border-brand-gold/30 shadow-2xl group-hover:border-brand-gold group-hover:shadow-3xl transition-all duration-500">
                <img 
                  src="https://res.cloudinary.com/do7xjiqlw/image/upload/v1752920857/STAR_o3q4pj.jpg" 
                  alt="Leadership Star - Choose Your Path" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 group-hover:brightness-110"
                  loading="lazy"
                />
                
                {/* Gentle shimmer effect - motion safe */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-brand-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-2000 ease-out"></div>
                
                {/* Subtle static light rays - no motion */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-1000">
                  <div className="absolute top-1/2 left-1/2 w-full h-px bg-gradient-to-r from-transparent via-brand-gold-light/20 to-transparent transform -translate-x-1/2 -translate-y-1/2 rotate-0"></div>
                  <div className="absolute top-1/2 left-1/2 w-full h-px bg-gradient-to-r from-transparent via-brand-gold-light/15 to-transparent transform -translate-x-1/2 -translate-y-1/2 rotate-90"></div>
                </div>
                
                {/* Professional overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/20 via-transparent to-transparent"></div>
              </div>
              
              {/* Enhanced professional glow */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-brand-gold/5 to-brand-accent/5 blur-xl group-hover:from-brand-gold/15 group-hover:to-brand-accent/10 transition-all duration-700"></div>
            </div>
          </div>
          
          {/* Professional Content Section */}
          <div className="text-center space-y-6 max-w-4xl">
            <div className="relative">
              <h2 id="star-heading" className="font-display text-display gradient-text mb-4">
                Choose Your Path
              </h2>
              <p className="text-body-large text-text-secondary leading-relaxed max-w-3xl mx-auto">
                Each unit represents a different aspect of inclusive leadership. Navigate through comprehensive modules designed to transform your leadership approach through evidence-based methods and collaborative learning.
              </p>
            </div>
            
            {/* Professional Call-to-Action */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <div className="flex items-center gap-2 text-body-small text-text-tertiary">
                <div className="w-2 h-2 bg-brand-success rounded-full"></div>
                <span>Interactive Learning</span>
              </div>
              <div className="flex items-center gap-2 text-body-small text-text-tertiary">
                <div className="w-2 h-2 bg-brand-accent rounded-full"></div>
                <span>Team Collaboration</span>
              </div>
              <div className="flex items-center gap-2 text-body-small text-text-tertiary">
                <div className="w-2 h-2 bg-brand-warning rounded-full"></div>
                <span>Real-time Progress</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

export default HeroStar;