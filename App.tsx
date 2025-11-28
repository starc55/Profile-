import React, { useState, useEffect, useRef } from 'react';
import { USER_PROFILE, LINKS, SOCIAL_LINKS } from './constants';
import SocialIcons from './components/SocialIcons';
import LinkCard from './components/LinkCard';
import QRCodeModal from './components/QRCodeModal';
import { QrCode, Sparkles, Share2, Mail } from 'lucide-react';

const App: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsLoaded(true);

    const handleMouseMove = (e: MouseEvent) => {
      // Calculate normalized mouse position (-1 to 1)
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleShare = async () => {
    const currentUrl = window.location.href;
    const shareData = {
      title: USER_PROFILE.name,
      text: `Check out ${USER_PROFILE.name}'s profile!`,
      url: currentUrl,
    };

    // 1. Try Native Share
    if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        console.log("Native share cancelled or failed, trying fallback.");
      }
    }

    // 2. Fallback: Copy to Clipboard
    try {
      await navigator.clipboard.writeText(currentUrl);
      alert("Link copied to clipboard!");
    } catch (err) {
      console.error("Clipboard failed", err);
      // 3. Fallback: Show QR Code
      setShowQR(true);
    }
  };

  return (
    <div className="min-h-screen w-full relative overflow-hidden animated-bg text-gray-800 font-sans selection:bg-purple-200">
      
      {/* Background Overlay */}
      <div className="fixed inset-0 bg-black/10 pointer-events-none" />

      {/* Parallax Background Elements */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-30"
        style={{
          transform: `translate(${mousePos.x * -20}px, ${mousePos.y * -20}px)`,
          transition: 'transform 0.1s ease-out'
        }}
      >
        <div className="absolute top-[10%] left-[10%] w-64 h-64 bg-purple-500 rounded-full blur-[100px]" />
        <div className="absolute bottom-[10%] right-[10%] w-64 h-64 bg-blue-500 rounded-full blur-[100px]" />
        <div className="absolute top-[40%] right-[30%] w-48 h-48 bg-pink-500 rounded-full blur-[80px]" />
      </div>

      {/* Main Container */}
      <main 
        ref={containerRef}
        className={`
          relative z-10 max-w-xl mx-auto min-h-screen
          px-4 py-12 flex flex-col items-center
          transition-opacity duration-1000 ease-out
          ${isLoaded ? 'opacity-100' : 'opacity-0'}
        `}
        style={{
          transform: `perspective(1000px) rotateX(${mousePos.y * 1}deg) rotateY(${mousePos.x * 1}deg)`,
          transition: 'transform 0.2s ease-out'
        }}
      >

        {/* Header Section */}
        <header className="flex flex-col items-center text-center w-full mb-8">
          
          {/* Share/QR Button */}
          <div className="absolute top-6 right-6 z-20">
            <button 
              onClick={() => setShowQR(true)}
              className="p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 transition-all shadow-sm hover:scale-110"
              aria-label="Show QR Code"
            >
              <QrCode size={20} />
            </button>
          </div>

           {/* Profile Image with Parallax */}
           <div className="relative group mb-6">
            {/* Glow effect - moves slightly opposite for depth */}
            <div 
              className="absolute -inset-4 bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-500 rounded-full blur-xl opacity-50 group-hover:opacity-80 transition-all duration-500" 
              style={{
                transform: `translate(${mousePos.x * -10}px, ${mousePos.y * -10}px)`,
                transition: 'opacity 0.5s, transform 0.2s ease-out'
              }}
            />
            
            {/* Image Container - moves with mouse for parallax */}
            <div 
              className="relative w-32 h-32 p-1 bg-white/20 backdrop-blur-sm rounded-full border border-white/40 shadow-2xl"
              style={{
                transform: `translate(${mousePos.x * 15}px, ${mousePos.y * 15}px)`,
                transition: 'transform 0.1s ease-out'
              }}
            >
              <div className="w-full h-full rounded-full overflow-hidden">
                <img 
                  src={USER_PROFILE.avatarUrl} 
                  alt={USER_PROFILE.name} 
                  className="w-full h-full object-cover rounded-full transform group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              {/* Status Indicator inside moving container */}
              <div className="absolute bottom-2 right-2 w-5 h-5 bg-green-400 border-4 border-white/20 rounded-full shadow-lg z-10" title="Online" />
            </div>
          </div>

          {/* Name & Bio */}
          <div className="space-y-2 px-4 animate-slide-up" style={{ animationDelay: '100ms' }}>
            <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight drop-shadow-md flex flex-col sm:flex-row items-center justify-center gap-2">
              {USER_PROFILE.name}
              <Sparkles size={24} className="text-yellow-300 hidden sm:block" />
            </h1>
            <p className="text-white/90 text-sm sm:text-base font-medium max-w-sm mx-auto leading-relaxed drop-shadow-sm whitespace-pre-wrap">
              {USER_PROFILE.bio}
            </p>
          </div>

          {/* Social Icons */}
          <div className="animate-slide-up" style={{ animationDelay: '200ms' }}>
             <SocialIcons links={SOCIAL_LINKS} />
          </div>
        </header>

        {/* Links Section */}
        <section className="w-full space-y-4 px-2 sm:px-0">
          {LINKS.map((link, index) => (
            <LinkCard key={link.id} item={link} index={index} />
          ))}
        </section>

        {/* Interaction Buttons Section */}
        <div className="mt-12 flex gap-4 w-full justify-center animate-fade-in" style={{ animationDelay: '800ms' }}>
             <button 
                onClick={handleShare}
                className="flex items-center gap-2 px-6 py-3 rounded-full bg-white text-purple-700 font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
             >
                <Share2 size={18} />
                Share
             </button>
             <a 
                href="mailto:orziyevogabek67@gmail.com"
                className="flex items-center gap-2 px-6 py-3 rounded-full bg-purple-900/40 text-white backdrop-blur-md border border-white/20 font-semibold shadow-lg hover:bg-purple-900/60 hover:scale-105 transition-all duration-300"
             >
               <Mail size={18} />
               Contact Me
             </a>
        </div>

        {/* Footer */}
        <footer className="mt-auto pt-16 pb-4 text-center text-white/60 text-xs sm:text-sm animate-fade-in" style={{ animationDelay: '1000ms' }}>
          <div className="mb-2">
            <Sparkles size={16} className="inline-block mb-1 text-purple-300" />
          </div>
          <p>© {new Date().getFullYear()} {USER_PROFILE.name}. All Rights Reserved.</p>
          <p className="mt-1 opacity-75">CEO OBRANO</p>
        </footer>

      </main>

      {/* QR Code Modal */}
      <QRCodeModal 
        isOpen={showQR} 
        onClose={() => setShowQR(false)} 
        url={window.location.href}
      />

      <style>{`
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-slide-up {
          animation: slide-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          opacity: 0;
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out forwards;
          opacity: 0;
        }
        .animate-fade-in-up {
           animation: slide-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) backwards;
        }
      `}</style>
    </div>
  );
};

export default App;