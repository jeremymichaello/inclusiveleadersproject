export default function PastoralBackground() {
  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden">
      {/* Sky gradient background */}
      <div 
        className="absolute inset-0"
        style={{
          background: `linear-gradient(180deg, 
            rgba(135, 206, 235, 0.95) 0%,     /* Sky blue top */
            rgba(176, 224, 230, 0.9) 30%,    /* Powder blue */
            rgba(240, 248, 255, 0.85) 60%,   /* Alice blue */
            rgba(255, 255, 255, 0.8) 100%    /* White bottom */
          )`
        }}
      />
      
      {/* Soft clouds */}
      <div className="absolute inset-0 opacity-60">
        {/* Large fluffy clouds */}
        <div className="absolute top-[10%] left-[15%] transform -translate-x-1/2">
          <div className="relative">
            <div className="w-20 h-10 bg-white rounded-full opacity-80" />
            <div className="absolute -top-3 -left-3 w-16 h-8 bg-white rounded-full opacity-70" />
            <div className="absolute -top-2 left-12 w-14 h-7 bg-white rounded-full opacity-65" />
          </div>
        </div>
        
        <div className="absolute top-[15%] right-[20%] transform translate-x-1/2">
          <div className="relative">
            <div className="w-24 h-12 bg-white rounded-full opacity-75" />
            <div className="absolute -top-4 -left-4 w-18 h-9 bg-white rounded-full opacity-65" />
            <div className="absolute -top-3 left-14 w-16 h-8 bg-white rounded-full opacity-60" />
          </div>
        </div>
        
        <div className="absolute top-[25%] left-[70%] transform -translate-x-1/2">
          <div className="relative">
            <div className="w-16 h-8 bg-white rounded-full opacity-70" />
            <div className="absolute -top-2 -left-2 w-12 h-6 bg-white rounded-full opacity-60" />
          </div>
        </div>
      </div>
      
      {/* Rolling hills/fields background - reduced to 1/3 */}
      <div className="absolute bottom-0 left-0 right-0 h-1/3">
        {/* Distant hills */}
        <div 
          className="absolute bottom-0 left-0 right-0 h-1/2"
          style={{
            background: `linear-gradient(180deg, 
              rgba(144, 238, 144, 0.3) 0%,    /* Light green hills */
              rgba(154, 205, 50, 0.4) 50%,    /* Yellow green */
              rgba(107, 142, 35, 0.5) 100%    /* Olive drab */
            )`,
            clipPath: 'polygon(0 80%, 15% 60%, 30% 70%, 50% 50%, 70% 65%, 85% 45%, 100% 60%, 100% 100%, 0% 100%)'
          }}
        />
        
        {/* Foreground field */}
        <div 
          className="absolute bottom-0 left-0 right-0 h-full"
          style={{
            background: `linear-gradient(180deg, 
              rgba(173, 255, 47, 0.3) 0%,     /* Green yellow */
              rgba(127, 255, 0, 0.4) 30%,     /* Chart reuse */
              rgba(85, 107, 47, 0.6) 100%     /* Dark olive green */
            )`
          }}
        />
        
        {/* Field texture overlay */}
        <div 
          className="absolute bottom-0 left-0 right-0 h-full opacity-20"
          style={{
            backgroundImage: `
              repeating-linear-gradient(
                90deg,
                transparent 0px,
                rgba(0, 100, 0, 0.1) 2px,
                transparent 4px,
                transparent 8px
              ),
              repeating-linear-gradient(
                0deg,
                transparent 0px,
                rgba(0, 100, 0, 0.05) 1px,
                transparent 2px,
                transparent 20px
              )
            `
          }}
        />
      </div>
      
      {/* Enhanced Apple Tree with Detailed Vectors */}
      <div className="absolute bottom-0 right-[15%] transform translate-x-1/2" style={{ zIndex: 10 }}>
        {/* Complex Tree Trunk with Detailed Bark */}
        <div className="relative">
          {/* Main trunk structure */}
          <div 
            className="w-10 h-40 mx-auto rounded-t-lg"
            style={{
              background: `linear-gradient(90deg, 
                #654321 0%,     /* Dark brown */
                #8B4513 15%,    /* Saddle brown */
                #A0522D 25%,    /* Sienna */
                #CD853F 40%,    /* Sandy brown */
                #DEB887 50%,    /* Burlywood */
                #CD853F 60%,    /* Sandy brown */
                #A0522D 75%,    /* Sienna */
                #8B4513 85%,    /* Saddle brown */
                #654321 100%    /* Dark brown */
              )`
            }}
          />
          
          {/* Detailed bark texture with multiple layers */}
          <div className="absolute inset-0 w-10 h-40 mx-auto overflow-hidden rounded-t-lg">
            {/* Vertical bark lines */}
            <div 
              className="absolute inset-0 opacity-40"
              style={{
                backgroundImage: `
                  repeating-linear-gradient(
                    0deg,
                    transparent 0px,
                    rgba(0, 0, 0, 0.3) 1px,
                    transparent 2px,
                    transparent 6px
                  ),
                  repeating-linear-gradient(
                    0deg,
                    transparent 0px,
                    rgba(139, 69, 19, 0.4) 3px,
                    transparent 4px,
                    transparent 12px
                  )
                `
              }}
            />
            
            {/* Horizontal bark ridges */}
            <div 
              className="absolute inset-0 opacity-25"
              style={{
                backgroundImage: `
                  repeating-linear-gradient(
                    90deg,
                    transparent 0px,
                    rgba(101, 67, 33, 0.6) 1px,
                    transparent 3px,
                    transparent 18px
                  )
                `
              }}
            />
            
            {/* Bark knots and imperfections */}
            <div className="absolute top-8 left-2 w-3 h-2 bg-amber-900 rounded-full opacity-60"></div>
            <div className="absolute top-16 right-1 w-2 h-3 bg-amber-800 rounded-full opacity-50"></div>
            <div className="absolute top-24 left-1 w-4 h-2 bg-amber-900 rounded-full opacity-40"></div>
            <div className="absolute top-32 right-2 w-2 h-2 bg-amber-800 rounded-full opacity-55"></div>
          </div>
          
          {/* Trunk shadow and highlight */}
          <div className="absolute inset-0 w-10 h-40 mx-auto rounded-t-lg overflow-hidden">
            <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-black/20 to-black/10"></div>
            <div className="absolute top-0 right-0 w-1 h-full bg-gradient-to-b from-yellow-200/20 to-yellow-100/10"></div>
          </div>
          
          {/* Complex Branch Structure */}
          <div className="absolute -top-12 left-1/2 transform -translate-x-1/2">
            {/* Main branches */}
            <div className="relative">
              {/* Primary branch - left */}
              <div 
                className="absolute w-2 h-12 origin-bottom rounded-t-full"
                style={{
                  background: 'linear-gradient(to top, #8B4513, #A0522D)',
                  transform: 'rotate(-35deg)',
                  left: '-8px',
                  top: '0px'
                }}
              />
              
              {/* Primary branch - right */}
              <div 
                className="absolute w-2 h-10 origin-bottom rounded-t-full"
                style={{
                  background: 'linear-gradient(to top, #8B4513, #A0522D)',
                  transform: 'rotate(25deg)',
                  right: '-6px',
                  top: '2px'
                }}
              />
              
              {/* Secondary branches */}
              <div 
                className="absolute w-1.5 h-8 origin-bottom rounded-t-full"
                style={{
                  background: 'linear-gradient(to top, #A0522D, #CD853F)',
                  transform: 'rotate(-15deg)',
                  left: '-4px',
                  top: '-4px'
                }}
              />
              
              <div 
                className="absolute w-1.5 h-6 origin-bottom rounded-t-full"
                style={{
                  background: 'linear-gradient(to top, #A0522D, #CD853F)',
                  transform: 'rotate(45deg)',
                  right: '-2px',
                  top: '-2px'
                }}
              />
              
              {/* Tertiary branches */}
              <div 
                className="absolute w-1 h-5 origin-bottom rounded-t-full"
                style={{
                  background: 'linear-gradient(to top, #CD853F, #DEB887)',
                  transform: 'rotate(-60deg)',
                  left: '-12px',
                  top: '-8px'
                }}
              />
              
              <div 
                className="absolute w-1 h-4 origin-bottom rounded-t-full"
                style={{
                  background: 'linear-gradient(to top, #CD853F, #DEB887)',
                  transform: 'rotate(60deg)',
                  right: '-8px',
                  top: '-6px'
                }}
              />
              
              <div 
                className="absolute w-1 h-6 origin-bottom rounded-t-full"
                style={{
                  background: 'linear-gradient(to top, #CD853F, #DEB887)',
                  transform: 'rotate(10deg)',
                  left: '2px',
                  top: '-10px'
                }}
              />
            </div>
          </div>
          
          {/* Highly Detailed Foliage with Complex Layering */}
          <div className="absolute -top-20 left-1/2 transform -translate-x-1/2">
            <div className="relative">
              {/* Base foliage layer */}
              <div 
                className="w-32 h-24 rounded-[60%]"
                style={{
                  background: `radial-gradient(ellipse at 40% 60%, 
                    #228B22 0%,     /* Forest green */
                    #32CD32 25%,    /* Lime green */
                    #9ACD32 50%,    /* Yellow green */
                    #228B22 75%,    /* Forest green */
                    #1e5e1e 100%    /* Darker forest green */
                  )`
                }}
              />
              
              {/* Overlapping foliage clusters */}
              <div 
                className="absolute -top-8 -left-10 w-24 h-20 rounded-[65%]"
                style={{
                  background: `radial-gradient(ellipse at 60% 70%, 
                    #32CD32 0%,     /* Lime green */
                    #9ACD32 30%,    /* Yellow green */
                    #228B22 70%,    /* Forest green */
                    #1e5e1e 100%    /* Darker forest green */
                  )`
                }}
              />
              
              <div 
                className="absolute -top-6 -right-8 w-20 h-16 rounded-[70%]"
                style={{
                  background: `radial-gradient(ellipse at 30% 80%, 
                    #9ACD32 0%,     /* Yellow green */
                    #32CD32 40%,    /* Lime green */
                    #228B22 80%,    /* Forest green */
                    #1e5e1e 100%    /* Darker forest green */
                  )`
                }}
              />
              
              <div 
                className="absolute -top-14 left-4 w-18 h-14 rounded-[75%]"
                style={{
                  background: `radial-gradient(ellipse at 50% 60%, 
                    #90EE90 0%,     /* Light green */
                    #32CD32 35%,    /* Lime green */
                    #228B22 75%,    /* Forest green */
                    #1e5e1e 100%    /* Darker forest green */
                  )`
                }}
              />
              
              {/* Additional depth layers */}
              <div 
                className="absolute top-2 -left-6 w-16 h-14 rounded-[80%]"
                style={{
                  background: `radial-gradient(ellipse at 70% 40%, 
                    #32CD32 0%,     /* Lime green */
                    #228B22 50%,    /* Forest green */
                    #1e5e1e 100%    /* Darker forest green */
                  )`
                }}
              />
              
              <div 
                className="absolute top-6 right-2 w-18 h-16 rounded-[85%]"
                style={{
                  background: `radial-gradient(ellipse at 20% 30%, 
                    #ADFF2F 0%,     /* Green yellow */
                    #32CD32 40%,    /* Lime green */
                    #228B22 80%,    /* Forest green */
                    #1e5e1e 100%    /* Darker forest green */
                  )`
                }}
              />
              
              <div 
                className="absolute -top-2 left-8 w-14 h-12 rounded-[90%]"
                style={{
                  background: `radial-gradient(ellipse at 80% 20%, 
                    #98FB98 0%,     /* Pale green */
                    #32CD32 45%,    /* Lime green */
                    #228B22 85%,    /* Forest green */
                    #1e5e1e 100%    /* Darker forest green */
                  )`
                }}
              />
              
              {/* Fine detail clusters */}
              <div 
                className="absolute top-8 left-2 w-10 h-8 rounded-[95%]"
                style={{
                  background: `radial-gradient(ellipse, 
                    #7CFC00 0%,     /* Lawn green */
                    #32CD32 60%,    /* Lime green */
                    #228B22 100%    /* Forest green */
                  )`
                }}
              />
              
              <div 
                className="absolute top-4 right-6 w-8 h-10 rounded-[100%]"
                style={{
                  background: `radial-gradient(ellipse, 
                    #90EE90 0%,     /* Light green */
                    #228B22 100%    /* Forest green */
                  )`
                }}
              />
            </div>
          </div>
          
          {/* Enhanced Apple Distribution with Varied Sizes */}
          <div className="absolute -top-16 left-1/2 transform -translate-x-1/2">
            {/* Large apples */}
            <div className="absolute top-6 left-10 w-3 h-3 bg-gradient-to-br from-red-400 to-red-600 rounded-full shadow-md">
              <div className="absolute top-0.5 left-0.5 w-1 h-1 bg-red-300 rounded-full opacity-80"></div>
            </div>
            <div className="absolute top-12 left-6 w-3 h-3 bg-gradient-to-br from-red-500 to-red-700 rounded-full shadow-md">
              <div className="absolute top-0.5 left-0.5 w-1 h-1 bg-red-400 rounded-full opacity-80"></div>
            </div>
            <div className="absolute top-4 right-8 w-3 h-3 bg-gradient-to-br from-red-400 to-red-600 rounded-full shadow-md">
              <div className="absolute top-0.5 left-0.5 w-1 h-1 bg-red-300 rounded-full opacity-80"></div>
            </div>
            
            {/* Medium apples */}
            <div className="absolute top-16 right-10 w-2.5 h-2.5 bg-gradient-to-br from-red-500 to-red-700 rounded-full shadow-sm">
              <div className="absolute top-0.5 left-0.5 w-0.5 h-0.5 bg-red-400 rounded-full opacity-70"></div>
            </div>
            <div className="absolute top-8 left-14 w-2.5 h-2.5 bg-gradient-to-br from-red-400 to-red-600 rounded-full shadow-sm">
              <div className="absolute top-0.5 left-0.5 w-0.5 h-0.5 bg-red-300 rounded-full opacity-70"></div>
            </div>
            <div className="absolute top-14 right-6 w-2.5 h-2.5 bg-gradient-to-br from-red-600 to-red-800 rounded-full shadow-sm">
              <div className="absolute top-0.5 left-0.5 w-0.5 h-0.5 bg-red-500 rounded-full opacity-70"></div>
            </div>
            
            {/* Small apples */}
            <div className="absolute top-2 left-12 w-2 h-2 bg-gradient-to-br from-red-400 to-red-600 rounded-full shadow-sm"></div>
            <div className="absolute top-10 right-12 w-2 h-2 bg-gradient-to-br from-red-500 to-red-700 rounded-full shadow-sm"></div>
            <div className="absolute top-18 left-8 w-2 h-2 bg-gradient-to-br from-red-600 to-red-800 rounded-full shadow-sm"></div>
            <div className="absolute top-6 right-4 w-2 h-2 bg-gradient-to-br from-red-400 to-red-600 rounded-full shadow-sm"></div>
            <div className="absolute top-20 right-14 w-2 h-2 bg-gradient-to-br from-red-500 to-red-700 rounded-full shadow-sm"></div>
            
            {/* Apple stems */}
            <div className="absolute top-5 left-11.5 w-0.5 h-1 bg-amber-800 rounded-full"></div>
            <div className="absolute top-11 left-7.5 w-0.5 h-1 bg-amber-800 rounded-full"></div>
            <div className="absolute top-3 right-7.5 w-0.5 h-1 bg-amber-800 rounded-full"></div>
          </div>
          
          {/* Fallen apples on ground */}
          <div className="absolute top-40 left-1/2 transform -translate-x-1/2">
            <div className="absolute left-2 w-2 h-2 bg-gradient-to-br from-red-300 to-red-500 rounded-full shadow-sm opacity-80"></div>
            <div className="absolute right-4 w-1.5 h-1.5 bg-gradient-to-br from-red-400 to-red-600 rounded-full shadow-sm opacity-70"></div>
            <div className="absolute left-6 top-2 w-2 h-2 bg-gradient-to-br from-red-500 to-red-700 rounded-full shadow-sm opacity-75"></div>
          </div>
        </div>
      </div>
      
      {/* Gentle overlay for content readability */}
      <div 
        className="absolute inset-0 transition-all duration-1000 ease-in-out z-20"
        style={{
          background: 'rgba(255, 255, 255, 0.05)'
        }}
      />
    </div>
  );
}