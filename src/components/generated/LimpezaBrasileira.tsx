import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight, Instagram } from 'lucide-react';
import { cn } from '@/lib/utils';

// ─── Petal SVG ──────────────────────────────────────────────────────────────

const PetalShape = ({
  width = 380,
  color = 'var(--blue)',
  opacity = 0.06,
  rotate = -20,
  className = '',
  animate = false
}: {
  width?: number;
  color?: string;
  opacity?: number;
  rotate?: number;
  className?: string;
  animate?: boolean;
}) => <div className={cn('pointer-events-none select-none', className)} style={{
  width,
  height: width * 1.1,
  borderRadius: '60% 40% 55% 45% / 55% 45% 55% 45%',
  background: color,
  opacity,
  transform: `rotate(${rotate}deg)`,
  animation: animate ? 'petalPulse 8s ease-in-out infinite' : undefined
}} aria-hidden="true" />;

// Petal dot — inline 10×10 petal accent
const PetalDot = ({
  color = 'var(--yellow)'
}: {
  color?: string;
}) => <span aria-hidden="true" style={{
  display: 'inline-block',
  width: 8,
  height: 8,
  borderRadius: '60% 40% 55% 45% / 55% 45% 55% 45%',
  background: color,
  flexShrink: 0,
  transform: 'rotate(-15deg)'
}} />;

// ─── RevealOnScroll ──────────────────────────────────────────────────────────

const RevealOnScroll = ({
  children,
  className = '',
  delay = 0
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(entry.target);
      }
    }, {
      threshold: 0.1
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={cn('transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]', isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6', className)} style={{
    transitionDelay: `${delay}ms`
  }}>
      {children}
    </div>;
};

// ─── Navigation ─────────────────────────────────────────────────────────────

// Per-nav-item active indicator color
const navIndicatorColor: Record<string, string> = {
  home: 'var(--yellow)',
  servicos: 'var(--blue)',
  'sobre-nos': 'var(--green)',
  contactos: 'var(--blue-mid)'
};
const navLinks = [{
  id: 'home',
  label: 'INÍCIO'
}, {
  id: 'servicos',
  label: 'SERVIÇOS'
}, {
  id: 'sobre-nos',
  label: 'SOBRE NÓS'
}, {
  id: 'contactos',
  label: 'CONTACTOS'
}];
const Navigation = ({
  activePage,
  setPage,
  isScrolled
}: {
  activePage: string;
  setPage: (p: string) => void;
  isScrolled: boolean;
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const handleNavClick = (id: string) => {
    setPage(id);
    setMobileMenuOpen(false);
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };
  const navBg = activePage !== 'home' || isScrolled ? 'bg-white border-b border-[var(--grey-light)]' : 'bg-transparent';
  return <React.Fragment>
      <header className={cn('fixed top-0 left-0 w-full z-50 h-[72px] transition-all duration-300 flex items-center', navBg)}>
        <div className="w-full px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => handleNavClick('home')}>
            <div className="flex items-center justify-center transition-transform group-hover:scale-105 overflow-hidden" style={{
            backgroundImage: "url(https://storage.googleapis.com/storage.magicpath.ai/user/344836251066699776/assets/8676c1ef-7877-4f19-be06-07138ea8a33f.jpg)",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            width: '52px',
            height: '52px',
            borderRadius: '40% 60% 60% 40% / 40% 40% 60% 60%'
          }} />
            <div className="flex flex-col leading-tight">
              <span className="font-['Plus_Jakarta_Sans'] font-extrabold text-[13px] tracking-tight" style={{
              color: 'var(--blue)'
            }}>
                LIMPEZA
              </span>
              <span className="font-['Plus_Jakarta_Sans'] font-bold text-[13px] tracking-tight" style={{
              color: 'var(--green)'
            }}>
                BRASILEIRA
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map(link => <button key={link.id} onClick={() => handleNavClick(link.id)} className={cn("font-['Plus_Jakarta_Sans'] font-semibold text-[14px] tracking-[0.08em] transition-colors relative py-2 text-[var(--dark)]", activePage === link.id ? '' : 'opacity-60 hover:opacity-100')}>
                {link.label}
                {activePage === link.id && <motion.div layoutId="nav-indicator" className="absolute bottom-0 left-0 w-full h-[3px]" style={{
              background: navIndicatorColor[link.id] || 'var(--yellow)',
              borderRadius: 2
            }} />}
              </button>)}
          </nav>

          {/* CTA Desktop */}
          <div className="hidden md:flex">
            <a href="https://wa.me/351900000000" target="_blank" rel="noopener noreferrer" className="font-['Plus_Jakarta_Sans'] font-bold text-[14px] px-[20px] py-[10px] tracking-wide transition-all hover:scale-105" style={{
            background: 'var(--yellow)',
            color: 'var(--dark)',
            borderRadius: 10
          }}>
              PEDIR ORÇAMENTO
            </a>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden text-[var(--dark)]" onClick={() => setMobileMenuOpen(true)}>
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && <motion.div initial={{
        opacity: 0,
        y: '-100%'
      }} animate={{
        opacity: 1,
        y: 0
      }} exit={{
        opacity: 0,
        y: '-100%'
      }} transition={{
        duration: 0.4,
        ease: [0.22, 1, 0.36, 1]
      }} className="fixed inset-0 z-[60] bg-white flex flex-col">
            <div className="h-[72px] px-6 flex items-center justify-between border-b border-[var(--grey-light)]">
              <div className="flex items-center gap-3">
                <div style={{
              width: 44,
              height: 44,
              background: 'var(--yellow)',
              borderRadius: '40% 60% 60% 40% / 40% 40% 60% 60%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
                  <span className="font-['Plus_Jakarta_Sans'] font-black text-[var(--dark)] text-[11px] leading-none">
                    LB
                  </span>
                </div>
                <div className="flex flex-col leading-tight">
                  <span className="font-['Plus_Jakarta_Sans'] font-extrabold text-[13px]" style={{
                color: 'var(--blue)'
              }}>
                    LIMPEZA
                  </span>
                  <span className="font-['Plus_Jakarta_Sans'] font-bold text-[13px]" style={{
                color: 'var(--green)'
              }}>
                    BRASILEIRA
                  </span>
                </div>
              </div>
              <button onClick={() => setMobileMenuOpen(false)} className="text-[var(--dark)]">
                <X className="w-7 h-7" />
              </button>
            </div>
            <div className="flex-1 flex flex-col justify-center px-8 gap-8">
              {navLinks.map(link => <button key={link.id} onClick={() => handleNavClick(link.id)} className={cn("text-left font-['Plus_Jakarta_Sans'] font-extrabold text-5xl tracking-tight uppercase", activePage === link.id ? 'text-[var(--yellow)]' : 'text-[var(--dark)]')}>
                  {link.label}
                </button>)}
            </div>
            <div className="p-8">
              <a href="https://wa.me/351900000000" target="_blank" rel="noopener noreferrer" className="block w-full text-center font-['Plus_Jakarta_Sans'] font-bold text-xl py-4 text-[var(--dark)]" style={{
            background: 'var(--yellow)',
            borderRadius: 10
          }}>
                PEDIR ORÇAMENTO VIA WHATSAPP
              </a>
            </div>
          </motion.div>}
      </AnimatePresence>
    </React.Fragment>;
};

// ─── Footer ──────────────────────────────────────────────────────────────────

const footerNavPages = [{
  id: 'home',
  label: 'INÍCIO'
}, {
  id: 'servicos',
  label: 'SERVIÇOS'
}, {
  id: 'sobre-nos',
  label: 'SOBRE NÓS'
}, {
  id: 'contactos',
  label: 'CONTACTOS'
}];
const Footer = ({
  setPage
}: {
  setPage: (p: string) => void;
}) => {
  return <footer className="pt-20 pb-8 px-6 md:px-12 font-['DM_Sans']" style={{
    background: 'var(--dark)',
    color: 'rgba(255,255,255,0.8)',
    position: 'relative',
    overflow: 'hidden'
  }}>
      {/* Decorative background petal */}
      <div aria-hidden="true" style={{
      position: 'absolute',
      width: 600,
      height: 660,
      borderRadius: '60% 40% 55% 45% / 55% 45% 55% 45%',
      background: 'var(--yellow)',
      opacity: 0.04,
      bottom: -200,
      right: -100,
      transform: 'rotate(30deg)',
      pointerEvents: 'none',
      animation: 'petalPulse 8s ease-in-out infinite'
    }} />

      <div className="max-w-[1400px] mx-auto" style={{
      position: 'relative',
      zIndex: 1
    }}>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div className="flex items-center gap-3">
            <div style={{
            width: 44,
            height: 44,
            background: 'var(--yellow)',
            borderRadius: '40% 60% 60% 40% / 40% 40% 60% 60%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0
          }}>
              <span className="font-['Plus_Jakarta_Sans'] font-black text-[var(--dark)] text-[11px] leading-none">
                LB
              </span>
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-['Plus_Jakarta_Sans'] font-extrabold text-[15px]" style={{
              color: 'var(--blue-light)'
            }}>
                LIMPEZA
              </span>
              <span className="font-['Plus_Jakarta_Sans'] font-bold text-[15px]" style={{
              color: 'var(--green-accent)'
            }}>
                BRASILEIRA
              </span>
            </div>
          </div>
          <a href="https://wa.me/351900000000" target="_blank" rel="noopener noreferrer" className="font-['Plus_Jakarta_Sans'] font-bold text-[14px] px-[22px] py-[10px] tracking-wide transition-all hover:scale-105 inline-flex items-center gap-2 text-[var(--dark)]" style={{
          background: 'var(--yellow)',
          borderRadius: 10
        }}>
            <span>PEDIR ORÇAMENTO</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="h-[1px] w-full mb-12" style={{
        background: 'rgba(245,196,0,0.3)'
      }} />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20">
          <div>
            <p className="text-[15px] mb-6 max-w-[280px]">
              Serviços de limpeza profissional em Portugal. Eficiência, confiança e atenção ao detalhe em cada espaço.
            </p>
            <a href="#" className="inline-flex items-center gap-2 text-white transition-colors" style={{
            color: 'rgba(255,255,255,0.8)'
          }} onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.color = 'var(--yellow)'} onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(255,255,255,0.8)'}>
              <Instagram className="w-5 h-5" />
              <span>@limpezabrasileira</span>
            </a>
          </div>

          <div>
            <h4 className="font-['Plus_Jakarta_Sans'] font-bold text-[13px] uppercase tracking-[0.12em] mb-6 text-white">
              Navegação
            </h4>
            <ul className="space-y-3">
              {footerNavPages.map(p => <li key={p.id}>
                  <button onClick={() => {
                setPage(p.id);
                window.scrollTo({
                  top: 0,
                  behavior: 'smooth'
                });
              }} className="uppercase text-[14px] tracking-wider font-semibold transition-colors" style={{
                color: 'rgba(255,255,255,0.7)'
              }} onMouseEnter={e => (e.currentTarget as HTMLButtonElement).style.color = 'var(--green-accent)'} onMouseLeave={e => (e.currentTarget as HTMLButtonElement).style.color = 'rgba(255,255,255,0.7)'}>
                    {p.label}
                  </button>
                </li>)}
            </ul>
          </div>

          <div>
            <h4 className="font-['Plus_Jakarta_Sans'] font-bold text-[13px] uppercase tracking-[0.12em] mb-6 text-white">
              Contactos
            </h4>
            <ul className="space-y-3 text-[15px]">
              <li><span>T: +351 900 000 000</span></li>
              <li><span>E: geral@limpezabrasileira.pt</span></li>
              <li><span>W: +351 900 000 000</span></li>
              <li className="mt-4 pt-4 border-t text-[14px]" style={{
              borderColor: 'rgba(255,255,255,0.1)',
              color: 'var(--yellow-light)'
            }}>
                <span>Área de atuação: Lisboa e arredores</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center text-sm uppercase tracking-widest gap-4" style={{
        color: 'rgba(255,255,255,0.35)'
      }}>
          <p>© {new Date().getFullYear()} Limpeza Brasileira. Todos os direitos reservados.</p>
          <p>Feito com ♥ em Portugal</p>
        </div>
      </div>
    </footer>;
};

// ─── Home Page ───────────────────────────────────────────────────────────────

// Data outside render
const homeServicePreviews = [{
  num: '01',
  title: 'LIMPEZA DOMÉSTICA',
  desc: 'Para casas e apartamentos'
}, {
  num: '02',
  title: 'ESCRITÓRIOS',
  desc: 'Espaços de trabalho impecáveis'
}, {
  num: '03',
  title: 'CONDOMÍNIOS',
  desc: 'Zonas comuns tratadas com rigor'
}];
const trustItems = [{
  label: 'EQUIPA DEDICADA',
  text: 'Profissionais treinados e de confiança',
  color: 'var(--blue)'
}, {
  label: 'FLEXÍVEL',
  text: 'Horários adaptados às suas necessidades',
  color: 'var(--green)'
}, {
  label: 'ORÇAMENTO GRATUITO',
  text: 'Resposta rápida, sem compromisso',
  color: 'var(--yellow)'
}];
const processSteps = [{
  num: '1',
  title: 'CONTACTO',
  desc: 'Fale connosco por telefone ou WhatsApp'
}, {
  num: '2',
  title: 'ORÇAMENTO',
  desc: 'Enviamos uma proposta gratuita'
}, {
  num: '3',
  title: 'AGENDAMENTO',
  desc: 'Marcamos conforme a sua disponibilidade'
}, {
  num: '4',
  title: 'LIMPEZA',
  desc: 'Tratamos de tudo com cuidado'
}];
const stepNumColors = ['var(--blue)', 'var(--green)', 'var(--blue)', 'var(--green)'];
const HomePage = ({
  setPage
}: {
  setPage: (p: string) => void;
}) => {
  return <motion.div initial={{
    opacity: 0
  }} animate={{
    opacity: 1
  }} exit={{
    opacity: 0
  }} transition={{
    duration: 0.3
  }} className="bg-[var(--white)]">
      {/* ── Hero ── */}
      <section className="min-h-screen pt-[72px] flex flex-col md:flex-row items-stretch">
        {/* Left panel */}
        <div className="w-full md:w-[58%] flex flex-col justify-center px-6 md:px-16 lg:px-24 py-16 md:py-0 bg-[var(--off-white)]" style={{
        position: 'relative',
        overflow: 'hidden'
      }}>
          {/* Ghost petal behind text */}
          <motion.div initial={{
          scale: 0.85,
          opacity: 0
        }} animate={{
          scale: 1,
          opacity: 0.06
        }} transition={{
          duration: 1.2,
          ease: 'easeOut'
        }} aria-hidden="true" style={{
          position: 'absolute',
          top: -60,
          right: -80,
          width: 380,
          height: 418,
          borderRadius: '60% 40% 55% 45% / 55% 45% 55% 45%',
          background: 'var(--blue)',
          transform: 'rotate(-20deg)',
          pointerEvents: 'none',
          zIndex: 0
        }} />

          <div style={{
          position: 'relative',
          zIndex: 1
        }}>
            <RevealOnScroll delay={100}>
              {/* Overline */}
              <div className="flex items-center gap-2 mb-6">
                <PetalDot color="var(--yellow)" />
                <span className="font-['Plus_Jakarta_Sans'] font-semibold text-[11px] tracking-[0.12em] uppercase" style={{
                color: 'var(--dark)'
              }}>
                  LIMPEZA BRASILEIRA
                  <span style={{
                  color: 'var(--yellow)',
                  margin: '0 4px'
                }}>·</span>
                  PORTUGAL
                </span>
              </div>

              {/* Headline */}
              <h1 className="font-['Plus_Jakarta_Sans'] font-bold text-[var(--dark)] mb-8" style={{
              fontSize: 'clamp(42px, 5.5vw, 78px)',
              letterSpacing: '-0.02em',
              lineHeight: 1.08
            }}>
                Limpeza profissional<br />
                com eficiência,<br />
                cuidado e confiança.
              </h1>

              {/* Three-color accent bar */}
              <div className="flex mb-8" style={{
              gap: 0
            }}>
                <div style={{
                width: 20,
                height: 4,
                background: 'var(--blue)',
                borderRadius: '3px 0 0 3px'
              }} />
                <div style={{
                width: 20,
                height: 4,
                background: 'var(--green)'
              }} />
                <div style={{
                width: 20,
                height: 4,
                background: 'var(--yellow)',
                borderRadius: '0 3px 3px 0'
              }} />
              </div>

              <p className="font-['DM_Sans'] text-[17px] max-w-[420px] mb-12" style={{
              color: 'var(--grey-mid)'
            }}>
                Serviços de limpeza para casas, escritórios e condomínios. Atenção ao detalhe em cada espaço.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 mb-14">
                <a href="https://wa.me/351900000000" target="_blank" rel="noopener noreferrer" className="font-['Plus_Jakarta_Sans'] font-bold text-[15px] px-[28px] py-[13px] tracking-wide transition-all hover:translate-y-[-2px]" style={{
                background: 'var(--yellow)',
                color: 'var(--dark)',
                borderRadius: 10,
                boxShadow: '0 4px 0 0 rgba(0,0,0,0.1)'
              }}>
                  PEDIR ORÇAMENTO
                </a>
                <button onClick={() => setPage('servicos')} className="font-['Plus_Jakarta_Sans'] font-semibold text-[15px] px-[24px] py-[12px] tracking-wide transition-all hover:bg-[var(--green-light)]" style={{
                color: 'var(--green)',
                border: '2px solid var(--green)',
                borderRadius: 10,
                background: 'transparent'
              }}>
                  VER SERVIÇOS →
                </button>
              </div>

              {/* Stats */}
              <div className="flex flex-wrap items-center gap-3">
                {[{
                value: '500+',
                label: 'Clientes'
              }, {
                value: '8',
                label: 'Anos'
              }, {
                value: '100%',
                label: 'Satisfação'
              }].map(stat => <div key={stat.label} className="flex flex-col items-center px-5 py-3" style={{
                background: 'white',
                borderRadius: 8,
                boxShadow: '0 2px 12px rgba(0,0,0,0.06)'
              }}>
                    <span className="font-['Plus_Jakarta_Sans'] font-bold text-[20px] leading-none" style={{
                  color: 'var(--blue-mid)'
                }}>
                      {stat.value}
                    </span>
                    <span className="font-['DM_Sans'] text-[12px] mt-1" style={{
                  color: 'var(--grey-mid)'
                }}>
                      {stat.label}
                    </span>
                  </div>)}
              </div>
            </RevealOnScroll>
          </div>
        </div>

        {/* Right image panel */}
        <div className="w-full md:w-[42%] h-[50vh] md:h-auto overflow-hidden group" style={{
        position: 'relative',
        borderRadius: '0 24px 24px 0'
      }}>
          {/* Gradient left stripe — blue→green→yellow */}
          <div style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: 6,
          height: '100%',
          background: 'linear-gradient(to bottom, var(--blue), var(--green) 50%, var(--yellow))',
          borderRadius: 3,
          zIndex: 10
        }} />
          <img src="https://images.unsplash.com/photo-1565183997392-2f6f122e5912?w=1400&q=80" alt="Clean apartment" className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-[2s] ease-out" />
        </div>
      </section>

      {/* ── Ticker ── */}
      <div className="w-full h-[48px] overflow-hidden flex items-center" style={{
      background: 'var(--yellow)'
    }}>
        <style>{`
          @keyframes ticker {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }
          @keyframes petalPulse {
            0%, 100% { opacity: 0.03; }
            50% { opacity: 0.05; }
          }
        `}</style>
        <div className="whitespace-nowrap font-['Plus_Jakarta_Sans'] font-bold uppercase tracking-[0.06em] text-[16px] flex will-change-transform" style={{
        color: 'var(--dark)',
        animation: 'ticker 30s linear infinite'
      }}>
          <span>
            <span>LIMPEZA DOMÉSTICA</span>
            <span style={{
            color: 'var(--blue)',
            margin: '0 10px'
          }}>·</span>
            <span>ESCRITÓRIOS</span>
            <span style={{
            color: 'var(--green)',
            margin: '0 10px'
          }}>·</span>
            <span>CONDOMÍNIOS</span>
            <span style={{
            color: 'var(--blue)',
            margin: '0 10px'
          }}>·</span>
            <span>PÓS-OBRA</span>
            <span style={{
            color: 'var(--green)',
            margin: '0 10px'
          }}>·</span>
            <span>LIMPEZA PROFUNDA</span>
            <span style={{
            color: 'var(--blue)',
            margin: '0 10px'
          }}>·</span>
            <span>MANUTENÇÃO REGULAR</span>
            <span style={{
            color: 'var(--green)',
            margin: '0 10px'
          }}>·</span>
          </span>
          <span>
            <span>LIMPEZA DOMÉSTICA</span>
            <span style={{
            color: 'var(--blue)',
            margin: '0 10px'
          }}>·</span>
            <span>ESCRITÓRIOS</span>
            <span style={{
            color: 'var(--green)',
            margin: '0 10px'
          }}>·</span>
            <span>CONDOMÍNIOS</span>
            <span style={{
            color: 'var(--blue)',
            margin: '0 10px'
          }}>·</span>
            <span>PÓS-OBRA</span>
            <span style={{
            color: 'var(--green)',
            margin: '0 10px'
          }}>·</span>
            <span>LIMPEZA PROFUNDA</span>
            <span style={{
            color: 'var(--blue)',
            margin: '0 10px'
          }}>·</span>
            <span>MANUTENÇÃO REGULAR</span>
            <span style={{
            color: 'var(--green)',
            margin: '0 10px'
          }}>·</span>
          </span>
        </div>
      </div>

      {/* ── Services Preview ── */}
      <section className="bg-white py-24 px-6 md:px-12 max-w-[1400px] mx-auto">
        <RevealOnScroll>
          <div className="mb-16">
            <div className="flex items-center gap-2 mb-3">
              <PetalDot color="var(--yellow)" />
              <span className="font-['Plus_Jakarta_Sans'] font-semibold text-[11px] tracking-[0.12em] uppercase" style={{
              color: 'var(--grey-mid)'
            }}>
                SERVIÇOS
              </span>
            </div>
            <h2 className="font-['Plus_Jakarta_Sans'] font-bold text-[var(--dark)] uppercase" style={{
            fontSize: 'clamp(32px, 4vw, 48px)',
            letterSpacing: '-0.01em',
            lineHeight: 1.1
          }}>
              O QUE FAZEMOS
            </h2>
          </div>

          <div className="flex flex-col md:flex-row gap-12 md:gap-8 mb-16 border-t pt-12" style={{
          borderColor: 'var(--grey-light)'
        }}>
            {homeServicePreviews.map(s => <div key={s.num} className="flex-1 group cursor-pointer" onClick={() => setPage('servicos')}>
                <div className="font-['Plus_Jakarta_Sans'] font-bold text-[22px] flex items-center gap-3 mb-2 transition-colors" style={{
              color: 'var(--dark)'
            }}>
                  <span style={{
                color: 'var(--blue-mid)'
              }}>{s.num} —</span>
                  <span className="group-hover:text-[var(--blue-mid)] transition-colors">{s.title}</span>
                </div>
                <p className="font-['DM_Sans'] text-[15px] mb-4" style={{
              color: 'var(--grey-mid)'
            }}>
                  {s.desc}
                </p>
                <span style={{
              color: 'var(--green)',
              fontWeight: 700
            }}>→</span>
              </div>)}
          </div>

          <div className="w-full h-[420px] mb-12 overflow-hidden group" style={{
          position: 'relative',
          borderRadius: 16
        }}>
            <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80" alt="Polished interior" className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-[2s] ease-out" style={{
            position: 'absolute',
            inset: 0
          }} />
            <div style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to right, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.4) 50%, transparent 80%)'
          }} />
            <div className="flex items-center p-8 md:p-16 w-full md:w-[55%]" style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: 0
          }}>
              <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-white" style={{
              fontSize: 'clamp(24px, 2.5vw, 36px)',
              lineHeight: 1.15
            }}>
                "Tratamos do seu espaço com a mesma atenção que teria em casa"
              </h3>
            </div>
          </div>

          <button onClick={() => setPage('servicos')} className="font-['Plus_Jakarta_Sans'] font-semibold tracking-widest text-[var(--dark)] uppercase pb-1 transition-colors hover:text-[var(--yellow)]" style={{
          borderBottom: '2px solid var(--dark)'
        }} onMouseEnter={e => {
          (e.currentTarget as HTMLButtonElement).style.borderBottomColor = 'var(--yellow)';
        }} onMouseLeave={e => {
          (e.currentTarget as HTMLButtonElement).style.borderBottomColor = 'var(--dark)';
        }}>
            VER TODOS OS SERVIÇOS →
          </button>
        </RevealOnScroll>
      </section>

      {/* ── Trust Section ── */}
      <section className="py-24 px-6 md:px-12 w-full" style={{
      background: 'var(--off-white)'
    }}>
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-16">
          <RevealOnScroll>
            <h2 className="font-['Plus_Jakarta_Sans'] font-bold text-[var(--dark)] uppercase max-w-[400px]" style={{
            fontSize: 'clamp(32px, 3.5vw, 44px)',
            lineHeight: 1.1,
            letterSpacing: '-0.01em'
          }}>
              Uma equipa que cuida do seu espaço
            </h2>
          </RevealOnScroll>
          <div className="flex flex-col">
            {trustItems.map((item, i) => <RevealOnScroll key={item.label} delay={i * 100}>
                <div className="py-8 flex flex-col md:flex-row md:items-center gap-4 md:gap-8 transition-colors px-4 -mx-4 cursor-default group hover:bg-white" style={{
              borderTop: `1px solid var(--blue-light)`
            }}>
                  <div className="flex items-center gap-3 w-[220px] shrink-0">
                    {/* Petal icon container */}
                    <div style={{
                  width: 36,
                  height: 36,
                  borderRadius: '60% 40% 55% 45% / 55% 45% 55% 45%',
                  background: item.color,
                  opacity: 0.15,
                  border: `1.5px solid ${item.color}`,
                  flexShrink: 0
                }} />
                    <div className="font-['Plus_Jakarta_Sans'] font-semibold text-[11px] tracking-[0.1em] uppercase" style={{
                  color: item.color
                }}>
                      {item.label}
                    </div>
                  </div>
                  <div className="font-['DM_Sans'] text-[17px] text-[var(--dark)] group-hover:text-[var(--blue-mid)] transition-colors">
                    {item.text}
                  </div>
                </div>
              </RevealOnScroll>)}
          </div>
        </div>
      </section>

      {/* ── Process ── */}
      <section className="bg-white py-24 px-6 md:px-12 max-w-[1400px] mx-auto overflow-hidden">
        <RevealOnScroll>
          <div className="mb-16">
            <div className="flex items-center gap-2 mb-3">
              <PetalDot color="var(--green)" />
              <span className="font-['Plus_Jakarta_Sans'] font-semibold text-[11px] tracking-[0.12em] uppercase" style={{
              color: 'var(--grey-mid)'
            }}>
                COMO FUNCIONA
              </span>
            </div>
            <h2 className="font-['Plus_Jakarta_Sans'] font-bold text-[var(--dark)] uppercase" style={{
            fontSize: 'clamp(32px, 4vw, 48px)',
            letterSpacing: '-0.01em',
            lineHeight: 1.1
          }}>
              DO CONTACTO À LIMPEZA
            </h2>
            {/* Gradient connector line */}
            <div className="mt-6" style={{
            height: 3,
            width: 200,
            background: 'linear-gradient(to right, var(--blue), var(--green), var(--yellow), var(--blue))',
            borderRadius: 2
          }} />
          </div>

          <div className="flex flex-col md:flex-row gap-8" style={{
          position: 'relative'
        }}>
            {processSteps.map((step, i) => <div key={step.num} className="flex-1" style={{
            position: 'relative',
            paddingTop: 32
          }}>
                <div className="font-['Plus_Jakarta_Sans'] font-black text-[64px] select-none" style={{
              position: 'absolute',
              top: -20,
              left: 0,
              color: stepNumColors[i],
              opacity: 0.15,
              lineHeight: 1,
              zIndex: 0
            }}>
                  {step.num}
                </div>
                <div style={{
              position: 'relative',
              zIndex: 1
            }}>
                  <h4 className="font-['Plus_Jakarta_Sans'] font-bold text-[20px] text-[var(--dark)] uppercase mb-3 flex items-center justify-between" style={{
                letterSpacing: '-0.01em'
              }}>
                    <span>{step.title}</span>
                    {i < 3 && <span className="hidden md:block font-bold text-xl" style={{
                  color: 'var(--green-accent)'
                }}>
                        →
                      </span>}
                  </h4>
                  <p className="font-['DM_Sans'] text-[15px]" style={{
                color: 'var(--grey-mid)'
              }}>
                    {step.desc}
                  </p>
                </div>
              </div>)}
          </div>
        </RevealOnScroll>
      </section>

      {/* ── Final CTA ── */}
      <section className="w-full py-32 px-6 flex flex-col items-center justify-center text-center" style={{
      background: 'var(--dark)'
    }}>
        <RevealOnScroll>
          <h2 className="font-['Plus_Jakarta_Sans'] font-bold text-white uppercase mb-6" style={{
          fontSize: 'clamp(44px, 6.5vw, 88px)',
          letterSpacing: '-0.02em',
          lineHeight: 1.05
        }}>
            PRECISA DE UMA LIMPEZA?
          </h2>
          <p className="font-['DM_Sans'] text-[19px] mb-12 max-w-[560px] mx-auto" style={{
          color: 'rgba(255,255,255,0.6)'
        }}>
            Fale connosco hoje e receba um orçamento gratuito.
          </p>
          <div className="flex flex-col items-center gap-5">
            <a href="https://wa.me/351900000000" target="_blank" rel="noopener noreferrer" className="font-['Plus_Jakarta_Sans'] font-bold text-[18px] px-[40px] py-[18px] tracking-wider transition-all hover:scale-105 uppercase text-[var(--dark)]" style={{
            background: 'var(--yellow)',
            borderRadius: 10,
            boxShadow: '0 8px 24px rgba(245,196,0,0.25)'
          }}>
              PEDIR ORÇAMENTO VIA WHATSAPP
            </a>
            <p className="font-['DM_Sans'] text-[13px]" style={{
            color: 'rgba(255,255,255,0.4)'
          }}>
              Ou ligue: +351 900 000 000
            </p>
          </div>
        </RevealOnScroll>
      </section>
    </motion.div>;
};

// ─── Services Page ────────────────────────────────────────────────────────────

const servicesData = [{
  num: '01',
  title: 'LIMPEZA DOMÉSTICA',
  desc: 'Para apartamentos e moradias. Limpeza regular ou pontual, adaptada às suas necessidades.',
  img: 'https://images.unsplash.com/photo-1565183997392-2f6f122e5912?w=400&q=80'
}, {
  num: '02',
  title: 'LIMPEZA DE ESCRITÓRIOS',
  desc: 'Manter o espaço de trabalho limpo e organizado aumenta a produtividade.',
  img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&q=80'
}, {
  num: '03',
  title: 'LIMPEZA DE CONDOMÍNIOS',
  desc: 'Zonas comuns, escadas, garagens e espaços partilhados cuidados com rigor.',
  img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&q=80'
}, {
  num: '04',
  title: 'LIMPEZA PÓS-OBRA',
  desc: 'Remoção completa de resíduos, pó e sujidade resultante de obras.',
  img: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80'
}, {
  num: '05',
  title: 'LIMPEZA PROFUNDA',
  desc: 'Tratamento intensivo de todas as superfícies, móveis e cantos esquecidos.',
  img: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=400&q=80'
}, {
  num: '06',
  title: 'MANUTENÇÃO REGULAR',
  desc: 'Visitas periódicas com frequência semanal, quinzenal ou mensal.',
  img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80'
}];
const ServicosPage = () => {
  return <motion.div initial={{
    opacity: 0
  }} animate={{
    opacity: 1
  }} exit={{
    opacity: 0
  }} transition={{
    duration: 0.3
  }} className="bg-[var(--white)] pt-[72px]">
      {/* Hero Banner */}
      <section className="w-full h-[50vh] min-h-[400px] flex flex-col justify-center px-6 md:px-12" style={{
      background: 'var(--dark)'
    }}>
        <div className="max-w-[1400px] mx-auto w-full">
          <RevealOnScroll>
            <div className="flex items-center gap-2 mb-4">
              <PetalDot color="var(--green)" />
              <span className="font-['Plus_Jakarta_Sans'] font-semibold text-[11px] tracking-[0.12em] uppercase" style={{
              color: 'rgba(255,255,255,0.5)'
            }}>
                SERVIÇOS
              </span>
            </div>
            <h1 className="font-['Plus_Jakarta_Sans'] font-bold text-white uppercase" style={{
            fontSize: 'clamp(48px, 7vw, 88px)',
            letterSpacing: '-0.02em',
            lineHeight: 1.05
          }}>
              LIMPEZA EM CADA DETALHE
            </h1>
          </RevealOnScroll>
        </div>
      </section>

      {/* Services List */}
      <section className="w-full">
        {servicesData.map((s, i) => <RevealOnScroll key={s.num} delay={i * 50}>
            <div className="w-full py-[40px] px-6 md:px-12 transition-all duration-200 group cursor-default" style={{
          borderTop: `1px solid var(--grey-light)`,
          borderLeft: '4px solid transparent'
        }} onMouseEnter={e => {
          const el = e.currentTarget as HTMLDivElement;
          el.style.background = 'var(--green-light)';
          el.style.borderLeftColor = i % 2 === 0 ? 'var(--green)' : 'var(--blue)';
        }} onMouseLeave={e => {
          const el = e.currentTarget as HTMLDivElement;
          el.style.background = 'transparent';
          el.style.borderLeftColor = 'transparent';
        }}>
              <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-12">
                <div className="font-['Plus_Jakarta_Sans'] font-black text-[72px] leading-none w-[100px] shrink-0 transition-colors" style={{
              color: i % 2 === 0 ? 'var(--blue)' : 'var(--green)',
              opacity: 0.15
            }}>
                  {s.num}
                </div>
                <div className="flex-1 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 w-full">
                  <div className="max-w-[500px]">
                    <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-[var(--dark)] uppercase mb-2" style={{
                  fontSize: 'clamp(22px, 2.5vw, 32px)',
                  letterSpacing: '-0.01em',
                  lineHeight: 1.1
                }}>
                      {s.title}
                    </h3>
                    <p className="font-['DM_Sans'] text-[15px] transition-colors" style={{
                  color: 'var(--grey-mid)'
                }}>
                      {s.desc}
                    </p>
                  </div>
                  <div className="flex items-center gap-8 w-full lg:w-auto justify-between lg:justify-end">
                    <div className="w-[160px] h-[120px] overflow-hidden hidden sm:block shrink-0" style={{
                  borderRadius: 12
                }}>
                      <img src={s.img} alt={s.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <a href="https://wa.me/351900000000" className="text-[var(--grey-mid)] font-bold text-3xl hover:translate-x-2 transition-all hover:text-[var(--yellow)] shrink-0">
                      →
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </RevealOnScroll>)}
      </section>

      {/* CTA Bar */}
      <section className="w-full py-16 px-6 text-center cursor-pointer transition-colors" style={{
      background: 'var(--yellow)'
    }} onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = '#E5B500'} onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = 'var(--yellow)'}>
        <a href="https://wa.me/351900000000" className="font-['Plus_Jakarta_Sans'] font-extrabold text-[var(--dark)] block uppercase" style={{
        fontSize: 'clamp(28px, 4.5vw, 44px)',
        letterSpacing: '-0.01em'
      }}>
          PEÇA UM ORÇAMENTO AGORA →
        </a>
      </section>
    </motion.div>;
};

// ─── Sobre Nós Page ───────────────────────────────────────────────────────────

const aboutValues = [{
  title: 'DEDICAÇÃO',
  desc: 'Colocamos empenho e atenção ao detalhe em cada tarefa, independentemente do tamanho do espaço.',
  color: 'var(--blue)'
}, {
  title: 'RIGOR',
  desc: 'Cumprimos os horários acordados e garantimos um padrão de qualidade elevado em todas as visitas.',
  color: 'var(--green)'
}, {
  title: 'CONFIANÇA',
  desc: 'Construímos relações duradouras com os nossos clientes, baseadas na honestidade e transparência.',
  color: 'var(--yellow)'
}];
const SobreNosPage = () => {
  return <motion.div initial={{
    opacity: 0
  }} animate={{
    opacity: 1
  }} exit={{
    opacity: 0
  }} transition={{
    duration: 0.3
  }} className="bg-[var(--white)] pt-[72px]">
      {/* Hero Banner */}
      <section className="w-full h-[70vh] min-h-[500px] flex flex-col justify-center items-center text-center px-6" style={{
      position: 'relative'
    }}>
        <div style={{
        position: 'absolute',
        inset: 0,
        background: 'rgba(0,0,0,0.5)',
        zIndex: 10
      }} />
        <img src="https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=1600&q=80" alt="Professional cleaning" className="w-full h-full object-cover" style={{
        position: 'absolute',
        inset: 0,
        zIndex: 0
      }} />
        <div style={{
        position: 'relative',
        zIndex: 20,
        maxWidth: 1000
      }}>
          <RevealOnScroll>
            <div className="flex items-center justify-center gap-2 mb-5">
              <PetalDot color="var(--blue-light)" />
              <span className="font-['Plus_Jakarta_Sans'] font-semibold text-[11px] tracking-[0.12em] uppercase" style={{
              color: 'rgba(255,255,255,0.7)'
            }}>
                SOBRE NÓS
              </span>
            </div>
            <h1 className="font-['Plus_Jakarta_Sans'] font-bold text-white uppercase" style={{
            fontSize: 'clamp(46px, 7vw, 96px)',
            letterSpacing: '-0.02em',
            lineHeight: 1.07
          }}>
              UMA EQUIPA CRIADA PARA CUIDAR
            </h1>
          </RevealOnScroll>
        </div>
      </section>

      {/* Body text */}
      <section className="py-32 px-6 md:px-12 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          <RevealOnScroll>
            <blockquote className="font-['Plus_Jakarta_Sans'] font-bold italic text-[var(--dark)]" style={{
            fontSize: 'clamp(22px, 2.5vw, 30px)',
            lineHeight: 1.3,
            borderLeft: '4px solid',
            borderImage: 'linear-gradient(to bottom, var(--blue), var(--green)) 1',
            paddingLeft: 28
          }}>
              "Não limpamos apenas espaços. Criamos ambientes onde as pessoas se sentem bem."
            </blockquote>
          </RevealOnScroll>
          <RevealOnScroll delay={100}>
            <p className="font-['DM_Sans'] text-[17px] text-[var(--dark-2)] leading-relaxed mb-6">
              A Limpeza Brasileira nasceu do compromisso de oferecer um serviço de limpeza verdadeiramente de confiança em Portugal. A nossa equipa é formada por profissionais experientes, dedicados e responsáveis, que tratam cada espaço como se fosse o seu próprio.
            </p>
            <p className="font-['DM_Sans'] text-[17px] text-[var(--dark-2)] leading-relaxed">
              Trabalhamos com produtos de qualidade, métodos eficazes e um foco absoluto na satisfação dos nossos clientes. Seja uma limpeza doméstica regular, a manutenção do seu escritório ou uma limpeza profunda pós-obra, garantimos um resultado impecável.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      {/* Values */}
      <section className="w-full py-24" style={{
      background: 'var(--off-white)'
    }}>
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="flex flex-col gap-0">
            {aboutValues.map((v, i) => <RevealOnScroll key={v.title} delay={i * 100}>
                <div className="flex flex-col md:flex-row items-start md:items-center py-12 gap-6 md:gap-16" style={{
              borderBottom: `1px solid var(--grey-light)`
            }}>
                  <div style={{
                width: 4,
                height: 40,
                background: v.color,
                display: 'none',
                flexShrink: 0
              }} className="hidden md:block" />
                  <div className="hidden md:block" style={{
                width: 4,
                height: 40,
                background: v.color,
                borderRadius: 2,
                flexShrink: 0
              }} />
                  <h3 className="font-['Plus_Jakarta_Sans'] font-extrabold text-[var(--dark)] uppercase w-[280px] leading-none shrink-0" style={{
                fontSize: 'clamp(36px, 3.5vw, 44px)',
                letterSpacing: '-0.01em'
              }}>
                    {v.title}
                  </h3>
                  <p className="font-['DM_Sans'] text-[17px]" style={{
                color: 'var(--grey-mid)'
              }}>
                    {v.desc}
                  </p>
                </div>
              </RevealOnScroll>)}
          </div>
        </div>
      </section>

      {/* Image strip */}
      <section className="w-full h-[480px]" style={{
      position: 'relative'
    }}>
        <img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1600&q=80" alt="Organized space" className="w-full h-full object-cover" />
        <div className="py-6 px-6 text-center" style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: '100%',
        background: 'var(--yellow)'
      }}>
          <p className="font-['Plus_Jakarta_Sans'] font-bold text-[var(--dark)] uppercase tracking-widest" style={{
          fontSize: 'clamp(14px, 2vw, 18px)'
        }}>
            BASEADOS EM PORTUGAL · COMPROMETIDOS COM A EXCELÊNCIA
          </p>
        </div>
      </section>
    </motion.div>;
};

// ─── Contactos Page ───────────────────────────────────────────────────────────

const contactItems = [{
  label: 'TELEFONE',
  value: '+351 900 000 000',
  color: 'var(--blue)'
}, {
  label: 'EMAIL',
  value: 'geral@limpezabrasileira.pt',
  color: 'var(--green)'
}, {
  label: 'WHATSAPP',
  value: '+351 900 000 000',
  link: 'https://wa.me/351900000000',
  color: 'var(--green)'
}, {
  label: 'INSTAGRAM',
  value: '@limpezabrasileira',
  color: 'var(--blue)'
}, {
  label: 'ÁREA DE ATUAÇÃO',
  value: 'Lisboa e arredores',
  color: 'var(--yellow)'
}];
const formFieldFocusColors = ['var(--blue)', 'var(--green)', 'var(--yellow)', 'var(--blue-mid)'];
const ContactosPage = () => {
  const [fieldFocus, setFieldFocus] = useState<number | null>(null);
  return <motion.div initial={{
    opacity: 0
  }} animate={{
    opacity: 1
  }} exit={{
    opacity: 0
  }} transition={{
    duration: 0.3
  }} className="bg-[var(--white)] pt-[72px] min-h-screen">
      <section className="py-24 px-6 md:px-12 max-w-[1400px] mx-auto">
        <RevealOnScroll>
          <div className="mb-20">
            <h1 className="font-['Plus_Jakarta_Sans'] font-bold text-[var(--dark)] uppercase mb-4" style={{
            fontSize: 'clamp(44px, 5.5vw, 80px)',
            letterSpacing: '-0.02em',
            lineHeight: 1.05
          }}>
              FALE CONNOSCO
            </h1>
            <p className="font-['DM_Sans'] text-[19px]" style={{
            color: 'var(--grey-mid)'
          }}>
              Resposta rápida. Orçamento gratuito. Sem compromisso.
            </p>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          <RevealOnScroll delay={100}>
            <div className="flex flex-col gap-7 mb-12">
              {contactItems.map(item => <div key={item.label} className="flex items-start gap-4">
                  {/* Petal dot */}
                  <div style={{
                width: 10,
                height: 10,
                borderRadius: '60% 40% 55% 45% / 55% 45% 55% 45%',
                background: item.color,
                flexShrink: 0,
                marginTop: 6
              }} aria-hidden="true" />
                  <div>
                    <div className="font-['Plus_Jakarta_Sans'] font-semibold text-[11px] tracking-[0.12em] uppercase mb-1" style={{
                  color: 'var(--grey-mid)'
                }}>
                      {item.label}
                    </div>
                    {item.link ? <a href={item.link} className="font-['DM_Sans'] font-medium text-[17px] transition-colors" style={{
                  color: 'var(--dark)'
                }} onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.color = 'var(--green)'} onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.color = 'var(--dark)'}>
                        {item.value}
                      </a> : <div className="font-['DM_Sans'] font-medium text-[17px]" style={{
                  color: 'var(--dark)'
                }}>
                        {item.value}
                      </div>}
                  </div>
                </div>)}
            </div>

            <div className="p-[32px] w-full" style={{
            background: 'var(--yellow)',
            borderRadius: 12
          }}>
              <h3 className="font-['Plus_Jakarta_Sans'] font-extrabold text-[var(--dark)] uppercase leading-none mb-6" style={{
              fontSize: 'clamp(24px, 2.5vw, 30px)'
            }}>
                PEÇA O SEU ORÇAMENTO AGORA
              </h3>
              <a href="https://wa.me/351900000000" className="inline-block font-['Plus_Jakarta_Sans'] font-bold text-[14px] px-[24px] py-[12px] tracking-wide uppercase text-white transition-colors" style={{
              background: 'var(--blue)',
              borderRadius: 10
            }} onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.background = 'var(--blue-mid)'} onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.background = 'var(--blue)'}>
                WHATSAPP →
              </a>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={200}>
            <div style={{
            background: 'white',
            borderRadius: 16,
            boxShadow: '0 4px 32px rgba(0,0,0,0.07)',
            padding: '40px 36px'
          }}>
              <form className="flex flex-col gap-7" onSubmit={e => e.preventDefault()}>
                {[{
                placeholder: 'Nome',
                type: 'text',
                idx: 0
              }, {
                placeholder: 'Telefone / Email',
                type: 'text',
                idx: 1
              }].map(field => <input key={field.placeholder} type={field.type} placeholder={field.placeholder} onFocus={() => setFieldFocus(field.idx)} onBlur={() => setFieldFocus(null)} className="w-full bg-transparent py-3 font-['DM_Sans'] text-[16px] text-[var(--dark)] focus:outline-none transition-colors rounded-none" style={{
                borderBottom: `2px solid ${fieldFocus === field.idx ? formFieldFocusColors[field.idx] : 'var(--grey-light)'}`
              }} />)}
                <select onFocus={() => setFieldFocus(2)} onBlur={() => setFieldFocus(null)} className="w-full bg-transparent py-3 font-['DM_Sans'] text-[16px] text-[var(--dark)] focus:outline-none transition-colors rounded-none appearance-none" style={{
                borderBottom: `2px solid ${fieldFocus === 2 ? formFieldFocusColors[2] : 'var(--grey-light)'}`
              }}>
                  <option value="" disabled>
                    Tipo de serviço
                  </option>
                  <option value="domestica">Limpeza Doméstica</option>
                  <option value="escritorios">Limpeza de Escritórios</option>
                  <option value="condominios">Limpeza de Condomínios</option>
                  <option value="posobra">Limpeza Pós-obra</option>
                  <option value="profunda">Limpeza Profunda</option>
                  <option value="regular">Manutenção Regular</option>
                </select>
                <textarea placeholder="Mensagem" rows={4} onFocus={() => setFieldFocus(3)} onBlur={() => setFieldFocus(null)} className="w-full bg-transparent py-3 font-['DM_Sans'] text-[16px] text-[var(--dark)] focus:outline-none transition-colors rounded-none resize-none" style={{
                borderBottom: `2px solid ${fieldFocus === 3 ? formFieldFocusColors[3] : 'var(--grey-light)'}`
              }} />
                <button type="submit" className="w-full font-['Plus_Jakarta_Sans'] font-bold text-[16px] py-[15px] uppercase tracking-wider transition-colors mt-2 text-white" style={{
                background: 'var(--dark)',
                borderRadius: 10
              }} onMouseEnter={e => (e.currentTarget as HTMLButtonElement).style.background = 'var(--blue-mid)'} onMouseLeave={e => (e.currentTarget as HTMLButtonElement).style.background = 'var(--dark)'}>
                  ENVIAR MENSAGEM
                </button>
              </form>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </motion.div>;
};

// ─── App Container ────────────────────────────────────────────────────────────

export const LimpezaBrasileira: React.FC = () => {
  const [activePage, setActivePage] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, {
      passive: true
    });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  return <div className="min-h-screen bg-[var(--white)] text-[var(--dark)] font-['DM_Sans'] flex flex-col" style={{
    WebkitFontSmoothing: 'antialiased'
  }}>
      <style>{`
        .selection\\:bg-yellow *::selection { background: var(--yellow); color: var(--dark); }
      `}</style>
      <Navigation activePage={activePage} setPage={setActivePage} isScrolled={isScrolled} />
      <main className="flex-1 w-full">
        <AnimatePresence mode="wait">
          {activePage === 'home' && <HomePage key="home" setPage={setActivePage} />}
          {activePage === 'servicos' && <ServicosPage key="servicos" />}
          {activePage === 'sobre-nos' && <SobreNosPage key="sobre-nos" />}
          {activePage === 'contactos' && <ContactosPage key="contactos" />}
        </AnimatePresence>
      </main>
      <Footer setPage={setActivePage} />
    </div>;
};