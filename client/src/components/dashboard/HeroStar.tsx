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
        
        
      </div>
    </section>
  );
});

export default HeroStar;