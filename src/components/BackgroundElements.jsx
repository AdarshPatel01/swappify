export default function BackgroundElements() {
  return (
    <>
      {/* Animated Gradient Blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
      <div className="absolute top-40 right-10 w-72 h-72 bg-teal-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob" style={{ animationDelay: '2s' }}></div>
      <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob" style={{ animationDelay: '4s' }}></div>
      
      {/* Floating Circles */}
      <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-purple-300 rounded-full opacity-20 animate-float"></div>
      <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-teal-300 rounded-full opacity-20 animate-float" style={{ animationDelay: '1s' }}></div>
      <div className="absolute bottom-1/4 right-1/4 w-5 h-5 bg-pink-300 rounded-full opacity-20 animate-float" style={{ animationDelay: '3s' }}></div>
      <div className="absolute top-2/3 left-1/3 w-2 h-2 bg-purple-400 rounded-full opacity-15 animate-float" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-1/2 right-1/4 w-3 h-3 bg-teal-400 rounded-full opacity-15 animate-float" style={{ animationDelay: '4s' }}></div>
      
      {/* Decorative Geometric Shapes */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        {/* Concentric Circles - Top Left */}
        <svg className="absolute top-10 left-10 w-32 h-32 text-purple-200 opacity-20" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="0.5" />
          <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="0.5" />
          <circle cx="50" cy="50" r="20" fill="none" stroke="currentColor" strokeWidth="0.5" />
        </svg>
        
        {/* Triangle Pattern - Bottom Right */}
        <svg className="absolute bottom-20 right-20 w-40 h-40 text-teal-200 opacity-20 animate-pulse-slow" viewBox="0 0 100 100">
          <path d="M50 10 L90 90 L10 90 Z" fill="none" stroke="currentColor" strokeWidth="0.5" />
          <path d="M50 25 L75 75 L25 75 Z" fill="none" stroke="currentColor" strokeWidth="0.5" />
        </svg>
        
        {/* Hexagon - Top Right */}
        <svg className="absolute top-32 right-32 w-24 h-24 text-purple-300 opacity-15 animate-float" viewBox="0 0 100 100">
          <path d="M50 5 L90 30 L90 70 L50 95 L10 70 L10 30 Z" fill="none" stroke="currentColor" strokeWidth="1" />
        </svg>
        
        {/* Circular Loop (Swap Symbol) - Middle Left */}
        <svg className="absolute top-1/2 left-20 w-28 h-28 text-teal-300 opacity-15 animate-pulse-slow" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.5" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
        
        {/* Grid Pattern - Bottom Left */}
        <svg className="absolute bottom-32 left-32 w-32 h-32 text-purple-200 opacity-10" viewBox="0 0 100 100">
          <line x1="0" y1="25" x2="100" y2="25" stroke="currentColor" strokeWidth="0.5" />
          <line x1="0" y1="50" x2="100" y2="50" stroke="currentColor" strokeWidth="0.5" />
          <line x1="0" y1="75" x2="100" y2="75" stroke="currentColor" strokeWidth="0.5" />
          <line x1="25" y1="0" x2="25" y2="100" stroke="currentColor" strokeWidth="0.5" />
          <line x1="50" y1="0" x2="50" y2="100" stroke="currentColor" strokeWidth="0.5" />
          <line x1="75" y1="0" x2="75" y2="100" stroke="currentColor" strokeWidth="0.5" />
        </svg>
        
        {/* Dots Pattern - Top Center */}
        <svg className="absolute top-16 left-1/2 -translate-x-1/2 w-40 h-20 text-teal-200 opacity-15" viewBox="0 0 100 50">
          <circle cx="10" cy="10" r="1.5" fill="currentColor" />
          <circle cx="30" cy="10" r="1.5" fill="currentColor" />
          <circle cx="50" cy="10" r="1.5" fill="currentColor" />
          <circle cx="70" cy="10" r="1.5" fill="currentColor" />
          <circle cx="90" cy="10" r="1.5" fill="currentColor" />
          <circle cx="10" cy="25" r="1.5" fill="currentColor" />
          <circle cx="30" cy="25" r="1.5" fill="currentColor" />
          <circle cx="50" cy="25" r="1.5" fill="currentColor" />
          <circle cx="70" cy="25" r="1.5" fill="currentColor" />
          <circle cx="90" cy="25" r="1.5" fill="currentColor" />
          <circle cx="10" cy="40" r="1.5" fill="currentColor" />
          <circle cx="30" cy="40" r="1.5" fill="currentColor" />
          <circle cx="50" cy="40" r="1.5" fill="currentColor" />
          <circle cx="70" cy="40" r="1.5" fill="currentColor" />
          <circle cx="90" cy="40" r="1.5" fill="currentColor" />
        </svg>
        
        {/* Wave Pattern - Middle Right */}
        <svg className="absolute top-1/2 right-16 w-32 h-32 text-purple-300 opacity-10 animate-pulse-slow" viewBox="0 0 100 100">
          <path d="M0 50 Q25 25, 50 50 T100 50" fill="none" stroke="currentColor" strokeWidth="1" />
          <path d="M0 60 Q25 35, 50 60 T100 60" fill="none" stroke="currentColor" strokeWidth="1" />
          <path d="M0 70 Q25 45, 50 70 T100 70" fill="none" stroke="currentColor" strokeWidth="1" />
        </svg>
        
        {/* Star Pattern - Bottom Center */}
        <svg className="absolute bottom-24 left-1/2 -translate-x-1/2 w-20 h-20 text-teal-300 opacity-15 animate-float" style={{ animationDelay: '3s' }} viewBox="0 0 100 100">
          <path d="M50 10 L60 40 L90 40 L65 60 L75 90 L50 70 L25 90 L35 60 L10 40 L40 40 Z" fill="none" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>
      
      {/* Large Gradient Orbs */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-gradient-to-br from-purple-400/10 to-transparent rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-teal-400/10 to-transparent rounded-full blur-3xl"></div>
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-gradient-to-bl from-pink-400/10 to-transparent rounded-full blur-3xl"></div>
      
      {/* Corner Accents */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-purple-300/20 to-transparent"></div>
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-teal-300/20 to-transparent"></div>
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-purple-300/20 to-transparent"></div>
      <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-teal-300/20 to-transparent"></div>
    </>
  );
}
