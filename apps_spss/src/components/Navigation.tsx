import { useState, useEffect } from 'react';
import { Database, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface NavigationProps {
  activeStep: number;
  onStepClick: (step: number) => void;
}

const steps = [
  { id: 1, label: 'Persiapan' },
  { id: 2, label: 'Validasi' },
  { id: 3, label: 'Deskriptif' },
  { id: 4, label: 'Asumsi' },
  { id: 5, label: 'Regresi' },
  { id: 6, label: 'Interpretasi' },
];

export function Navigation({ activeStep, onStepClick }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-background/80 backdrop-blur-xl border-b border-white/10'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2 group"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 via-purple-500 to-cyan-500 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Database className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-white hidden sm:block">
              SPSS Workflow
            </span>
          </a>

          {/* Desktop Steps */}
          <div className="hidden lg:flex items-center gap-1">
            {steps.map((step) => (
              <button
                key={step.id}
                onClick={() => onStepClick(step.id)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-300 ${
                  activeStep === step.id
                    ? 'bg-white/10 text-white'
                    : 'text-muted-foreground hover:text-white hover:bg-white/5'
                }`}
              >
                <span className="text-xs opacity-50 mr-1">0{step.id}</span>
                {step.label}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-background/95 backdrop-blur-xl border-b border-white/10">
          <div className="px-4 py-4 space-y-2">
            {steps.map((step) => (
              <button
                key={step.id}
                onClick={() => {
                  onStepClick(step.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`w-full px-4 py-3 rounded-lg text-left text-sm font-medium transition-all duration-300 ${
                  activeStep === step.id
                    ? 'bg-white/10 text-white'
                    : 'text-muted-foreground hover:text-white hover:bg-white/5'
                }`}
              >
                <span className="text-xs opacity-50 mr-2">0{step.id}</span>
                {step.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
