import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Linkedin, Mail, Copy, ExternalLink, CheckCircle2, User } from 'lucide-react';
import toast from 'react-hot-toast';
import MagicRings from '../components/MagicRings';

export default function DeveloperPage() {
  const [copied, setCopied] = useState(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [isRevealing, setIsRevealing] = useState(false);

  const handleReveal = () => {
    if (isRevealed || isRevealing) return;
    setIsRevealing(true);
    
    // Accelerate briefly for 1 second, then reveal
    setTimeout(() => {
      setIsRevealing(false);
      setIsRevealed(true);
    }, 1000);
  };

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    toast.success('Copied to clipboard!');
    setTimeout(() => setCopied(null), 2000);
  };

  const socialLinks = [
    {
      id: 'github',
      title: 'GITHUB',
      icon: Github,
      url: 'https://github.com/jeevan-06',
      displayUrl: 'github.com/jeevan-06',
      description: 'Check out my repositories and open source projects.'
    },
    {
      id: 'linkedin',
      title: 'LINKEDIN',
      icon: Linkedin,
      url: 'https://www.linkedin.com/in/jeevankumar04',
      displayUrl: 'linkedin.com/in/jeevankumar04',
      description: 'Connect with me on LinkedIn for professional updates.'
    },
    {
      id: 'email',
      title: 'EMAIL',
      icon: Mail,
      url: 'mailto:jeevankumarm06@gmail.com',
      displayUrl: 'jeevankumarm06@gmail.com',
      description: 'Send me an email for collaborations or opportunities.',
      copyText: 'jeevankumarm06@gmail.com'
    }
  ];

  return (
    <div className="relative min-h-[80vh] w-full max-w-5xl mx-auto px-6 py-12 flex flex-col items-center">
      {/* Magic Rings Background - Exclusive to this page */}
      <div className="fixed inset-0 z-[-1] pointer-events-none overflow-hidden bg-black/60">
        <MagicRings
          color="#ff3b30"
          colorTwo="#ffd700"
          ringCount={8}
          speed={isRevealing ? 4 : 0.8}
          attenuation={12}
          lineThickness={2}
          opacity={0.8}
          followMouse={true}
          hoverScale={1.15}
          clickBurst={true}
        />
        {/* Additional gradient overlay to ensure text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black/80" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full space-y-16"
      >
        {/* SECTION 1 - HERO */}
        <section className="text-center space-y-6">
          <h1 className="font-display text-5xl md:text-6xl tracking-widest text-cream flex items-center justify-center gap-4">
            <SwordsIcon />
            DEVELOPER <span className="text-ember">DOSSIER</span>
          </h1>
          <p className="font-serif italic text-smoke text-xl max-w-2xl mx-auto leading-relaxed">
            Building AI-powered experiences, intelligent automation, and next-generation web applications.
          </p>
        </section>

        {/* SECTION 2 - DEVELOPER PROFILE */}
        <section className="flex justify-center">
          <motion.div 
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="w-full max-w-4xl bg-ink/40 border border-ember/30 rounded-3xl backdrop-blur-md shadow-[0_0_30px_rgba(255,59,48,0.15)] overflow-hidden group flex flex-col md:flex-row"
          >
            {/* LEFT COLUMN - 35% */}
            <div 
              className="md:w-[35%] relative min-h-[450px] border-b md:border-b-0 md:border-r border-smoke/10 flex flex-col items-center justify-center cursor-pointer overflow-hidden p-8"
              onClick={handleReveal}
            >
              {/* Magic Rings Component specifically for Left Column */}
              <div className="absolute inset-0 z-0 opacity-70 pointer-events-none">
                <MagicRings
                  color="#ff3b30"
                  colorTwo="#ffd700"
                  ringCount={4}
                  speed={isRevealing ? 4 : 0.8}
                  attenuation={10}
                  lineThickness={2}
                  opacity={0.6}
                  followMouse={false}
                />
              </div>

              {/* Avatar Container */}
              <div className="relative z-10 w-64 h-64 rounded-full border-2 border-ember/30 bg-black/60 shadow-[0_0_30px_rgba(255,59,48,0.3)] overflow-hidden flex items-center justify-center shrink-0">
                <AnimatePresence mode="wait">
                  {!isRevealed ? (
                    <motion.div
                      key="placeholder"
                      exit={{ opacity: 0 }}
                      className="text-smoke/50 group-hover:text-ember/80 transition-colors w-full h-full flex items-center justify-center"
                    >
                      <User size={64} />
                    </motion.div>
                  ) : (
                    <motion.img
                      key="real"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 1 }}
                      src="/assets/jeevan_profile.jpg"
                      alt="Jeevankumar M"
                      className="w-full h-full object-cover object-[center_20%]"
                    />
                  )}
                </AnimatePresence>

                {/* Scanning line animation */}
                {isRevealing && (
                  <motion.div
                    initial={{ top: "-10%" }}
                    animate={{ top: "110%" }}
                    transition={{ duration: 1, ease: "linear" }}
                    className="absolute left-0 right-0 h-1 bg-ember shadow-[0_0_15px_rgba(255,59,48,1)] z-20"
                  />
                )}
              </div>

              <AnimatePresence>
                {!isRevealed && (
                  <motion.div 
                    exit={{ opacity: 0 }}
                    className="relative z-10 mt-8 font-mono text-xs tracking-widest text-ember/80 group-hover:text-ember transition-colors animate-pulse uppercase"
                  >
                    Click to Reveal
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* RIGHT COLUMN - 65% */}
            <div className="md:w-[65%] p-10 flex flex-col justify-center relative">
              {/* Subtle glow effect behind card details */}
              <div className="absolute inset-0 bg-gradient-to-br from-ember/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              
              <div className="relative z-10 space-y-8">
                <div>
                  <h2 className="font-display text-4xl md:text-5xl text-cream tracking-wider mb-2">Jeevankumar M</h2>
                  <h3 className="font-mono text-sm tracking-widest text-ember uppercase">AI Engineer & Full Stack Developer</h3>
                </div>

                <div className="h-px w-full bg-smoke/10" />

                <div className="space-y-6">
                  <div>
                    <div className="font-mono text-[10px] tracking-widest text-ash uppercase mb-3">MISSION STATUS</div>
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-green-500/30 bg-green-500/10 text-green-400 font-mono text-xs tracking-wider shadow-[0_0_10px_rgba(34,197,94,0.2)]">
                      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                      ACTIVE
                    </div>
                  </div>

                  <div>
                    <div className="font-mono text-[10px] tracking-widest text-ash uppercase mb-3">CURRENT FOCUS</div>
                    <p className="text-cream text-base leading-relaxed">
                      Creating innovative AI-powered user experiences.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* SECTION 3 - CONNECT WITH THE CREATOR */}
        <section className="space-y-8 pt-8 border-t border-smoke/10">
          <div className="flex items-center justify-center gap-4">
            <User className="text-ember" size={20} />
            <h2 className="font-display text-2xl tracking-widest text-ember text-center">CONNECT WITH THE CREATOR</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {socialLinks.map((link) => (
              <motion.div
                key={link.id}
                whileHover={{ y: -5 }}
                className="bg-ink/30 border border-smoke/20 p-6 rounded-2xl backdrop-blur-sm hover:border-ember/40 hover:bg-ink/50 transition-all duration-300 group shadow-lg hover:shadow-[0_0_20px_rgba(255,59,48,0.15)] flex flex-col items-center text-center space-y-4"
              >
                <div className="w-16 h-16 rounded-full bg-black/50 border border-smoke/10 flex items-center justify-center group-hover:border-ember/50 group-hover:text-ember group-hover:scale-110 transition-all duration-300">
                  <link.icon size={28} className="text-cream group-hover:text-ember transition-colors" />
                </div>
                
                <div className="space-y-2 flex-1">
                  <h3 className="font-display tracking-widest text-lg text-cream">{link.title}</h3>
                  <p className="font-mono text-xs text-ash/80 group-hover:text-gold transition-colors">{link.displayUrl}</p>
                  <p className="text-sm text-smoke mt-4">{link.description}</p>
                </div>

                <div className="w-full flex gap-3 mt-4">
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-3 bg-black/40 hover:bg-ember/20 text-cream text-xs font-mono tracking-widest rounded-lg border border-smoke/20 hover:border-ember/50 transition-all duration-200"
                  >
                    {link.id === 'email' ? 'SEND EMAIL' : 'VISIT PROFILE'} <ExternalLink size={14} />
                  </a>
                  <button
                    onClick={() => copyToClipboard(link.copyText || link.url, link.id)}
                    className="w-12 flex shrink-0 items-center justify-center py-3 bg-black/40 hover:bg-black/60 text-ash hover:text-white rounded-lg border border-smoke/20 hover:border-smoke/40 transition-all duration-200"
                    title="Copy to clipboard"
                  >
                    {copied === link.id ? <CheckCircle2 size={16} className="text-green-400" /> : <Copy size={16} />}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

      </motion.div>
    </div>
  );
}

const SwordsIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-ember">
    <polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5"></polyline>
    <line x1="13" y1="19" x2="19" y2="13"></line>
    <line x1="16" y1="16" x2="20" y2="20"></line>
    <line x1="19" y1="21" x2="21" y2="19"></line>
    <polyline points="14.5 6.5 18 3 21 3 21 6 17.5 9.5"></polyline>
    <line x1="5" y1="14" x2="9" y2="10"></line>
    <line x1="4" y1="17" x2="7" y2="14"></line>
    <line x1="3" y1="21" x2="5" y2="19"></line>
  </svg>
);
