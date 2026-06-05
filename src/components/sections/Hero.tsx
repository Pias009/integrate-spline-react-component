import { useState } from 'react';
import { motion } from 'framer-motion';
import { SplineScene } from '@/components/ui/splite';
import { Spotlight } from '@/components/ui/spotlight';
import { TypingText } from '@/components/ui/typing-text';
import { ArrowRight, Sparkles, Download } from 'lucide-react';
import { downloadPortfolio } from '@/lib/downloadPortfolio';

export function Hero() {
  const [is3DLoaded, setIs3DLoaded] = useState(false);
  const [showButtons, setShowButtons] = useState(false);

  return (
    <section id="home" className="relative min-h-screen flex items-center bg-black overflow-hidden">
      {/* Spotlight effect */}
      <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="white" />

      {/* Gradient orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-violet-600/20 rounded-full blur-[128px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-indigo-600/20 rounded-full blur-[128px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 md:pt-20 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-0">
          {/* Left Content */}
          <div className="flex-1 relative z-10 flex flex-col justify-center text-center lg:text-left">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={is3DLoaded ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-6 mx-auto lg:mx-0"
            >
              <Sparkles className="w-4 h-4 text-violet-400" />
              <span className="text-sm text-neutral-300">Next-Gen Software Solutions</span>
            </motion.div>

            {/* Typing Headlines */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight min-h-[2.5em]">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-neutral-200 to-neutral-400">
                <TypingText
                  text="We Build"
                  speed={70}
                  delay={300}
                  startWhen={is3DLoaded}
                />
              </span>
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-indigo-400">
                <TypingText
                  text="Digital Future"
                  speed={70}
                  delay={900}
                  startWhen={is3DLoaded}
                />
              </span>
            </h1>

            {/* Subtitle typing */}
            <div className="mt-6 min-h-[2rem]">
              <TypingText
                text="Transforming ideas into powerful, scalable software solutions."
                speed={25}
                delay={2100}
                startWhen={is3DLoaded}
                showCursor={true}
                onComplete={() => setShowButtons(true)}
                className="text-base sm:text-lg text-neutral-400"
              />
            </div>

            {/* CTA Buttons */}
            {showButtons && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="flex flex-col sm:flex-row gap-4 mt-10 justify-center lg:justify-start"
              >
                <a
                  href="#services"
                  className="group inline-flex items-center justify-center gap-2 px-8 py-4 text-white bg-gradient-to-r from-violet-600 to-indigo-600 rounded-2xl font-medium shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 hover:from-violet-500 hover:to-indigo-500 transition-all"
                >
                  Our Services
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
                <button
                  onClick={downloadPortfolio}
                  className="group inline-flex items-center justify-center gap-2 px-8 py-4 text-neutral-300 bg-white/5 border border-white/10 backdrop-blur-sm rounded-2xl font-medium hover:bg-white/10 hover:text-white transition-all cursor-pointer"
                >
                  <Download className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
                  Download Portfolio
                </button>
              </motion.div>
            )}
          </div>

          {/* Right Content — 3D Scene */}
          <div className="flex-1 relative w-full h-[350px] sm:h-[400px] lg:h-[550px]">
            <SplineScene
              scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
              className="w-full h-full"
              onLoad={() => setIs3DLoaded(true)}
            />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-neutral-600 tracking-wider uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 rounded-full border border-white/10 flex items-start justify-center p-1.5"
        >
          <div className="w-1 h-1.5 rounded-full bg-violet-400" />
        </motion.div>
      </motion.div>
    </section>
  );
}
