"use client";

import { useState } from 'react';

export default function LoveLetter() {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);

  const handleEnvelopeTap = () => {
    setIsEnvelopeOpen(true);
  };

  if (!isEnvelopeOpen) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50/30 to-violet-50/40 flex items-center justify-center p-4 relative antialiased overflow-hidden">
        {/* Floating elements for envelope scene */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 left-1/5 opacity-20">
            <div className="w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center"
                 style={{ animation: 'float 6s ease-in-out infinite' }}>
              <span className="text-purple-300 text-sm sm:text-base">🌷</span>
            </div>
          </div>
          <div className="absolute top-3/4 right-1/5 opacity-15">
            <div className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center"
                 style={{ animation: 'float 8s ease-in-out infinite reverse' }}>
              <span className="text-violet-300 text-base sm:text-lg">🌷</span>
            </div>
          </div>
          <div className="absolute top-1/2 left-1/12 opacity-10">
            <div className="w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center"
                 style={{ animation: 'float 10s ease-in-out infinite' }}>
              <span className="text-indigo-300 text-xs sm:text-sm">🌷</span>
            </div>
          </div>
        </div>

        {/* Envelope Container */}
        <div className="relative cursor-pointer transform transition-all duration-500 hover:scale-[1.01] hover:-translate-y-1 group"
             onClick={handleEnvelopeTap}
             style={{
               filter: 'drop-shadow(0 15px 35px rgba(168, 85, 247, 0.15))',
               transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
             }}>
          
          {/* Envelope Base */}
          <div className="relative w-80 h-56 sm:w-96 sm:h-64 md:w-[28rem] md:h-72 lg:w-[32rem] lg:h-80">
            {/* Paper Texture Background */}
            <div className="absolute inset-0 opacity-8"
                 style={{
                   backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3Cpattern id='grain' width='100' height='100' patternUnits='userSpaceOnUse'%3E%3Ccircle cx='50' cy='50' r='0.5' fill='%238B5CF6' opacity='0.05'/%3E%3Ccircle cx='20' cy='20' r='0.3' fill='%236366F1' opacity='0.05'/%3E%3Ccircle cx='80' cy='30' r='0.4' fill='%23A855F7' opacity='0.05'/%3E%3Ccircle cx='30' cy='80' r='0.3' fill='%238B5CF6' opacity='0.05'/%3E%3Ccircle cx='70' cy='70' r='0.2' fill='%236366F1' opacity='0.05'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='100' height='100' fill='url(%23grain)'/%3E%3C/svg%3E")`,
                   clipPath: 'polygon(0 25%, 50% 0, 100% 25%, 100% 100%, 0 100%)'
                 }}>
            </div>
            
            {/* Envelope Body */}
            <div className="absolute inset-0 border border-purple-200/60"
                 style={{ 
                   clipPath: 'polygon(0 25%, 50% 0, 100% 25%, 100% 100%, 0 100%)',
                   boxShadow: `
                     0 25px 50px -12px rgba(168, 85, 247, 0.15),
                     0 8px 16px -4px rgba(168, 85, 247, 0.1),
                     inset 0 1px 0 rgba(255, 255, 255, 0.8),
                     inset 0 -1px 0 rgba(168, 85, 247, 0.05)
                   `,
                   background: `
                     linear-gradient(135deg, #fefbff 0%, #f8fafc 25%, #f1f5f9 50%, #f3f4f6 100%),
                     radial-gradient(circle at 20% 30%, rgba(168, 85, 247, 0.08) 0%, transparent 50%),
                     radial-gradient(circle at 80% 70%, rgba(139, 92, 246, 0.05) 0%, transparent 50%)
                   `
                 }}>
            </div>
            
            {/* Inner Shadow for Depth */}
            <div className="absolute inset-0"
                 style={{ 
                   clipPath: 'polygon(0 25%, 50% 0, 100% 25%, 100% 100%, 0 100%)',
                   background: 'linear-gradient(135deg, transparent 0%, rgba(168, 85, 247, 0.03) 50%, rgba(168, 85, 247, 0.08) 100%)'
                 }}>
            </div>
            
            {/* Medieval Corner Accents */}
            <div className="absolute inset-0 pointer-events-none"
                 style={{ clipPath: 'polygon(0 25%, 50% 0, 100% 25%, 100% 100%, 0 100%)' }}>
              <div className="absolute bottom-4 left-4 w-3 h-3 border-l-2 border-b-2 border-purple-200/40"></div>
              <div className="absolute bottom-4 right-4 w-3 h-3 border-r-2 border-b-2 border-purple-200/40"></div>
            </div>
            
            {/* Envelope Flap - Completely Closed */}
            <div className="absolute top-0 left-0 right-0 h-20 sm:h-24 md:h-28 lg:h-32 border border-purple-200/60 transition-all duration-300"
                 style={{ 
                   clipPath: 'polygon(0 0, 50% 75%, 100% 0)',
                   transformOrigin: '50% 0%',
                   zIndex: 10,
                   transform: 'rotateX(0deg)',
                   background: `
                     linear-gradient(180deg, #e9d5ff 0%, #ddd6fe 50%, #c4b5fd 100%),
                     radial-gradient(circle at 50% 20%, rgba(255, 255, 255, 0.4) 0%, transparent 60%)
                   `,
                   boxShadow: `
                     0 1px 3px rgba(168, 85, 247, 0.1),
                     inset 0 1px 0 rgba(255, 255, 255, 0.5),
                     inset 0 -1px 0 rgba(168, 85, 247, 0.08)
                   `
                 }}>
            </div>
            
            {/* Flap Inner Shadow - Completely Closed */}
            <div className="absolute top-0 left-0 right-0 h-20 sm:h-24 md:h-28 lg:h-32 pointer-events-none transition-all duration-300"
                 style={{ 
                   clipPath: 'polygon(0 0, 50% 75%, 100% 0)',
                   transformOrigin: '50% 0%',
                   zIndex: 11,
                   transform: 'rotateX(0deg)',
                   background: 'linear-gradient(180deg, transparent 0%, rgba(168, 85, 247, 0.02) 70%, rgba(168, 85, 247, 0.05) 100%)'
                 }}>
            </div>
            
            {/* Wax Seal - Sealed Closed */}
            <div className="absolute top-12 sm:top-16 md:top-20 lg:top-24 left-1/2 transform -translate-x-1/2 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full border-2 border-purple-800/60 z-20 flex items-center justify-center transition-all duration-300 group-hover:scale-105"
                 style={{
                   background: `
                     radial-gradient(circle at 30% 30%, #7c3aed 0%, #6d28d9 50%, #581c87 100%),
                     radial-gradient(circle at 70% 20%, rgba(255, 255, 255, 0.2) 0%, transparent 40%)
                   `,
                   boxShadow: `
                     0 3px 6px rgba(88, 28, 135, 0.2),
                     0 1px 3px rgba(88, 28, 135, 0.15),
                     inset 0 1px 0 rgba(255, 255, 255, 0.2),
                     inset 0 -1px 2px rgba(0, 0, 0, 0.05)
                   `
                 }}>
              <span className="text-white text-lg sm:text-xl md:text-2xl font-bold drop-shadow-sm" 
                    style={{ 
                      fontFamily: 'ui-serif, Georgia, serif',
                      textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)'
                    }}>🌷</span>
            </div>
            
            {/* Wax Seal Reflection */}
            <div className="absolute top-12 sm:top-16 md:top-20 lg:top-24 left-1/2 transform -translate-x-1/2 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full z-21 pointer-events-none transition-all duration-300 group-hover:scale-105"
                 style={{
                   background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.3) 0%, transparent 40%)',
                   clipPath: 'circle(40% at 30% 30%)'
                 }}>
            </div>
            
            {/* Flap Edge Shadow - makes it look more closed */}
            <div className="absolute top-0 left-0 right-0 h-20 sm:h-24 md:h-28 lg:h-32 pointer-events-none z-12"
                 style={{ 
                   clipPath: 'polygon(5% 3%, 50% 73%, 95% 3%, 100% 0%, 50% 75%, 0% 0%)',
                   background: 'linear-gradient(180deg, rgba(168, 85, 247, 0.1) 0%, rgba(168, 85, 247, 0.05) 100%)',
                   transform: 'translateY(1px)'
                 }}>
            </div>
            
            {/* Enhanced Envelope Shine Effect */}
            <div className="absolute inset-0 pointer-events-none"
                 style={{ 
                   background: 'linear-gradient(to right, transparent 0%, rgba(255, 255, 255, 0.3) 50%, transparent 100%)',
                   clipPath: 'polygon(0 25%, 50% 0, 100% 25%, 100% 100%, 0 100%)',
                   transform: 'translateX(-100%) skewX(-12deg)',
                   animation: 'envelope-shine 4s ease-in-out infinite',
                   width: '50%',
                   height: '100%'
                 }}>
            </div>
            
            {/* Paper Fold Lines */}
            <div className="absolute inset-0 pointer-events-none"
                 style={{ clipPath: 'polygon(0 25%, 50% 0, 100% 25%, 100% 100%, 0 100%)' }}>
              <div className="absolute top-1/4 left-0 right-1/2 h-px bg-purple-200/30 transform rotate-[26deg] origin-left"></div>
              <div className="absolute top-1/4 right-0 left-1/2 h-px bg-purple-200/30 transform rotate-[-26deg] origin-right"></div>
            </div>
            
            {/* Address Label */}
            <div className="absolute bottom-8 sm:bottom-12 md:bottom-16 left-1/2 transform -translate-x-1/2 text-center transition-all duration-300 group-hover:scale-102">
              <div className="bg-white/95 backdrop-blur-sm px-4 py-2 sm:px-6 sm:py-3 border border-purple-200/60 shadow-lg relative overflow-hidden"
                   style={{
                     boxShadow: `
                       0 4px 8px rgba(168, 85, 247, 0.1),
                       0 1px 3px rgba(168, 85, 247, 0.08),
                       inset 0 1px 0 rgba(255, 255, 255, 0.8)
                     `
                   }}>
                {/* Label texture */}
                <div className="absolute inset-0 opacity-5"
                     style={{
                       backgroundImage: `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%238B5CF6' fill-opacity='0.1'%3E%3Ccircle cx='10' cy='10' r='1'/%3E%3C/g%3E%3C/svg%3E")`
                     }}>
                </div>
                
                {/* Medieval corner accents on label */}
                <div className="absolute top-1 left-1 w-2 h-2 border-l border-t border-purple-200/40"></div>
                <div className="absolute top-1 right-1 w-2 h-2 border-r border-t border-purple-200/40"></div>
                <div className="absolute bottom-1 left-1 w-2 h-2 border-l border-b border-purple-200/40"></div>
                <div className="absolute bottom-1 right-1 w-2 h-2 border-r border-b border-purple-200/40"></div>
                
                <p className="text-slate-700 text-sm sm:text-base md:text-lg font-light italic relative z-10" 
                   style={{ 
                     fontFamily: 'ui-serif, Georgia, serif',
                     textShadow: '0 1px 2px rgba(255, 255, 255, 0.8)'
                   }}>
                  To My Dearest Rissa
                </p>
                <p className="text-slate-500 text-xs sm:text-sm font-light relative z-10" 
                   style={{ 
                     fontFamily: 'ui-serif, Georgia, serif',
                     textShadow: '0 1px 2px rgba(255, 255, 255, 0.8)'
                   }}>
                  With All My Love - Joey 🌷
                </p>
              </div>
            </div>
          </div>
          
          {/* Tap Instruction */}
          <div className="absolute -bottom-16 sm:-bottom-20 left-1/2 transform -translate-x-1/2 text-center">
            <div className="bg-white/90 backdrop-blur-sm px-4 py-2 sm:px-6 sm:py-3 border border-purple-200/60 shadow-xl relative overflow-hidden transition-all duration-300 group-hover:scale-102 group-hover:bg-white/95"
                 style={{
                   animation: 'instruction-glow 2s ease-in-out infinite alternate',
                   boxShadow: `
                     0 8px 16px rgba(168, 85, 247, 0.1),
                     0 4px 8px rgba(168, 85, 247, 0.08),
                     inset 0 1px 0 rgba(255, 255, 255, 0.9)
                   `
                 }}>
              {/* Instruction glow background */}
              <div className="absolute inset-0 bg-gradient-to-r from-purple-50/20 via-purple-100/30 to-purple-50/20 opacity-60"></div>
              <p className="text-slate-600 text-sm sm:text-base font-light relative z-10" 
                 style={{ 
                   fontFamily: 'ui-serif, Georgia, serif',
                   textShadow: '0 1px 2px rgba(255, 255, 255, 0.8)'
                 }}>
                Click to open ✉️
              </p>
            </div>
          </div>
          
          {/* Gentle Pulsing glow effect */}
          <div className="absolute inset-0 rounded-lg pointer-events-none"
               style={{ 
                 background: `
                   radial-gradient(circle at 50% 50%, rgba(168, 85, 247, 0.08) 0%, transparent 60%),
                   radial-gradient(circle at 30% 30%, rgba(139, 92, 246, 0.05) 0%, transparent 50%)
                 `,
                 animation: 'envelope-glow 4s ease-in-out infinite alternate',
                 filter: 'blur(1px)'
               }}>
          </div>
        </div>

        {/* CSS Animations */}
        <style jsx>{`
          @keyframes float {
            0%, 100% { 
              transform: translateY(0px) rotate(0deg); 
            }
            50% { 
              transform: translateY(-10px) rotate(2deg); 
            }
          }
          
          @keyframes envelope-shine {
            0% { 
              transform: translateX(-150%) skewX(-12deg); 
              opacity: 0; 
            }
            50% { 
              opacity: 1; 
            }
            100% { 
              transform: translateX(300%) skewX(-12deg); 
              opacity: 0; 
            }
          }
          
          @keyframes envelope-glow {
            0% { 
              opacity: 0.1; 
              transform: scale(0.95); 
            }
            100% { 
              opacity: 0.3; 
              transform: scale(1.05); 
            }
          }
          
          @keyframes instruction-glow {
            0% { 
              opacity: 0.8; 
              transform: scale(1);
              box-shadow: 0 8px 16px rgba(168, 85, 247, 0.1), 0 4px 8px rgba(168, 85, 247, 0.08);
            }
            100% { 
              opacity: 1; 
              transform: scale(1.02);
              box-shadow: 0 12px 24px rgba(168, 85, 247, 0.15), 0 6px 12px rgba(168, 85, 247, 0.12);
            }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50/30 to-violet-50/40 flex items-center justify-center p-2 sm:p-4 md:p-6 lg:p-8 relative antialiased">
      {/* Subtle Texture Overlay */}
      <div className="absolute inset-0 opacity-[0.02] bg-repeat" 
           style={{
             backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23374151' fill-opacity='0.1'%3E%3Cpath d='M30 30c0-16.569 13.431-30 30-30v60C43.431 60 30 46.569 30 30z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
           }}>
      </div>
      
      {/* Letter Container */}
      <div className="max-w-sm sm:max-w-lg md:max-w-xl lg:max-w-2xl xl:max-w-3xl w-full bg-white/95 backdrop-blur-sm shadow-xl border border-slate-200/60 relative overflow-hidden mx-2 sm:mx-4 lg:mx-0"
           style={{
             boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.8)'
           }}>
        
        {/* Minimal Accent Border */}
        <div className="absolute inset-0 border border-purple-100/50 m-[1px]"></div>
        
        {/* Letter Header */}
        <div className="bg-gradient-to-r from-white to-purple-50/30 p-3 sm:p-4 md:p-5 lg:p-6 border-b border-slate-100 relative">
          {/* Minimal Corner Accents */}
          <div className="absolute top-2 sm:top-3 left-2 sm:left-3 w-2 sm:w-3 h-2 sm:h-3 border-l-2 border-t-2 border-purple-200/60"></div>
          <div className="absolute top-2 sm:top-3 right-2 sm:right-3 w-2 sm:w-3 h-2 sm:h-3 border-r-2 border-t-2 border-purple-200/60"></div>
          
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between relative z-10 space-y-2 sm:space-y-0">
            <div className="flex items-center space-x-2 sm:space-x-3">
              <div className="w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 lg:w-10 lg:h-10 flex items-center justify-center">
                <span className="text-purple-500 text-sm sm:text-base md:text-lg"></span>
              </div>
              <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-light text-slate-800 tracking-wide"
                  style={{ 
                    fontFamily: 'ui-serif, Georgia, serif',
                    fontWeight: '300'
                  }}>
                My Daba.
              </h1>
            </div>
            <div className="text-xs sm:text-sm md:text-base text-slate-500 font-light bg-slate-50/80 px-2 sm:px-3 py-1 sm:py-1.5 border border-slate-200/50 self-start sm:self-auto rounded-sm"
                 style={{ fontFamily: 'ui-serif, Georgia, serif' }}>
              {new Date().toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </div>
          </div>
        </div>

        {/* Letter Content */}
        <div className="p-4 sm:p-6 md:p-8 lg:p-10 xl:p-12 space-y-5 sm:space-y-6 md:space-y-7 lg:space-y-8 relative z-10">
          {/* Elegant Initial Letter */}
          <div className="flex items-start space-x-2 sm:space-x-3">
            <div className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-light text-slate-700 leading-none mt-1 select-none"
                 style={{ 
                   fontFamily: 'ui-serif, Georgia, serif',
                   textShadow: '0 2px 4px rgba(0,0,0,0.1)',
                   fontWeight: '200'
                 }}>
              M
            </div>
            <div className="flex-1 pt-1 sm:pt-2">
              <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-slate-700 leading-relaxed font-light"
                 style={{ fontFamily: 'ui-serif, Georgia, serif', fontStyle: 'italic' }}>
                {"y Beloved, Rissa."}
              </p>
            </div>
          </div>

          {/* Main Letter Content */}
          <div className="space-y-4 sm:space-y-5 md:space-y-6 text-slate-600 leading-loose ml-4 sm:ml-6 md:ml-8 lg:ml-12 relative">
            {/* Subtle accent line */}
            <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-purple-200/50 to-transparent"></div>
            
            <div className="pl-4 sm:pl-6 space-y-4 sm:space-y-5">
              <p className="text-sm sm:text-base md:text-lg lg:text-xl font-light leading-relaxed" 
                 style={{ fontFamily: 'ui-serif, Georgia, serif', lineHeight: '1.75' }}>
                {"As I sit here writing this letter, well, coding this letter, I can't help but smile."}
                {"It's been 4 months since I've first laid eyes on you, and every day since has been a wonderful adventure."}
                {"We've shared laughs, stories, and countless memories we've made together with each other and with our friends I'll carry all throughout my life."}
                {"We've had our ups and downs rin, but through it all, it just showed how much you mean to me."}
              </p>
              
              <p className="text-sm sm:text-base md:text-lg lg:text-xl font-light leading-relaxed" 
                 style={{ fontFamily: 'ui-serif, Georgia, serif', lineHeight: '1.75' }}>
                {"Your smile brightens even my darkest days. Your laughter, the most beautiful melody "}
                {"I've ever heard. In your eyes, I see a future filled with endless possibilities and "}
                boundless love.
              </p>
              
              <p className="text-sm sm:text-base md:text-lg lg:text-xl font-light leading-relaxed" 
                 style={{ fontFamily: 'ui-serif, Georgia, serif', lineHeight: '1.75' }}>
                {"I will love you until Valhalla."}<br/><br/>{"I will support your dreams, and"}
                {"stand by your side through all of life's adventures. You are my today, my tomorrow, "}
                and my always.

                {"I will choose you, and love you, in every lifetime, in every universe."}
              </p>
            </div>
          </div>

          {/* Elegant Quote Section */}
          <div className="bg-gradient-to-br from-slate-50/50 to-purple-50/30 border border-slate-200/50 p-4 sm:p-6 md:p-7 lg:p-8 my-5 sm:my-6 md:my-7 lg:my-8 relative backdrop-blur-sm"
               style={{ boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }}>
            {/* Minimal quote marks */}
            <div className="absolute top-1 sm:top-2 left-2 sm:left-3 text-purple-300/60 text-xl sm:text-2xl md:text-3xl font-light leading-none">&ldquo;</div>
            <div className="absolute bottom-0 right-2 sm:right-3 text-purple-300/60 text-xl sm:text-2xl md:text-3xl font-light leading-none">&rdquo;</div>
            
            <div className="px-3 sm:px-4">
              <blockquote className="italic text-slate-600 text-sm sm:text-base md:text-lg lg:text-xl text-center font-light leading-relaxed"
                          style={{ fontFamily: 'ui-serif, Georgia, serif', lineHeight: '1.6' }}>
                In all the world, there is no heart for me like yours. 
                In all the world, there is no love for you like mine.
              </blockquote>
              <cite className="text-slate-400 text-xs sm:text-sm md:text-base mt-3 sm:mt-4 block text-center font-light tracking-wide"
                    style={{ fontFamily: 'ui-serif, Georgia, serif' }}>
                Maya Angelou
              </cite>
            </div>
          </div>

          {/* Closing */}
          <div className="space-y-3 sm:space-y-4 md:space-y-5 lg:space-y-6 ml-4 sm:ml-6 md:ml-8 lg:ml-12">
            <div className="relative pl-4 sm:pl-6">
              <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-purple-200/50 to-transparent"></div>
              
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-slate-600 font-light leading-relaxed"
                 style={{ fontFamily: 'ui-serif, Georgia, serif', lineHeight: '1.75' }}>
                Until then, Always know that I carry you in my heart wherever I go.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end mt-6 sm:mt-8 md:mt-9 lg:mt-10 space-y-5 sm:space-y-0 pt-3 sm:pt-4">
              <div className="space-y-2 sm:space-y-3">
                <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-slate-700 italic font-light"
                   style={{ fontFamily: 'ui-serif, Georgia, serif' }}>
                  Forever and Always yours,
                </p>
                <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-slate-600 flex flex-col sm:flex-row sm:items-center sm:space-x-3 space-y-1 sm:space-y-0">
                  <span className="font-light" style={{ fontFamily: 'ui-serif, Georgia, serif' }}>
                    Your loving Boyfriend, <br></br><br></br>JOEY.
                  </span>
                  <span className="text-purple-400 opacity-80 text-base sm:text-lg md:text-xl">🌷</span>
                </div>
              </div>
              
              {/* Minimalist Tulip Accents */}
              <div className="flex space-x-3 sm:space-x-4 md:space-x-5 self-start sm:self-auto opacity-60">
                <div className="w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 lg:w-10 lg:h-10 flex items-center justify-center transition-all duration-300 hover:opacity-100 hover:scale-105">
                  <span className="text-purple-400 text-sm sm:text-base md:text-lg"></span>
                </div>
                <div className="w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 lg:w-10 lg:h-10 flex items-center justify-center transition-all duration-300 hover:opacity-100 hover:scale-105">
                  <span className="text-violet-400 text-sm sm:text-base md:text-lg"></span>
                </div>
                <div className="w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 lg:w-10 lg:h-10 flex items-center justify-center transition-all duration-300 hover:opacity-100 hover:scale-105">
                  <span className="text-indigo-400 text-sm sm:text-base md:text-lg"></span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Minimalist Footer */}
        <div className="bg-gradient-to-r from-white to-slate-50/50 p-3 sm:p-4 md:p-5 lg:p-6 border-t border-slate-100 relative">
          {/* Subtle corner accents */}
          <div className="absolute bottom-2 sm:bottom-3 left-2 sm:left-3 w-2 sm:w-3 h-2 sm:h-3 border-l border-b border-purple-200/40"></div>
          <div className="absolute bottom-2 sm:bottom-3 right-2 sm:right-3 w-2 sm:w-3 h-2 sm:h-3 border-r border-b border-purple-200/40"></div>
          
          <div className="flex justify-center items-center space-x-2 sm:space-x-3 md:space-x-4 text-slate-400">
            <div className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 flex items-center justify-center opacity-70 transition-all duration-300 hover:opacity-100">
              <span className="text-purple-400 text-xs sm:text-sm">🌷</span>
            </div>
            <span className="italic tracking-wider text-xs sm:text-sm md:text-base lg:text-lg font-light" 
                  style={{ fontFamily: 'ui-serif, Georgia, serif' }}>
              hehe
            </span>
            <div className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 flex items-center justify-center opacity-70 transition-all duration-300 hover:opacity-100">
              <span className="text-purple-400 text-xs sm:text-sm">🌷</span>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Floating Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {/* Minimal floating accents - Responsive sizes */}
        <div className="absolute top-1/4 left-1/5 opacity-15 sm:opacity-20">
          <div className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 flex items-center justify-center transition-all duration-[3s] hover:opacity-40"
               style={{ 
                 animation: 'float 6s ease-in-out infinite'
               }}>
            <span className="text-purple-300 text-xs sm:text-sm md:text-base">🌷</span>
          </div>
        </div>
        
        <div className="absolute top-3/4 right-1/5 opacity-10 sm:opacity-15">
          <div className="w-6 h-6 sm:w-8 sm:h-8 md:w-9 md:h-9 lg:w-10 lg:h-10 flex items-center justify-center transition-all duration-[3s] hover:opacity-40"
               style={{ 
                 animation: 'float 8s ease-in-out infinite reverse'
               }}>
            <span className="text-violet-300 text-sm sm:text-base md:text-lg">🌷</span>
          </div>
        </div>
        
        <div className="absolute top-1/2 left-1/12 opacity-8 sm:opacity-10">
          <div className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 flex items-center justify-center transition-all duration-[3s] hover:opacity-30"
               style={{ 
                 animation: 'float 10s ease-in-out infinite'
               }}>
            <span className="text-indigo-300 text-xs sm:text-sm">🌷</span>
          </div>
        </div>
        
        {/* Additional floating elements for larger screens */}
        <div className="absolute top-1/6 right-1/3 opacity-5 sm:opacity-8 hidden md:block">
          <div className="w-5 h-5 md:w-6 md:h-6 lg:w-7 lg:h-7 flex items-center justify-center transition-all duration-[3s] hover:opacity-25"
               style={{ 
                 animation: 'float 12s ease-in-out infinite'
               }}>
            <span className="text-purple-200 text-xs md:text-sm">🌷</span>
          </div>
        </div>
        
        <div className="absolute bottom-1/5 left-1/4 opacity-5 sm:opacity-8 hidden lg:block">
          <div className="w-6 h-6 lg:w-7 lg:h-7 xl:w-8 xl:h-8 flex items-center justify-center transition-all duration-[3s] hover:opacity-25"
               style={{ 
                 animation: 'float 14s ease-in-out infinite reverse'
               }}>
            <span className="text-violet-200 text-sm lg:text-base">🌷</span>
          </div>
        </div>
      </div>
      
      {/* CSS Animation Styles */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(2deg); }
        }
      `}</style>
    </div>
  );
}
