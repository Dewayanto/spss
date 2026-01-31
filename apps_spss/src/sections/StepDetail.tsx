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
  CheckCircle,
  ArrowRight,
  Table,
  Calculator,
  FileSpreadsheet,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface StepDetailProps {
  stepNumber: number;
}

const stepData = {
  1: {
    title: 'Persiapan dan Input Data',
    subtitle: 'Langkah awal adalah memindahkan data mentah ke dalam sistem SPSS',
    icon: Database,
    color: 'blue',
    gradient: 'from-blue-500 to-blue-600',
    content: [
      {
        title: 'Variable View',
        description:
          'Definisikan variabel Anda dengan lengkap. Masukkan Name (tanpa spasi), Type (Numeric untuk data angka), Label (keterangan variabel), dan Values (pengkodean skala Likert).',
        icon: Table,
        details: [
          'Name: Nama variabel tanpa spasi (contoh: motivasi_kerja)',
          'Type: Pilih Numeric untuk data angka, String untuk teks',
          'Label: Keterangan lengkap variabel (contoh: "Motivasi Kerja Karyawan")',
          'Values: Kode untuk skala Likert (1 = Sangat Tidak Setuju, 5 = Sangat Setuju)',
        ],
      },
      {
        title: 'Data View',
        description:
          'Input data jawaban responden sesuai kolom variabel yang telah dibuat. Setiap baris mewakili satu responden.',
        icon: FileSpreadsheet,
        details: [
          'Setiap baris = 1 responden',
          'Setiap kolom = 1 variabel',
          'Pastikan tidak ada cell kosong',
          'Gunakan kode angka untuk data kategorikal',
        ],
      },
      {
        title: 'Compute Variable',
        description:
          'Jika variabel diukur dengan beberapa butir pertanyaan, jumlahkan skor item menjadi skor total variabel.',
        icon: Calculator,
        details: [
          'Menu: Transform → Compute Variable',
          'Target Variable: Nama variabel baru (contoh: total_motivasi)',
          'Numeric Expression: Jumlahkan butir (contoh: item1 + item2 + item3)',
          'Klik OK untuk menghitung skor total',
        ],
      },
    ],
    tips: [
      'Selalu buat backup data sebelum melakukan transformasi',
      'Gunakan nama variabel yang deskriptif dan konsisten',
      'Dokumentasikan kode Values untuk referensi',
    ],
  },
  2: {
    title: 'Uji Kualitas Instrumen',
    subtitle: 'Pastikan instrumen penelitian valid dan reliabel sebelum analisis',
    icon: ClipboardCheck,
    color: 'purple',
    gradient: 'from-purple-500 to-purple-600',
    content: [
      {
        title: 'Uji Validitas',
        description:
          'Mengukur sejauh mana alat ukur mengukur apa yang seharusnya diukur. Gunakan korelasi Bivariate Pearson.',
        icon: CheckCircle,
        details: [
          'Menu: Analyze → Correlate → Bivariate',
          'Pilih semua butir pertanyaan',
          'Centang Pearson dan Two-tailed',
          'Kriteria valid: Sig. < 0,05 atau r hitung > r tabel',
        ],
      },
      {
        title: 'Uji Reliabilitas',
        description:
          'Mengukur konsistensi dan stabilitas alat ukur. Gunakan metode Cronbach\'s Alpha.',
        icon: CheckCircle,
        details: [
          'Menu: Analyze → Scale → Reliability Analysis',
          'Pilih semua butir sebagai variabel',
          'Model: Alpha (default)',
          'Kriteria reliabel: Cronbach\'s Alpha > 0,60',
          'Idealnya Alpha > 0,80 untuk penelitian yang baik',
        ],
      },
    ],
    tips: [
      'Butir tidak valid dapat di-drop dari analisis',
      'Jika Alpha < 0,60, pertimbangkan revisi instrumen',
      'Validitas dan reliabilitas adalah prasyarat analisis lanjutan',
    ],
  },
  3: {
    title: 'Statistik Deskriptif',
    subtitle: 'Memberikan gambaran profil responden dan distribusi data',
    icon: BarChart3,
    color: 'cyan',
    gradient: 'from-cyan-500 to-cyan-600',
    content: [
      {
        title: 'Frequencies',
        description:
          'Menghasilkan tabel frekuensi untuk variabel kategorikal dan deskriptif.',
        icon: BarChart3,
        details: [
          'Menu: Analyze → Descriptive Statistics → Frequencies',
          'Pilih variabel yang akan dianalisis',
          'Centang Mean, Median, Mode, Std. deviation',
          'Tampilkan tabel frekuensi dan persentase',
        ],
      },
      {
        title: 'Descriptives',
        description:
          'Menghasilkan statistik deskriptif untuk variabel numerik.',
        icon: BarChart3,
        details: [
          'Menu: Analyze → Descriptive Statistics → Descriptives',
          'Pilih variabel dependen dan independen',
          'Options: Mean, Std. deviation, Minimum, Maximum',
          'Berguna untuk melihat range dan outlier',
        ],
      },
    ],
    tips: [
      'Gunakan Frequencies untuk data kategorikal (jenis kelamin, pendidikan)',
      'Gunakan Descriptives untuk data numerik (skor, umur, pendapatan)',
      'Periksa missing values dan outlier sebelum lanjut',
    ],
  },
  4: {
    title: 'Uji Asumsi Klasik',
    subtitle: 'Memastikan model regresi memenuhi syarat BLUE',
    icon: LineChart,
    color: 'indigo',
    gradient: 'from-indigo-500 to-indigo-600',
    content: [
      {
        title: 'Uji Normalitas',
        description:
          'Memastikan data residual terdistribusi normal.',
        icon: LineChart,
        details: [
          'Grafik: Analyze → Descriptive Statistics → P-P Plots',
          'Uji statistik: Analyze → Nonparametric Tests → 1-Sample K-S',
          'Normal jika titik mendekati garis diagonal (P-P Plot)',
          'K-S Test: Sig. > 0,05 menunjukkan data normal',
        ],
      },
      {
        title: 'Uji Multikolinearitas',
        description:
          'Memastikan tidak ada korelasi kuat antar variabel independen.',
        icon: LineChart,
        details: [
          'Menu: Analyze → Regression → Linear',
          'Klik Statistics, centang Collinearity diagnostics',
          'VIF (Variance Inflation Factor) harus < 10',
          'Tolerance harus > 0,10',
          'Idealnya VIF < 5 dan Tolerance > 0,20',
        ],
      },
      {
        title: 'Uji Heteroskedastisitas',
        description:
          'Memastikan varians residual tetap (homoskedastisitas).',
        icon: LineChart,
        details: [
          'Menu: Analyze → Regression → Linear',
          'Plots: SRESID di Y axis, ZPRED di X axis',
          'Scatterplot harus menyebar acak (tidak berpola)',
          'Uji Glejser: Sig. > 0,05 menunjukkan tidak ada heteroskedastisitas',
        ],
      },
      {
        title: 'Uji Autokorelasi',
        description:
          'Khusus data time-series, memastikan tidak ada korelasi antar residual.',
        icon: LineChart,
        details: [
          'Menu: Analyze → Regression → Linear',
          'Statistics: Centang Durbin-Watson',
          'Nilai DW mendekati 2 menunjukkan tidak ada autokorelasi',
          'DW < 1,5 atau DW > 2,5 menunjukkan autokorelasi',
        ],
      },
    ],
    tips: [
      'Uji asumsi klasik wajib untuk regresi linear',
      'Jika asumsi tidak terpenuhi, pertimbangkan transformasi data',
      'Outlier dapat menyebabkan pelanggaran asumsi',
    ],
  },
  5: {
    title: 'Analisis Regresi dan Uji Hipotesis',
    subtitle: 'Inti dari penelitian eksplanatori untuk mengukur pengaruh X terhadap Y',
    icon: TrendingUp,
    color: 'violet',
    gradient: 'from-violet-500 to-violet-600',
    content: [
      {
        title: 'Regresi Linear',
        description:
          'Menganalisis pengaruh variabel independen terhadap dependen.',
        icon: TrendingUp,
        details: [
          'Menu: Analyze → Regression → Linear',
          'Dependent: Variabel Y (variabel terikat)',
          'Independent(s): Variabel X (variabel bebas)',
          'Method: Enter (masukkan semua variabel sekaligus)',
        ],
      },
      {
        title: 'Koefisien Determinasi (R²)',
        description:
          'Melihat seberapa besar persentase pengaruh variabel X terhadap Y.',
        icon: TrendingUp,
        details: [
          'Lihat nilai R Square pada output Model Summary',
          'R² = 0,75 berarti 75% variasi Y dijelaskan oleh X',
          'Sisanya (25%) dijelaskan oleh variabel lain',
          'Semakin tinggi R², semakin baik model',
        ],
      },
      {
        title: 'Uji F (Simultan)',
        description:
          'Menguji apakah semua variabel independen bersama-sama berpengaruh signifikan.',
        icon: TrendingUp,
        details: [
          'Lihat tabel ANOVA pada output',
          'Hipotesis diterima jika Sig. < 0,05',
          'Artinya: Minimal ada satu X yang berpengaruh terhadap Y',
          'Jika Sig. > 0,05, model regresi tidak valid',
        ],
      },
      {
        title: 'Uji t (Parsial)',
        description:
          'Menguji pengaruh masing-masing variabel independen secara individu.',
        icon: TrendingUp,
        details: [
          'Lihat tabel Coefficients pada output',
          'Hipotesis diterima untuk setiap X jika Sig. < 0,05',
          'Lihat arah hubungan dari nilai B (positif/negatif)',
          'B positif = hubungan searah, B negatif = berlawanan',
        ],
      },
    ],
    tips: [
      'Uji F terlebih dahulu, baru uji t',
      'Jika uji F tidak signifikan, uji t tidak perlu dilanjutkan',
      'Perhatikan arah koefisien (B) untuk interpretasi',
    ],
  },
  6: {
    title: 'Interpretasi Hasil dan AI',
    subtitle: 'Memberikan makna pada angka statistik yang muncul',
    icon: Brain,
    color: 'emerald',
    gradient: 'from-emerald-500 to-emerald-600',
    content: [
      {
        title: 'Arah Hubungan',
        description:
          'Interpretasi arah hubungan dari koefisien regresi (B).',
        icon: ArrowRight,
        details: [
          'B positif (+): Hubungan searah',
          'Contoh: Jika motivasi naik 1 poin, kinerja naik 0,5 poin',
          'B negatif (-): Hubungan berlawanan arah',
          'Contoh: Jika stres naik 1 poin, kinerja turun 0,3 poin',
        ],
      },
      {
        title: 'AI Output Assistant',
        description:
          'Fitur bawaan SPSS v31+ untuk penjelasan hasil analisis.',
        icon: Brain,
        details: [
          'Powered by watsonx.ai',
          'Klik ikon AI pada output window',
          'Dapatkan penjelasan dalam bahasa yang mudah dipahami',
          'Termasuk rekomendasi untuk analisis selanjutnya',
        ],
      },
      {
        title: 'Penyusunan Laporan',
        description:
          'Ubah tabel output SPSS menjadi tabel bersih format APA.',
        icon: CheckCircle,
        details: [
          'Buat tabel ringkasan hasil regresi',
          'Format: Variabel, B, t, Sig., R², F',
          'Gunakan font Times New Roman 12 pt',
          'Cantumkan interpretasi di bawah tabel',
        ],
      },
    ],
    tips: [
      'Jangan hanya menyajikan angka, berikan maknanya',
      'Hubungkan hasil dengan teori yang mendasari',
      'Sertakan implikasi praktis untuk manajemen',
    ],
  },
};

export function StepDetail({ stepNumber }: StepDetailProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const step = stepData[stepNumber as keyof typeof stepData];
  if (!step) return null;

  const Icon = step.icon;

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content) return;

    const ctx = gsap.context(() => {
      // Animate cards on enter
      gsap.fromTo(
        '.detail-card',
        { opacity: 0, y: 40, rotateX: 10 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, [stepNumber]);

  return (
    <section ref={sectionRef} className="relative py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div
            className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${step.gradient} mb-6`}
          >
            <Icon className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            {step.title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {step.subtitle}
          </p>
        </div>

        {/* Content Cards */}
        <div ref={contentRef} className="space-y-6" style={{ perspective: '1000px' }}>
          {step.content.map((item, index) => {
            const ItemIcon = item.icon;
            return (
              <div
                key={index}
                className="detail-card glass-card p-6 sm:p-8 hover:border-white/20 transition-all duration-300 group"
              >
                <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                  {/* Icon */}
                  <div
                    className={`flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br ${step.gradient} flex items-center justify-center group-hover:scale-110 transition-transform`}
                  >
                    <ItemIcon className="w-7 h-7 text-white" />
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-white mb-3">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {item.description}
                    </p>

                    {/* Details List */}
                    <ul className="space-y-2">
                      {item.details.map((detail, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 text-sm text-white/80"
                        >
                          <ArrowRight
                            className={`w-4 h-4 mt-0.5 flex-shrink-0 text-${step.color}-400`}
                          />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Tips Box */}
        <div className="mt-8 glass-card p-6 border-l-4 border-l-yellow-500">
          <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <span className="text-yellow-500">💡</span>
            Tips & Trik
          </h4>
          <ul className="space-y-2">
            {step.tips.map((tip, index) => (
              <li key={index} className="flex items-start gap-3 text-sm text-white/80">
                <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0 text-yellow-500" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
