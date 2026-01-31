import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Database,
  ClipboardCheck,
  BarChart3,
  LineChart,
  TrendingUp,
  Brain,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    id: 1,
    title: 'Persiapan & Input Data',
    description: 'Variable View, Data View, Compute',
    icon: Database,
    color: 'from-blue-500 to-blue-600',
  },
  {
    id: 2,
    title: 'Uji Kualitas Instrumen',
    description: 'Validitas & Reliabilitas',
    icon: ClipboardCheck,
    color: 'from-purple-500 to-purple-600',
  },
  {
    id: 3,
    title: 'Statistik Deskriptif',
    description: 'Mean, Median, Mode',
    icon: BarChart3,
    color: 'from-cyan-500 to-cyan-600',
  },
  {
    id: 4,
    title: 'Uji Asumsi Klasik',
    description: 'Normalitas, Multikolinearitas, Heteroskedastisitas',
    icon: LineChart,
    color: 'from-indigo-500 to-indigo-600',
  },
  {
    id: 5,
    title: 'Analisis Regresi',
    description: 'Linear, R², Uji F & t',
    icon: TrendingUp,
    color: 'from-violet-500 to-violet-600',
  },
  {
    id: 6,
    title: 'Interpretasi Hasil',
    description: 'AI Assistant & Reporting',
    icon: Brain,
    color: 'from-emerald-500 to-emerald-600',
  },
];

interface WorkflowNavProps {
  activeStep: number;
  onStepClick: (step: number) => void;
}

export function WorkflowNav({ activeStep, onStepClick }: WorkflowNavProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const path = pathRef.current;

    if (!section || !title || !path) return;

    // Get path length for animation
    const length = path.getTotalLength();
    path.style.strokeDasharray = `${length}`;
    path.style.strokeDashoffset = `${length}`;

    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        title,
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
          },
        }
      );

      // Path draw animation
      gsap.to(path, {
        strokeDashoffset: 0,
        duration: 2,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top 60%',
          end: 'bottom 80%',
          scrub: 1,
        },
      });

      // Step nodes animation
      gsap.fromTo(
        '.step-node',
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.4,
          stagger: 0.1,
          ease: 'back.out(1.7)',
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
    <section
      ref={sectionRef}
      id="workflow"
      className="relative py-20 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <h2
          ref={titleRef}
          className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center mb-16"
        >
          <span className="text-white">Alur Kerja </span>
          <span className="text-gradient">Penelitian</span>
        </h2>

        {/* Timeline Container */}
        <div className="relative">
          {/* SVG Path - Desktop */}
          <svg
            className="absolute top-1/2 left-0 w-full h-4 -translate-y-1/2 hidden lg:block"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#2563eb" />
                <stop offset="50%" stopColor="#7c3aed" />
                <stop offset="100%" stopColor="#06b6d4" />
              </linearGradient>
            </defs>
            <path
              ref={pathRef}
              d="M 0 8 Q 150 8, 200 8 T 400 8 T 600 8 T 800 8 T 1000 8 T 1200 8"
              fill="none"
              stroke="url(#pathGradient)"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 lg:gap-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = activeStep === step.id;
              const isCompleted = activeStep > step.id;

              return (
                <button
                  key={step.id}
                  onClick={() => onStepClick(step.id)}
                  className={`step-node relative group text-left transition-all duration-500 ${
                    isActive ? 'scale-105' : 'hover:scale-102'
                  }`}
                >
                  {/* Card */}
                  <div
                    className={`relative p-5 rounded-2xl border transition-all duration-500 ${
                      isActive
                        ? 'bg-gradient-to-br ' +
                          step.color +
                          ' border-white/30 glow-' +
                          step.color.split('-')[1]
                        : isCompleted
                        ? 'glass-card border-white/20'
                        : 'glass-card border-white/5 hover:border-white/10'
                    }`}
                  >
                    {/* Step number */}
                    <div
                      className={`absolute -top-3 -right-3 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                        isActive
                          ? 'bg-white text-slate-900'
                          : isCompleted
                          ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                          : 'bg-slate-800 text-slate-400 border border-slate-700'
                      }`}
                    >
                      {isCompleted ? '✓' : step.id}
                    </div>

                    {/* Icon */}
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 ${
                        isActive
                          ? 'bg-white/20'
                          : 'bg-gradient-to-br ' + step.color + ' opacity-80'
                      }`}
                    >
                      <Icon
                        className={`w-6 h-6 ${isActive ? 'text-white' : 'text-white'}`}
                      />
                    </div>

                    {/* Content */}
                    <h3
                      className={`font-semibold text-sm mb-1 transition-colors ${
                        isActive ? 'text-white' : 'text-white/90'
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p
                      className={`text-xs transition-colors ${
                        isActive ? 'text-white/80' : 'text-muted-foreground'
                      }`}
                    >
                      {step.description}
                    </p>
                  </div>

                  {/* Connector line - Mobile */}
                  {index < steps.length - 1 && (
                    <div className="lg:hidden absolute left-1/2 -bottom-6 w-0.5 h-6 bg-gradient-to-b from-white/20 to-transparent" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Progress indicator */}
        <div className="mt-12 flex items-center justify-center gap-4">
          <div className="text-sm text-muted-foreground">
            Langkah {activeStep} dari {steps.length}
          </div>
          <div className="w-48 h-2 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 transition-all duration-500"
              style={{ width: `${(activeStep / steps.length) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
