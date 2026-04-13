import { ref, computed } from 'vue';

// Shared reactive state — satu instance untuk seluruh app
const currentLang = ref('en');

const translations = {
  en: {
    // Navbar
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      portfolio: 'Portfolio',
      team: 'Team',
      cta: 'Free Consultation',
    },

    // Hero
    hero: {
      badge: 'Trusted Technology Partner',
      headline1: 'Optimal IT',
      headline2: 'Solutions for',
      headline3: 'Your Business',
      description: '— delivering innovative and reliable information technology solutions for government agencies, SOEs, and private companies across Indonesia.',
      cta_primary: 'Start Consultation',
      cta_secondary: 'View Portfolio',
      stat1_label: 'Completed Projects',
      stat2_label: 'Years of Experience',
      stat3_label: 'Client Satisfaction',
      card_active: 'Active',
      card_projects: 'Active Projects',
      card_projects_sub: '↑ 4 this month',
      card_uptime: 'Uptime',
      card_uptime_sub: 'Guaranteed SLA',
      card_latest: 'Regional Government Portal',
      card_latest_sub: 'Completed 2 weeks ago',
      chips: ['Web', 'Mobile', 'Cloud', 'Security', 'ERP', 'Consulting'],
    },

    // About
    about: {
      tag: '— About Us',
      headline1: 'Technology that',
      headline2: 'Drives',
      headline3: 'Your Business',
      sub: 'We believe the right technology can transform the way businesses operate — faster, more efficient, more competitive.',
      identity_sub: 'Founded 2018',
      identity_desc: 'An IT company dedicated to delivering innovative and reliable digital solutions for clients across Indonesia.',
      stat1_label: 'Completed Projects',
      stat1_sub: 'Across various industries',
      stat2_label: 'Active Clients',
      stat2_sub: 'Government & private',
      stat3_label: 'Uptime SLA',
      stat3_sub: 'Availability guarantee',
      stat4_label: 'Client Satisfaction',
      stat4_sub: 'Based on survey',
      certs_label: 'Licenses & Certifications',
      v1_title: 'Innovative',
      v1_desc: 'Always adopting the latest technology for competitive solutions.',
      v2_title: 'Results-Oriented',
      v2_desc: 'Focused on real impact and measurable business value.',
      v3_title: 'Reliable',
      v3_desc: 'Dependable systems with SLA, full support, and data security.',
      v4_title: 'Partnership',
      v4_desc: 'Building long-term relationships, not just being a vendor.',
    },

    // Services
    services: {
      tag: '— Our Services',
      headline1: 'Comprehensive',
      headline2: 'IT Solutions',
      sub: 'From initial consultation to implementation and maintenance — PT Tri Solusi Neo Optima is with you at every stage of your digital journey.',
      cta_text: "Can't find what you're looking for?",
      cta_sub: 'Contact us for a custom solution tailored to your specific needs.',
      cta_btn: 'Discuss Now',
      learn_more: 'Learn more',
      items: [
        {
          title: 'Information Systems & ERP',
          desc: 'Integrated information systems — ERP, CRM, HRIS, and custom business management platforms aligned with your company workflow.',
          tags: ['Custom ERP', 'Accounting System', 'HR Management', 'Business Intelligence'],
        },
        {
          title: 'Web Development',
          desc: 'High-performance modern web solutions — portals, SaaS apps, e-government platforms, and large-scale enterprise systems.',
          tags: ['Web App', 'Progressive Web App', 'REST API', 'SEO Optimization'],
        },
        {
          title: 'Mobile App',
          desc: 'Native and cross-platform mobile apps for iOS & Android — intuitive, fast, and secure for business or public needs.',
          tags: ['Flutter', 'React Native', 'iOS & Android', 'Mobile API'],
        },
        {
          title: 'Cloud & IT Infrastructure',
          desc: 'Scalable, secure, and cost-efficient cloud architecture with CI/CD automation, monitoring, and SLA management.',
          tags: ['AWS / GCP / Azure', 'Docker & Kubernetes', 'CI/CD', 'Monitoring'],
        },
        {
          title: 'Cybersecurity',
          desc: 'Comprehensive protection of your digital assets — penetration testing, security audits, encryption, and disaster recovery.',
          tags: ['Penetration Testing', 'Security Audit', 'Data Encryption', 'DRP'],
        },
        {
          title: 'IT Consulting & Digital Transformation',
          desc: 'Strategic guidance from assessment, digital roadmap, technology selection, project management, to knowledge transfer.',
          tags: ['IT Assessment', 'Digital Roadmap', 'Project Mgmt', 'Training'],
        },
      ],
    },

    // Portfolio
    portfolio: {
      tag: '— Portfolio',
      headline1: 'Projects We',
      headline2: 'Have',
      headline3: 'Delivered',
      cta: 'Discuss Your Project',
      view_detail: 'View Detail',
      tabs: ['All', 'Web App', 'Mobile', 'Information System', 'Government'],
      items: [
        {
          title: 'Regional Public Service Portal',
          desc: 'Integrated public service information system for regional government with real-time complaint tracking.',
          category: 'Government', client: 'Regional Gov',
        },
        {
          title: 'Manufacturing ERP System',
          desc: 'Comprehensive ERP platform for production, inventory, finance, and HR management.',
          category: 'Information System', client: 'Private',
        },
        {
          title: 'Mobile Banking App',
          desc: 'Mobile banking app with transfer, payment, investment features and biometric verification.',
          category: 'Mobile', client: 'SOE',
        },
        {
          title: 'E-Procurement Platform',
          desc: 'Digital procurement system compliant with LKPP regulations for government agencies.',
          category: 'Government', client: 'Ministry',
        },
        {
          title: 'Integrated HMIS',
          desc: 'Hospital Management Information System covering medical records, pharmacy, lab, and billing.',
          category: 'Information System', client: 'Private Hospital',
        },
        {
          title: 'B2B Distribution Portal',
          desc: 'B2B web platform for distributor management, ordering, and delivery tracking nationwide.',
          category: 'Web App', client: 'FMCG',
        },
      ],
    },

    // Team
    team: {
      tag: '— Our Team',
      headline1: 'The People',
      headline2: 'Behind',
      headline3: 'TSNO',
      sub: 'Our experienced professional team dedicated to delivering the best IT solutions for every client.',
      join_title: 'Join the TSNO Team',
      join_sub: 'We are looking for top IT talent who want to make a real contribution, grow with a solid team, and build Indonesia through technology.',
      join_btn: 'View Openings',
      join_btn2: 'Send Spontaneous CV',
      linkedin: 'LinkedIn',
      email_label: 'Email',
      status: 'Active',
      members: [
        {
          name: 'Tri Wahyudi', role: 'Chief Executive Officer',
          bio: 'Visionary leader with 12+ years of experience in the IT industry and digital transformation at a national scale.',
          skills: ['Strategy', 'IT Governance', 'Leadership'],
        },
        {
          name: 'Sonia Rahayu', role: 'Chief Technology Officer',
          bio: 'Experienced cloud architect leading enterprise solution development and infrastructure teams.',
          skills: ['Cloud Arch', 'DevOps', 'Security'],
        },
        {
          name: 'Neo Pratama', role: 'Lead Developer',
          bio: 'Full-stack engineer specializing in government information systems and enterprise Java & Laravel apps.',
          skills: ['Vue.js', 'Laravel', 'PostgreSQL'],
        },
        {
          name: 'Optima Dewi', role: 'Project Manager',
          bio: 'PMP-certified PM ensuring every project is delivered on time, within budget, and with quality.',
          skills: ['PMP', 'Agile/Scrum', 'Risk Mgmt'],
        },
      ],
    },

    // Testimonials
    testimonials: {
      tag: '— Client Testimonials',
      headline1: 'What Our',
      headline2: 'Clients',
      headline3: 'Say about TSNO',
      rating_label: ['Average Rating', 'On Time', 'Satisfied Clients'],
      featured_text: '"PT Tri Solusi Neo Optima successfully built our public service portal in a very short time with quality exceeding our expectations. The system runs stably and is easy for residents to use."',
      featured_name: 'Budi Santoso',
      featured_role: 'Head of IT Department · City Government',
      clients_label: 'Trusted By',
      items: [
        {
          name: 'Rini Wulandari', role: 'VP Operations', company: 'PT Maju Bersama',
          text: 'The ERP implemented by TSNO transformed how we work. Operational efficiency increased 40% in the first 3 months. Previously manual processes are now fully automated.',
        },
        {
          name: 'Hendra Kurniawan', role: 'IT Director', company: 'Regional Bank',
          text: 'Our mobile banking app received an amazing response. The TSNO team was very professional in understanding banking needs and strict OJK regulations.',
        },
        {
          name: 'Dewi Pertiwi', role: 'Head of Procurement', company: 'Ministry X',
          text: 'The e-procurement system built by TSNO helped us meet LKPP standards while significantly speeding up the procurement process. Transparency has increased drastically.',
        },
        {
          name: 'dr. Ahmad Fauzi', role: 'Hospital Director', company: 'Harapan Sehat Hospital',
          text: "The HMIS from TSNO integrates all hospital units. Patient service time has been reduced by nearly 50%, and electronic medical records run smoothly.",
        },
        {
          name: 'Irwan Setiawan', role: 'IT Manager', company: 'Distribution Company',
          text: "TSNO's after-sales support is very responsive. Every issue is handled quickly and professionally. They have truly become our long-term trusted IT partner.",
        },
      ],
    },

    // Contact
    contact: {
      tag: '— Contact Us',
      headline1: 'Ready to Start',
      headline2: 'a Project',
      headline3: 'Together?',
      sub: 'Free initial consultation, no commitment. We will respond within 1 × 24 business hours.',
      form_title: 'Send a Message',
      name: 'Full Name', name_ph: 'Your Name',
      position: 'Job Title', position_ph: 'Title / Position',
      email: 'Email', email_ph: 'email@company.com',
      phone: 'Phone Number', phone_ph: '+62 812-xxxx-xxxx',
      company: 'Company / Institution', company_ph: 'Name of company or institution',
      service_label: 'Service Needed',
      message: 'Requirements Detail', message_ph: 'Briefly describe your project needs...',
      submit: 'Send Message Now',
      sending: 'Sending...',
      success: 'Message sent! Our team will contact you soon.',
      cert_label: 'Legality & Certifications',
      info: {
        address_label: 'Office Address',
        address_val: 'Jl. Gatot Subroto Kav. 51, South Jakarta 12950',
        phone_label: 'Phone / WhatsApp',
        phone_val: '+62 21-5555-8888',
        email_label: 'Email',
        email_val: 'info@trisolusineoptima.co.id',
        hours_label: 'Working Hours',
        hours_val: 'Monday – Friday, 08:00 – 17:00 WIB',
      },
      services: ['Information System/ERP', 'Web Development', 'Mobile App', 'Cloud & Infra', 'Cybersecurity', 'IT Consulting'],
    },

    // Footer
    footer: {
      tagline: 'Trusted information technology partner for digital transformation of government agencies, SOEs, and private companies in Indonesia.',
      address_label: 'Address',
      address: 'Jl. Gatot Subroto Kav. 51\nSouth Jakarta 12950',
      nib_label: 'Registered at Ministry of Law and Human Rights RI',
      newsletter_title: 'TSNO Newsletter',
      newsletter_sub: 'Technology updates, digital insights, and the latest news from our team.',
      subscribe: 'Subscribe',
      subscribe_ph: 'email@company.com',
      subscribe_msg: "Thank you! {email} has been subscribed to TSNO's newsletter.",
      copyright: '© {year} PT Tri Solusi Neo Optima. All rights reserved.',
      links: {
        services: {
          title: 'Services',
          items: ['Information Systems', 'Web Development', 'Mobile App', 'Cloud & Infra', 'Cybersecurity', 'IT Consulting'],
        },
        company: {
          title: 'Company',
          items: ['About Us', 'Our Team', 'Careers', 'Blog & Articles', 'Portfolio'],
        },
        support: {
          title: 'Support',
          items: ['FAQ', 'Helpdesk 24/7', 'SLA & Support', 'Contact Us', 'System Status'],
        },
      },
      legal: ['Privacy Policy', 'Terms & Conditions', 'Data Security'],
    },
  },

  // ─────────────────────────────────────────
  // BAHASA INDONESIA
  // ─────────────────────────────────────────
  id: {
    nav: {
      home: 'Beranda',
      about: 'Tentang',
      services: 'Layanan',
      portfolio: 'Portfolio',
      team: 'Tim',
      cta: 'Konsultasi Gratis',
    },

    hero: {
      badge: 'Mitra Teknologi Terpercaya',
      headline1: 'Solusi IT',
      headline2: 'Optimal untuk',
      headline3: 'Bisnis Anda',
      description: '— menghadirkan solusi teknologi informasi inovatif dan andal untuk instansi pemerintah, BUMN, dan perusahaan swasta di seluruh Indonesia.',
      cta_primary: 'Mulai Konsultasi',
      cta_secondary: 'Lihat Portfolio',
      stat1_label: 'Proyek Selesai',
      stat2_label: 'Tahun Pengalaman',
      stat3_label: 'Kepuasan Klien',
      card_active: 'Aktif',
      card_projects: 'Proyek Aktif',
      card_projects_sub: '↑ 4 bulan ini',
      card_uptime: 'Uptime',
      card_uptime_sub: 'SLA Terjamin',
      card_latest: 'Portal Pemda Kabupaten',
      card_latest_sub: 'Selesai 2 minggu lalu',
      chips: ['Web', 'Mobile', 'Cloud', 'Security', 'ERP', 'Konsultan'],
    },

    about: {
      tag: '— Tentang Kami',
      headline1: 'Teknologi yang',
      headline2: 'Menggerakkan',
      headline3: 'Bisnis Anda',
      sub: 'Kami percaya bahwa teknologi yang tepat dapat mengubah cara kerja bisnis — lebih cepat, lebih efisien, lebih kompetitif.',
      identity_sub: 'Berdiri Sejak 2018',
      identity_desc: 'Perusahaan teknologi informasi yang berdedikasi menghadirkan solusi digital inovatif dan andal bagi klien di seluruh Indonesia.',
      stat1_label: 'Proyek Selesai',
      stat1_sub: 'Berbagai sektor industri',
      stat2_label: 'Klien Aktif',
      stat2_sub: 'Pemerintah & swasta',
      stat3_label: 'Uptime SLA',
      stat3_sub: 'Jaminan ketersediaan',
      stat4_label: 'Kepuasan Klien',
      stat4_sub: 'Berdasarkan survei',
      certs_label: 'Legalitas & Sertifikasi',
      v1_title: 'Inovatif',
      v1_desc: 'Selalu adopsi teknologi terbaru untuk solusi yang kompetitif.',
      v2_title: 'Berorientasi Hasil',
      v2_desc: 'Fokus pada dampak nyata dan nilai bisnis yang terukur.',
      v3_title: 'Terpercaya',
      v3_desc: 'Sistem andal dengan SLA, dukungan penuh, dan keamanan data.',
      v4_title: 'Kemitraan',
      v4_desc: 'Membangun relasi jangka panjang, bukan sekadar vendor.',
    },

    services: {
      tag: '— Layanan Kami',
      headline1: 'Solusi IT',
      headline2: 'End-to-End',
      sub: 'Dari konsultasi awal hingga implementasi dan pemeliharaan — PT Tri Solusi Neo Optima hadir di setiap tahap perjalanan digital Anda.',
      cta_text: 'Tidak menemukan yang Anda cari?',
      cta_sub: 'Hubungi kami untuk solusi custom sesuai kebutuhan spesifik Anda.',
      cta_btn: 'Diskusi Sekarang',
      learn_more: 'Pelajari lebih lanjut',
      items: [
        {
          title: 'Sistem Informasi & ERP',
          desc: 'Pengembangan sistem informasi terintegrasi — ERP, CRM, HRIS, dan platform manajemen bisnis custom sesuai alur kerja perusahaan Anda.',
          tags: ['ERP Custom', 'Sistem Akuntansi', 'Manajemen SDM', 'Business Intelligence'],
        },
        {
          title: 'Pengembangan Web',
          desc: 'Solusi web modern berkinerja tinggi — portal, aplikasi SaaS, platform e-government, hingga sistem enterprise skala besar.',
          tags: ['Web App', 'Progressive Web App', 'REST API', 'Optimasi SEO'],
        },
        {
          title: 'Aplikasi Mobile',
          desc: 'Aplikasi mobile native dan cross-platform untuk iOS & Android — intuitif, cepat, dan aman untuk kebutuhan bisnis maupun publik.',
          tags: ['Flutter', 'React Native', 'iOS & Android', 'Mobile API'],
        },
        {
          title: 'Cloud & Infrastruktur IT',
          desc: 'Perancangan arsitektur cloud yang skalabel, aman, dan hemat biaya dengan CI/CD automation, monitoring, dan manajemen SLA.',
          tags: ['AWS / GCP / Azure', 'Docker & Kubernetes', 'CI/CD', 'Monitoring'],
        },
        {
          title: 'Keamanan Siber',
          desc: 'Perlindungan menyeluruh aset digital Anda — dari penetration testing, audit keamanan, enkripsi, hingga disaster recovery planning.',
          tags: ['Penetration Testing', 'Security Audit', 'Enkripsi Data', 'DRP'],
        },
        {
          title: 'Konsultasi & Transformasi Digital',
          desc: 'Pendampingan strategis dari assessment, roadmap digital, pemilihan teknologi, manajemen proyek, hingga transfer knowledge tim Anda.',
          tags: ['IT Assessment', 'Digital Roadmap', 'Project Mgmt', 'Pelatihan'],
        },
      ],
    },

    portfolio: {
      tag: '— Portfolio',
      headline1: 'Proyek yang',
      headline2: 'Telah Kami',
      headline3: 'Wujudkan',
      cta: 'Diskusikan Proyek Anda',
      view_detail: 'Lihat Detail',
      tabs: ['Semua', 'Web App', 'Mobile', 'Sistem Informasi', 'Pemerintahan'],
      items: [
        {
          title: 'Portal Layanan Publik Daerah',
          desc: 'Sistem informasi pelayanan publik terintegrasi untuk pemerintah daerah dengan tracking pengaduan real-time.',
          category: 'Pemerintahan', client: 'Pemda',
        },
        {
          title: 'Sistem ERP Manufaktur',
          desc: 'Platform ERP komprehensif untuk manajemen produksi, inventori, keuangan, dan SDM perusahaan manufaktur.',
          category: 'Sistem Informasi', client: 'Swasta',
        },
        {
          title: 'Aplikasi Mobile Banking',
          desc: 'Aplikasi mobile banking dengan fitur transfer, pembayaran, investasi, dan verifikasi biometrik.',
          category: 'Mobile', client: 'BUMN',
        },
        {
          title: 'Platform E-Procurement',
          desc: 'Sistem pengadaan barang dan jasa digital sesuai regulasi LKPP untuk instansi pemerintah.',
          category: 'Pemerintahan', client: 'Kementerian',
        },
        {
          title: 'SIMRS Terintegrasi',
          desc: 'Sistem Informasi Manajemen Rumah Sakit meliputi rekam medis, apotek, lab, dan billing pasien.',
          category: 'Sistem Informasi', client: 'RS Swasta',
        },
        {
          title: 'Portal B2B Distribusi',
          desc: 'Platform web B2B untuk manajemen distributor, pemesanan, dan monitoring pengiriman produk nasional.',
          category: 'Web App', client: 'FMCG',
        },
      ],
    },

    team: {
      tag: '— Tim Kami',
      headline1: 'Orang-Orang',
      headline2: 'di Balik',
      headline3: 'TSNO',
      sub: 'Tim profesional berpengalaman yang berdedikasi menghadirkan solusi IT terbaik untuk setiap klien kami.',
      join_title: 'Bergabung dengan Tim TSNO',
      join_sub: 'Kami mencari talenta IT terbaik yang ingin berkontribusi nyata, berkembang bersama tim yang solid, dan membangun Indonesia melalui teknologi.',
      join_btn: 'Lihat Lowongan',
      join_btn2: 'Kirim CV Spontan',
      linkedin: 'LinkedIn',
      email_label: 'Email',
      status: 'Aktif',
      members: [
        {
          name: 'Tri Wahyudi', role: 'Direktur Utama',
          bio: 'Visioner dengan 12+ tahun pengalaman di industri IT dan transformasi digital perusahaan skala nasional.',
          skills: ['Strategy', 'IT Governance', 'Leadership'],
        },
        {
          name: 'Sonia Rahayu', role: 'Direktur Teknis',
          bio: 'Arsitek cloud berpengalaman, memimpin tim pengembangan solusi enterprise dan infrastruktur.',
          skills: ['Cloud Arch', 'DevOps', 'Security'],
        },
        {
          name: 'Neo Pratama', role: 'Lead Developer',
          bio: 'Full-stack engineer spesialis sistem informasi pemerintahan dan aplikasi enterprise Java & Laravel.',
          skills: ['Vue.js', 'Laravel', 'PostgreSQL'],
        },
        {
          name: 'Optima Dewi', role: 'Project Manager',
          bio: 'PM bersertifikat PMP yang menjamin setiap proyek selesai tepat waktu, sesuai anggaran, berkualitas.',
          skills: ['PMP', 'Agile/Scrum', 'Risk Mgmt'],
        },
      ],
    },

    testimonials: {
      tag: '— Testimoni Klien',
      headline1: 'Kata Mereka',
      headline2: 'tentang',
      headline3: 'TSNO',
      rating_label: ['Rating Rata-rata', 'Tepat Waktu', 'Klien Puas'],
      featured_text: '"PT Tri Solusi Neo Optima berhasil membangun portal layanan publik kami dalam waktu yang sangat singkat dengan kualitas melebihi ekspektasi. Sistem berjalan stabil dan mudah digunakan warga."',
      featured_name: 'Budi Santoso',
      featured_role: 'Kepala Dinas IT · Pemerintah Kota',
      clients_label: 'Dipercaya oleh',
      items: [
        {
          name: 'Rini Wulandari', role: 'VP Operations', company: 'PT Maju Bersama',
          text: 'ERP yang diimplementasikan TSNO mengubah cara kerja kami. Efisiensi operasional meningkat 40% dalam 3 bulan pertama. Proses yang dulunya manual kini terotomasi penuh.',
        },
        {
          name: 'Hendra Kurniawan', role: 'Direktur IT', company: 'Bank Daerah',
          text: 'Aplikasi mobile banking kami mendapat sambutan luar biasa. Tim TSNO sangat profesional memahami kebutuhan perbankan dan regulasi OJK yang ketat.',
        },
        {
          name: 'Dewi Pertiwi', role: 'Kepala Pengadaan', company: 'Kementerian X',
          text: 'Sistem e-procurement yang dibangun TSNO membantu kami memenuhi standar LKPP sekaligus mempercepat proses pengadaan. Transparansi meningkat drastis.',
        },
        {
          name: 'dr. Ahmad Fauzi', role: 'Direktur RS', company: 'RS Harapan Sehat',
          text: 'SIMRS dari TSNO mengintegrasikan seluruh unit rumah sakit kami. Waktu pelayanan pasien berkurang hampir 50%, rekam medis elektronik berjalan lancar.',
        },
        {
          name: 'Irwan Setiawan', role: 'IT Manager', company: 'Perusahaan Distribusi',
          text: 'Dukungan purna jual TSNO sangat responsif. Setiap isu ditangani cepat dan profesional. Mereka benar-benar menjadi mitra IT jangka panjang kami.',
        },
      ],
    },

    contact: {
      tag: '— Hubungi Kami',
      headline1: 'Siap Memulai',
      headline2: 'Proyek',
      headline3: 'Bersama?',
      sub: 'Konsultasi awal gratis, tanpa komitmen. Kami akan merespons dalam 1 × 24 jam kerja.',
      form_title: 'Kirim Pesan',
      name: 'Nama Lengkap', name_ph: 'Nama Anda',
      position: 'Jabatan', position_ph: 'Jabatan / Posisi',
      email: 'Email', email_ph: 'email@perusahaan.com',
      phone: 'No. Telepon', phone_ph: '+62 812-xxxx-xxxx',
      company: 'Instansi / Perusahaan', company_ph: 'Nama instansi atau perusahaan',
      service_label: 'Layanan yang Dibutuhkan',
      message: 'Detail Kebutuhan', message_ph: 'Jelaskan kebutuhan proyek Anda secara singkat...',
      submit: 'Kirim Pesan Sekarang',
      sending: 'Mengirim...',
      success: 'Pesan terkirim! Tim kami akan segera menghubungi Anda.',
      cert_label: 'Legalitas & Sertifikasi',
      info: {
        address_label: 'Alamat Kantor',
        address_val: 'Jl. Gatot Subroto Kav. 51, Jakarta Selatan 12950',
        phone_label: 'Telepon / WhatsApp',
        phone_val: '+62 21-5555-8888',
        email_label: 'Email',
        email_val: 'info@trisolusineoptima.co.id',
        hours_label: 'Jam Kerja',
        hours_val: 'Senin – Jumat, 08.00 – 17.00 WIB',
      },
      services: ['Sistem Informasi/ERP', 'Pengembangan Web', 'Aplikasi Mobile', 'Cloud & Infra', 'Keamanan Siber', 'Konsultasi IT'],
    },

    footer: {
      tagline: 'Mitra teknologi informasi terpercaya untuk transformasi digital instansi pemerintah, BUMN, dan perusahaan swasta Indonesia.',
      address_label: 'Alamat',
      address: 'Jl. Gatot Subroto Kav. 51\nJakarta Selatan 12950',
      nib_label: 'Terdaftar di Kementerian Hukum & HAM RI',
      newsletter_title: 'Newsletter TSNO',
      newsletter_sub: 'Update teknologi, insight digital, dan berita terbaru dari tim kami.',
      subscribe: 'Subscribe',
      subscribe_ph: 'email@perusahaan.com',
      subscribe_msg: 'Terima kasih! {email} berhasil berlangganan newsletter TSNO.',
      copyright: '© {year} PT Tri Solusi Neo Optima. Semua hak dilindungi.',
      links: {
        services: {
          title: 'Layanan',
          items: ['Sistem Informasi', 'Pengembangan Web', 'Aplikasi Mobile', 'Cloud & Infra', 'Keamanan Siber', 'Konsultasi IT'],
        },
        company: {
          title: 'Perusahaan',
          items: ['Tentang Kami', 'Tim Kami', 'Karir', 'Blog & Artikel', 'Portofolio'],
        },
        support: {
          title: 'Dukungan',
          items: ['FAQ', 'Helpdesk 24/7', 'SLA & Dukungan', 'Hubungi Kami', 'Status Sistem'],
        },
      },
      legal: ['Kebijakan Privasi', 'Syarat & Ketentuan', 'Keamanan Data'],
    },
  },
};

export function useLanguage() {
  const t = computed(() => translations[currentLang.value]);

  const toggleLang = () => {
    currentLang.value = currentLang.value === 'en' ? 'id' : 'en';
  };

  const setLang = (lang) => {
    if (translations[lang]) currentLang.value = lang;
  };

  return { lang: currentLang, t, toggleLang, setLang };
}
