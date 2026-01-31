import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Shield, CheckCircle, GitBranch, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: Shield,
    title: 'Valid & Reliable',
    description:
      'Instrumen penelitian yang telah teruji validitas dan reliabilitasnya untuk hasil yang akurat.',
    color: 'from-blue-500 to-blue-600',
    glowColor: 'glow-blue',
  },
  {
    icon: CheckCircle,
    title: 'Classic Assumptions Met',
    description:
      'Memastikan semua asumsi klasik regresi terpenuhi untuk model yang valid.',
    color: 'from-purple-500 to-purple-600',
    glowColor: 'glow-purple',
  },
  {
    icon: GitBranch,
    title: 'Causal Relationship',
    description:
      'Analisis hubungan sebab-akibat antar variabel dengan pendekatan eksplanatori.',
    color: 'from-cyan-500 to-cyan-600',
    glowColor: 'glow-cyan',
  },
  {
    icon: Sparkles,
    title: 'AI-Powered',
    description:
      'Dukungan AI Output Assistant untuk interpretasi hasil yang lebih mudah dipahami.',
    color: 'from-emerald-500 to-emerald-600',
    glowColor: 'glow-emerald',
  },
];

export function Features() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.feature-card',
        { opacity: 0, y: 50, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'back.out(1.4)',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="text-white">Keunggulan </span>
            <span className="text-gradient">Workflow Ini</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Workflow yang dirancang khusus untuk penelitian kuantitatif eksplanatori
            dengan standar akademik yang tinggi.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="feature-card group relative glass-card p-6 hover:border-white/20 transition-all duration-500"
              >
                {/* Glow effect */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-500 blur-xl`}
                />

                {/* Content */}
                <div className="relative">
                  {/* Icon */}
                  <div
                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className="w-7 h-7 text-white" />
                  </div>

                  {/* Text */}
                  <h3 className="text-lg font-semibold text-white mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
