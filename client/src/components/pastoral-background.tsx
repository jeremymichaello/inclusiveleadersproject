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
      
      {/* Rolling hills/fields background */}
      <div className="absolute bottom-0 left-0 right-0 h-2/3">
        {/* Distant hills */}
        <div 
          className="absolute bottom-0 left-0 right-0 h-1/3"
          style={{
            background: `linear-gradient(180deg, 
              rgba(144, 238, 144, 0.3) 0%,    /* Light green hills */
              rgba(154, 205, 50, 0.4) 50%,    /* Yellow green */
              rgba(107, 142, 35, 0.5) 100%    /* Olive drab */
            )`,
            clipPath: 'polygon(0 80%, 15% 60%, 30% 70%, 50% 50%, 70% 65%, 85% 45%, 100% 60%, 100% 100%, 0% 100%)'
          }}
        />
        
        {/* Middle ground fields */}
        <div 
          className="absolute bottom-0 left-0 right-0 h-2/3"
          style={{
            background: `linear-gradient(180deg, 
              rgba(124, 252, 0, 0.4) 0%,      /* Lawn green */
              rgba(50, 205, 50, 0.5) 40%,     /* Lime green */
              rgba(34, 139, 34, 0.6) 100%     /* Forest green */
            )`,
            clipPath: 'polygon(0 60%, 20% 40%, 40% 55%, 60% 35%, 80% 50%, 100% 30%, 100% 100%, 0% 100%)'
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
      
      {/* Apple tree */}
      <div className="absolute bottom-0 right-[15%] transform translate-x-1/2" style={{ zIndex: 10 }}>
        {/* Tree trunk */}
        <div className="relative">
          <div 
            className="w-8 h-32 mx-auto"
            style={{
              background: `linear-gradient(90deg, 
                #8B4513 0%,     /* Saddle brown */
                #A0522D 20%,    /* Sienna */
                #CD853F 40%,    /* Sandy brown */
                #A0522D 60%,    /* Sienna */
                #8B4513 100%    /* Saddle brown */
              )`
            }}
          />
          
          {/* Tree trunk texture */}
          <div 
            className="absolute inset-0 w-8 h-32 mx-auto opacity-30"
            style={{
              backgroundImage: `
                repeating-linear-gradient(
                  0deg,
                  transparent 0px,
                  rgba(0, 0, 0, 0.2) 1px,
                  transparent 2px,
                  transparent 8px
                )
              `
            }}
          />
          
          {/* Tree foliage - main canopy */}
          <div className="absolute -top-16 left-1/2 transform -translate-x-1/2">
            <div className="relative">
              {/* Central large foliage mass */}
              <div 
                className="w-28 h-20 rounded-full"
                style={{
                  background: `radial-gradient(circle, 
                    #228B22 0%,     /* Forest green */
                    #32CD32 30%,    /* Lime green */
                    #9ACD32 60%,    /* Yellow green */
                    #228B22 100%    /* Forest green */
                  )`
                }}
              />
              
              {/* Left foliage cluster */}
              <div 
                className="absolute -top-6 -left-8 w-20 h-16 rounded-full"
                style={{
                  background: `radial-gradient(circle, 
                    #32CD32 0%,     /* Lime green */
                    #9ACD32 40%,    /* Yellow green */
                    #228B22 100%    /* Forest green */
                  )`
                }}
              />
              
              {/* Right foliage cluster */}
              <div 
                className="absolute -top-4 -right-6 w-18 h-14 rounded-full"
                style={{
                  background: `radial-gradient(circle, 
                    #32CD32 0%,     /* Lime green */
                    #9ACD32 40%,    /* Yellow green */
                    #228B22 100%    /* Forest green */
                  )`
                }}
              />
              
              {/* Top foliage cluster */}
              <div 
                className="absolute -top-12 left-2 w-16 h-12 rounded-full"
                style={{
                  background: `radial-gradient(circle, 
                    #9ACD32 0%,     /* Yellow green */
                    #32CD32 50%,    /* Lime green */
                    #228B22 100%    /* Forest green */
                  )`
                }}
              />
              
              {/* Additional smaller foliage clusters for fullness */}
              <div 
                className="absolute top-2 -left-4 w-12 h-10 rounded-full"
                style={{
                  background: `radial-gradient(circle, 
                    #32CD32 0%,     /* Lime green */
                    #228B22 100%    /* Forest green */
                  )`
                }}
              />
              
              <div 
                className="absolute top-4 right-2 w-14 h-12 rounded-full"
                style={{
                  background: `radial-gradient(circle, 
                    #9ACD32 0%,     /* Yellow green */
                    #32CD32 70%,    /* Lime green */
                    #228B22 100%    /* Forest green */
                  )`
                }}
              />
            </div>
          </div>
          
          {/* Tree branches (subtle) */}
          <div className="absolute -top-8 left-1/2 transform -translate-x-1/2">
            <div className="w-1 h-8 bg-gradient-to-t from-amber-900 to-amber-700 transform rotate-12 origin-bottom"></div>
            <div className="absolute top-0 w-1 h-6 bg-gradient-to-t from-amber-900 to-amber-700 transform -rotate-12 origin-bottom"></div>
            <div className="absolute top-2 left-1 w-1 h-4 bg-gradient-to-t from-amber-900 to-amber-700 transform rotate-45 origin-bottom"></div>
          </div>
          
          {/* Apples on tree */}
          <div className="absolute -top-12 left-1/2 transform -translate-x-1/2">
            {/* Red apples scattered throughout foliage */}
            <div className="absolute top-4 left-8 w-2 h-2 bg-red-500 rounded-full shadow-sm"></div>
            <div className="absolute top-8 left-4 w-2 h-2 bg-red-600 rounded-full shadow-sm"></div>
            <div className="absolute top-2 right-6 w-2 h-2 bg-red-500 rounded-full shadow-sm"></div>
            <div className="absolute top-12 right-8 w-2 h-2 bg-red-400 rounded-full shadow-sm"></div>
            <div className="absolute top-6 left-12 w-2 h-2 bg-red-600 rounded-full shadow-sm"></div>
            <div className="absolute top-10 right-4 w-2 h-2 bg-red-500 rounded-full shadow-sm"></div>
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