/* ==========================================================================
   HERO STAR - Complete Star and Nameplate Implementation
   ========================================================================== */

import { memo } from 'react';
import { Link } from 'wouter';
import compassRoseImage from '@assets/image_1754383520211.png';
import northNameplate from '@assets/image_1754357215697.png';
import eastNameplate from '@assets/image_1754358300549.png';
import southNameplate from '@assets/image_1754358352193.png';
import westNameplate from '@assets/image_1754358209430.png';

const HeroStar = memo(function HeroStar() {
  return (
    <section 
      className="relative z-10 flex items-center justify-center min-h-[700px]"
      role="region"
      aria-labelledby="star-heading"
    >
      <div className="relative w-full max-w-4xl mx-auto">
        {/* Center - Compass Rose Star */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
          <img 
            src={compassRoseImage} 
            alt="SSD Compass Rose" 
            className="w-[600px] h-[600px] object-contain"
            style={{
              backgroundColor: 'transparent'
            }}
          />
        </div>
        
        {/* NORTH - Positioned at the tip of the north star point */}
        <div className="absolute top-[5%] left-1/2 transform -translate-x-1/2 z-20">
          <div className="w-52 h-24">
            <Link href="/unit/north">
              <button
                type="button"
                className="relative w-full h-full transition-all duration-200 cursor-pointer outline-none focus:ring-2 focus:ring-yellow-400/50 focus:ring-offset-2 focus:ring-offset-slate-900 rounded-lg hover:scale-105 hover:shadow-lg"
              >
                <img 
                  src={northNameplate} 
                  alt="NORTH - Sense" 
                  className="absolute inset-0 w-full h-full object-contain rounded-lg"
                  style={{
                    filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.8)) brightness(1.05)',
                    backgroundColor: 'transparent'
                  }}
                />
              </button>
            </Link>
          </div>
        </div>
        
        {/* EAST - Positioned at the tip of the east star point */}
        <div className="absolute right-[5%] top-1/2 transform -translate-y-1/2 z-20">
          <div className="w-52 h-24">
            <Link href="/unit/east">
              <button
                type="button"
                className="relative w-full h-full transition-all duration-200 cursor-pointer outline-none focus:ring-2 focus:ring-yellow-400/50 focus:ring-offset-2 focus:ring-offset-slate-900 rounded-lg hover:scale-105 hover:shadow-lg"
              >
                <img 
                  src={eastNameplate} 
                  alt="EAST - Track" 
                  className="absolute inset-0 w-full h-full object-contain rounded-lg"
                  style={{
                    filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.8)) brightness(1.05)',
                    backgroundColor: 'transparent'
                  }}
                />
              </button>
            </Link>
          </div>
        </div>
        
        {/* SOUTH - Positioned at the tip of the south star point */}
        <div className="absolute bottom-[5%] left-1/2 transform -translate-x-1/2 z-20">
          <div className="w-52 h-24">
            <Link href="/unit/south">
              <button
                type="button"
                className="relative w-full h-full transition-all duration-200 cursor-pointer outline-none focus:ring-2 focus:ring-yellow-400/50 focus:ring-offset-2 focus:ring-offset-slate-900 rounded-lg hover:scale-105 hover:shadow-lg"
              >
                <img 
                  src={southNameplate} 
                  alt="SOUTH - Align" 
                  className="absolute inset-0 w-full h-full object-contain rounded-lg"
                  style={{
                    filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.8)) brightness(1.05)',
                    backgroundColor: 'transparent'
                  }}
                />
              </button>
            </Link>
          </div>
        </div>
        
        {/* WEST - Positioned at the tip of the west star point */}
        <div className="absolute left-[5%] top-1/2 transform -translate-y-1/2 z-20">
          <div className="w-52 h-24">
            <Link href="/unit/west">
              <button
                type="button"
                className="relative w-full h-full transition-all duration-200 cursor-pointer outline-none focus:ring-2 focus:ring-yellow-400/50 focus:ring-offset-2 focus:ring-offset-slate-900 rounded-lg hover:scale-105 hover:shadow-lg"
              >
                <img 
                  src={westNameplate} 
                  alt="WEST - Repair, Restore, Rejoice" 
                  className="absolute inset-0 w-full h-full object-contain rounded-lg"
                  style={{
                    filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.8)) brightness(1.05)',
                    backgroundColor: 'transparent'
                  }}
                />
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
});

export default HeroStar;