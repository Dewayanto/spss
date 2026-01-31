import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronRight, Database } from 'lucide-react';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subheadingRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const subheading = subheadingRef.current;
    const cta = ctaRef.current;
    const icon = iconRef.current;

    if (!section || !heading || !subheading || !cta || !icon) return;

    const ctx = gsap.context(() => {
      // Initial states
      gsap.set(heading, { opacity: 0, y: 60 });
      gsap.set(subheading, { opacity: 0, y: 40, filter: 'blur(10px)' });
      gsap.set(cta, { opacity: 0, scale: 0.8 });
      gsap.set(icon, { opacity: 0, scale: 0, rotation: -180 });

      // Entrance timeline
      const tl = gsap.timeline({ delay: 0.3 });

      tl.to(icon, {
        opacity: 1,
        scale: 1,
        rotation: 0,
        duration: 1,
        ease: 'back.out(1.7)',
      })
        .to(
          heading,
          {
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: 'expo.out',
          },
          '-=0.6'
        )
        .to(
          subheading,
          {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 1,
            ease: 'power2.out',
          },
          '-=0.8'
        )
        .to(
          cta,
          {
            opacity: 1,
            scale: 1,
            duration: 0.8,
            ease: 'elastic.out(1, 0.5)',
          },
          '-=0.5'
        );

      // Scroll parallax
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
        onUpdate: (self) => {
          const progress = self.progress;
          gsap.set(heading, { y: -progress * 100 });
          gsap.set(subheading, { y: -progress * 60 });
          gsap.set(cta, { y: -progress * 40, opacity: 1 - progress * 1.5 });
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToWorkflow = () => {
    const workflowSection = document.getElementById('workflow');
    if (workflowSection) {
      workflowSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        {/* Icon */}
        <div ref={iconRef} className="mb-8 flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-blue-500/30 blur-3xl rounded-full animate-pulse-glow" />
            <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 via-purple-500 to-cyan-500 flex items-center justify-center glow-blue">
              <Database className="w-10 h-10 text-white" />
            </div>
          </div>
        </div>

        {/* Heading */}
        <h1
          ref={headingRef}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight"
        >
          <span className="text-white">SPSS </span>
          <span className="text-gradient">Workflow</span>
          <br />
          <span className="text-white">Explorer</span>
        </h1>

        {/* Subheading */}
        <p
          ref={subheadingRef}
          className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Panduan lengkap pengolahan data penelitian kuantitatif eksplanatori.
          Dari persiapan data hingga interpretasi hasil dengan SPSS.
        </p>

        {/* CTA */}
        <div ref={ctaRef}>
          <Button
            size="lg"
            onClick={scrollToWorkflow}
            className="group relative overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 hover:from-blue-500 hover:via-purple-500 hover:to-cyan-500 text-white px-8 py-6 text-lg font-semibold rounded-xl transition-all duration-300 glow-blue"
          >
            <span className="relative z-10 flex items-center gap-2">
              Mulai Perjalanan Anda
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </Button>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-md mx-auto">
          {[
            { value: '6', label: 'Langkah' },
            { value: '100%', label: 'Eksplanatori' },
            { value: 'SPSS', label: 'Powered' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-gradient">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </section>
  );
}
