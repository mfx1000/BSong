'use client'

import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Star, CheckCircle, ChevronLeft, ChevronRight, PenTool, Music, Heart, Plus, Minus, ArrowRight, Mic, FileText, Clock, Gift, Check } from 'lucide-react';

interface LandingPageProps {
  navigate: (path: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ navigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState<number | null>(null);
  
  // Audio Player State for Hero
  const [isHeroPlaying, setIsHeroPlaying] = useState(false);
  const heroAudioRef = useRef<HTMLAudioElement | null>(null);

  // Testimonial Carousel State
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);

  useEffect(() => {
    // Cleanup hero audio on unmount
    return () => {
      if (heroAudioRef.current) {
        heroAudioRef.current.pause();
        heroAudioRef.current = null;
      }
    };
  }, []);

  const toggleHeroAudio = (e: React.MouseEvent) => {
    e.stopPropagation();
    
    if (!heroAudioRef.current) {
      heroAudioRef.current = new Audio("https://res.cloudinary.com/dbvzkus03/video/upload/f_auto,q_auto/v1767100678/belovedsong-example-song_kufp7n.mp3");
      heroAudioRef.current.addEventListener('ended', () => setIsHeroPlaying(false));
    }

    if (isHeroPlaying) {
      heroAudioRef.current.pause();
      setIsHeroPlaying(false);
    } else {
      heroAudioRef.current.play();
      setIsHeroPlaying(true);
    }
  };

  const toggleFaq = (index: number) => {
    setFaqOpen(faqOpen === index ? null : index);
  };

  // Scroll handler for testimonial arrows
  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      // Mobile: 260px card + 16px gap = 276px
      // Desktop: 250px card + 16px gap = 266px
      const cardWidth = window.innerWidth < 768 ? 276 : 266;
      const scrollAmount = direction === 'left' ? -cardWidth : cardWidth;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  // Update active dot on scroll
  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const cardWidth = window.innerWidth < 768 ? 276 : 266;
      const index = Math.round(scrollContainerRef.current.scrollLeft / cardWidth);
      setCurrentCardIndex(index);
    }
  };

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) {
      el.addEventListener('scroll', handleScroll);
      return () => el.removeEventListener('scroll', handleScroll);
    }
  }, []);

  const heroAvatars = [
    "https://qxikapaxhmoiouxagyly.supabase.co/storage/v1/object/public/beloved_song_assets/sasha_v_testimonial.jpg",
    "https://qxikapaxhmoiouxagyly.supabase.co/storage/v1/object/public/beloved_song_assets/joey_testimonial.jpg",
    "https://qxikapaxhmoiouxagyly.supabase.co/storage/v1/object/public/beloved_song_assets/linda_g_testimonial.jpg",
    "https://qxikapaxhmoiouxagyly.supabase.co/storage/v1/object/public/beloved_song_assets/michael_s_testimonial.jpg"
  ];

  const testimonialCards = [
    {
      type: 'text',
      text: "I lost my dad last spring, and I didn't know how to honor him on his birthday. When I heard the song BelovedSong created, it felt like a hug from heaven. My kids now listen to it every night to remember their Grandpa.",
      author: "Sasha V.",
      image: "https://qxikapaxhmoiouxagyly.supabase.co/storage/v1/object/public/beloved_song_assets/sasha_v_testimonial.jpg"
    },
    {
      type: 'image',
      src: "https://qxikapaxhmoiouxagyly.supabase.co/storage/v1/object/public/beloved_song_assets/testimonial_image_card_1.png", 
      alt: "An Answered Prayer"
    },
    {
      type: 'text',
      text: "I created this for my mom's birthday and she absolutely broke down in tears. It captured every memory we shared together. This is the most meaningful gift I've ever given.",
      author: "Deborah M.",
      image: "https://qxikapaxhmoiouxagyly.supabase.co/storage/v1/object/public/beloved_song_assets/deborah_m_testimonial.jpg"
    },
    {
      type: 'image',
      src: "https://qxikapaxhmoiouxagyly.supabase.co/storage/v1/object/public/beloved_song_assets/testimonial_image_card_2.png",
      alt: "You Are My Home"
    },
    {
      type: 'text',
      text: "After losing my father, this song became a way to remember him. My family listens to it on his birthday every year. Thank you for this precious keepsake.",
      author: "Linda G.",
      image: "https://qxikapaxhmoiouxagyly.supabase.co/storage/v1/object/public/beloved_song_assets/linda_g_testimonial.jpg"
    },
    {
      type: 'image',
      src: "https://qxikapaxhmoiouxagyly.supabase.co/storage/v1/object/public/beloved_song_assets/testimonial_image_card_3.png",
      alt: "Heaven Sent You"
    },
    {
      type: 'text',
      text: "The quality blew me away. It sounds like something you'd hear on the radio, but it's about MY story. Worth every penny.",
      author: "Joey S.",
      image: "https://qxikapaxhmoiouxagyly.supabase.co/storage/v1/object/public/beloved_song_assets/joey_testimonial.jpg"
    }
  ];

  return (
    <div className="bg-white">
      {/* Header - Always White/Shadowed */}
      <header className="fixed w-full z-50 bg-white shadow-sm py-4 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="font-serif text-2xl text-dark font-bold cursor-pointer" onClick={() => navigate('home')}>
            BelovedSong
          </div>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => navigate('create')}
              className="bg-primary hover:bg-primary-dark text-white px-6 py-2.5 rounded-lg font-semibold shadow-sm hover:shadow transition-all font-sans"
            >
              Create Your Song
            </button>
          </nav>
          
          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-dark">
              <span className="sr-only">Menu</span>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
          </div>
        </div>
        
        {/* Mobile Nav Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white border-t border-border shadow-lg py-4 px-6 flex flex-col gap-4">
            <button 
              onClick={() => { navigate('create'); setIsMenuOpen(false); }}
              className="bg-primary text-white px-4 py-2 rounded-lg font-semibold text-center w-full"
            >
              Create Your Song
            </button>
          </div>
        )}
      </header>

      {/* Hero Section - Optimized for Sweet Spot Width */}
      <section className="min-h-[100dvh] flex items-center pt-28 pb-12 px-6 md:px-14 lg:px-20 max-w-[1360px] mx-auto">
        <div className="flex flex-col md:flex-row gap-10 lg:gap-16 items-center w-full">
          {/* Text Column - 50% Width */}
          <div className="w-full md:w-1/2 space-y-6 text-center md:text-left order-2 md:order-1">
            <h1 className="font-serif text-4xl md:text-[46px] lg:text-[56px] font-bold text-dark leading-[1.1]">
              "This Song Says Everything I Always Wanted To Tell Them"
            </h1>
            <h2 className="text-primary text-lg md:text-xl font-normal mt-2 font-sans max-w-lg leading-relaxed mx-auto md:mx-0">
              Turn your favorite memories, prayers, and shared stories into a custom christian song.
            </h2>
            
            <div className="pt-4 flex flex-col gap-5 items-center md:items-start">
              <button 
                onClick={() => navigate('create')}
                className="bg-primary hover:bg-primary-dark text-white px-6 py-4 rounded-lg text-lg font-bold shadow-lg hover:-translate-y-0.5 transition-all duration-300 font-sans tracking-wide flex items-center gap-3"
              >
                <Gift size={24} />
                <span>Start My Custom Song</span>
              </button>

              {/* Trust Stack */}
              <div className="flex flex-col gap-3 mt-1 items-center md:items-start">
                 {/* Line 1: Stars and Text */}
                 <div className="flex items-center gap-3">
                   <div className="flex gap-0.5">
                     {[1,2,3,4,5].map(i => <Star key={i} size={20} fill="#F59E0B" className="text-[#F59E0B]" strokeWidth={0} />)}
                   </div>
                   <span className="text-sm font-bold text-dark">Loved by 500+ families</span>
                 </div>
                 
                 {/* Line 2: Avatars */}
                 <div className="flex -space-x-3 ml-1 md:ml-1">
                    {heroAvatars.map((src, i) => (
                      <img key={i} src={src} className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-sm" />
                    ))}
                    <div className="w-10 h-10 rounded-full border-2 border-white bg-[#F5F7F4] flex items-center justify-center text-[10px] font-bold text-primary shadow-sm">
                      +512
                    </div>
                 </div>

                 {/* Line 3: Trust Badges */}
                 <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-accent/90 font-medium mt-1 justify-center md:justify-start">
                   <div className="flex items-center gap-1.5">
                      <div className="bg-primary/10 rounded-full p-0.5">
                         <Check size={10} className="text-primary" strokeWidth={3} />
                      </div>
                      <span>Delivered with Love & Care in 5 days</span>
                   </div>
                   <div className="flex items-center gap-1.5">
                      <div className="bg-primary/10 rounded-full p-0.5">
                         <Check size={10} className="text-primary" strokeWidth={3} />
                      </div>
                      <span>100% satisfaction</span>
                   </div>
                 </div>
              </div>
            </div>
          </div>
          
          {/* Video Column - 50% Width */}
          <div className="w-full md:w-1/2 relative order-1 md:order-2 flex justify-center">
            <div className="aspect-video w-full rounded-2xl overflow-hidden shadow-2xl relative bg-dark group">
              <video 
                src="https://res.cloudinary.com/dbvzkus03/video/upload/f_auto,q_auto/v1767101445/belovedSong-video_wj6ckm.mp4"
                poster="https://res.cloudinary.com/dbvzkus03/video/upload/f_auto,q_auto/v1767101445/belovedSong-video_wj6ckm.jpg"
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
              />
              {/* Overlay Button */}
              <div className="absolute bottom-3 right-3 md:bottom-5 md:right-5 z-10">
                 <button 
                   onClick={toggleHeroAudio}
                   className="bg-white/95 backdrop-blur-sm pr-3 pl-1 py-1 md:pr-5 md:pl-1 md:py-1.5 rounded-full flex items-center gap-2 md:gap-3 shadow-lg hover:scale-105 transition-transform cursor-pointer border border-white/20"
                 >
                   <div className="w-8 h-8 md:w-11 md:h-11 rounded-full bg-primary flex items-center justify-center text-white shrink-0 shadow-sm">
                      {isHeroPlaying ? <Pause size={14} className="md:w-5 md:h-5" fill="currentColor" /> : <Play size={14} className="md:w-5 md:h-5 ml-0.5" fill="currentColor" />}
                   </div>
                   <span className="font-bold text-dark text-xs md:text-sm mr-1">
                      {isHeroPlaying ? "Playing" : "Listen to Example"}
                   </span>
                 </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-secondary py-20 px-6 md:px-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-serif text-3xl md:text-5xl font-semibold text-dark text-center mb-16">
            How BelovedSong Works
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                title: "Share Your Story", 
                desc: "Tell us about your loved one - their qualities, favorite memories, and what makes them special." 
              },
              { 
                title: "We Create Your Song", 
                desc: "Our team crafts a personalized song with professional vocals and production tailored to your story." 
              },
              { 
                title: "Receive Your Masterpiece", 
                desc: "Download your high-quality song in 5 DAYS and share a gift they'll treasure forever." 
              }
            ].map((card, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-8 md:p-10 border-2 border-border hover:border-primary hover:-translate-y-1 hover:shadow-md transition-all relative group">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-6 mx-auto shadow-sm">
                  <span className="text-white font-serif text-2xl font-bold">{idx + 1}</span>
                </div>
                
                <h3 className="font-serif text-2xl font-semibold text-dark text-center mb-3">{card.title}</h3>
                <p className="text-medium text-center text-[15px] leading-relaxed max-w-xs mx-auto">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-14">
            <button 
              onClick={() => navigate('create')}
              className="bg-primary hover:bg-primary-dark text-white px-10 py-4 rounded-lg text-lg font-semibold shadow-md hover:-translate-y-0.5 transition-all"
            >
              Start My Custom Song
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials Carousel Section */}
      <section className="bg-[#FFFDFC] pt-20 pb-8 relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto relative px-4">
           <h2 className="font-serif text-3xl md:text-5xl font-semibold text-dark text-center mb-12">
            Why 500+ Customers Love BelovedSong
          </h2>
          
          {/* Desktop Navigation Arrows */}
          <button 
            onClick={() => scroll('left')}
            className="hidden md:flex absolute top-1/2 -translate-y-1/2 left-2 z-20 w-10 h-10 rounded-full bg-white/95 border border-border text-primary items-center justify-center shadow-lg hover:border-primary hover:scale-105 transition-all"
            aria-label="Scroll left"
          >
            <ChevronLeft size={20} />
          </button>
          
          <button 
            onClick={() => scroll('right')}
            className="hidden md:flex absolute top-1/2 -translate-y-1/2 right-2 z-20 w-10 h-10 rounded-full bg-white/95 border border-border text-primary items-center justify-center shadow-lg hover:border-primary hover:scale-105 transition-all"
             aria-label="Scroll right"
          >
            <ChevronRight size={20} />
          </button>

          {/* Carousel Container */}
          <div 
            ref={scrollContainerRef}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory px-4 md:px-8 pb-8 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']"
          >
             {testimonialCards.map((card, idx) => (
               <div 
                  key={idx}
                  className="shrink-0 snap-center w-[260px] md:w-[250px] h-[320px] rounded-xl shadow-sm border border-border overflow-hidden group transition-transform duration-300 hover:-translate-y-1"
               >
                  {card.type === 'text' ? (
                    <div className="bg-white p-5 h-full flex flex-col relative">
                       <div className="flex-grow">
                          <div className="flex gap-0.5 mb-3 text-[#C16A34]">
                            {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" strokeWidth={0} />)}
                          </div>
                          <p className="font-serif text-dark text-[14px] leading-relaxed line-clamp-6">
                            "{card.text}"
                          </p>
                       </div>
                       
                       {/* Separator Line */}
                       <div className="w-full h-px bg-border my-3"></div>

                       <div className="flex items-center gap-3">
                          <img src={card.image} alt={card.author} className="w-10 h-10 rounded-full object-cover border border-border" />
                          <div>
                             <div className="font-bold text-dark text-sm leading-tight">{card.author}</div>
                             <div className="text-[#C16A34] text-[11px] flex items-center gap-1.5 font-medium mt-0.5">
                                <div className="bg-[#C16A34] rounded-full p-[2px]">
                                   <Check size={8} className="text-white" strokeWidth={4} />
                                </div>
                                Verified Customer
                             </div>
                          </div>
                       </div>
                    </div>
                  ) : (
                    <div className="w-full h-full relative bg-dark">
                       <img 
                          src={card.src} 
                          alt={card.alt} 
                          className="w-full h-full object-cover opacity-90 transition-opacity group-hover:opacity-80" 
                       />
                       {/* Play Button Overlay */}
                       <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-12 h-12 rounded-full bg-[#C16A34] text-white flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                             <Play size={20} fill="currentColor" className="ml-1" />
                          </div>
                       </div>
                       {/* Text Overlay */}
                       <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-4 pt-10">
                          <div className="font-bold text-white text-sm">{card.alt}</div>
                          <div className="text-white/80 text-xs">BelovedSong</div>
                       </div>
                    </div>
                  )}
               </div>
             ))}
          </div>

          {/* Mobile Pagination Dots */}
          <div className="md:hidden flex justify-center gap-2 mt-4">
            {testimonialCards.map((_, idx) => (
              <div 
                key={idx} 
                className={`w-2 h-2 rounded-full transition-colors ${idx === currentCardIndex ? 'bg-primary' : 'bg-border'}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* What You'll Receive Section */}
      <section className="bg-white py-20 px-6 md:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="font-serif text-3xl md:text-5xl font-semibold text-dark mb-4">
              What You'll Receive
            </h2>
            <p className="font-sans text-lg text-accent">
              Your personalized song includes:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                icon: <Mic className="w-10 h-10 text-white" />,
                title: "Studio-Quality Production",
                desc: "Professionally recorded with high-quality vocals. Your song sounds like it belongs on the radio, ready to share"
              },
              {
                icon: <FileText className="w-10 h-10 text-white" />,
                title: "Personalized Lyrics",
                desc: "Every word is crafted from your story - names, memories, inside jokes, and heartfelt messages woven into beautiful verses."
              },
              {
                icon: <Clock className="w-10 h-10 text-white" />,
                title: "Fast 5-Day Delivery",
                desc: "Receive your custom song in just 5 days. Need it sooner? Rush delivery available for special occasions."
              }
            ].map((card, idx) => (
              <div key={idx} className="flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-6 shadow-md">
                  {card.icon}
                </div>
                <h3 className="font-serif text-2xl font-semibold text-dark mb-4 mt-2">
                  {card.title}
                </h3>
                <p className="font-sans text-[15px] leading-relaxed text-medium max-w-[280px]">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-14">
            <button 
              onClick={() => navigate('create')}
              className="bg-primary hover:bg-primary-dark text-white px-10 py-4 rounded-lg text-lg font-semibold shadow-md hover:-translate-y-0.5 transition-all"
            >
              Create My Custom Song
            </button>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-secondary py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-3xl md:text-5xl text-dark text-center mb-12">
            Frequently Asked Questions
          </h2>
          
          <div className="space-y-4">
            {[
              { q: "What makes these songs special?", a: "Each BelovedSong is composed using your life’s story. It is a one-of-a-kind gift rooted in personal memories, prayer, and genuine care." },
              { q: "How long does it take to receive the song?", a: "Our completed song is delivered within 5 days. However, if you need your song faster, we offer a Priority Grace upgrade that delivers your finished song in just 24 hours for an extra fee of $99." },
              { q: "Can I get my song faster in 24 hours?", a: "Yes. While our standard delivery is 5 days, you can choose 24-hour priority delivery for a $99 upgrade fee. This ensures your song is finished, polished, and in your inbox within one day of your order." },
              { q: "What themes or occasions can I write about?", a: "Anything that celebrates God’s grace and your loved ones: birthdays, anniversaries, weddings, seasons of grief, encouragement, or specific prayers for healing. If it’s a story worth telling, it’s a story worth singing" },
              { q: "How does the creation process work?", a: "Every song is produced to the same professional standard as the music you hear on the radio. Our team pours their heart into every lyric, ensuring your story is captured with genuine emotion. We use world-class studio technology including modern AI assisted music production tools to refine the melody and production several times until it's perfect. Before reaching your inbox, each track passes through three separate stages — lyric writing, production, and quality control, to ensure it meets our high standards. We are so confident you'll love the final version that we offer a full refund if you aren't satisfied." },
              { q: "Can I share this at my church?", a: "Yes! Your song is yours to share. We encourage you to play it at church gatherings, weddings, or private events." },
              { q: "How will I receive the finished song?", a: "You will receive a secure, private link via email. From there, you can play it on any device and share it instantly with your loved ones." }
            ].map((item, idx) => (
              <div key={idx} className="bg-white rounded-lg p-6 md:p-8 shadow-sm cursor-pointer transition-all" onClick={() => toggleFaq(idx)}>
                <div className="flex justify-between items-center">
                  <h3 className="font-sans text-lg font-semibold text-dark">{item.q}</h3>
                  <div className="text-primary transition-transform duration-300">
                    {faqOpen === idx ? <Minus size={24} /> : <Plus size={24} />}
                  </div>
                </div>
                <div className={`overflow-hidden transition-all duration-300 ${faqOpen === idx ? 'max-h-96 mt-4 pt-4 border-t border-border' : 'max-h-0'}`}>
                  <p className="text-medium leading-relaxed">{item.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-secondary pt-16 pb-10 px-8 text-center">
        <div className="font-serif text-3xl text-secondary mb-4">BelovedSong</div>
        <p className="text-primary text-base max-w-lg mx-auto mb-8">
          Creating custom songs to celebrate life's most meaningful moments
        </p>
        <a href="mailto:michael.belovedsong@gmail.com" className="text-secondary hover:text-primary transition-colors hover:underline mb-8 inline-block">
          michael.belovedsong@gmail.com
        </a>
        <div className="flex justify-center gap-4 text-sm text-[#A5A8A5] mb-8">
          <span className="cursor-pointer hover:text-white">Terms of Service</span>
          <span>•</span>
          <span className="cursor-pointer hover:text-white">Privacy Policy</span>
          <span>•</span>
          <span className="cursor-pointer hover:text-white">Refund Policy</span>
        </div>
        <div className="border-t border-primary/20 pt-8 mt-8 text-xs text-accent">
          © 2024 BelovedSong. All rights reserved.
        </div>
      </footer>
    </div>
  );
};
