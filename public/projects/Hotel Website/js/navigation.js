/* ==========================================================================
   THE MULIA HOTELS & RESORTS - NAVIGATION & MULTI-LANGUAGE SCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // Mega Menu Toggle Logic
  const menuToggleBtns = document.querySelectorAll('.menu-toggle-btn');
  const closeMenuBtn = document.getElementById('close-menu');
  const megaMenu = document.getElementById('mega-menu');

  if (menuToggleBtns.length && megaMenu) {
    menuToggleBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        megaMenu.classList.add('open');
        document.body.style.overflow = 'hidden';
        if (window.lenis) window.lenis.stop();
      });
    });
  }

  if (closeMenuBtn && megaMenu) {
    closeMenuBtn.addEventListener('click', () => {
      megaMenu.classList.remove('open');
      document.body.style.overflow = '';
      if (window.lenis) window.lenis.start();
    });
  }

  // Multi-Language Switcher Dictionary
  const translations = {
    en: {
      checkAvailability: "CHECK AVAILABILITY",
      heroTitle: "Celebrate the Finest Moments in Life with Mulia",
      explore: "EXPLORE",
      bookNow: "BOOK NOW",
      baliHotels: "Hotels",
      baliWeddings: "Weddings",
      baliMeetings: "Meetings",
      baliDining: "Dining",
      baliOffers: "Offers",
      property: "Property",
      dates: "Dates",
      guests: "Guests",
      search: "SEARCH AVAILABILITY",
      introSubtitle: "MEETINGS & SOCIAL EVENTS WITH MULIA",
      introTitle: "Mulia Hotels, since 1997, has set a new standard for refined luxury.",
      diningTitle: "World-Class Gastronomy & Dining",
      awardsTitle: "Award-Winning Luxury Resort & Hotel"
    },
    id: {
      checkAvailability: "CEK KETERSEDIAAN",
      heroTitle: "Merayakan Momen Terbaik dalam Hidup Bersama Mulia",
      explore: "JELAJAHI",
      bookNow: "PESAN SEKARANG",
      baliHotels: "Hotel",
      baliWeddings: "Pernikahan",
      baliMeetings: "Pertemuan",
      baliDining: "Kuliner",
      baliOffers: "Penawaran",
      property: "Properti",
      dates: "Tanggal",
      guests: "Tamu",
      search: "CARI KETERSEDIAAN",
      introSubtitle: "PERTEMUAN & ACARA SOSIAL DI MULIA",
      introTitle: "Mulia Hotels, sejak 1997, menetapkan standar baru kemewahan elegan.",
      diningTitle: "Pengalaman Kuliner Kelas Dunia",
      awardsTitle: "Resort & Hotel Mewah Peraih Penghargaan"
    },
    ja: {
      checkAvailability: "空室状況を確認",
      heroTitle: "ムリアで人生の最も素晴らしい瞬間を祝う",
      explore: "詳細を見る",
      bookNow: "今すぐ予約",
      property: "宿泊施設",
      dates: "日程",
      guests: "人数",
      search: "空室を検索"
    },
    zh: {
      checkAvailability: "查看空房",
      heroTitle: "与穆丽雅共同庆祝人生中最美好的时刻",
      explore: "探索更多",
      bookNow: "立即预订",
      property: "酒店",
      dates: "日期",
      guests: "客人数",
      search: "搜索空房"
    }
  };

  const langItems = document.querySelectorAll('.lang-item');
  const currentLangLabel = document.getElementById('current-lang');

  langItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const lang = item.getAttribute('data-lang');
      
      // Highlight active language
      langItems.forEach(i => i.classList.remove('active'));
      item.classList.add('active');

      if (currentLangLabel) {
        currentLangLabel.textContent = item.textContent.trim();
      }

      // Update text nodes across the UI if translation available
      if (translations[lang]) {
        const dict = translations[lang];
        document.querySelectorAll('[data-i18n]').forEach(el => {
          const key = el.getAttribute('data-i18n');
          if (dict[key]) {
            el.textContent = dict[key];
          }
        });
      }
    });
  });
});
