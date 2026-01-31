import { Database, Github, BookOpen, Mail } from 'lucide-react';

const links = [
  {
    title: 'Resources',
    items: [
      { label: 'IBM SPSS', href: 'https://www.ibm.com/products/spss-statistics' },
      { label: 'Dokumentasi', href: '#' },
      { label: 'Tutorial', href: '#' },
    ],
  },
  {
    title: 'Referensi',
    items: [
      { label: 'Statistik Dasar', href: '#' },
      { label: 'Regresi Linear', href: '#' },
      { label: 'Uji Asumsi', href: '#' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 via-purple-500 to-cyan-500 flex items-center justify-center">
                <Database className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">SPSS Workflow</span>
            </div>
            <p className="text-muted-foreground text-sm max-w-sm mb-6">
              Panduan komprehensif untuk pengolahan data penelitian kuantitatif
              eksplanatori menggunakan IBM SPSS Statistics.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-muted-foreground hover:text-white hover:bg-white/10 transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-muted-foreground hover:text-white hover:bg-white/10 transition-colors"
              >
                <BookOpen className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-muted-foreground hover:text-white hover:bg-white/10 transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          {links.map((group, index) => (
            <div key={index}>
              <h4 className="text-sm font-semibold text-white mb-4">
                {group.title}
              </h4>
              <ul className="space-y-3">
                {group.items.map((item, idx) => (
                  <li key={idx}>
                    <a
                      href={item.href}
                      className="text-sm text-muted-foreground hover:text-white transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © 2024 SPSS Workflow Explorer. Dibuat untuk peneliti Indonesia.
          </p>
          <p className="text-sm text-muted-foreground">
            Penelitian Kuantitatif Eksplanatori
          </p>
        </div>
      </div>
    </footer>
  );
}
