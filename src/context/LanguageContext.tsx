import React, { createContext, useContext, useState } from 'react';

export type Language = 'ID' | 'EN';

export interface Translations {
  navbar: {
    officialAgency?: string;
    promoText: string;
    couponLabel: string;
    couponCode: string;
    copiedText: string;
    languageLabel: string;
    navHome: string;
    navProcess: string;
    navFeatures: string;
    navPricing: string;
    navPortfolio: string;
    navFaq: string;
  };
  hero: {
    titlePrefix: string;
    freeWord: string;
    subtitle: string;
    ctaConsult: string;
    ctaFeatures: string;
    partnerLabel?: string;
    bentoCdnBadge: string;
    bentoCdnTitle: string;
    bentoCdnDesc: string;
    stat1Value: string;
    stat1Label: string;
    stat1Badge: string;
    stat2Value: string;
    stat2Label: string;
    stat2Badge: string;
    reviews: Array<{
      id: number;
      quote: string;
      name: string;
      role: string;
      avatar: string;
      rating: number;
    }>;
  };
  brand: {
    title: string;
    desc: string;
  };
  techStack: {
    badge: string;
    title: string;
    subtitle: string;
    items: Array<{
      id: string;
      name: string;
      category: string;
      logo: string;
      logoClass?: string;
    }>;
  };
  process: {
    title: string;
    subtitle: string;
    steps: Array<{
      number: string;
      stepBadge: string;
      title: string;
      description: string;
      icon: string;
      tags: string[];
    }>;
    bottomTitle: string;
    bottomDesc: string;
    bottomCta: string;
  };
  features: {
    title: string;
    items: Array<{
      icon: string;
      title: string;
      desc: string;
    }>;
  };
  pricing: {
    badge: string;
    title: string;
    subtitle: string;
    featuresTitle: string;
    plans: Array<{
      id: string;
      name: string;
      desc: string;
      price: string;
      period: string;
      discountNote?: string;
      discountPrice?: string;
      discountNote2?: string;
      discountPrice2?: string;
      buttonText: string;
      buttonStyle: 'outline' | 'filled' | 'contact';
      badgeText?: string;
    }>;
    featureRows: Array<{
      name: string;
      basic: string | boolean;
      plus: string | boolean;
      priority: string | boolean;
    }>;
    aiComparison: {
      badge: string;
      title: string;
      subtitle: string;
      subtitleMobile?: string;
      headers: {
        feature: string;
        webteam: string;
        lovable: string;
        emergent: string;
      };
      rows: Array<{
        feature: string;
        webteam: string;
        webteamTag?: string;
        lovable: string;
        lovableTag?: string;
        emergent: string;
        emergentTag?: string;
      }>;
      summaryBadge: string;
      summaryTitle: string;
      summaryText: string;
      summaryTextMobile?: string;
      ctaButton: string;
    };
  };
  cardSwap: {
    title: string;
    subtitle: string;
    previewLabel: string;
    openDemo: string;
    showcaseItems: Array<{
      id: number;
      headerTag: string;
      title: string;
      subtitle: string;
      tags: string[];
      image: string;
      demoUrl: string;
    }>;
  };
  personalWork: {
    badge: string;
    title: string;
    subtitle: string;
    openDemo: string;
    viewCode?: string;
    items: Array<{
      id: number;
      title: string;
      subtitle: string;
      category: string;
      tags: string[];
      description: string;
      image: string;
      demoUrl: string;
      githubUrl?: string;
      planBadge?: string;
    }>;
  };
  faq: {
    title: string;
    subtitle: string;
    items: Array<{
      id: number;
      question: string;
      answer: string;
    }>;
  };
  cta: {
    title: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    messagePlaceholder: string;
    submitBtn: string;
    successTitle: string;
    successDesc: string;
  };
  footer: {
    brandDesc: string;
    navTitle: string;
    navLinks: Array<{ label: string; href: string }>;
    servicesTitle: string;
    servicesLinks: string[];
    contactTitle: string;
    copyright: string;
    privacy: string;
    terms: string;
    backToTop: string;
  };
  consultModal: {
    badge: string;
    title: string;
    desc: string;
    namePlaceholder: string;
    phonePlaceholder: string;
    pkg2Year: string;
    pkg1Year: string;
    pkgCustom: string;
    notesLabel: string;
    notesPlaceholder: string;
    submitBtn: string;
  };
  compare: {
    badge: string;
    title: string;
    subtitle: string;
    beforeLabel: string;
    afterLabel: string;
    dragHint: string;
    presetAI: string;
    presetSplit: string;
    presetCustom: string;
    highlightsTitle: string;
    highlights: Array<{
      icon: string;
      title: string;
      desc: string;
    }>;
  };
}

const translationsData: Record<Language, Translations> = {
  ID: {
    navbar: {
      officialAgency: 'Agensi Resmi',
      promoText: 'Dapatkan harga eksklusif di bulan pertama',
      couponLabel: 'Kode Kupon:',
      couponCode: 'WEBTEAM1ST',
      copiedText: 'Tersalin!',
      languageLabel: 'Bahasa:',
      navHome: 'Beranda',
      navProcess: 'Cara Kerja',
      navFeatures: 'Keunggulan',
      navPricing: 'Pricing',
      navPortfolio: 'Portofolio',
      navFaq: 'FAQ',
    },
    hero: {
      titlePrefix: 'Solusi Website Cepat Pebisnis, ',
      freeWord: 'Tanpa Pusing Terima Beres',
      subtitle:
        'Cukup bayar paket bulanan paling terjangkau, website Anda langsung tampil live dengan desain profesional yang alami dan tidak kaku seperti AI! Jauh lebih unggul daripada membayar biaya front-end jutaan rupiah di awal. Solusi tepat untuk Anda yang tidak punya waktu mengurus website. Pembayaran per bulan, bebas batalkan kapan saja!',
      ctaConsult: 'Konsultasi Gratis',
      ctaFeatures: 'Lihat Keunggulan',
      partnerLabel: 'Teknologi & Infrastruktur Utama Kami:',
      bentoCdnBadge: 'Managed Web & Cloud System',
      bentoCdnTitle: 'Platform Website Siap Tampil & Fast Load',
      bentoCdnDesc: 'Tampilan modern, performa tinggi, dan 100% diurus tim Webteam tanpa menyita waktu Anda.',
      stat1Value: 'Rp 0',
      stat1Label: 'Biaya Front-End Awal (Hemat Jutaan Rupiah)',
      stat1Badge: 'Tanpa DP Front-End',
      stat2Value: '100%',
      stat2Label: 'Full Managed & Bebas Batal Kapan Saja',
      stat2Badge: 'Bebas Kontrak',
      reviews: [
        {
          id: 1,
          quote:
            '"Proyek toko baju saya langsung tampil live tanpa perlu bayar front-end jutaan rupiah di awal. Cukup bayar paket bulanan hemat, beres!"',
          name: 'Rina Setyowati',
          role: 'Owner Batik Modern (Yogyakarta)',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
          rating: 5,
        },
        {
          id: 2,
          quote:
            '"Saya tidak punya waktu sama sekali buat urus teknis web. Bersama Webteam semuanya diurus full, kalau mau stop juga bebas batalkan kapan aja."',
          name: 'Budi Santoso',
          role: 'Founder Kopi Senja (Bandung)',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
          rating: 5,
        },
        {
          id: 3,
          quote:
            '"Awalnya ragu karena biasanya bikin web butuh jutaan buat front-end dev. Ternyata di sini bayar bulanan terjangkau web langsung tampil!"',
          name: 'Dewi Sartika',
          role: 'Manager Crafting.id (Jakarta)',
          avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80',
          rating: 5,
        },
        {
          id: 4,
          quote:
            '"Orderan catering melonjak 3x lipat. Praktis banget tanpa menyita waktu saya untuk maintenance web. Sangat recommended!"',
          name: 'Hendra Wijaya',
          role: 'Owner Catering Nusantara (Surabaya)',
          avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80',
          rating: 5,
        },
      ],
    },
    brand: {
      title: 'KLIEN KAMI',
      desc: 'Klien resmi kami saat ini adalah Noble Game dari Indonesia. Kami siap membantu bisnis dan brand Anda memiliki website live impian tanpa modal besar di awal dan tanpa ribet urusan teknis.',
    },
    techStack: {
      badge: 'Teknologi & Engine Agensi',
      title: 'Teknologi Utama Yang Kami Gunakan',
      subtitle: 'Setiap website dan web application buatan Webteam Agency ditenagai oleh kombinasi cloud hosting berkecepatan tinggi, framework performa tinggi, dan mesin kecerdasan buatan (AI) mutakhir.',
      items: [
        { id: '1', name: 'Claude AI', category: 'AI Engine & Smart Automation', logo: '/Claude_Logo_2023.png', logoClass: 'claude-logo' },
        { id: '2', name: 'Moonshot AI', category: 'Smart AI Reasoning System', logo: '/Moonshot AI Logo - Black - 12539x2048 - zonalogo.com.png', logoClass: 'moonshot-logo' },
        { id: '3', name: 'Grok AI', category: 'Real-Time AI Data Processing', logo: '/grok-logo-png_seeklogo-613403.png', logoClass: 'grok-logo' },
        { id: '4', name: 'AWS (Amazon Web Services)', category: 'High-Performance Cloud Infrastructure', logo: '/amazon-web-services-logo-png_seeklogo-532166.png', logoClass: 'aws-logo' },
        { id: '5', name: 'ChatGPT / OpenAI', category: 'Generative AI & Language Engine', logo: '/ChatGPT Image Aug 9, 2026, 10_09_44 AM.png', logoClass: 'chatgpt-logo' },
        { id: '6', name: 'Laravel Framework', category: 'Robust Core Back-End Engine', logo: '/laravel-seeklogo.png', logoClass: 'laravel-logo' },
      ],
    },
    process: {
      title: '5 Langkah Punya Website Live Tanpa Ribet',
      subtitle: 'Website langsung tampil dengan paket bulanan paling rendah. Tanpa biaya front-end di awal, 100% diurus tim kami.',
      steps: [
        {
          number: '01',
          stepBadge: 'Langkah 1 • Hemat Modal',
          title: 'Pilih Paket Terjangkau',
          description:
            'Tidak ada biaya front-end jutaan rupiah di awal. Cukup pilih paket bulanan paling rendah yang sesuai dengan kebutuhan bisnis Anda.',
          icon: 'ri-wallet-3-line',
          tags: ['💳 Bayar Per Bulan', '🔒 Tanpa DP Front-End'],
        },
        {
          number: '02',
          stepBadge: 'Langkah 2 • Diskusi Bebas',
          title: 'Diskusi Kebutuhan & Konten',
          description:
            'Sampaikan kebutuhan, fitur, dan materi website Anda melalui diskusi mudah dan cepat bersama tim ahli kami.',
          icon: 'ri-chat-history-line',
          tags: ['💬 Konsultasi Gratis', '📋 Penyesuaian Kebutuhan'],
        },
        {
          number: '03',
          stepBadge: 'Langkah 3 • Instant Setup',
          title: 'Website Langsung Tampil Live',
          description:
            'Tim desainer & developer profesional kami langsung memproses front-end dan sistem website agar siap mengudara dan langsung tampil aktif.',
          icon: 'ri-rocket-2-line',
          tags: ['⚡ Langsung Live', '🎨 Desain Modern & Cepat'],
        },
        {
          number: '04',
          stepBadge: 'Langkah 4 • Bebas Ribet',
          title: 'Hemat Waktu (Full Managed)',
          description:
            'Tidak punya waktu mengurus website? Segala urusan server hosting, SSL, backup, hingga pemeliharaan teknis 100% ditangani tim Webteam.',
          icon: 'ri-shield-flash-line',
          tags: ['⏱️ Hemat Waktu Anda', '🛠️ Managed Support 24/7'],
        },
        {
          number: '05',
          stepBadge: 'Langkah 5 • Fleksibel',
          title: 'Bebas Batal Kapan Saja (Tanpa Kontrak)',
          description:
            'Pembayaran dilakukan per bulan tanpa keterikatan kontrak jangka panjang. Jika tidak lagi dibutuhkan, Anda bebas membatalkan dan meninggalkan layanan kapan pun.',
          icon: 'ri-checkbox-circle-line',
          tags: ['🔓 Tanpa Kontrak', '🚪 Bebas Batalkan Kapan Saja'],
        },
      ],
      bottomTitle: 'Siap Punya Website Langsung Live Hari Ini?',
      bottomDesc: 'Mulai dengan biaya paling terjangkau, bayar bulanan, dan tanpa pusing urus teknis.',
      bottomCta: 'Mulai Diskusi Kebutuhan',
    },
    compare: {
      badge: 'KOMPARASI VISUAL DESAIN',
      title: 'Generic AI vs Webteam',
      subtitle: 'Geser slider di bawah ini untuk membandingkan secara langsung kualitas tampilan template biasa/AI dengan hasil karya eksklusif Webteam Agency.',
      beforeLabel: 'Desain Template Generik / AI',
      afterLabel: 'Hasil Karya Webteam Agency',
      dragHint: 'Geser Kiri / Kanan Untuk Membandingkan',
      presetAI: '75% AI Generic',
      presetSplit: '50/50 Split',
      presetCustom: '75% Webteam Custom',
      highlightsTitle: 'Mengapa Sentuhan Desainer Manusia Jauh Lebih Unggul?',
      highlights: [
        {
          icon: 'ri-palette-line',
          title: 'Estetika Visual & Karakter',
          desc: 'Desain manusia kaya nuansa emosional dan elemen visual terkurasi, tidak kaku atau generik seperti AI.',
        },
        {
          icon: 'ri-layout-masonry-line',
          title: 'UX & Responsivitas Presisi',
          desc: 'Tata letak mikro dipikirkan matang agar nyaman dinavigasi pembeli dari layar HP hingga Desktop.',
        },
        {
          icon: 'ri-trophy-line',
          title: 'Daya Tarik & Konversi Tinggi',
          desc: 'Tampilan premium membangun kredibilitas bisnis seketika dan meningkatkan kepercayaan calon pembeli.',
        },
      ],
    },
    features: {
      title: 'Mengapa Layanan Kami Lebih Unggul & Paling Tepat?',
      items: [
        {
          icon: 'ri-money-dollar-circle-line',
          title: 'Harga Paling Rendah',
          desc: 'Cukup bayar paket bulanan terjangkau, website Anda langsung tampil aktif tanpa perlu mengeluarkan modal besar di awal.',
        },
        {
          icon: 'ri-code-s-slash-line',
          title: 'Bebas Biaya Front-End',
          desc: 'Lebih unggul daripada menyewa dev front-end yang menghabiskan jutaan rupiah di awal. Desain & front-end sudah termasuk dalam paket!',
        },
        {
          icon: 'ri-magic-line',
          title: 'Desain Natural, Tidak Kaku AI',
          desc: 'Dirancang sentuhan desainer profesional. Hasil tampilan berkarakter, estetik, dan tidak generik atau kaku seperti generator AI.',
        },
        {
          icon: 'ri-palette-line',
          title: 'Bebas Pilih Tema Sesuka Hati',
          desc: 'Pilih beragam koleksi tema & gaya visual modern yang dapat Anda kustomisasi sesuai dengan warna & identitas brand Anda.',
        },
        {
          icon: 'ri-time-line',
          title: 'Hemat Waktu & Full Managed',
          desc: 'Solusi tepat bagi Anda yang tidak memiliki waktu untuk mengurus website. Hosting, SSL, maintenance, & server 100% diurus tim Webteam.',
        },
        {
          icon: 'ri-calendar-check-line',
          title: 'Bayar Bulanan & Bebas Batal',
          desc: 'Sistem pembayaran fleksibel per bulan. Tanpa kontrak mengikat, Anda bebas membatalkan dan meninggalkan layanan kapan saja.',
        },
      ],
    },
    cardSwap: {
      title: 'Showcase Portofolio & Karya Terbaik Webteam',
      subtitle: 'Karya terbaik buatan Webteam Agency untuk klien resmi kami, Noble Game.',
      previewLabel: 'Preview Live Link',
      openDemo: 'Buka Website',
      showcaseItems: [
        {
          id: 1,
          headerTag: 'Klien Resmi — Noble Game',
          title: 'Noble Game Box Platform',
          subtitle: 'Noble Game',
          tags: ['Basic Plan'],
          image: '/Client/NobleGame.png',
          demoUrl: 'https://noblegamebox.com',
        },
      ],
    },
    personalWork: {
      badge: 'Hasil Kerja Personal & Eksplorasi Web',
      title: 'Personal Work',
      subtitle: 'Kumpulan eksperimen, landing page, dan proyek buatan tangan berbasis HTML, CSS, & JavaScript.',
      openDemo: 'Live Demo',
      viewCode: 'Source Code',
      items: [
        {
          id: 1,
          title: 'Hotel Website 1',
          subtitle: 'Luxury Resort & Oasis Hotel',
          category: 'Hotel & Resort',
          tags: ['Plus Plan', 'Luxury Resort', 'Booking System'],
          description: 'Desain web hotel & resort mewah dengan fitur kamar suite, oasis pool, sistem reservasi, dan fasilitas eksklusif.',
          image: '/projects/Hotel%20Website/assets/images/hero_oasis_pool.png',
          demoUrl: '/projects/Hotel%20Website/index.html',
          githubUrl: 'https://github.com',
          planBadge: 'Plus Plan',
        },
        {
          id: 2,
          title: 'Hotel Website 2',
          subtitle: 'Oceanfront Suites & Spa Hotel',
          category: 'Hotel & Resort',
          tags: ['Plus Plan', 'Oceanfront Suite', 'Spa & Wellness'],
          description: 'Halaman web hotel bintang lima bertema oceanfront suites dengan galeri interaktif, paket spa, dan pemesanan online.',
          image: '/projects/Hotel%20Website%202/images/hero-1.png',
          demoUrl: '/projects/Hotel%20Website%202/index.html',
          githubUrl: 'https://github.com',
          planBadge: 'Plus Plan',
        },
      ],
    },
    pricing: {
      badge: 'Paket Terjangkau & Perbandingan Fitur',
      title: 'Pilih Paket Bulanan Tanpa Kontrak Mengikat',
      subtitle: 'Website langsung tampil dengan harga paling terjangkau. Pembayaran per bulan, tanpa biaya front-end awal, dan bebas batalkan kapan saja.',
      featuresTitle: 'Fitur Utama Layanan',
      plans: [
        {
          id: 'basic',
          name: 'Basic',
          desc: 'Solusi paling terjangkau khusus Landing Page. Pembayaran bulanan & bebas batalkan kapan saja.',
          price: 'Rp 200.000',
          period: '/ bulan',
          discountNote: 'Setelah 1 thn: Rp 50.000 / bulan (Diskon 75%)',
          buttonText: 'Pilih Basic',
          buttonStyle: 'outline',
        },
        {
          id: 'plus',
          name: 'Plus',
          desc: 'Mencakup Website & Web App (E-Commerce, Aplikasi Custom, dll). Sudah termasuk full managed care & update rutin.',
          price: 'Rp 360.000',
          period: '/ bulan',
          discountNote: 'Setelah 1 thn: Rp 180.000 / bulan (Diskon 50%)',
          discountNote2: 'Khusus web biasa: Rp 54.000 / bulan (Diskon 85%)',
          buttonText: 'Pilih Plus',
          buttonStyle: 'filled',
          badgeText: 'Terpopuler',
        },
        {
          id: 'priority',
          name: 'Priority',
          desc: 'Mencakup Website & Web App (E-Commerce, Aplikasi Custom, dll). Layanan prioritas dengan domain gratis & support 24/7.',
          price: 'Rp 760.000',
          period: '/ bulan',
          discountNote: 'Setelah 1 thn: Rp 456.000 / bulan (Diskon 40%)',
          buttonText: 'Pilih Priority',
          buttonStyle: 'contact',
        },
      ],
      featureRows: [
        {
          name: 'Website Langsung Tampil',
          basic: true,
          plus: true,
          priority: true,
        },
        {
          name: 'Bisa Batalkan & Tinggalkan Kapan Saja',
          basic: true,
          plus: true,
          priority: true,
        },
        {
          name: 'Termasuk Hosting',
          basic: true,
          plus: true,
          priority: true,
        },
        {
          name: 'Efek & Interaksi Animasi',
          basic: false,
          plus: true,
          priority: true,
        },
        {
          name: 'Cakupan & Tipe Website',
          basic: 'Website',
          plus: 'Website & Web App ',
          priority: 'Website & Web App ',
        },
        {
          name: 'Jumlah Halaman Website',
          basic: 'Unlimited (Tanpa Batas)',
          plus: 'Unlimited (Tanpa Batas)',
          priority: 'Unlimited (Tanpa Batas)',
        },
        {
          name: 'Tech Stack (Teknologi)',
          basic: 'Next.js & Laravel',
          plus: 'Next.js & Laravel',
          priority: 'Custom Tech Stack (Bebas Pilih)',
        },
        {
          name: 'Biaya Front-End / Setup Awal',
          basic: 'Rp 0 (Hemat Jutaan)',
          plus: 'Rp 0 (Hemat Jutaan)',
          priority: 'Rp 0 (Hemat Jutaan)',
        },
        {
          name: 'Pengurusan & Technical Maintenance',
          basic: '100% Diurus Tim',
          plus: '100% Diurus Tim',
          priority: '100% Diurus Tim',
        },
        {
          name: 'Respons Support',
          basic: '3rd layer',
          plus: '2nd layer',
          priority: '1st layer',
        },
        {
          name: 'Update & Content Refresh',
          basic: 'Bulanan',
          plus: 'Mingguan',
          priority: 'Mingguan (Prioritas)',
        },
        {
          name: 'Metode Konsultasi',
          basic: 'Chat',
          plus: 'Chat',
          priority: 'Chat + Video Call',
        },
        {
          name: 'Ganti Tema',
          basic: '1x Sebulan',
          plus: '1x Sebulan',
          priority: 'Kapan saja',
        },
        {
          name: 'Source Code',
          basic: 'Setelah 1 tahun langganan',
          plus: 'Setelah 1 tahun langganan',
          priority: 'Setelah 1 tahun langganan',
        },
      ],
      aiComparison: {
        badge: 'Webteam vs AI Builders (Lovable & Emergent)',
        title: 'Mengapa Memilih Webteam',
        subtitle: 'Platform AI seperti Lovable.dev dan Emergent.sh populer untuk vibe coding, namun memerlukan waktu, keahlian prompt, dan debugging manual. Webteam memberikan solusi terima beres 100% managed.',
        subtitleMobile: 'Webteam menghadirkan solusi 100% terima beres tanpa pusing urus prompt manual & debugging.',
        headers: {
          feature: 'Aspek Perbandingan',
          webteam: 'Webteam',
          lovable: 'Lovable (lovable.dev)',
          emergent: 'Emergent (emergent.sh)',
        },
        rows: [
          {
            feature: 'Metode pengerjaan',
            webteam: 'Full Managed oleh Tim Ahli',
            webteamTag: '🏆 100% Terima Beres',
            lovable: 'DIY Vibe Coding (Prompt Manual)',
            lovableTag: '⚡ Butuh Skill Prompt',
            emergent: 'DIY Multi-Agent Prompting',
            emergentTag: '🤖 Atur Agent Manual',
          },
          {
            feature: 'Waktu & Effort Anda',
            webteam: '0 Jam Effort (Kami yang buat)',
            webteamTag: '⏱️ Hemat Waktu Total',
            lovable: '10 - 40+ Jam Iterasi & Testing',
            lovableTag: '⏳ Menyita Waktu Anda',
            emergent: '10 - 30+ Jam Setup Workflow',
            emergentTag: '⏳ Menyita Waktu Anda',
          },
          {
            feature: 'Kualitas & Estetika Desain',
            webteam: 'Desain Kustom, Autentik & Tidak Terlihat Seperti AI',
            lovable: 'Tampilan Generik Khas AI (Tergantung Prompt)',
            emergent: 'Tampilan Standar Template AI',
          },
          {
            feature: 'Maintenance & Bug Fixing',
            webteam: 'Garansi 100% Maintained 24/7',
            webteamTag: '🛡️ Bebas Pusing',
            lovable: 'Debug & Perbaiki Bug Sendiri',
            lovableTag: '⚠️ Mandiri Saat Error',
            emergent: 'Prompt Ulang / Fix Schema Sendiri',
            emergentTag: '⚠️ Mandiri Saat Error',
          },
          {
            feature: 'Biaya Terlibat',
            webteam: 'Mulai Rp 200.000 / Bulan (Semua Termasuk)',
            webteamTag: '💰 Sangat Terjangkau',
            lovable: '$20 - $50+/Bulan + Hosting/Supabase',
            lovableTag: '💳 Biaya Terpisah',
            emergent: '$20 - $100+/Bulan + DB MongoDB',
            emergentTag: '💳 Biaya Terpisah',
          },
          {
            feature: 'Kualitas & Hasil Akhir',
            webteam: 'Custom Brand, Siap Pakai & Fast Load',
            webteamTag: '✨ Standar Agensi',
            lovable: 'Kode React Modern (Tergantung Prompt)',
            lovableTag: '🎨 Terbatas Prompt',
            emergent: 'Fullstack App (Perlu Refinement)',
            emergentTag: '⚙️ Perlu Refinement',
          },
        ],
        summaryBadge: 'Kesimpulan Utama',
        summaryTitle: 'Pilih Yang Tepat Untuk Kebutuhan Anda',
        summaryText: 'Jika Anda developer yang ingin merakit prototype sendiri, Lovable & Emergent adalah alat yang bagus. Namun jika Anda pemilik bisnis yang sibuk dan ingin memiliki website profesional yang langsung aktif tanpa menguras waktu & tanpa mengerti koding, Webteam Agency adalah pilihan paling hemat & praktis.',
        summaryTextMobile: 'Solusi paling cerdas & terjangkau untuk pemilik bisnis yang menginginkan website live tanpa buang waktu prompting.',
        ctaButton: 'Diskusi Konsultasi Gratis',
      },
    },
    faq: {
      title: 'Pertanyaan Yang Sering Diajukan',
      subtitle: 'Semua jawaban penting tentang keunggulan dan kemudahan layanan Webteam Agency.',
      items: [
        {
          id: 1,
          question: 'Mengapa layanan ini lebih unggul dari menyewa front-end developer?',
          answer:
            'Jika Anda menyewa front-end developer tradisional, Anda harus membayar jutaan rupiah di awal hanya untuk proses pembuatan UI & koding. Di Webteam, tidak ada biaya front-end di awal! Cukup bayar paket bulanan terjangkau, website Anda langsung tampil live.',
        },
        {
          id: 2,
          question: 'Bagaimana jika saya tidak memiliki waktu untuk mengurus website?',
          answer:
            'Layanan ini diciptakan khusus untuk Anda yang sibuk dan tak punya waktu. Tim Webteam mengurus 100% kebutuhan teknis mulai dari server hosting, SSL, pemeliharaan rutin, hingga update konten dasar agar Anda bisa fokus penuh pada bisnis.',
        },
        {
          id: 3,
          question: 'Apakah saya bisa membatalkan dan meninggalkan layanan kapan saja?',
          answer:
            'Sangat bisa! Pembayaran dilakukan per bulan tanpa keterikatan kontrak jangka panjang. Jika Anda ingin membatalkan atau berhenti menggunakan layanan, Anda bebas melakukannya kapan pun tanpa denda penalti.',
        },
        {
          id: 4,
          question: 'Berapa lama proses hingga website saya langsung tampil?',
          answer:
            'Estimasi pengerjaan standar Website & toko online berkisar 3 - 7 hari kerja setelah materi (nama usaha, logo, produk) kami terima.',
        },
        {
          id: 5,
          question: 'Apakah paket bulanan sudah termasuk hosting dan domain?',
          answer:
            'Ya! Semua paket bulanan Webteam sudah mencakup managed cloud server hosting berkecepatan tinggi, enkripsi SSL HTTPS security, dan dukungan pemeliharaan teknis harian.',
        },
      ],
    },
    cta: {
      title: 'Hubungi Kami',
      namePlaceholder: 'Nama Lengkap / Usaha',
      emailPlaceholder: 'Alamat Email',
      messagePlaceholder: 'Pesan Singkat...',
      submitBtn: 'Kirim Pesan',
      successTitle: 'Pesan Berhasil Dikirim!',
      successDesc: 'Tim kami akan segera menghubungi Anda via WhatsApp.',
    },
    footer: {
      brandDesc: 'Solusi website langsung tampil dengan harga paling terjangkau. Bayar per bulan, tanpa biaya front-end di awal, bebas batalkan kapan saja, dan 100% managed untuk Anda yang tidak punya waktu mengurus website.',
      navTitle: 'Navigasi',
      navLinks: [
        { label: 'Beranda', href: '#beranda' },
        { label: 'Cara Kerja', href: '#proses' },
        { label: 'Keunggulan', href: '#keunggulan' },
        { label: 'Portofolio', href: '#portofolio' },
        { label: 'FAQ', href: '#faq' },
      ],
      servicesTitle: 'Layanan Utama',
      servicesLinks: [
        'Website Langsung Tampil',
        'Tanpa Biaya Front-End Awal',
        'Pembayaran Per Bulan (Bebas Batal)',
        'Full Managed (Hemat Waktu)',
        'Managed Hosting & Security',
      ],
      contactTitle: 'Hubungi Kami',
      copyright: '© 2026 Webteam Agency. Hak Cipta Dilindungi. Solusi Web Langsung Tampil & Hemat.',
      privacy: 'Kebijakan Privasi',
      terms: 'Syarat & Ketentuan',
      backToTop: 'Ke Atas',
    },
    consultModal: {
      badge: 'Website Langsung Tampil',
      title: 'Mulai Buat Website Hemat & Cepat',
      desc: 'Cukup bayar paket bulanan, bebas biaya front-end jutaan rupiah di awal, dan 100% diurus tim kami. Bebas batalkan kapan saja!',
      namePlaceholder: 'Contoh: Budi (Kopi Nusantara)',
      phonePlaceholder: '0812xxxxxxxx',
      pkg2Year: 'Paket Basic (Rp 200.000 / Bulan)',
      pkg1Year: 'Paket Plus (Rp 360.000 / Bulan - Terpopuler)',
      pkgCustom: 'Paket Priority (Rp 760.000 / Bulan)',
      notesLabel: 'Kebutuhan Utama Website',
      notesPlaceholder: 'Ceritakan singkat usaha Anda (Contoh: Butuh web toko baju online yang langsung aktif)',
      submitBtn: 'Kirim & Hubungi via WhatsApp',
    },
  },
  EN: {
    navbar: {
      officialAgency: 'Official Agency',
      promoText: 'Get exclusive price in first month',
      couponLabel: 'Coupon Code:',
      couponCode: 'WEBTEAM1ST',
      copiedText: 'Copied!',
      languageLabel: 'Language:',
      navHome: 'Home',
      navProcess: 'How It Works',
      navFeatures: 'Features',
      navPricing: 'Pricing',
      navPortfolio: 'Showcase',
      navFaq: 'FAQ',
    },
    hero: {
      titlePrefix: 'Fast Website Solution for Businesses, ',
      freeWord: '100% Hassle-Free',
      subtitle:
        'Just pay an affordable monthly plan and your website goes live immediately with a sleek human-designed look—never rigid or generic like AI! Far superior to paying millions upfront for front-end development. Designed for busy people with no time to manage a website. Flexible monthly billing—cancel anytime!',
      ctaConsult: 'Free Consultation',
      ctaFeatures: 'View Features',
      partnerLabel: 'Powered by Industry-Leading Tech:',
      bentoCdnBadge: 'Managed Web & Cloud System',
      bentoCdnTitle: 'Instant Live & High Performance Web Platform',
      bentoCdnDesc: 'Modern look, fast load speed, and 100% managed by Webteam without eating up your valuable time.',
      stat1Value: '$0',
      stat1Label: 'Initial Front-End Fee (Save Millions Upfront)',
      stat1Badge: 'Zero Upfront Deposit',
      stat2Value: '100%',
      stat2Label: 'Fully Managed & Cancel Anytime',
      stat2Badge: 'No Lock-in Contract',
      reviews: [
        {
          id: 1,
          quote:
            '"My clothing store project went live immediately without paying millions upfront for front-end dev. Just paying a low monthly fee!"',
          name: 'Rina Setyowati',
          role: 'Owner Modern Batik (Yogyakarta)',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
          rating: 5,
        },
        {
          id: 2,
          quote:
            '"I have zero time to handle website tech. With Webteam everything is fully managed, and if I ever want to stop, I can cancel anytime."',
          name: 'Budi Santoso',
          role: 'Founder Kopi Senja (Bandung)',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
          rating: 5,
        },
        {
          id: 3,
          quote:
            '"I was hesitant at first because building a website usually costs millions for front-end dev. Here, affordable monthly payment got my web live instantly!"',
          name: 'Dewi Sartika',
          role: 'Manager Crafting.id (Jakarta)',
          avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80',
          rating: 5,
        },
        {
          id: 4,
          quote:
            '"Catering orders surged 3x. Super practical without wasting my time on website maintenance. Highly recommended!"',
          name: 'Hendra Wijaya',
          role: 'Owner Catering Nusantara (Surabaya)',
          avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80',
          rating: 5,
        },
      ],
    },
    brand: {
      title: 'OUR CLIENTS',
      desc: 'Our featured official client is Noble Game from Indonesia. We empower business owners to launch instant live websites without high upfront capital or technical hassles.',
    },
    techStack: {
      badge: 'Agency Technologies & Platform',
      title: 'Technologies & Engines We Use',
      subtitle: 'Every website and web application crafted by Webteam Agency is powered by high-speed cloud infrastructure, robust frameworks, and state-of-the-art AI engines.',
      items: [
        { id: '1', name: 'Claude AI', category: 'AI Engine & Smart Automation', logo: '/Claude_Logo_2023.png', logoClass: 'claude-logo' },
        { id: '2', name: 'Moonshot AI', category: 'Smart AI Reasoning System', logo: '/Moonshot AI Logo - Black - 12539x2048 - zonalogo.com.png', logoClass: 'moonshot-logo' },
        { id: '3', name: 'Grok AI', category: 'Real-Time AI Data Processing', logo: '/grok-logo-png_seeklogo-613403.png', logoClass: 'grok-logo' },
        { id: '4', name: 'AWS (Amazon Web Services)', category: 'High-Performance Cloud Infrastructure', logo: '/amazon-web-services-logo-png_seeklogo-532166.png', logoClass: 'aws-logo' },
        { id: '5', name: 'ChatGPT / OpenAI', category: 'Generative AI & Language Engine', logo: '/ChatGPT Image Aug 9, 2026, 10_09_44 AM.png', logoClass: 'chatgpt-logo' },
        { id: '6', name: 'Laravel Framework', category: 'Robust Core Back-End Engine', logo: '/laravel-seeklogo.png', logoClass: 'laravel-logo' },
      ],
    },
    process: {
      title: '5 Easy Steps to Get Your Live Website',
      subtitle: 'Your website goes live immediately with our lowest monthly plans. Zero upfront front-end costs, 100% managed.',
      steps: [
        {
          number: '01',
          stepBadge: 'Step 1 • Save Capital',
          title: 'Choose an Affordable Plan',
          description:
            'No millions spent on upfront front-end development. Simply select the lowest monthly package suitable for your business.',
          icon: 'ri-wallet-3-line',
          tags: ['💳 Pay Monthly', '🔒 $0 Front-End Fee'],
        },
        {
          number: '02',
          stepBadge: 'Step 2 • Discussion',
          title: 'Discuss Requirements & Content',
          description:
            'Share your website vision, content, and specific feature requests with our expert team through a quick, hassle-free discussion.',
          icon: 'ri-chat-history-line',
          tags: ['💬 Free Consultation', '📋 Custom Requirements'],
        },
        {
          number: '03',
          stepBadge: 'Step 3 • Instant Setup',
          title: 'Website Goes Live Immediately',
          description:
            'Our professional team configures your front-end and website system so your website goes live and active right away.',
          icon: 'ri-rocket-2-line',
          tags: ['⚡ Instant Live', '🎨 Modern & Fast Design'],
        },
        {
          number: '04',
          stepBadge: 'Step 4 • Zero Hassle',
          title: 'Save Time (100% Fully Managed)',
          description:
            'No time to manage a website? Hosting server, SSL, backups, and technical maintenance are completely handled by Webteam.',
          icon: 'ri-shield-flash-line',
          tags: ['⏱️ Save Your Time', '🛠️ 24/7 Managed Support'],
        },
        {
          number: '05',
          stepBadge: 'Step 5 • Flexible',
          title: 'Cancel Anytime Without Lock-in',
          description:
            'Month-to-month billing with no long-term contracts. Feel free to cancel and leave anytime you no longer need the service.',
          icon: 'ri-checkbox-circle-line',
          tags: ['🔓 No Contract', '🚪 Cancel & Leave Anytime'],
        },
      ],
      bottomTitle: 'Ready to Have Your Website Live Today?',
      bottomDesc: 'Start with the lowest price point, pay monthly, and enjoy zero technical headaches.',
      bottomCta: 'Start Requirement Discussion',
    },
    compare: {
      badge: 'VISUAL DESIGN COMPARISON',
      title: 'Generic AI vs Webteam',
      subtitle: 'Drag the slider below to interactively compare a basic template/AI design with Webteam Agency’s bespoke luxury presentation.',
      beforeLabel: 'Generic Template / AI Design',
      afterLabel: 'Webteam Agency Custom Design',
      dragHint: 'Drag Left / Right To Compare',
      presetAI: '75% Generic AI',
      presetSplit: '50/50 Split',
      presetCustom: '75% Webteam Custom',
      highlightsTitle: 'Why Professional Human Design Beats AI Templates',
      highlights: [
        {
          icon: 'ri-palette-line',
          title: 'Rich Visual Craftsmanship',
          desc: 'Human design brings emotion, harmony, and tailored elegance—unlike rigid, repetitive AI templates.',
        },
        {
          icon: 'ri-layout-masonry-line',
          title: 'Precision UX & Mobile Layout',
          desc: 'Built with intuitive user flows and pixel-perfect responsiveness across every mobile & desktop device.',
        },
        {
          icon: 'ri-trophy-line',
          title: 'Higher Conversion & Trust',
          desc: 'A bespoke luxury presentation builds instant client credibility and dramatically boosts conversions.',
        },
      ],
    },
    features: {
      title: 'Why Our Service is Superior & The Smart Choice',
      items: [
        {
          icon: 'ri-money-dollar-circle-line',
          title: 'Lowest Price Point',
          desc: 'Just pay a low monthly fee and your website goes live immediately without needing huge initial capital.',
        },
        {
          icon: 'ri-code-s-slash-line',
          title: 'Zero Upfront Front-End Cost',
          desc: 'Far superior to hiring front-end developers costing millions upfront. UI design & front-end build are included!',
        },
        {
          icon: 'ri-magic-line',
          title: 'Natural Design, Not Stiff Like AI',
          desc: 'Crafted with human design expertise. Your site feels authentic, lively, and tailored—never rigid or generic like AI generators.',
        },
        {
          icon: 'ri-palette-line',
          title: 'Choose Any Theme You Like',
          desc: 'Select from a diverse collection of modern themes & visual styles, fully customized to match your unique brand identity.',
        },
        {
          icon: 'ri-time-line',
          title: 'Save Time & Fully Managed',
          desc: 'Designed for those with no time to manage a website. Hosting, SSL, maintenance, and server are 100% handled by Webteam.',
        },
        {
          icon: 'ri-calendar-check-line',
          title: 'Pay Monthly & Cancel Anytime',
          desc: 'Flexible month-to-month billing. No lock-in contracts—cancel and leave whenever you decide.',
        },
      ],
    },
    cardSwap: {
      title: 'Portfolio Showcase & Webteam Best Work',
      subtitle: 'Best work crafted by Webteam Agency for our official client, Noble Game.',
      previewLabel: 'Preview Live Link',
      openDemo: 'Open Website',
      showcaseItems: [
        {
          id: 1,
          headerTag: 'Official Client — Noble Game',
          title: 'Noble Game Box Platform',
          subtitle: 'Noble Game',
          tags: ['Basic Plan'],
          image: '/Client/NobleGame.png',
          demoUrl: 'https://noblegamebox.com',
        },
      ],
    },
    personalWork: {
      badge: 'Personal Showcase & Web Experiments',
      title: 'Personal Work',
      subtitle: 'A collection of custom web experiments, landing pages, and projects crafted with HTML, CSS, & JavaScript.',
      openDemo: 'Live Demo',
      viewCode: 'Source Code',
      items: [
        {
          id: 1,
          title: 'Hotel Website 1',
          subtitle: 'Luxury Resort & Oasis Hotel',
          category: 'Hotel & Resort',
          tags: ['Plus Plan', 'Luxury Resort', 'Booking System'],
          description: 'Luxury hotel & resort website design featuring suite rooms, oasis pool showcase, reservation system, and exclusive amenities.',
          image: '/projects/Hotel%20Website/assets/images/hero_oasis_pool.png',
          demoUrl: '/projects/Hotel%20Website/index.html',
          githubUrl: 'https://github.com',
          planBadge: 'Plus Plan',
        },
        {
          id: 2,
          title: 'Hotel Website 2',
          subtitle: 'Oceanfront Suites & Spa Hotel',
          category: 'Hotel & Resort',
          tags: ['Plus Plan', 'Oceanfront Suite', 'Spa & Wellness'],
          description: 'Five-star hotel website design featuring oceanfront suites, interactive galleries, spa packages, and online booking.',
          image: '/projects/Hotel%20Website%202/images/hero-1.png',
          demoUrl: '/projects/Hotel%20Website%202/index.html',
          githubUrl: 'https://github.com',
          planBadge: 'Plus Plan',
        },
      ],
    },
    pricing: {
      badge: 'Affordable Plans & Feature Comparison',
      title: 'Choose a Monthly Plan with Zero Lock-in',
      subtitle: 'Instant live website at the lowest price point. Month-to-month billing, zero upfront front-end fees, cancel anytime.',
      featuresTitle: 'Core Features',
      plans: [
        {
          id: 'basic',
          name: 'Basic',
          desc: 'Most budget-friendly plan for Website only. Pay monthly and cancel anytime.',
          price: '$14',
          period: '/ month',
          discountNote: 'After 1 yr: $3.5 / month (75% off)',
          buttonText: 'Choose Basic',
          buttonStyle: 'outline',
        },
        {
          id: 'plus',
          name: 'Plus',
          desc: 'Includes Website & Web App (E-Commerce, Custom Apps, etc.). Full managed care & regular updates.',
          price: '$24',
          period: '/ month',
          discountNote: 'After 1 yr: $12 / month (50% off)',
          discountNote2: 'Standard web only: $3.6 / month (85% off)',
          buttonText: 'Choose Plus',
          buttonStyle: 'filled',
          badgeText: 'Popular',
        },
        {
          id: 'priority',
          name: 'Priority',
          desc: 'Includes Website & Web App (E-Commerce, Custom Apps, etc.). Highest tier service with free domain & 24/7 support.',
          price: '$50',
          period: '/ month',
          discountNote: 'After 1 yr: $30 / month (40% off)',
          buttonText: 'Choose Priority',
          buttonStyle: 'contact',
        },
      ],
      featureRows: [
        {
          name: 'Instant Live Website',
          basic: true,
          plus: true,
          priority: true,
        },
        {
          name: 'Cancel & Leave Anytime',
          basic: true,
          plus: true,
          priority: true,
        },
        {
          name: 'Include Hosting',
          basic: true,
          plus: true,
          priority: true,
        },
        {
          name: 'Animations & Visual Effects',
          basic: false,
          plus: true,
          priority: true,
        },
        {
          name: 'Website Type & Scope',
          basic: 'Website',
          plus: 'Website & Web App ',
          priority: 'Website & Web App ',
        },
        {
          name: 'Total Website Pages',
          basic: 'Unlimited Pages',
          plus: 'Unlimited Pages',
          priority: 'Unlimited Pages',
        },
        {
          name: 'Tech Stack (Technology)',
          basic: 'Next.js & Laravel',
          plus: 'Next.js & Laravel',
          priority: 'Custom Tech Stack (Any Framework)',
        },
        {
          name: 'Front-End / Upfront Design Fee',
          basic: '$0 (Save Millions)',
          plus: '$0 (Save Millions)',
          priority: '$0 (Save Millions)',
        },
        {
          name: 'Full Management & Technical Care',
          basic: '100% Team Managed',
          plus: '100% Team Managed',
          priority: '100% Team Managed',
        },
        {
          name: 'Response Support',
          basic: '3rd layer',
          plus: '2nd layer',
          priority: '1st layer',
        },
        {
          name: 'Update & Content Refresh',
          basic: 'Monthly',
          plus: 'Weekly',
          priority: 'Weekly ( Priority )',
        },
        {
          name: 'Consultation Method',
          basic: 'Chat',
          plus: 'Chat',
          priority: 'Chat + Video Call',
        },
        {
          name: 'Change Theme',
          basic: 'Once a month',
          plus: 'Once a month',
          priority: 'Anytime',
        },
        {
          name: 'Source Code',
          basic: 'After 1 year subscription',
          plus: 'After 1 year subscription',
          priority: 'After 1 year subscription',
        },
      ],
      aiComparison: {
        badge: 'Webteam vs AI Builders (Lovable & Emergent)',
        title: 'Why Choose Webteam',
        subtitle: 'AI platforms like Lovable.dev and Emergent.sh are popular for vibe coding, but they require prompt tuning, debugging, and hours of your time. Webteam delivers a 100% managed, hassle-free solution.',
        subtitleMobile: 'Webteam delivers a 100% managed, hassle-free solution without manual prompting & debugging.',
        headers: {
          feature: 'Comparison Aspect',
          webteam: 'Webteam',
          lovable: 'Lovable (lovable.dev)',
          emergent: 'Emergent (emergent.sh)',
        },
        rows: [
          {
            feature: 'Execution Method',
            webteam: 'Full Managed by Expert Team',
            webteamTag: '🏆 100% Done For You',
            lovable: 'DIY Vibe Coding (Manual Prompting)',
            lovableTag: '⚡ Requires Prompt Skill',
            emergent: 'DIY Multi-Agent Prompting',
            emergentTag: '🤖 Manual Agent Setup',
          },
          {
            feature: 'Your Time & Effort',
            webteam: '0 Hours Effort (We handle everything)',
            webteamTag: '⏱️ Total Time Saver',
            lovable: '10 - 40+ Hours Prompting & Debugging',
            lovableTag: '⏳ Time-Consuming',
            emergent: '10 - 30+ Hours Workflow Setup',
            emergentTag: '⏳ Time-Consuming',
          },
          {
            feature: 'Design Aesthetics & Style',
            webteam: 'Bespoke, Custom Design (Does NOT look like AI)',
            lovable: 'Generic AI Look (Prompt Dependent)',
            emergent: 'Standard AI Template Look',
          },
          {
            feature: 'Maintenance & Debugging',
            webteam: '100% Guaranteed 24/7 Maintenance',
            webteamTag: '🛡️ Zero Stress',
            lovable: 'Debug & Fix Bugs Yourself',
            lovableTag: '⚠️ DIY Troubleshooting',
            emergent: 'Re-prompt AI / Fix Schema Yourself',
            emergentTag: '⚠️ DIY Troubleshooting',
          },
          {
            feature: 'Total Cost',
            webteam: 'From $14 / Month (All-Inclusive)',
            webteamTag: '💰 Most Cost-Effective',
            lovable: '$20 - $50+/Month + Supabase/Hosting',
            lovableTag: '💳 Extra Services Fee',
            emergent: '$20 - $100+/Month + MongoDB Hosting',
            emergentTag: '💳 Extra Services Fee',
          },
          {
            feature: 'Final Quality & Result',
            webteam: 'Custom Brand, Production-Ready & Fast',
            webteamTag: '✨ Agency Grade',
            lovable: 'Modern React Code (Prompt Dependent)',
            lovableTag: '🎨 Prompt Dependent',
            emergent: 'Fullstack App (Needs Refinement)',
            emergentTag: '⚙️ Needs Polish',
          },
        ],
        summaryBadge: 'Bottom Line',
        summaryTitle: 'Choose The Smart Path For Your Business',
        summaryText: 'If you are a developer looking to prototype apps, Lovable and Emergent are great tools. But if you are a busy business owner who wants a high-performing live website without wasting hours prompting or debugging code, Webteam Agency is the smartest and most affordable solution.',
        summaryTextMobile: 'The smartest & most affordable solution for business owners wanting a live website without wasting time prompting.',
        ctaButton: 'Free Consultation',
      },
    },
    faq: {
      title: 'Frequently Asked Questions',
      subtitle: 'Everything you need to know about the advantages and convenience of Webteam Agency.',
      items: [
        {
          id: 1,
          question: 'Why is this service superior to hiring a front-end developer?',
          answer:
            'Hiring a traditional front-end developer requires paying millions upfront before seeing a live website. At Webteam, there are zero upfront front-end costs! Simply pay an affordable monthly plan and your website goes live immediately.',
        },
        {
          id: 2,
          question: 'What if I don’t have time to manage or maintain the website?',
          answer:
            'That is precisely why our agency exists. We manage 100% of the technical workload—server hosting, SSL, routine maintenance, and basic updates—so you can focus on running your business.',
        },
        {
          id: 3,
          question: 'Can I cancel and leave the service anytime?',
          answer:
            'Absolutely! You pay month-to-month with no binding long-term contracts. You can cancel and leave the service whenever you want without any penalty fee.',
        },
        {
          id: 4,
          question: 'How long does it take for my website to go live?',
          answer:
            'Standard turnaround time for Website & online stores ranges from 3 to 7 business days after we receive basic materials (business name, logo, products).',
        },
        {
          id: 5,
          question: 'Does the monthly package include hosting and domain?',
          answer:
            'Yes! All monthly Webteam plans include high-performance cloud server hosting, HTTPS SSL encryption, and ongoing technical support.',
        },
      ],
    },
    cta: {
      title: 'Contact Us',
      namePlaceholder: 'Full Name / Business',
      emailPlaceholder: 'Email Address',
      messagePlaceholder: 'Short Message...',
      submitBtn: 'Send Message',
      successTitle: 'Message Sent Successfully!',
      successDesc: 'Our team will contact you via WhatsApp shortly.',
    },
    footer: {
      brandDesc: 'Instant live website solution at the lowest price. Zero upfront front-end costs, month-to-month payment, cancel anytime, and 100% managed for people with no time to manage a website.',
      navTitle: 'Navigation',
      navLinks: [
        { label: 'Home', href: '#beranda' },
        { label: 'How It Works', href: '#proses' },
        { label: 'Features', href: '#keunggulan' },
        { label: 'Showcase', href: '#portofolio' },
        { label: 'FAQ', href: '#faq' },
      ],
      servicesTitle: 'Core Services',
      servicesLinks: [
        'Instant Live Website',
        'Zero Upfront Front-End Cost',
        'Month-to-Month Payment (Cancel Anytime)',
        'Full Managed (Save Time)',
        'Managed Hosting & Security',
      ],
      contactTitle: 'Contact Us',
      copyright: '© 2026 Webteam Agency. All Rights Reserved. Instant Live & Affordable Web Solution.',
      privacy: 'Privacy Policy',
      terms: 'Terms & Conditions',
      backToTop: 'Back to Top',
    },
    consultModal: {
      badge: 'Instant Live Website',
      title: 'Start Your Website Fast & Affordably',
      desc: 'Pay monthly, zero upfront front-end cost, and 100% managed by our team. Cancel anytime!',
      namePlaceholder: 'Example: John (Nusantara Coffee)',
      phonePlaceholder: '0812xxxxxxxx',
      pkg2Year: 'Basic Plan ($14 / Month)',
      pkg1Year: 'Plus Plan ($24 / Month - Popular)',
      pkgCustom: 'Priority Plan ($50 / Month)',
      notesLabel: 'Main Website Requirements',
      notesPlaceholder: 'Briefly describe your business (e.g. Instant live online clothing catalog website)',
      submitBtn: 'Send & Contact via WhatsApp',
    },
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('webteam_lang');
      return saved === 'EN' || saved === 'ID' ? saved : 'ID';
    } catch {
      return 'ID';
    }
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem('webteam_lang', lang);
    } catch {
      // ignore
    }
  };

  const t = translationsData[language];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
