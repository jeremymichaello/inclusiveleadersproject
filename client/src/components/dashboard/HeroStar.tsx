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