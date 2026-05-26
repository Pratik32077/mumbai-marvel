import React, { useState } from 'react';
import {
  Trophy,
  Users,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Flame,
  Award,
  Heart,
  Sparkles,
  X,
  ChevronRight,
  CheckCircle2,
  ShieldCheck,
  Mail,
  MapPin,
  Send,
  Instagram,
  Twitter,
} from 'lucide-react';

export default function App() {
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [likesCount, setLikesCount] = useState(384);
  const [hasLiked, setHasLiked] = useState(false);
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);
  const videoRef = React.useRef<HTMLVideoElement | null>(null);

  const photoFiles = [
    'WhatsApp Image 2026-05-26 at 12.07.52 PM (1).jpeg',
    'WhatsApp Image 2026-05-26 at 12.07.52 PM.jpeg',
    'WhatsApp Image 2026-05-26 at 12.07.53 PM (1).jpeg',
    'WhatsApp Image 2026-05-26 at 12.07.53 PM.jpeg',
    'WhatsApp Image 2026-05-26 at 12.07.54 PM (1).jpeg',
    'WhatsApp Image 2026-05-26 at 12.07.54 PM.jpeg',
    'WhatsApp Image 2026-05-26 at 12.07.55 PM (1).jpeg',
    'WhatsApp Image 2026-05-26 at 12.07.55 PM.jpeg',
    'WhatsApp Image 2026-05-26 at 12.07.56 PM (1).jpeg',
    'WhatsApp Image 2026-05-26 at 12.07.56 PM (2).jpeg',
    'WhatsApp Image 2026-05-26 at 12.07.56 PM.jpeg',
    'WhatsApp Image 2026-05-26 at 12.07.57 PM (1).jpeg',
    'WhatsApp Image 2026-05-26 at 12.07.57 PM.jpeg',
    'WhatsApp Image 2026-05-26 at 12.07.58 PM (1).jpeg',
    'WhatsApp Image 2026-05-26 at 12.07.58 PM (2).jpeg',
    'WhatsApp Image 2026-05-26 at 12.07.58 PM (3).jpeg',
    'WhatsApp Image 2026-05-26 at 12.07.58 PM.jpeg',
    'WhatsApp Image 2026-05-26 at 12.07.59 PM (1).jpeg',
    'WhatsApp Image 2026-05-26 at 12.07.59 PM.jpeg',
  ];

  const assets = {
    logo: 'WhatsApp Image 2026-05-26 at 12.07.52 PM.jpeg',
    video: 'WhatsApp Video 2026-05-26 at 12.07.54 PM.mp4',
    photos: photoFiles.map((src, index) => ({
      src,
      title: `Mumbai Marvels Moment ${index + 1}`,
      player: 'Mumbai Marvels',
      desc: `Championship squad highlight ${index + 1}`,
    })),
  };

  const players = [
    { id: 1, name: 'Smirti', role: 'Captain (C)', specialty: 'Top-order Batsman', image: assets.photos[3].src },
    { id: 2, name: 'Akshay Bhawar', role: 'Squad Player', specialty: 'All-Rounder', image: assets.photos[0].src },
    { id: 3, name: 'Kumar Kamble', role: 'Squad Player', specialty: 'Power Hitter', image: assets.photos[4].src },
    { id: 4, name: 'Stanley', role: 'Squad Player', specialty: 'Batsman', image: assets.photos[2].src },
    { id: 5, name: 'Amit Pathak', role: 'Squad Player', specialty: 'All Rounder', image: assets.photos[1].src },
    { id: 6, name: 'Karan', role: 'Squad Player', specialty: 'Right-arm Fast Bowler' },
    { id: 7, name: 'Satya', role: 'Squad Player', specialty: 'Finisher / All-Rounder' },
    { id: 8, name: 'Amit Gupta', role: 'Squad Player', specialty: 'Spin Specialist' },
    { id: 9, name: 'Harsh', role: 'Squad Player', specialty: 'Anchor Batsman' },
    { id: 10, name: 'Abhishek', role: 'Squad Player', specialty: 'Pace Bowler' },
    { id: 11, name: 'Ashish Dubey', role: 'Squad Player', specialty: 'Power Hitter' },
    { id: 12, name: 'Alok Dubey', role: 'Squad Player', specialty: 'Opening Bowler' },
    { id: 13, name: 'Akshay Mhatre', role: 'Squad Player', specialty: 'All Rounder' },
    { id: 14, name: 'Gaurav', role: 'Squad Player', specialty: 'Wicket-Keeper/Batsman' },
    { id: 15, name: 'Indrajeet W', role: 'Squad Player', specialty: 'All Rounder' },
  ];

  const handleLike = () => {
    if (!hasLiked) {
      setLikesCount((prev) => prev + 1);
      setHasLiked(true);
    }
  };

  const toggleVideo = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const onImageError = (event: React.SyntheticEvent<HTMLImageElement, Event>, fallback: string) => {
    event.currentTarget.src = fallback;
  };

  // Contact / Newsletter state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [contactStatus, setContactStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});

  // Replace these with your real Formspree form endpoints
  const CONTACT_FORM_ENDPOINT = 'https://formspree.io/f/your-contact-form-id';
  const NEWSLETTER_FORM_ENDPOINT = 'https://formspree.io/f/your-newsletter-form-id';

  const validateContact = () => {
    const e: typeof errors = {};
    if (!contactName.trim()) e.name = 'Name is required';
    if (!contactEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail)) e.email = 'Valid email is required';
    if (!contactMessage.trim() || contactMessage.trim().length < 10) e.message = 'Message should be at least 10 characters';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateContact()) return;
    setContactStatus('sending');
    try {
      const res = await fetch(CONTACT_FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: contactName, email: contactEmail, message: contactMessage }),
      });
      if (res.ok) {
        setContactStatus('sent');
        setContactName('');
        setContactEmail('');
        setContactMessage('');
        setErrors({});
      } else {
        setContactStatus('error');
      }
    } catch (err) {
      setContactStatus('error');
    }
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail)) {
      setNewsletterStatus('error');
      return;
    }
    setNewsletterStatus('sending');
    try {
      const res = await fetch(NEWSLETTER_FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: newsletterEmail }),
      });
      if (res.ok) {
        setNewsletterStatus('sent');
        setNewsletterEmail('');
      } else {
        setNewsletterStatus('error');
      }
    } catch (err) {
      setNewsletterStatus('error');
    }
  };

  return (
    <div className="min-h-screen bg-[#070b19] text-white font-sans selection:bg-amber-500 selection:text-black">
      <div className="bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600 text-black py-2.5 px-4 text-center font-bold text-xs md:text-sm flex items-center justify-center gap-2 shadow-md">
        <Trophy className="w-4 h-4 animate-bounce" />
        <span>🏆 SUMMER CUP CHAMPIONS • 3RD PLACE WINNERS! 🏆</span>
      </div>

      <header className="sticky top-0 z-40 bg-[#070b19]/95 backdrop-blur-md border-b border-amber-500/10 px-4 py-4 md:px-8">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={assets.logo}
              alt="Mumbai Marvels Logo"
              className="w-10 h-10 md:w-12 md:h-12 rounded-full object-cover border-2 border-amber-400"
              onError={(e) => onImageError(e, 'https://placehold.co/100x100?text=MM')}
            />
            <div>
              <h1 className="text-lg md:text-xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-white to-amber-400">
                MUMBAI MARVELS
              </h1>
              <p className="text-[10px] text-amber-500 font-bold tracking-widest uppercase">Cricket Team</p>
            </div>
          </div>

          <nav className="hidden sm:flex items-center gap-6 text-sm font-semibold">
            <a href="#about" className="text-gray-300 hover:text-amber-400 transition">
              About
            </a>
            <a href="#celebration" className="text-gray-300 hover:text-amber-400 transition">
              Victory Reel
            </a>
            <a href="#gallery" className="text-gray-300 hover:text-amber-400 transition">
              Gallery
            </a>
            <a href="#roster" className="text-gray-300 hover:text-amber-400 transition">
              Squad Roster
            </a>
          </nav>

          <button
            onClick={handleLike}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold border transition duration-300 ${
              hasLiked
                ? 'bg-amber-500 border-amber-400 text-black'
                : 'border-amber-500/30 hover:bg-amber-500/10 text-amber-400'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${hasLiked ? 'fill-current' : ''}`} />
            <span>{likesCount} Cheers</span>
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8 md:py-16 space-y-16 md:space-y-24">
        <section id="about" className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-gradient-to-b from-[#121b3a]/50 to-transparent p-6 md:p-10 rounded-3xl border border-gray-800/50">
          <div className="md:col-span-7 space-y-6 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider">
              <Flame className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
              <span>Built with passion & teamwork</span>
            </div>

            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight leading-none text-white">
              ONE TEAM <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-500">ONE DREAM</span>
            </h2>

            <p className="text-gray-300 text-sm md:text-base max-w-lg leading-relaxed">
              Welcome to the digital clubhouse of the <strong>Mumbai Marvels Cricket Team</strong>. We play with spirit, determination, and absolute unity. Explore our match moments, meet our dedicated squad, and celebrate our latest Summer Cup run!
            </p>

            <div className="flex flex-wrap justify-center md:justify-start gap-4 text-xs font-bold uppercase">
              <span className="bg-[#121b3a] px-4 py-2.5 rounded-xl border border-gray-800 text-gray-300">🏆 Summer Cup Champions</span>
              <span className="bg-[#121b3a] px-4 py-2.5 rounded-xl border border-gray-800 text-gray-300">🏏 12+ Elite Players</span>
            </div>
          </div>

          <div className="md:col-span-5 flex justify-center">
            <div className="relative w-56 h-56 md:w-72 md:h-72">
              <div className="absolute inset-0 bg-gradient-to-r from-amber-500 to-yellow-500 rounded-full blur-xl opacity-20"></div>
              <img
                src={assets.logo}
                alt="Mumbai Marvels Crest"
                className="relative w-full h-full object-cover rounded-full border-4 border-amber-400 p-1 bg-[#0a0f24]"
                onError={(e) => onImageError(e, 'https://placehold.co/300x300?text=Mumbai+Marvels')}
              />
            </div>
          </div>
        </section>

        <section id="celebration" className="space-y-6">
          <div className="text-center md:text-left">
            <h3 className="text-2xl md:text-3xl font-black tracking-wide uppercase flex items-center justify-center md:justify-start gap-2">
              <Trophy className="w-6 h-6 text-amber-500" />
              THE CELEBRATION MOMENT
            </h3>
            <p className="text-xs md:text-sm text-gray-400 mt-1">Watch our team raise the trophy and chant in absolute unity!</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 bg-[#121b3a] rounded-3xl overflow-hidden border border-gray-800 relative group aspect-video">
              <video ref={videoRef} className="w-full h-full object-cover" autoPlay loop muted={isMuted} playsInline>
                <source src={assets.video} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <div className="absolute bottom-4 right-4 flex items-center gap-2 z-10">
                <button
                  onClick={toggleVideo}
                  className="p-3 bg-black/80 rounded-full hover:bg-amber-500 hover:text-black transition duration-300 text-white"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </button>
                <button
                  onClick={toggleMute}
                  className="p-3 bg-black/80 rounded-full hover:bg-amber-500 hover:text-black transition duration-300 text-white"
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 bg-[#121b3a]/50 border border-gray-800/80 p-6 rounded-3xl space-y-6">
              <div className="space-y-2">
                <span className="text-[10px] text-amber-400 font-extrabold uppercase tracking-widest">Match Highlights</span>
                <h4 className="text-xl font-black">Summer Cup Season 1</h4>
                <p className="text-xs text-gray-300 leading-relaxed">
                  Battling against top tier clubs, Mumbai Marvels clinched a proud 3rd place on the podium. It signifies our relentless team spirit and passion.
                </p>
              </div>
              <hr className="border-gray-800" />
              <div className="space-y-3.5 text-xs">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4.5 h-4.5 text-amber-500 flex-shrink-0" />
                  <span className="text-gray-300">Unbeaten run in the group stage matches.</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4.5 h-4.5 text-amber-500 flex-shrink-0" />
                  <span className="text-gray-300">Fierce 3rd-place championship playoff victory.</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4.5 h-4.5 text-amber-500 flex-shrink-0" />
                  <span className="text-gray-300">Unified spirit showcased on and off the pitch.</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="gallery" className="space-y-6">
          <div className="text-center md:text-left">
            <h3 className="text-2xl md:text-3xl font-black tracking-wide uppercase">📸 CHAMPIONSHIP GALLERY</h3>
            <p className="text-xs md:text-sm text-gray-400 mt-1">Click on any photo to view full-screen highlights and details.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {assets.photos.map((photo, index) => (
              <div
                key={index}
                onClick={() => setActivePhotoIndex(index)}
                className="group bg-[#121b3a] rounded-2xl overflow-hidden border border-gray-800 hover:border-amber-500/30 cursor-pointer shadow-lg transform hover:-translate-y-1 transition duration-300"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-black">
                  <img
                    src={photo.src}
                    alt={photo.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    onError={(e) => onImageError(e, 'https://placehold.co/300x400?text=Mumbai+Marvels')}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                  <div className="absolute bottom-3 left-3 right-3 text-left">
                    <span className="block text-xs font-bold text-amber-400 uppercase tracking-widest truncate">{photo.player}</span>
                    <span className="block text-[10px] text-gray-300 truncate mt-0.5">{photo.title}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="roster" className="space-y-6">
          <div className="text-center md:text-left">
            <h3 className="text-2xl md:text-3xl font-black tracking-wide uppercase">👥 THE TEAM SQUAD (12 PLAYERS)</h3>
            <p className="text-xs md:text-sm text-gray-400 mt-1">Our elite roster built with discipline, passion, and skill.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {players.map((p) => (
              <div
                key={p.id}
                className="bg-[#121b3a]/40 border border-gray-800/80 rounded-2xl p-5 flex items-center gap-4 hover:border-amber-500/20 transition duration-300"
              >
                <div className="w-12 h-12 rounded-full overflow-hidden bg-[#0a0f24] border border-amber-500/20 flex-shrink-0 flex items-center justify-center">
                  {p.image ? (
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-xs font-bold text-amber-400">{p.name.substring(0, 2).toUpperCase()}</span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h4 className="font-extrabold text-white text-sm truncate">{p.name}</h4>
                    {p.role.includes('(C)') && <span className="px-1 py-0.5 bg-amber-500 text-black text-[9px] font-black rounded uppercase">C</span>}
                    {p.role.includes('(VC)') && <span className="px-1 py-0.5 bg-slate-700 text-white text-[9px] font-black rounded uppercase">VC</span>}
                  </div>
                  <p className="text-[10px] text-amber-500 font-bold uppercase mt-0.5">{p.role}</p>
                  <p className="text-[11px] text-gray-400 truncate">{p.specialty}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {activePhotoIndex !== null && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="absolute inset-0" onClick={() => setActivePhotoIndex(null)}></div>
          <div className="relative max-w-lg w-full bg-[#121b3a] rounded-2xl overflow-hidden border border-gray-800 z-10 flex flex-col shadow-2xl">
            <button
              onClick={() => setActivePhotoIndex(null)}
              className="absolute top-3 right-3 p-2 bg-black/70 hover:bg-amber-500 text-white hover:text-black rounded-full transition duration-250 z-20"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="aspect-[4/5] bg-black">
              <img
                src={assets.photos[activePhotoIndex].src}
                alt={assets.photos[activePhotoIndex].player}
                className="w-full h-full object-cover"
                onError={(e) => onImageError(e, 'https://placehold.co/400x500?text=Championship')}
              />
            </div>
            <div className="p-5 space-y-2 bg-[#121b3a]">
              <span className="text-[10px] text-amber-400 font-bold uppercase tracking-widest">
                {assets.photos[activePhotoIndex].title}
              </span>
              <h4 className="text-lg font-black text-white">{assets.photos[activePhotoIndex].player}</h4>
              <p className="text-xs text-gray-300 leading-relaxed">{assets.photos[activePhotoIndex].desc}</p>
            </div>
          </div>
        </div>
      )}

      <section id="contact" className="max-w-6xl mx-auto px-4 py-12 md:py-20">
        <div className="bg-[#081127] border border-gray-800/60 rounded-3xl p-6 md:p-10 space-y-8">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl md:text-3xl font-black">Contact & Connect</h3>
              <p className="text-xs text-gray-400 mt-1">Reach out to the Mumbai Marvels team or join our newsletter.</p>
            </div>
            <div className="flex items-center gap-3 text-amber-400">
              <a href="mailto:contact@mumbaimarvels.example" className="flex items-center gap-2 hover:text-amber-300">
                <Mail className="w-4 h-4" /> <span className="text-xs">contact@mumbaimarvels.example</span>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-amber-300">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-amber-300">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] text-gray-300 font-bold">Name</label>
                    <input
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      className="w-full mt-1 px-3 py-2 rounded-lg bg-[#061025] border border-gray-800 text-sm text-white"
                      placeholder="Your name"
                    />
                    {errors.name && <div className="text-rose-400 text-xs mt-1">{errors.name}</div>}
                  </div>
                  <div>
                    <label className="text-[11px] text-gray-300 font-bold">Email</label>
                    <input
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      className="w-full mt-1 px-3 py-2 rounded-lg bg-[#061025] border border-gray-800 text-sm text-white"
                      placeholder="you@example.com"
                    />
                    {errors.email && <div className="text-rose-400 text-xs mt-1">{errors.email}</div>}
                  </div>
                </div>

                <div>
                  <label className="text-[11px] text-gray-300 font-bold">Message</label>
                  <textarea
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    rows={5}
                    className="w-full mt-1 px-3 py-2 rounded-lg bg-[#061025] border border-gray-800 text-sm text-white"
                    placeholder="Tell us about your enquiry..."
                  />
                  {errors.message && <div className="text-rose-400 text-xs mt-1">{errors.message}</div>}
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="submit"
                    disabled={contactStatus === 'sending'}
                    className="flex items-center gap-2 px-4 py-2 bg-amber-500 text-black font-bold rounded-lg"
                  >
                    <Send className="w-4 h-4" />
                    <span>{contactStatus === 'sending' ? 'Sending...' : 'Send Message'}</span>
                  </button>
                  {contactStatus === 'sent' && <span className="text-green-400 font-bold text-sm">Message sent — thank you!</span>}
                  {contactStatus === 'error' && <span className="text-rose-400 font-bold text-sm">Send failed. Try again later.</span>}
                </div>
              </form>
            </div>

            <aside className="space-y-4">
              <div className="bg-[#061025] p-4 rounded-lg border border-gray-800">
                <h4 className="font-bold">Visit Us</h4>
                <p className="text-xs text-gray-400 mt-1 flex items-start gap-2"><MapPin className="w-4 h-4 text-amber-400 mt-0.5" /> Andheri East, Mumbai, India</p>
                <div className="mt-3 w-full h-32 overflow-hidden rounded">
                  <iframe
                    title="Mumbai location"
                    src="https://www.google.com/maps?q=mumbai&output=embed"
                    className="w-full h-full border-0"
                  />
                </div>
              </div>

              <div className="bg-[#061025] p-4 rounded-lg border border-gray-800">
                <h4 className="font-bold">Newsletter</h4>
                <p className="text-xs text-gray-400 mt-1">Get match updates and team news.</p>
                <form onSubmit={handleNewsletterSubmit} className="mt-3 flex gap-2">
                  <input
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="flex-1 px-3 py-2 rounded-lg bg-[#021222] border border-gray-800 text-sm text-white"
                  />
                  <button
                    type="submit"
                    disabled={newsletterStatus === 'sending'}
                    className="px-3 py-2 rounded-lg bg-amber-500 text-black font-bold flex items-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
                {newsletterStatus === 'sent' && <div className="text-green-400 text-xs mt-2">Subscribed — thank you!</div>}
                {newsletterStatus === 'error' && <div className="text-rose-400 text-xs mt-2">Subscription failed.</div>}
              </div>
            </aside>
          </div>
        </div>
      </section>

      <footer className="mt-20 border-t border-gray-800/60 bg-[#040712] py-10 text-center text-xs text-gray-400">
        <div className="max-w-6xl mx-auto px-4 space-y-4">
          <div className="flex justify-center items-center gap-2">
            <img
              src={assets.logo}
              alt="Logo"
              className="w-8 h-8 rounded-full object-cover border border-amber-400"
              onError={(e) => onImageError(e, 'https://placehold.co/50?text=M')}
            />
            <span className="text-white font-extrabold uppercase tracking-widest text-sm">MUMBAI MARVELS</span>
          </div>
          <p className="text-[10px] text-gray-500 uppercase tracking-widest">
            &copy; 2026 Mumbai Marvels Cricket Club. Built with passion & teamwork.
          </p>
        </div>
      </footer>
    </div>
  );
}
