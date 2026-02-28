import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { 
  Check, 
  ArrowRight, 
  ExternalLink, 
  Zap, 
  Clock, 
  Smartphone, 
  Globe, 
  MessageCircle,
  Palette,
  Rocket,
  ChevronRight,
  Star,
  Menu,
  X
} from 'lucide-react';
import logo from '@/assets/Logo.jpg';
import cvImg1 from '@/assets/CV/Dark Blue Simple Bordered Corporate Resume.jpg';
import cvImg2 from '@/assets/CV/Simple Professional CV Resume.jpg';
import cvImg3 from '@/assets/CV/Visal Resume.jpg';
import cvImg4 from '@/assets/CV/White Turqoise Creative Simple Medical Personnel Nurse Resume.jpg';
import './App.css';

function App() {
  const [isVisible, setIsVisible] = useState<Record<string, boolean>>({});
  const [portfolioView, setPortfolioView] = useState<'website' | 'cv'>('website');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    document.querySelectorAll('[data-animate]').forEach((el) => {
      observerRef.current?.observe(el);
    });

    return () => observerRef.current?.disconnect();
  }, []);

  const pricingPlans = [
    {
      name: 'Starter',
      price: '$25',
      description: 'Perfect for small businesses getting started',
      features: [
        '1-page website',
        'Mobile responsive',
        '3–4 sections',
        'Contact button integration',
        '3-day delivery',
      ],
      popular: true,
      cta: 'Get Started',
    },
    {
      name: 'Growth',
      price: '$60',
      description: 'Ideal for growing businesses',
      features: [
        'Custom modern UI',
        'SEO basic setup',
        'Speed optimization',
        'Hosting assistance',
        '7-day support',
      ],
      popular: false,
      cta: 'Choose Growth',
    },
    {
      name: 'Business',
      price: '$120',
      description: 'Complete solution for professionals',
      features: [
        'Premium UI/UX',
        'Advanced layout',
        'Lead capture form',
        'Copywriting help',
        '30-day support',
      ],
      popular: false,
      cta: 'Go Business',
    },
  ];

  const portfolioItems = [
    {
      title: 'Velvet & Bean Café',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop',
      category: 'Food & Beverage',
      link: 'https://foodandcafetemplete.netlify.app/',
    },
    {
      title: 'Luxury Beauty Salon',
      image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&h=600&fit=crop',
      category: 'Beauty & Wellness',
      link: 'https://salontemplete.netlify.app/',
    },
    {
      title: 'Perfume Website',
      image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800&h=600&fit=crop',
      category: 'Luxury & Lifestyle',
      link: 'https://perfumeshoptemplete.netlify.app/',
    },
    {
      title: 'Portfolio',
      image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=600&fit=crop',
      category: 'Portfolio & CV',
      link: 'https://visalportfolio.netlify.app/',
    },
  ];

  const cvItems = [
    {
      title: 'Professional CV',
      image: cvImg1,
      category: 'CV Design',
      link: '#contact',
    },
    {
      title: 'Modern Resume',
      image: cvImg2,
      category: 'CV Design',
      link: '#contact',
    },
    {
      title: 'Executive CV',
      image: cvImg3,
      category: 'CV Design',
      link: '#contact',
    },
    {
      title: 'Creative Resume',
      image: cvImg4,
      category: 'CV Design',
      link: '#contact',
    },
  ];

  const whyChooseUs = [
    {
      icon: Zap,
      title: 'Affordable Pricing',
      description: 'Professional websites starting from just $25. No hidden fees.',
    },
    {
      icon: Clock,
      title: 'Fast Delivery',
      description: 'Get your website live in as little as 3 days.',
    },
    {
      icon: Palette,
      title: 'Clean & Modern Design',
      description: 'Stunning, conversion-focused designs that impress.',
    },
    {
      icon: Smartphone,
      title: 'Built for Mobile',
      description: 'Every website looks perfect on any device.',
    },
    {
      icon: MessageCircle,
      title: 'Local Support',
      description: 'Based in Phnom Penh. Quick, friendly communication.',
    },
  ];

  return (
    <div className="min-h-screen bg-dark-900 text-white overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-dark-900/80 backdrop-blur-xl border-b border-white/5">
        <div className="section-container">
          <div className="flex items-center justify-between h-16">
            <a href="#" className="flex items-center shrink-0">
              <img src={logo} alt="Phnom Digital Lab" className="h-14 w-auto rounded-lg object-contain" />
            </a>
            
            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#services" className="text-sm text-gray-400 hover:text-white transition-colors">Services</a>
              <a href="#pricing" className="text-sm text-gray-400 hover:text-white transition-colors">Pricing</a>
              <a href="#portfolio" className="text-sm text-gray-400 hover:text-white transition-colors">Portfolio</a>
              <a href="#contact" className="btn-primary text-xs py-2 px-4">Get Started</a>
            </div>

            {/* Mobile burger button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden p-2 rounded-lg bg-dark-800 text-gray-400 hover:text-white hover:bg-dark-700 transition-colors"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Mobile menu - rendered via portal so it's above all content */}
        {mobileMenuOpen && createPortal(
          <>
            <div
              className="fixed inset-0 bg-transparent z-[9998] md:hidden"
              onClick={() => setMobileMenuOpen(false)}
              aria-hidden="true"
            />
            <div className="fixed top-0 right-0 bottom-0 w-full max-w-xs bg-dark-900 border-l border-white/10 z-[9999] md:hidden p-6 pt-20 animate-in slide-in-from-right duration-300">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="absolute top-6 right-6 p-2 text-gray-400 hover:text-white transition-colors"
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </button>
              <div className="flex flex-col gap-6">
                <a href="#services" onClick={() => setMobileMenuOpen(false)} className="text-base text-gray-400 hover:text-white transition-colors py-2">Services</a>
                <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="text-base text-gray-400 hover:text-white transition-colors py-2">Pricing</a>
                <a href="#portfolio" onClick={() => setMobileMenuOpen(false)} className="text-base text-gray-400 hover:text-white transition-colors py-2">Portfolio</a>
                <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="btn-primary text-sm py-3 px-6 w-fit">Get Started</a>
              </div>
            </div>
          </>,
          document.body
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
        {/* Background Glow */}
        <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
        
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(59, 130, 246, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.5) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
        
        <div className="section-container relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <div 
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full mb-8 animate-fade-in"
            >
              <Star className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary font-medium">Professional Web Design Agency</span>
            </div>
            
            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 animate-fade-in-up">
              Modern Websites That{' '}
              <span className="gradient-text">Grow Your Business</span>
            </h1>
            
            {/* Subheadline */}
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              Affordable, fast, and professionally designed landing pages starting from $25.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <a href="#pricing" className="btn-primary w-full sm:w-auto">
                View Pricing
                <ChevronRight className="w-4 h-4" />
              </a>
              <a href="#contact" className="btn-secondary w-full sm:w-auto">
                Get Started
              </a>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-16 pt-16 border-t border-white/10 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">50+</div>
                <div className="text-sm text-gray-500">Websites Built</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">100%</div>
                <div className="text-sm text-gray-500">Client Satisfaction</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">3 Days</div>
                <div className="text-sm text-gray-500">Fastest Delivery</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="section-padding relative">
        <div className="section-container">
          <div 
            id="services-content"
            data-animate
            className={`max-w-3xl mx-auto text-center transition-all duration-700 ${
              isVisible['services-content'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <span className="text-primary text-sm font-medium uppercase tracking-wider">What We Do</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6">
              Your Digital Presence,{' '}
              <span className="gradient-text">Elevated</span>
            </h2>
            <p className="text-lg text-gray-400 leading-relaxed">
              We help businesses and professionals stand out online with high-converting landing pages 
              and professional CV design. From concept to launch, we handle everything so you can 
              focus on what you do best.
            </p>
            
            {/* Service Cards */}
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              <div className="glass-card rounded-xl p-6 text-left hover:border-primary/30 transition-all duration-300 group">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Globe className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Landing Pages</h3>
                <p className="text-sm text-gray-400">High-converting pages designed to turn visitors into customers.</p>
              </div>
              
              <div className="glass-card rounded-xl p-6 text-left hover:border-primary/30 transition-all duration-300 group">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Palette className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">CV Design</h3>
                <p className="text-sm text-gray-400">Professional resumes that make you stand out from the crowd.</p>
              </div>
              
              <div className="glass-card rounded-xl p-6 text-left hover:border-primary/30 transition-all duration-300 group">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Rocket className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Portfolio</h3>
                <p className="text-sm text-gray-400">We build portfolio websites that showcase your work and attract clients.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="section-padding relative">
        <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-dark-800/50 to-dark-900 pointer-events-none" />
        
        <div className="section-container relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-primary text-sm font-medium uppercase tracking-wider">Pricing</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6">
              Simple, Transparent{' '}
              <span className="gradient-text">Pricing</span>
            </h2>
            <p className="text-gray-400">
              Choose the plan that fits your needs. All plans include professional design and mobile responsiveness.
            </p>
          </div>
          
          {/* Pricing Cards */}
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <div
                key={plan.name}
                id={`pricing-card-${index}`}
                data-animate
                className={`relative rounded-2xl transition-all duration-700 ${
                  isVisible[`pricing-card-${index}`] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                    <span className="px-4 py-1.5 bg-primary text-white text-xs font-semibold rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}
                
                {/* Card */}
                <div 
                  className={`h-full rounded-2xl p-6 lg:p-8 border transition-all duration-300 ${
                    plan.popular 
                      ? 'bg-dark-800 border-primary/50 shadow-glow' 
                      : 'bg-dark-800/50 border-white/10 hover:border-primary/30 hover:bg-dark-800'
                  }`}
                >
                  <div className="mb-6">
                    <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
                    <div className="flex items-baseline gap-1 mb-2">
                      <span className="text-4xl lg:text-5xl font-bold">{plan.price}</span>
                      <span className="text-gray-500">/project</span>
                    </div>
                    <p className="text-sm text-gray-400">{plan.description}</p>
                  </div>
                  
                  {/* Features */}
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  {/* CTA */}
                  <button 
                    className={`w-full py-3 px-4 rounded-lg font-medium text-sm transition-all duration-300 ${
                      plan.popular
                        ? 'bg-primary text-white hover:bg-primary-600 shadow-glow'
                        : 'bg-white/5 text-white hover:bg-white/10 border border-white/10'
                    }`}
                  >
                    {plan.cta}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="section-padding relative">
        <div className="section-container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-primary text-sm font-medium uppercase tracking-wider">Portfolio</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6">
              Our Recent{' '}
              <span className="gradient-text">Work</span>
            </h2>
            <p className="text-gray-400 mb-8">
              Take a look at some of the websites we've built for our clients.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => setPortfolioView('website')}
                className={`text-sm py-2.5 px-6 rounded-lg transition-all ${
                  portfolioView === 'website'
                    ? 'btn-primary'
                    : 'bg-white/5 text-gray-400 hover:text-white border border-white/10 hover:border-primary/30'
                }`}
              >
                Website
              </button>
              <button
                type="button"
                onClick={() => setPortfolioView('cv')}
                className={`text-sm py-2.5 px-6 rounded-lg transition-all ${
                  portfolioView === 'cv'
                    ? 'btn-primary'
                    : 'bg-white/5 text-gray-400 hover:text-white border border-white/10 hover:border-primary/30'
                }`}
              >
               Resume
              </button>
            </div>
          </div>
          
          {/* Portfolio Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {(portfolioView === 'website' ? portfolioItems : cvItems).map((item, index) => (
              <div
                key={`${portfolioView}-${item.title}-${index}`}
                id={`portfolio-card-${portfolioView}-${index}`}
                className="group relative rounded-lg overflow-hidden transition-all duration-500 opacity-100 translate-y-0"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* Image - CV: tall aspect + contain to show full CV; Website: keep 4/3 + cover */}
                <div className={portfolioView === 'cv' ? 'aspect-[3/4] overflow-hidden bg-dark-800' : 'aspect-[4/3] overflow-hidden'}>
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className={`w-full h-full transition-transform duration-500 group-hover:scale-105 ${portfolioView === 'cv' ? 'object-contain' : 'object-cover group-hover:scale-110'}`}
                  />
                </div>
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/50 to-transparent opacity-80" />
                
                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <span className="text-primary text-[10px] font-medium uppercase tracking-wider mb-1 block">
                    {item.category}
                  </span>
                  <h3 className="text-sm font-semibold mb-2">{item.title}</h3>
                  <a 
                    href={item.link}
                    target={item.link.startsWith('http') ? '_blank' : undefined}
                    rel={item.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="inline-flex items-center gap-1.5 text-xs text-white/80 hover:text-primary transition-colors"
                  >
                    {item.link.startsWith('http') ? 'Visit Website' : 'Get Yours'}
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section-padding relative">
        <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-primary/5 to-dark-900 pointer-events-none" />
        
        <div className="section-container relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-primary text-sm font-medium uppercase tracking-wider">Why Us</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6">
              Why Choose{' '}
              <span className="gradient-text">Phnom Digital Lab</span>
            </h2>
          </div>
          
          {/* Features Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6 max-w-6xl mx-auto">
            {whyChooseUs.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  id={`why-card-${index}`}
                  data-animate
                  className={`glass-card rounded-xl p-6 text-center hover:border-primary/30 transition-all duration-500 group ${
                    isVisible[`why-card-${index}`] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: `${index * 80}ms` }}
                >
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-400">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="section-padding relative">
        <div className="section-container">
          <div 
            id="cta-content"
            data-animate
            className={`relative max-w-4xl mx-auto text-center rounded-3xl overflow-hidden transition-all duration-700 ${
              isVisible['cta-content'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-primary/10 to-dark-800" />
            <div className="absolute inset-0 bg-dark-800/80 backdrop-blur-sm" />
            
            {/* Glow Effect */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
            
            {/* Content */}
            <div className="relative z-10 px-8 py-16 md:py-20">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                Ready to Launch Your{' '}
                <span className="gradient-text">Website?</span>
              </h2>
              <p className="text-lg text-gray-400 max-w-xl mx-auto mb-8">
                Let's turn your vision into reality. Get started today and have your professional 
                website live in just a few days.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a 
                  href="https://t.me/visalsen0630" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-base py-4 px-8"
                >
                  Start Your Project Today
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
              
              {/* Contact Options */}
              <div className="flex flex-wrap items-center justify-center gap-6 mt-10">
                <a 
                  href="https://t.me/yourusername" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gray-400 hover:text-primary transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                  <a href="https://t.me/visalsen0630">
                  <span className="text-sm">Telegram</span>
                  </a>
                 
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12">
        <div className="section-container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Logo */}
            <div className="flex items-center">
              <img src={logo} alt="Phnom Digital Lab" className="h-16 w-auto rounded-lg object-contain" />
            </div>
            
            {/* Links */}
            <div className="flex items-center gap-6">
              <a href="#services" className="text-sm text-gray-400 hover:text-white transition-colors">Services</a>
              <a href="#pricing" className="text-sm text-gray-400 hover:text-white transition-colors">Pricing</a>
              <a href="#portfolio" className="text-sm text-gray-400 hover:text-white transition-colors">Portfolio</a>
              <a href="#contact" className="text-sm text-gray-400 hover:text-white transition-colors">Contact</a>
            </div>
            
            {/* Social */}
            <div className="flex items-center gap-4">
              <a 
                href="https://t.me/yourusername" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center text-gray-400 hover:text-primary hover:bg-primary/10 transition-all"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          {/* Copyright */}
          <div className="text-center mt-10 pt-6 border-t border-white/5">
            <p className="text-sm text-gray-500">
              © 2026 Phnom Digital Lab. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
