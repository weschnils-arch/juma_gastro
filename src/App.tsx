import { useState, useEffect } from 'react';

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set());

  const heroSlides = [
    "/images/gastro_Bild_01.webp",
    "/images/gastro_Bild_02.webp",
    "/images/gastro_Bild_03.webp",
    "/images/gastro_Bild_04.webp",
    "/images/gastro_Bild_05.webp"
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Slideshow Timer - Auto-rotate every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  // Intersection Observer für Leistungen-Cards - Streifen auf Mobile beim Scrollen ausfahren
  useEffect(() => {
    const cards = document.querySelectorAll('[data-leistung-card]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = parseInt(entry.target.getAttribute('data-card-index') || '0');
          if (entry.isIntersecting) {
            setVisibleCards((prev) => new Set([...prev, index]));
          }
        });
      },
      { threshold: 0.3 }
    );

    cards.forEach((card) => observer.observe(card));
    return () => {
      cards.forEach((card) => observer.unobserve(card));
    };
  }, []);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const navLinks = [
    { name: 'Ambiente', href: '#ambiente' },
    { name: 'Lösungen', href: '#loesungen' },
    { name: 'Leistungen', href: '#leistungen' },
    { name: 'Projekte', href: '#projekte' },
    { name: 'Über JUMA', href: '#ueber-juma' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <div className="min-h-screen bg-[#FFFFF0] text-[#003324] font-manrope selection:bg-[#FFDD80] selection:text-[#003324] overflow-x-hidden">

      {/* 1. Header / Navigation */}
      <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-[#FFFFF0]/90 backdrop-blur-xl py-4 shadow-lg' : 'bg-transparent py-8'}`}>
        <div className="container mx-auto px-4 md:px-6 lg:px-10 flex justify-between items-center">
          {/* Text Logo - aligned with hero text: matching hero section padding structure */}
          <div className="flex items-center relative z-[60] lg:pl-8 xl:pl-16">
            <div className="h-8 md:h-10">
              <img src="/assets/brand/Wordmark.webp" alt="JUMA" className="h-full object-contain" style={{ filter: 'brightness(0)' }} />
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden xl:flex items-center gap-6 text-[11.5px] tracking-[0.2em] uppercase font-light opacity-80 text-[#003324]">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="hover:font-bold hover:text-[#A87B00] transition-all duration-300 whitespace-nowrap">{link.name}</a>
            ))}
            <a href="#kontakt" className="bg-[#A87B00] text-white px-6 py-2 rounded-full font-bold hover:bg-[#003324] transition-all shadow-md ml-2">Kontakt</a>
          </nav>

          {/* Animated Burger Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="xl:hidden relative z-[60] w-10 h-10 flex flex-col justify-center items-center space-y-1.5 focus:outline-none"
            aria-label="Toggle Menu"
          >
            <span className={`w-8 h-0.5 bg-[#003324] transition-all duration-300 transform ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`w-8 h-0.5 bg-[#003324] transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
            <span className={`w-8 h-0.5 bg-[#003324] transition-all duration-300 transform ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <div className={`fixed inset-0 bg-[#FFFFF0] z-50 flex flex-col items-center justify-center transition-all duration-500 ease-in-out ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none translate-y-[-20px]'}`}>
          <nav className="flex flex-col items-center space-y-8 text-lg md:text-2xl tracking-[0.2em] uppercase font-light text-[#003324]">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={toggleMobileMenu}
                className="hover:font-bold hover:text-[#A87B00] transition-all duration-300"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#kontakt"
              onClick={toggleMobileMenu}
              className="bg-[#A87B00] text-white px-10 py-4 rounded-full font-bold shadow-xl"
            >
              Kontakt
            </a>
          </nav>
        </div>
      </header>

      {/* 2. Hero Section with Split Layout: Text Left, Slideshow Right */}
      <section className="relative min-h-[85vh] flex items-center p-4 md:p-6 lg:p-10 mt-20 md:mt-24">
        <div className="container mx-auto w-full">
          <div className="grid lg:grid-cols-[52%_48%] gap-8 lg:gap-12 items-center">

            {/* Left Side: Hero Text & CTA (52%) */}
            <div className="space-y-8 md:space-y-10 lg:pl-8 xl:pl-16">
              {/* H1 - Main Headline */}
              <h1 className="font-poiret text-4xl sm:text-5xl md:text-6xl lg:text-[64px] leading-[1.2] tracking-tight">
                <span className="text-[#003324]">Ambiente beginnt</span>
                <br />
                <span className="text-[#A87B00] text-5xl sm:text-6xl md:text-7xl lg:text-[72px]">mit Licht</span>
              </h1>

              {/* Subheadline */}
              <p className="text-base sm:text-lg md:text-xl lg:text-[22px] text-[#2C2C2C] leading-[1.7] font-light max-w-[500px]">
                Maßgeschneiderte Lichtkonzepte für Hotellerie und Gastronomie. Von der ersten Idee bis zur präzisen Umsetzung – aus einer Hand.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-5 pt-4 md:pt-6">
                <a
                  href="#kontakt"
                  className="bg-[#003324] text-white px-8 md:px-10 py-3 md:py-4 rounded-full font-antonio uppercase tracking-[0.2em] text-sm md:text-base font-bold hover:bg-[#003324]/90 hover:scale-[1.02] transition-all duration-300 shadow-lg cursor-pointer"
                >
                  PROJEKT ANFRAGEN
                </a>
                <a
                  href="#leistungen"
                  className="border-2 border-[#003324] text-[#003324] px-8 md:px-10 py-3 md:py-4 rounded-full font-antonio uppercase tracking-[0.2em] text-sm md:text-base font-bold hover:bg-[#003324]/10 transition-all duration-300 cursor-pointer"
                >
                  MEHR ERFAHREN
                </a>
              </div>
            </div>

            {/* Right Side: Vertical Slideshow (48%) */}
            <div className="relative h-[500px] md:h-[600px] lg:h-[700px] xl:h-[750px] rounded-2xl md:rounded-3xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.1)]">
              {/* Slideshow Images */}
              {heroSlides.map((slide, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
                >
                  <img
                    src={slide}
                    alt={`JUMA Slide ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}

              {/* Slider Indicators - Dots */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
                {heroSlides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentSlide
                      ? 'bg-[#A87B00] w-8'
                      : 'bg-white/50 hover:bg-white/80'
                      }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* JUMA Divider - Zwischen Hero und 2. Sektion */}
      <div className="py-12 md:py-16 bg-[#FFFFF0]">
        <div className="container mx-auto px-6">
          <img
            src="/images/divider_sections.webp"
            alt="JUMA Divider"
            className="w-full h-auto max-h-8 md:max-h-10 object-contain"
          />
        </div>
      </div>

      {/* 3. Unsere Lösungen für Ihre Gastlichkeit */}
      <section id="ambiente" className="py-24 md:py-32 lg:py-40 bg-[#FFFFF0]">
        <div className="container mx-auto px-4 md:px-6 lg:px-10">
          <div className="mb-16 md:mb-24 lg:pl-8 xl:pl-16">
            <div className="inline-block bg-[#FFDD80]/20 px-6 py-2 rounded-full border border-[#FFDD80]/40 text-[#A87B00] text-[10px] tracking-[0.3em] uppercase font-bold mb-8">
              Lichtlösungen für anspruchsvolle Gastlichkeit.
            </div>
            <h2 className="font-poiret text-4xl sm:text-5xl md:text-7xl lg:text-8xl leading-tight tracking-tighter text-[#003324] mb-10">
              Exzellentes Ambiente <br />
              <span className="text-[#A87B00] italic">entsteht nicht nebenbei.</span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-[#003324]/80 leading-relaxed font-light max-w-3xl">
              Anspruchsvolle Beleuchtung verwandelt Räume in Erlebnisse. Als Partner im Hospitality-Bereich gestalten wir Licht und Leuchten so, dass Architektur, Atmosphäre und Inszenierung perfekt zusammenfinden – von der ersten Skizze bis zur finalen Montage.
            </p>
          </div>

          {/* Feature Cards with Icons */}
          <div className="grid md:grid-cols-3 gap-8 lg:gap-10 mb-12 md:mb-16 lg:pl-8 xl:pl-16">
            {[
              {
                number: "01",
                title: "Präzise Planung und Koordination",
                text: "Durchdachte Lichtkonzepte berücksichtigen jedes Detail frühzeitig, damit Gestaltung und Technik eine Einheit bilden.",
                icon: "✨"
              },
              {
                number: "02",
                title: "Maßgeschneidertes Design",
                text: "Maßgefertigte Leuchten entstehen aus einem klaren gestalterischen Anspruch – Proportion, Materialität und Lichtwirkung perfekt definiert.",
                icon: "✓"
              },
              {
                number: "03",
                title: "Umsetzung mit Verantwortung",
                text: "Die Qualität eines Konzepts beweist sich in seiner Realisierung – präzise Installation, sorgfältige Wartung und professionelle Reinigung.",
                icon: "🤝"
              }
            ].map((feature, i) => (
              <div key={i} className="bg-white/50 backdrop-blur-xl border border-white/60 p-8 sm:p-10 lg:p-12 rounded-[2.5rem] md:rounded-[3rem] shadow-xl hover:translate-y-[-10px] transition-all duration-500 flex flex-col items-center text-center group">
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#003324] rounded-full flex items-center justify-center text-white text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 shadow-lg group-hover:scale-110 transition-transform">
                  {feature.number}
                </div>
                <h3 className="text-xl sm:text-2xl font-antonio uppercase tracking-wider mb-4 sm:mb-6 text-[#003324]">{feature.title}</h3>
                <p className="text-sm sm:text-base text-[#003324]/70 leading-relaxed">{feature.text}</p>
              </div>
            ))}
          </div>

          {/* Secondary CTA */}
          <div className="text-center">
            <a
              href="#projekte"
              className="inline-flex items-center space-x-4 bg-[#003324] text-white px-8 md:px-10 py-3 md:py-4 rounded-full font-antonio uppercase tracking-[0.2em] text-sm md:text-base font-bold hover:bg-[#003324]/90 hover:scale-[1.02] transition-all duration-300 shadow-lg group"
            >
              <span>Unsere Projekte entdecken</span>
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-all">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* 4. Lösungen - Für jede Phase den richtigen Partner */}
      <section id="loesungen" className="relative py-24 md:py-40 text-white overflow-hidden bg-[#003324]">
        {/* Content */}
        <div className="container mx-auto px-6 md:px-10 relative z-[2]">
          <div className="mb-16 md:mb-24 text-center">
            <h2 className="font-poiret text-4xl sm:text-5xl md:text-7xl lg:text-8xl leading-tight tracking-tighter text-white mb-8">
              Für jede Phase <br />
              <span className="text-[#FFDD80] italic">den richtigen Partner</span>
            </h2>
          </div>

          {/* 6 Solution Cards with Images */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-16">
            {[
              { title: "Planung", img: "/images/gastro_Bild_09.webp" },
              { title: "Design", img: "/images/gastro_Bild_10.webp" },
              { title: "Produktion", img: "/images/gastro_Bild_11.webp" },
              { title: "Koordination", img: "/images/gastro_Bild_12.webp" },
              { title: "Montage", img: "/images/gastro_Bild_13.webp" },
              { title: "Service", img: "/images/gastro_Bild_14.webp" }
            ].map((item, i) => (
              <div key={i} className="group relative rounded-[2.5rem] overflow-hidden aspect-[4/3] shadow-2xl cursor-pointer">
                <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                  <h4 className="text-xl sm:text-2xl font-antonio uppercase tracking-wider text-white">{item.title}</h4>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center">
            <a
              href="#leistungen"
              className="inline-block bg-[#FFDD80] text-[#003324] px-10 md:px-14 py-4 md:py-5 rounded-full font-antonio uppercase tracking-[0.2em] text-sm md:text-base font-bold hover:bg-[#A87B00] hover:text-white hover:scale-[1.02] transition-all duration-300 shadow-xl"
            >
              Unsere Leistungen entdecken
            </a>
          </div>
        </div>
      </section>

      {/* 5. LEISTUNGEN */}
      <section id="leistungen" className="py-24 md:py-40 bg-[#003324] text-white overflow-hidden relative">
        {/* Schräger Divider oben in Grün */}
        <div className="absolute top-0 left-0 w-full h-24 md:h-32 z-0">
          <div
            className="w-full h-full bg-[#003324]"
            style={{
              clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 80%)'
            }}
          ></div>
        </div>

        <div className="container mx-auto px-6 md:px-10 relative z-10">
          <div className="mb-16 md:mb-24 grid lg:grid-cols-[1fr_auto] gap-8 items-start">
            <div>
              <h2 className="font-poiret text-4xl sm:text-5xl md:text-8xl tracking-tighter leading-none text-left mb-6 md:mb-8">
                Beleuchtung ganzheitlich gedacht. <br />
                <span className="text-[#FFDD80] italic">Präzise realisiert.</span>
              </h2>
              <p className="max-w-md text-white/60 text-base sm:text-lg font-light border-l border-[#FFDD80]/40 pl-8">
                Wir verbinden gestalterische Vision, technische Expertise und handwerkliche Präzision zu einem stimmigen Gesamterlebnis.
              </p>
            </div>
            <div className="hidden lg:block w-64 xl:w-80 rounded-2xl overflow-hidden shadow-xl">
              <img src="/images/gastro_Bild_15.webp" alt="JUMA Leistungen" className="w-full h-full object-cover" />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[
              {
                title: "Beratung & Planung",
                text: "Durchdachte Lichtkonzepte berücksichtigen jedes Detail frühzeitig, damit Gestaltung und Technik eine Einheit bilden.",
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="12" y1="20" x2="12" y2="10"></line>
                    <line x1="18" y1="20" x2="18" y2="4"></line>
                    <line x1="6" y1="20" x2="6" y2="16"></line>
                  </svg>
                )
              },
              {
                title: "Design & Produktion",
                text: "Maßgefertigte Leuchten entstehen aus einem klaren gestalterischen Anspruch. Proportion, Materialität und Lichtwirkung werden so definiert, dass ein unverwechselbares Statement entsteht.",
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
                    <path d="M2 17l10 5 10-5"></path>
                    <path d="M2 12l10 5 10-5"></path>
                  </svg>
                )
              },
              {
                title: "Projektmanagement",
                text: "Komplexe Projekte erfordern klare Abstimmung. Wir koordinieren Schnittstellen zwischen Architektur, Fachplanern und Gewerken – zuverlässig und lösungsorientiert.",
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="12" y1="6" x2="12" y2="12"></line>
                    <line x1="16" y1="10" x2="12" y2="12"></line>
                  </svg>
                )
              },
              {
                title: "Montage & Service",
                text: "Die Qualität eines Konzepts beweist sich in seiner Realisierung. Wir gewährleisten eine präzise Installation, sorgfältige Wartung und professionelle Reinigung.",
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
                  </svg>
                )
              }
            ].map((l, i) => (
              <div
                key={i}
                data-leistung-card
                data-card-index={i}
                className="group border border-white/10 p-8 md:p-10 hover:bg-white/5 transition-all duration-500 rounded-[2.5rem] flex flex-col h-full"
              >
                <div className={`h-1 bg-[#FFDD80] transition-all duration-700 mb-8 shrink-0 ${visibleCards.has(i) ? 'w-16 md:w-0 md:group-hover:w-16' : 'w-0 md:group-hover:w-16'
                  }`}></div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="text-[#FFDD80] group-hover:scale-110 transition-transform duration-300">
                    {l.icon}
                  </div>
                  <h4 className="text-base sm:text-lg md:text-xl font-antonio uppercase tracking-wider group-hover:text-[#FFDD80] transition-colors leading-tight break-words flex items-center">
                    {l.title}
                  </h4>
                </div>
                <p className="text-sm md:text-base text-white/60 leading-relaxed font-light mt-auto">
                  {l.text}
                </p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-16 md:mt-24 text-center">
            <a
              href="#kontakt"
              className="inline-block bg-[#FFDD80] text-[#003324] px-10 md:px-14 py-4 md:py-5 rounded-full font-antonio uppercase tracking-[0.2em] text-sm md:text-base font-bold hover:bg-[#A87B00] hover:text-white hover:scale-[1.02] transition-all duration-300 shadow-xl"
            >
              MIT UNS REALISIEREN
            </a>
          </div>
        </div>
      </section>

      {/* 6. PROJEKTE */}
      <section id="projekte" className="py-24 md:py-40 bg-[#FFFFF0]">
        <div className="container mx-auto px-6 md:px-10">
          <div className="mb-24 md:mb-32">
            <h2 className="font-poiret text-4xl sm:text-5xl md:text-8xl tracking-tighter text-[#003324]">
              Verlässlichkeit, <br />
              <span className="text-[#A87B00] italic">die sichtbar wird.</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {[
              { name: "Palais Esterhazy", desc: "Vienna", img: "/images/gastro_Bild_16.webp" },
              { name: "Ritz Carlton", desc: "Amman", img: "/images/gastro_Bild_17.webp" },
              { name: "Grand Hotel", desc: "Bukarest", img: "/images/gastro_Bild_18.webp" },
              { name: "ORF Studio", desc: "Vienna", img: "/images/gastro_Bild_19.webp" },
              { name: "Palace Hotel", desc: "Abu Dhabi", img: "/images/gastro_Bild_20.webp" },
              { name: "Ritz Carlton", desc: "Doha", img: "/images/gastro_Bild_21.webp" }
            ].map((p, i) => (
              <div key={i} className="group relative rounded-[2.5rem] md:rounded-[3rem] overflow-hidden aspect-[3/4] shadow-2xl">
                <img src={p.img} alt={p.name} className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
                <div className="absolute inset-0 p-8 sm:p-10 lg:p-12 flex flex-col justify-end text-white translate-y-6 group-hover:translate-y-0 transition-transform duration-700">
                  <h4 className="text-2xl sm:text-3xl font-antonio uppercase mb-2">{p.name}</h4>
                  <p className="text-sm sm:text-base text-white/70 font-light leading-relaxed">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-16 md:mt-24 text-center">
            <a
              href="#kontakt"
              className="inline-block bg-[#003324] text-white px-10 md:px-14 py-4 md:py-5 rounded-full font-antonio uppercase tracking-[0.2em] text-sm md:text-base font-bold hover:bg-[#A87B00] hover:scale-[1.02] transition-all duration-300 shadow-xl"
            >
              PROJEKT STARTEN
            </a>
          </div>
        </div>
      </section>

      {/* JUMA Divider - Zwischen Referenzen und Prozess */}
      <div className="py-12 md:py-16 bg-[#FFFFF0]">
        <div className="container mx-auto px-6">
          <img
            src="/images/divider_sections.webp"
            alt="JUMA Divider"
            className="w-full h-auto max-h-8 md:max-h-10 object-contain"
          />
        </div>
      </div>

      {/* 7. PROJEKTE SEITE 2 - Von der Vision zur Realität */}
      <section id="gestaltung" className="py-24 md:py-40 bg-[#FFFFF0]">
        <div className="container mx-auto px-4 md:px-6 lg:px-10 max-w-7xl">
          {/* Headline and Image Section */}
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-12 items-start mb-16 md:mb-24 lg:pl-8 xl:pl-16">
            {/* Left Side: Headline & Text */}
            <div className="space-y-8 md:space-y-10">
              <h2 className="font-poiret text-4xl sm:text-5xl md:text-7xl lg:text-8xl tracking-tighter text-[#003324]">
                Gestaltung in <span className="text-[#A87B00] italic">realisierten Projekten.</span>
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-[#003324]/80 leading-relaxed font-light max-w-xl">
                Licht, Form, Material und Position entfalten ihre Wirkung erst im gebauten Raum. Unsere Projekte zeigen, wie aus konzeptioneller Präzision atmosphärische Realität wird.
              </p>
            </div>

            {/* Right Side: Image */}
            <div className="relative w-full aspect-video rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl flex items-center">
              <img
                src="/images/gastro_Bild_22.webp"
                alt="JUMA Gestaltung"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* All Four Cards Below */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 lg:pl-8 xl:pl-16">
            {[
              {
                title: "Licht",
                text: "Licht definiert die Atmosphäre eines Raumes durch fein abgestimmte Farbe, Intensität und Temperatur. Es modelliert Tiefe, schafft Stimmung und lenkt die Wahrnehmung auf das Wesentliche.",
                icon: (
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 18h6" />
                    <path d="M10 22h4" />
                    <path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z" />
                  </svg>
                )
              },
              {
                title: "Form",
                text: "Die Form einer Leuchte entsteht aus dem Zusammenspiel von Geometrie, Proportion und visuellem Gewicht. Sie verankert das Objekt im Raum und setzt ein architektonisches Zeichen.",
                icon: (
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2L2 7l10 5 10-5-10-5z" />
                    <path d="M2 17l10 5 10-5" />
                    <path d="M2 12l10 5 10-5" />
                  </svg>
                )
              },
              {
                title: "Material",
                text: "Materialität prägt Charakter und Lichtwirkung zugleich – von der Beschaffenheit der Oberfläche bis zur Transparenz des Behangs. Sie bestimmt, wie Licht gebrochen, reflektiert und erlebt wird.",
                icon: (
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                    <path d="M3 9h18" />
                    <path d="M9 21V9" />
                  </svg>
                )
              },
              {
                title: "Position",
                text: "Ob ruhig verankert oder dynamisch inszeniert: Durch präzise Positionierung verschmilzt die gestalterische Intention mit der Architektur und schafft Atmosphäre.",
                icon: (
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="10" r="3" />
                    <path d="M12 21.7C17.3 17 20 13 20 10a8 8 0 1 0-16 0c0 3 2.7 7 8 11.7z" />
                  </svg>
                )
              }
            ].map((process, i) => (
              <div key={i} className="bg-white/50 backdrop-blur-xl border border-white/60 p-8 md:p-10 rounded-[2.5rem] md:rounded-[3rem] shadow-xl hover:translate-y-[-10px] transition-all duration-500 flex flex-col">
                <div className="w-16 h-16 bg-[#003324] rounded-full flex items-center justify-center text-white mb-6 shadow-lg group-hover:scale-110 transition-transform">
                  <div className="text-white">
                    {process.icon}
                  </div>
                </div>
                <h3 className="text-xl font-antonio uppercase tracking-wider mb-4 text-[#003324]">{process.title}</h3>
                <p className="text-sm md:text-base text-[#003324]/70 leading-relaxed">{process.text}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-16 md:mt-24 text-center">
            <a
              href="#kontakt"
              className="inline-block bg-[#003324] text-white px-10 md:px-14 py-4 md:py-5 rounded-full font-antonio uppercase tracking-[0.2em] text-sm md:text-base font-bold hover:bg-[#003324]/90 hover:scale-[1.02] transition-all duration-300 shadow-xl"
            >
              KOSTENLOS BERATEN LASSEN
            </a>
          </div>
        </div>
      </section>

      {/* 8. ÜBER JUMA */}
      <section id="ueber-juma" className="py-24 md:py-40 bg-[#F5F2ED] overflow-hidden">
        <div className="container mx-auto px-6 md:px-10">
          <div className="grid lg:grid-cols-[40%_60%] gap-16 lg:gap-24 items-center">
            <div className="space-y-10">
              <h2 className="font-poiret text-5xl sm:text-6xl md:text-[8rem] tracking-tighter leading-[0.85] text-[#003324]">
                Design <br />
                aus Wien. <br />
                <span className="text-[#A87B00] italic">Seit 1967.</span>
              </h2>
              <p className="text-lg sm:text-xl text-[#003324]/80 leading-relaxed font-light max-w-lg">
                JUMA-Leuchten ist ein Wiener Familienunternehmen, das die Kunst der Beleuchtung seit drei Generationen weiterentwickelt. Was mit einer handgefertigten Leuchte und Pioniergeist begann, ist heute ein international tätiges Studio für maßgefertigte Lichtlösungen.
              </p>
              <p className="text-lg sm:text-xl text-[#003324]/80 leading-relaxed font-light max-w-lg">
                Inspiriert von der zeitlosen Ästhetik klassischer Kristallluster und getragen von architektonischer Neugier entstehen individuelle Leuchten und Lichtkonzepte – mit Liebe zum Detail, technischer Raffinesse und einem klaren Anspruch an Qualität.
              </p>
              <div className="pt-6">
                <a
                  href="#kontakt"
                  className="inline-block bg-[#003324] text-white px-8 md:px-10 py-3 md:py-4 rounded-full font-antonio uppercase tracking-[0.2em] text-sm md:text-base font-bold hover:bg-[#A87B00] hover:scale-[1.02] transition-all duration-300 shadow-lg"
                >
                  LERNEN SIE UNS KENNEN
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:gap-6 relative">
              <div className="flex flex-col">
                <div className="rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden shadow-2xl translate-y-8 sm:translate-y-12 animate-float-slow">
                  <img src="/images/gastro_Bild_23.webp" alt="JUMA Geschichte" className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden shadow-2xl animate-float-slower">
                <img
                  src="/images/gastro_Bild_24.webp"
                  alt="JUMA Tradition"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FAQ */}
      <section id="faq" className="py-24 md:py-40 bg-[#FFFFF0]">
        <div className="container mx-auto px-6 md:px-10">
          <div className="max-w-4xl mx-auto">
            <div className="mb-16 md:mb-24 text-center">
              <h2 className="font-poiret text-4xl sm:text-5xl md:text-7xl lg:text-8xl tracking-tighter text-[#003324] mb-10">
                Häufig gestellte Fragen
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-[#003324]/80 leading-relaxed font-light">
                Antworten auf die wichtigsten Fragen zu unseren Leistungen und Ihrem Projekt.
              </p>
            </div>

            <div className="space-y-4">
              {[
                {
                  question: "Wie lange dauert die Fertigung einer individuellen Leuchte?",
                  answer: "Je nach Komplexität und Umfang Ihres Projekts beträgt die Produktionszeit in der Regel zwischen 6 - 12 Wochen nach Freigabe der finalen Entwürfe. Für dringende Projekte können wir auch Express-Lösungen anbieten."
                },
                {
                  question: "Welche Mindestbestellmenge gilt für Sonderanfertigungen?",
                  answer: "Es gibt keine Mindestbestellmenge. Unser Fokus liegt auf maßgeschneiderten Lösungen, unabhängig von der Stückzahl."
                },
                {
                  question: "Können Leuchten nach eigenen Entwürfen gefertigt werden?",
                  answer: "Wir prüfen individuelle Entwürfe sorgfältig auf technische Machbarkeit und verfeinern konstruktive Details bis zur optimalen Umsetzbarkeit. Realitätsnahe 3D-Modelle schaffen Klarheit für Präsentation, Abstimmung und Fertigung."
                },
                {
                  question: "Was kostet eine maßgeschneiderte Leuchte?",
                  answer: "Die Kosten variieren je nach Größe, Komplexität, Materialien und technischen Anforderungen. Da jede Leuchte ein Unikat ist, erstellen wir Ihnen gerne ein individuelles Angebot basierend auf Ihren spezifischen Anforderungen. Kontaktieren Sie uns für eine unverbindliche Erstberatung."
                },
                {
                  question: "Können bestehende Leuchten restauriert oder modernisiert werden?",
                  answer: "Ja, wir bieten sowohl fachgerechte Restauration als auch LED-Modernisierung bestehender Leuchten an. Wir analysieren den Zustand und erstellen ein individuelles Konzept für notwendige Instandsetzungs- oder Modernisierungsmaßnahmen."
                },
                {
                  question: "Wie funktioniert die Montage und Installation?",
                  answer: "Die komplette Projektabwicklung inklusive fachgerechter Montage wird von unserem Team international koordiniert. Wir stellen sicher, dass jede Leuchte perfekt in Ihr Ambiente integriert wird."
                },
                {
                  question: "Wie funktioniert die Zusammenarbeit bei internationalen Projekten?",
                  answer: "Wir verfügen über langjährige Erfahrung in internationalen Projekten und komplexen Projektstrukturen. Mithilfe verlässlicher Partner und modernster Planungssoftware koordinieren wir Kommunikation und Abläufe zentral – effizient, transparent und für alle Beteiligten nachvollziehbar. Auf Wunsch übernimmt ein erfahrenes Montageteam vor Ort die fachgerechte Installation und sorgt für eine präzise Umsetzung bis ins Detail."
                }
              ].map((faq, index) => (
                <div
                  key={index}
                  className="bg-white/50 backdrop-blur-xl border border-white/60 rounded-2xl md:rounded-3xl overflow-hidden shadow-lg transition-all duration-300"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full p-6 md:p-8 text-left flex justify-between items-center hover:bg-white/30 transition-colors"
                  >
                    <h3 className="text-lg md:text-xl font-antonio uppercase tracking-wider text-[#003324] pr-8">
                      {faq.question}
                    </h3>
                    <div className={`flex-shrink-0 w-8 h-8 rounded-full bg-[#A87B00] flex items-center justify-center transition-transform duration-300 ${openFaqIndex === index ? 'rotate-180' : ''}`}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </div>
                  </button>
                  <div className={`overflow-hidden transition-all duration-500 ${openFaqIndex === index ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
                    <div className="p-6 md:p-8 pt-0 text-[#003324]/70 leading-relaxed font-light">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-16 md:mt-24 text-center">
              <a
                href="#kontakt"
                className="inline-block bg-[#A87B00] text-white px-10 md:px-14 py-4 md:py-5 rounded-full font-antonio uppercase tracking-[0.2em] text-sm md:text-base font-bold hover:bg-[#003324] hover:scale-[1.02] transition-all duration-300 shadow-xl"
              >
                NOCH FRAGEN?
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* JUMA Divider - Zwischen FAQ und Kontakt */}
      <div className="py-12 md:py-16 bg-[#FFFFF0]">
        <div className="container mx-auto px-6">
          <img
            src="/images/divider_sections.webp"
            alt="JUMA Divider"
            className="w-full h-auto max-h-8 md:max-h-10 object-contain"
          />
        </div>
      </div>

      {/* 10. KONTAKT */}
      <section id="kontakt" className="py-24 md:py-40 bg-[#FFFFF0]">
        <div className="container mx-auto px-6 md:px-10">
          <div className="max-w-6xl mx-auto bg-[#003324] rounded-[3rem] md:rounded-[6rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
            {/* Left Side: Text and Image */}
            <div className="lg:w-1/2 p-10 sm:p-12 md:p-20 text-white flex flex-col justify-center">
              <h2 className="font-poiret text-4xl sm:text-5xl md:text-7xl tracking-tighter mb-8 text-white">
                Lassen Sie uns <br />
                <span className="text-[#FFDD80] italic">sprechen.</span>
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-white/60 font-light mb-12">
                Wir freuen uns darauf, Ihr Projekt zum Leuchten zu bringen.
              </p>

              {/* Photo below headline */}
              <div className="rounded-2xl md:rounded-3xl overflow-hidden shadow-xl">
                <img
                  src="/images/gastro_Bild_25.webp"
                  alt="JUMA Kontakt"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>

            {/* Right Side: Contact Form */}
            <div className="lg:w-1/2 bg-transparent p-10 sm:p-12 md:p-20 flex flex-col justify-end">
              <form className="space-y-6 sm:space-y-8">
                <div>
                  <label className="block text-white/80 text-xs uppercase tracking-wider mb-2 font-antonio">Firma</label>
                  <input
                    type="text"
                    name="firma"
                    placeholder="Ihre Firma"
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 outline-none focus:border-[#FFDD80] focus:bg-white/20 text-white placeholder:text-white/30 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-white/80 text-xs uppercase tracking-wider mb-2 font-antonio">Ansprechpartner</label>
                  <input
                    type="text"
                    name="ansprechpartner"
                    placeholder="Ihr Name"
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 outline-none focus:border-[#FFDD80] focus:bg-white/20 text-white placeholder:text-white/30 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-white/80 text-xs uppercase tracking-wider mb-2 font-antonio">E-Mail</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="ihre.email@beispiel.de"
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 outline-none focus:border-[#FFDD80] focus:bg-white/20 text-white placeholder:text-white/30 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-white/80 text-xs uppercase tracking-wider mb-2 font-antonio">Telefon</label>
                  <input
                    type="tel"
                    name="telefon"
                    placeholder="+43 123 456 789"
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 outline-none focus:border-[#FFDD80] focus:bg-white/20 text-white placeholder:text-white/30 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-white/80 text-xs uppercase tracking-wider mb-2 font-antonio">
                    Projektbeschreibung <span className="text-white/50 normal-case">(optional)</span>
                  </label>
                  <textarea
                    name="projektbeschreibung"
                    rows={4}
                    placeholder="Beschreiben Sie Ihr Projekt..."
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 outline-none focus:border-[#FFDD80] focus:bg-white/20 text-white placeholder:text-white/30 transition-all resize-y"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#A87B00] text-white py-5 sm:py-6 rounded-full font-antonio uppercase tracking-[0.3em] text-lg sm:text-xl hover:bg-white hover:text-[#003324] transition-all shadow-lg"
                >
                  Anfrage senden
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Footer */}
      <footer className="py-16 bg-[#FFFFF0] border-t border-[#003324]/5">
        <div className="container mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            {/* Logo & Catch Phrase - Links */}
            <div className="flex flex-col items-center md:items-start gap-3">
              <div className="flex items-center space-x-4">
                <div className="flex items-center justify-center h-8 md:h-10">
                  <img src="/images/gastro_Bild_26.webp" alt="JUMA Logo" className="h-full object-contain opacity-40" />
                </div>
              </div>
              <div className="text-[10px] tracking-[0.3em] uppercase opacity-40 font-bold text-[#003324]">
                Leuchten und Licht seit 1967.
              </div>
            </div>

            {/* Impressum/Datenschutz - Mitte */}
            <div className="flex items-center">
              <div className="flex space-x-8 sm:space-x-12 text-[10px] tracking-[0.3em] uppercase opacity-40 font-bold text-[#003324]">
                <a href="#" className="hover:text-[#A87B00] transition-colors">Impressum</a>
                <a href="#" className="hover:text-[#A87B00] transition-colors">Datenschutz</a>
              </div>
            </div>

            {/* Website - Rechts */}
            <div className="flex items-center">
              <div className="text-[10px] tracking-[0.3em] uppercase opacity-40 font-bold text-[#003324]">
                <a href="https://www.juma-leuchten.at" target="_blank" rel="noopener noreferrer" className="hover:text-[#A87B00] transition-colors">www.juma-leuchten.at</a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Global Animations */}
      <style dangerouslySetInnerHTML={{
        __html: `
        html { scroll-behavior: smooth; }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(60px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-up {
          animation: slideUp 1.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}} />
    </div>
  );
}

export default App;
