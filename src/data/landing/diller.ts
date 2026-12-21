import type { LandingPage } from "./types";

export const dilPages: LandingPage[] = [
  {
    slug: "dunya-dilleri",
    title: "Dünya Dilleri Özel Ders ve Sınav Hazırlık",
    description:
      "İngilizce, Almanca, Fransızca, Rusça, İtalyanca, İspanyolca, Arapça ve Çince birebir dersleri; Zoom ile tüm Türkiye'de, İstanbul'da evde yüz yüze.",
    h1: "Dünya Dilleri Özel Ders: İstanbul ve Online",
    lead: "AYBARİst AKADEMİ'de sekiz dil birebir okutulur: İngilizce, Almanca, Fransızca, Rusça, İtalyanca, İspanyolca, Arapça ve Çince. Her dil için konuşma dersi ya da uluslararası sınava hazırlık seçilebilir.",
    image: {
      src: "/images/world-languages-study.jpg",
      alt: "Dünya küresi olan bir masada iki kişi dil çalışması yapıyor",
    },
    audience: [
      "Yurt dışında eğitim ya da çalışma planlayanlar",
      "Okul notunu yükseltmek isteyen ortaokul ve lise öğrencileri",
      "İş hayatında ikinci bir dile ihtiyaç duyan yetişkinler",
      "Dil sertifikası gereken lisansüstü adayları",
    ],
    sections: [
      {
        heading: "Hangi dil, hangi hedef",
        paragraphs: [
          "Dil seçimi çoğu zaman hedefin ülkesine bağlıdır. Hedef bir üniversite başvurusuysa o üniversitenin kabul ettiği sınav belirleyici olur. İş ya da seyahat hedefinde konuşma ve dinleme ağırlıklı program yeterli olabilir.",
          "Seçim yapmadan önce başvuracağınız kurumun dil şartını yazılı olarak kontrol etmenizi öneririz. Sertifika türü ve düzeyi kurumdan kuruma değişir.",
        ],
      },
      {
        heading: "Diller ve hazırlandıkları sınavlar",
        items: [
          { title: "İngilizce", text: "Genel İngilizce, Cambridge sınavları, IELTS ve TOEFL iBT." },
          { title: "Almanca", text: "Goethe-Zertifikat, TestDaF ve telc Deutsch." },
          { title: "Fransızca", text: "DELF, DALF, TCF ve TEF." },
          { title: "Rusça", text: "TORFL, yani TRKI sınav sistemi." },
          { title: "İtalyanca", text: "CELI, CILS ve üniversite giriş testi TOLC." },
          { title: "İspanyolca", text: "DELE ve SIELE." },
          { title: "Arapça", text: "Fasih Arapça ve ALPT." },
          { title: "Çince", text: "HSK ve konuşma sınavı HSKK." },
        ],
      },
      {
        heading: "Türkiye'deki ulusal dil sınavları",
        items: [
          { title: "YDT", text: "Üniversiteye dil puanıyla girecekler için: İngilizce, Almanca, Fransızca, Rusça ve Arapça." },
          { title: "YDS", text: "İngilizce, Almanca, Fransızca, Arapça, Rusça, İspanyolca, İtalyanca ve Çince." },
        ],
      },
    ],
    process: [
      { title: "Hedef görüşmesi", text: "Telefon, WhatsApp ya da form ile dilinizi ve amacınızı iletirsiniz." },
      { title: "Düzey ve format", text: "Başlangıç düzeyi, gün ve saat, online ya da yüz yüze seçilir." },
      { title: "Öğretmen", text: "Dilin alanında en az 5 yıl deneyimli bir öğretmen belirlenir." },
      { title: "İlk ders", text: "Tanışma ve öğrenme stili analiziyle program şekillenir." },
    ],
    week: [
      { when: "1. ders", what: "Yeni konu ve konuşma uygulaması" },
      { when: "Ders arası", what: "Kısa kelime ve dinleme çalışması" },
      { when: "2. ders", what: "Önceki konunun tekrarı ve yazılı çalışma" },
    ],
    teachers:
      "Dil öğretmenlerimiz kendi alanlarında en az 5 yıl deneyimlidir; öğrenci ya da yeni mezun çalışmaz. Her ders sonunda ders sonu raporu hazırlanır, ayda bir performans değerlendirmesi yapılır.",
    faq: [
      {
        q: "Aynı anda iki dil öğrenebilir miyim?",
        a: "Evet, ayrı dersler olarak planlanabilir. İki dili aynı gün çalışmak karışıklık yaratabileceği için gün aralığı birlikte belirlenir.",
      },
      {
        q: "Hangi dili seçmem gerektiğini bilmiyorum.",
        a: "Formda ya da telefonda hedefinizi anlatmanız yeterli. Başvuracağınız ülke, okul veya iş alanına göre dil ve sınav seçeneklerini birlikte değerlendiririz.",
      },
      {
        q: "Dersler nerede yapılıyor?",
        a: "Online dersler Zoom üzerinden tüm Türkiye'ye canlı verilir. İstanbul'un tüm ilçelerinde evde yüz yüze ders de mümkündür.",
      },
      {
        q: "Ücret nasıl belirleniyor?",
        a: "Ücret; ders, format ve programa göre belirlenir. Form ya da telefonla teklif alabilirsiniz.",
      },
      {
        q: "Çocuklar için dil dersi var mı?",
        a: "Okul öncesi ve ilkokulda ders süresi 60 dakikadır. Diğer yaş gruplarında ders 90 dakikadır.",
      },
    ],
    related: [
      "ydt-ozel-ders",
      "yds-ozel-ders",
      "ingilizce-ozel-ders",
      "almanca-ozel-ders",
      "fransizca-ozel-ders",
      "ielts-toefl-hazirlik",
      "ogrenci-koclugu",
    ],
  },
  {
    slug: "ingilizce-ozel-ders",
    title: "İngilizce Özel Ders: Online ve Yüz Yüze",
    description:
      "Birebir İngilizce dersi: A1'den C2'ye seviye planı, konuşma ve yazma çalışması. Zoom ile tüm Türkiye'de, İstanbul'da evde yüz yüze.",
    h1: "İngilizce Özel Ders: İstanbul ve Online",
    lead: "İngilizce dersleri okul müfredatından iş İngilizcesine kadar geniş bir aralıkta, tek öğrenciye göre kurulur. Dersin ağırlığı konuşma, yazma, dinleme ve gramer arasında sizin eksiğinize göre dağıtılır.",
    image: {
      src: "/images/online-interactive-lesson.jpg",
      alt: "Kulaklıklı bir öğrenci laptop ekranından canlı online İngilizce dersine katılıyor",
    },
    audience: [
      "İngilizce notları düşük olan ilkokul, ortaokul ve lise öğrencileri",
      "Konuşurken takılıp cümle kuramayan yetişkinler",
      "Mülakat ve toplantı İngilizcesine ihtiyaç duyan çalışanlar",
      "Okul öncesi ve ilkokul çağında oyunla başlamak isteyen çocuklar",
      "IELTS, TOEFL ya da Cambridge öncesi temel düzeyi sağlamlaştıranlar",
    ],
    sections: [
      {
        heading: "Seviye sistemi: A1'den C2'ye",
        paragraphs: [
          "Avrupa Dilleri Ortak Çerçevesi (CEFR) dil bilgisini altı düzeye ayırır: A1 ve A2 başlangıç, B1 ve B2 orta, C1 ve C2 ileri düzeydir. Uluslararası İngilizce sınavlarının çoğu sonucunu bu düzeylerle ilişkilendirir.",
          "İlk derste yapılan seviye tespiti, sizi bu ölçekte bir noktaya yerleştirmek için değil, hangi konudan başlanacağını görmek için kullanılır.",
        ],
      },
      {
        heading: "Dört beceri nasıl çalışılır",
        items: [
          { title: "Konuşma", text: "Her derste öğretmenle Türkçeye dönmeden konuşma süresi ayrılır; hatalar ders sonunda toplu düzeltilir." },
          { title: "Dinleme", text: "Farklı aksan ve hızda kayıtlar kullanılır, ders öncesi kısa dinleme görevleri verilir." },
          { title: "Yazma", text: "Kısa paragraflardan e-posta ve kompozisyona doğru ilerlenir; hatalarınız hata defterinde tutulur." },
          { title: "Okuma ve kelime", text: "Bilgi kartlarıyla kelime tekrarı yapılır, metinler seviyenize göre seçilir." },
        ],
      },
      {
        heading: "Okul İngilizcesi ile konuşma İngilizcesi",
        paragraphs: [
          "Okul sınavlarında gramer ve kelime ağırlıklıdır; gerçek konuşmada ise hız ve akıcılık öne çıkar. İki hedef birlikte varsa dersin bir kısmı yazılı konulara, bir kısmı konuşmaya ayrılır. Okul programınız önceden paylaşılırsa ders konuları sınav takvimine göre sıralanır.",
        ],
      },
    ],
    process: [
      { title: "Başvuru", text: "Telefon, WhatsApp ya da form ile seviyenizi ve amacınızı yazarsınız." },
      { title: "Plan", text: "Gün, saat ve online ya da yüz yüze seçeneği belirlenir." },
      { title: "Öğretmen", text: "Yaş grubunuza ve hedefinize uygun öğretmen atanır." },
      { title: "İlk ders", text: "Tanışma, seviye tespiti ve öğrenme stili analizi yapılır." },
    ],
    week: [
      { when: "1. ders", what: "Yeni gramer konusu ve konuşma alıştırması" },
      { when: "Ders arası", what: "Bilgi kartları ve 15 dakikalık dinleme" },
      { when: "2. ders", what: "Hata defteri tekrarı ve kısa yazma" },
      { when: "Hafta sonu", what: "İsteğe bağlı okuma metni" },
    ],
    teachers:
      "İngilizce öğretmenlerimiz alanlarında en az 5 yıl deneyimlidir. Her dersin sonunda veliye ders sonu raporu gider; ayda bir performans değerlendirmesi yapılır.",
    faq: [
      {
        q: "Sıfırdan başlayabilir miyim?",
        a: "Evet. A1 düzeyinde alfabe, telaffuz ve temel cümle kalıplarıyla başlanır.",
      },
      {
        q: "Konuşma kursu ile özel ders arasındaki fark nedir?",
        a: "Birebir derste konuşma süresi tamamen size aittir. Konu ve hız sizin eksiklerinize göre ayarlanır.",
      },
      {
        q: "Çocuğum için kaç dakikalık ders yapılır?",
        a: "Okul öncesi ve ilkokulda ders 60 dakikadır. Diğer yaş gruplarında 90 dakikadır.",
      },
      {
        q: "Sınav için ayrı bir sayfanız var mı?",
        a: "IELTS ve TOEFL için ayrı sayfamızda, Cambridge sınavları için ise Cambridge İngilizce sayfamızda ayrıntı bulabilirsiniz.",
      },
      {
        q: "Dil seviyem ne kadar sürede ilerler?",
        a: "Süre; başlangıç düzeyine, haftalık ders sayısına ve dersler arası tekrara göre değişir. Hedefinizi paylaşırsanız ilk görüşmede gerçekçi bir plan çıkarırız.",
      },
    ],
    related: [
      "cambridge-ingilizce-kursu",
      "ielts-toefl-hazirlik",
      "dunya-dilleri",
      "ogrenci-koclugu",
    ],
  },
  {
    slug: "cambridge-ingilizce-kursu",
    title: "Cambridge İngilizce Kursu: B2, C1, C2",
    description:
      "Cambridge B2 First, C1 Advanced ve C2 Proficiency sınavlarına birebir hazırlık. Zoom ile tüm Türkiye'de, İstanbul'da evde yüz yüze.",
    h1: "Cambridge İngilizce Kursu: İstanbul ve Online",
    lead: "Cambridge sınavlarına hazırlık dersleri, sınav türünüze ve mevcut İngilizce düzeyinize göre birebir yürütülür. Sınav başvurusu, Cambridge'in yetkili sınav merkezleri üzerinden yapılır; bizde yalnızca hazırlık dersi alırsınız.",
    image: {
      src: "/images/programs-global-study.jpg",
      alt: "Öğretmen ve öğrenci tablet ve defterle İngilizce çalışıyor",
    },
    audience: [
      "Dil yeterliliğini belgelemek isteyen üniversite öğrencileri",
      "Yurt dışı başvurusunda Cambridge belgesi gerekenler",
      "Kariyerinde İngilizce seviyesini kanıtlamak isteyen çalışanlar",
      "Okul İngilizcesinden sonra uluslararası bir hedef koyan lise öğrencileri",
    ],
    sections: [
      {
        heading: "Üç sınav, üç düzey",
        items: [
          { title: "B2 First (eski adıyla FCE)", text: "CEFR B2 düzeyini hedefler. Orta-üst düzeyde günlük, akademik ve iş yaşamında kullanılan İngilizceyi ölçer." },
          { title: "C1 Advanced (eski adıyla CAE)", text: "C1 düzeyini hedefler. Karmaşık metinleri anlama ve akıcı, esnek ifade etme becerisine bakılır." },
          { title: "C2 Proficiency (eski adıyla CPE)", text: "Cambridge'in en yüksek düzeydeki sınavıdır ve C2'yi hedefler." },
        ],
      },
      {
        heading: "Hangi sınavdan başlanır",
        paragraphs: [
          "Sınav seçimi yalnızca hedef belgeye değil, bugünkü düzeyinize de bağlıdır. B1 düzeyinde biri doğrudan C1 sınavına hazırlanmak yerine önce B2 First ile ilerlemeyi tercih edebilir.",
          "İlk derste yazılı ve sözlü bir seviye çalışması yapılır; öğretmen sonuca göre B2, C1 ya da C2 yolunu önerir. Karar sizindir.",
        ],
      },
      {
        heading: "Çalışma yöntemi",
        paragraphs: [
          "Cambridge sınavları okuma, yazma, dinleme ve konuşma becerilerini birlikte kapsar. Derslerde her beceri için örnek sınav görevleri çözülür, yazma görevleri öğretmen geri bildirimiyle yeniden yazılır.",
          "Kelime çalışması deyimler ve kalıp ifadeler üzerine kuruludur. Ders öncesi gönderilen kısa materyalle derste zaman, konuşma ve geri bildirime ayrılır.",
        ],
      },
    ],
    process: [
      { title: "Başvuru", text: "Hedef sınavı ve varsa sınav tarihinizi telefon, WhatsApp ya da form ile iletirsiniz." },
      { title: "Seviye çalışması", text: "Yazılı ve sözlü bir ön çalışma ile B2, C1 ya da C2 uygunluğu görülür." },
      { title: "Öğretmen ataması", text: "Sınav hazırlığında deneyimli bir öğretmen belirlenir." },
      { title: "Hazırlık dönemi", text: "Sınav yapısı üzerinden bölüm bölüm çalışma planı kurulur." },
    ],
    week: [
      { when: "1. ders", what: "Okuma ve dil bilgisi görevleri, çözüm stratejisi" },
      { when: "Ders arası", what: "Yazma taslağı ve kelime kartları" },
      { when: "2. ders", what: "Yazma geri bildirimi ve konuşma pratiği" },
      { when: "Hafta sonu", what: "Dinleme görevleri" },
    ],
    teachers:
      "Cambridge hazırlığında görev alan öğretmenlerimiz İngilizce alanında en az 5 yıl deneyimlidir. Derslerden sonra ders sonu raporu hazırlanır; ayda bir performans değerlendirmesi ile gelişim görülür.",
    faq: [
      {
        q: "AYBARİst AKADEMİ'de sınava girebilir miyim?",
        a: "Hayır. Sınav başvurusu Cambridge'in yetkili sınav merkezlerinden yapılır. Biz hazırlık dersi veriyoruz.",
      },
      {
        q: "Sınav tarihi ve ücretini bilmiyorum, nereden öğrenirim?",
        a: "Güncel tarih ve ücret bilgisi yetkili sınav merkezlerinde yer alır. Biz bu bilgileri vermiyoruz.",
      },
      {
        q: "FCE, CAE ve CPE adları hâlâ geçerli mi?",
        a: "Güncel adlar B2 First, C1 Advanced ve C2 Proficiency'dir. Eski kısaltmalar günlük dilde ve bazı kaynaklarda kullanılmaya devam eder.",
      },
      {
        q: "Cambridge ile IELTS arasında nasıl seçim yaparım?",
        a: "Başvuracağınız kurumun hangi belgeyi kabul ettiğine bakın. Kurum iki belgeyi de kabul ediyorsa öğretmenle sınav yapısına göre karar verebiliriz.",
      },
      {
        q: "Çocuğum için de uygun mu?",
        a: "Lise çağı için uygundur. Küçük yaş grupları için önce İngilizce özel ders sayfamızdaki genel programı öneririz.",
      },
    ],
    related: ["ingilizce-ozel-ders", "ielts-toefl-hazirlik", "dunya-dilleri", "ogrenci-koclugu"],
  },
  {
    slug: "ielts-toefl-hazirlik",
    title: "IELTS ve TOEFL iBT Hazırlık Özel Ders",
    description:
      "IELTS Academic, General Training ve TOEFL iBT için birebir hazırlık. Ocak 2026 TOEFL güncellemesine göre plan. Zoom ve İstanbul'da evde.",
    h1: "IELTS ve TOEFL Hazırlık: İstanbul ve Online",
    lead: "IELTS ve TOEFL iBT hazırlığında önce başvuracağınız kurumun hangi sınavı ve hangi puan türünü istediği netleştirilir. Ardından dört beceri sınav formatına göre çalışılır.",
    image: {
      src: "/images/exam-strategy-notebook.jpg",
      alt: "Defter üzerinde sınav çalışması yapan eller",
    },
    audience: [
      "Yurt dışında lisans ya da yüksek lisans başvurusu yapacaklar",
      "Erasmus ve değişim programı için dil belgesi gerekenler",
      "Göç, iş veya akademik başvuruda İngilizce skoru isteyen yetişkinler",
      "Akademik kadroya girmek için uluslararası belge hedefleyenler",
    ],
    sections: [
      {
        heading: "IELTS: Academic ve General Training",
        paragraphs: [
          "IELTS'te dört bölüm vardır: dinleme, okuma, yazma ve konuşma. Dinleme ve konuşma iki sürümde de aynıdır; okuma ve yazma, Academic ya da General Training seçimine göre değişir. Academic yazma görevinde grafik ve tablo yorumlanır, General Training'de ise mektup yazılır.",
          "Sonuç 1'den 9'a kadar band ölçeğinde, bölüm bölüm ve genel olarak verilir; yarım band de kullanılır. Test süresi yaklaşık 2 saat 45 dakikadır; konuşma bölümü başka bir güne denk gelebilir.",
        ],
      },
      {
        heading: "TOEFL iBT: Ocak 2026 sonrası",
        paragraphs: [
          "ETS, TOEFL iBT'de 21 Ocak 2026 itibarıyla yeni bir puan ölçeği başlattı: bölüm ve toplam puanlar 1 ile 6 arasında, 0,5 aralıkla verilir. Geçiş döneminde karşılaştırma için 0-120 ölçeğindeki toplam puan da raporlanır.",
          "Okuma ve dinleme bölümleri artık çok aşamalı uyarlanabilir yapıdadır: zorluk, ilk aşamadaki performansınıza göre ayarlanır. Hazırlıkta kullanılan eski deneme sınavlarının formatı bu yüzden güncel olmayabilir; derslerde güncel kaynaklar kullanılır.",
        ],
      },
      {
        heading: "İkisi arasında seçim",
        items: [
          { title: "Kurum şartı", text: "Başvuracağınız kurumun kabul ettiği belge ve en düşük puan, yazılı kaynaktan kontrol edilir." },
          { title: "Çalışma stili", text: "IELTS'te konuşma görüşmeci ile yüz yüze yapılır, TOEFL'de ise bilgisayar üzerinden gerçekleşir. Hangisi size daha rahat geliyorsa o format seçilir." },
        ],
      },
    ],
    process: [
      { title: "Hedef puan", text: "Başvuracağınız kurumun puan şartını ve sınav türünü iletirsiniz." },
      { title: "Başlangıç değerlendirmesi", text: "Deneme görevleriyle dört becerideki mevcut durumunuz görülür." },
      { title: "Beceri planı", text: "En çok geliştirilmesi gereken bölüm öne alınır." },
      { title: "Deneme ve geri bildirim", text: "Yazma ve konuşma görevleri öğretmen geri bildirimiyle yenilenir." },
    ],
    week: [
      { when: "1. ders", what: "Okuma stratejileri ve zaman yönetimi" },
      { when: "Ders arası", what: "Hata defteri ve dinleme görevleri" },
      { when: "2. ders", what: "Yazma görevi geri bildirimi" },
      { when: "Hafta sonu", what: "Konuşma kaydı ve kendi kendine değerlendirme" },
    ],
    teachers:
      "Sınav hazırlığı veren öğretmenlerimiz İngilizce alanında en az 5 yıl deneyimlidir. Yazma ve konuşma görevlerinde yazılı ve sözlü geri bildirim verilir; her ders sonunda ders sonu raporu hazırlanır.",
    faq: [
      {
        q: "IELTS Academic mi General Training mi almalıyım?",
        a: "Üniversite başvurusu için genellikle Academic istenir. Yine de başvuracağınız kurumun yazılı şartına bakmanız gerekir.",
      },
      {
        q: "TOEFL puanım 1-6 ölçeğinde, kurum 0-120 istiyor. Ne yapmalıyım?",
        a: "ETS, geçiş döneminde iki ölçeği birlikte raporladığını duyurdu. Kurumunuzun hangi ölçeği kabul ettiğini kendisinden doğrulayın.",
      },
      {
        q: "Hangi puanı almam gerekir?",
        a: "Puan şartını kurum belirler. Biz hedef puanı sizinle birlikte plana çevirir, puan sonucu ile ilgili söz vermeyiz.",
      },
      {
        q: "Sınav kaydı sizden yapılıyor mu?",
        a: "Hayır. Sınav kaydı ilgili kurumun kendi kanallarından yapılır, biz hazırlık dersi veriyoruz.",
      },
      {
        q: "Hem IELTS hem TOEFL için çalışabilir miyim?",
        a: "Yapılabilir, ancak formatlar farklıdır. Önce bir sınava odaklanıp sonra diğerine geçmek genellikle daha düzenli ilerler.",
      },
    ],
    related: ["ingilizce-ozel-ders", "cambridge-ingilizce-kursu", "dunya-dilleri", "ogrenci-koclugu"],
  },
  {
    slug: "almanca-ozel-ders",
    title: "Almanca Özel Ders: Goethe, TestDaF, telc",
    description:
      "Birebir Almanca dersi: artikeller, hâl sistemi ve cümle yapısı. Goethe-Zertifikat, TestDaF ve telc hazırlığı. Zoom ile tüm Türkiye, İstanbul'da evde.",
    h1: "Almanca Özel Ders: İstanbul ve Online",
    lead: "Almanca dersleri A1'den C2'ye kadar kademeli ilerler. Sınavlı hedefi olanlar Goethe-Zertifikat, TestDaF ya da telc Deutsch için ayrı bir plana alınır.",
    image: {
      src: "/images/hero-one-on-one.jpg",
      alt: "Kadın öğretmen ve kız öğrenci birebir derste çalışıyor",
    },
    audience: [
      "Almanya, Avusturya ya da İsviçre'de eğitim ya da çalışma planlayanlar",
      "Almanca hazırlık sınıfı veya bölüm şartı olan üniversite adayları",
      "Alman okullarında okuyan ve destek isteyen öğrenciler",
      "İşinde Almanca yazışma yapan yetişkinler",
      "Aile birleşimi veya vize için dil belgesi hedefleyenler",
    ],
    sections: [
      {
        heading: "Almancanın zor kısımları",
        items: [
          { title: "Artikel: der, die, das", text: "Her ismin cinsiyeti vardır ve çoğu zaman kurala bağlanamaz. İsimler artikeliyle birlikte öğrenilir." },
          { title: "Dört hâl", text: "Nominativ, Akkusativ, Dativ ve Genitiv; artikel ve sıfat sonlarını değiştirir. Hâl tabloları örnek cümlelerle çalışılır." },
          { title: "Cümle sırası", text: "Fiil ikinci sırada durur; yan cümlelerde ve yardımcı fiillerde sona gider. Ayrılabilen fiiller de bunun parçasıdır." },
          { title: "Bileşik kelimeler", text: "Uzun kelimeler parçalanarak okunmayı öğrenir, anlamı çıkarma becerisi kazanılır." },
        ],
      },
      {
        heading: "Sınavlar",
        paragraphs: [
          "Goethe-Zertifikat A1'den C2'ye uzanır; B1, B2, C1 ve C2 sınavları modüler yapıdadır: dinleme, okuma, yazma ve konuşma. Modüller ayrı ayrı alınabildiği için eksik bölüm üzerinde odaklı çalışmak mümkündür.",
          "TestDaF, Almanya'da yükseköğretime başvuranlar için hazırlanmıştır. Dört bölüm ayrı ayrı değerlendirilir ve sonuçlar TDN 3, 4 ve 5 düzeylerinde raporlanır. telc Deutsch ise farklı düzeylerde sertifika veren bir diğer sınav ailesidir.",
          "Sınav türünü seçmeden önce başvuruda hangi belgenin kabul edildiğini kurumdan öğrenin.",
        ],
      },
      {
        heading: "Düzey düzey ilerleme",
        paragraphs: [
          "A1 ve A2'de gündelik cümleler, sayılar, saatler ve temel fiiller çalışılır. B1 ve B2'de yan cümleler, edilgen yapı ve yazılı anlatım ağırlık kazanır. C düzeyi akademik ve resmî metinlere odaklanır.",
        ],
      },
    ],
    process: [
      { title: "İlk temas", text: "Telefon, WhatsApp ya da formda hedef ülkeyi ve sınavı yazarsınız." },
      { title: "Düzey belirleme", text: "Hiç Almanca bilmiyorsanız A1'den, biliyorsanız kısa bir ön çalışma ile uygun düzeyden başlanır." },
      { title: "Öğretmen", text: "Almanca alanında en az 5 yıl deneyimli öğretmen belirlenir." },
      { title: "İlk ders", text: "Artikel ve hâl bilginiz ölçülür, öğrenme stiliniz analiz edilir." },
    ],
    week: [
      { when: "1. ders", what: "Yeni gramer konusu ve artikel tekrarı" },
      { when: "Ders arası", what: "Kelime kartları, artikelle birlikte" },
      { when: "2. ders", what: "Konuşma ve yan cümle uygulaması" },
      { when: "Hafta sonu", what: "Kısa yazma görevi" },
    ],
    teachers:
      "Almanca öğretmenlerimiz alanlarında en az 5 yıl deneyimlidir; öğrenci ya da yeni mezun çalışmaz. Hata defteri, artikel ve hâl yanlışlarını sürekli görünür kılar. Ders sonu raporu her dersin ardından hazırlanır.",
    faq: [
      {
        q: "Almanca zor bir dil mi?",
        a: "Artikel ve hâl sistemi Türkçe konuşanlar için yeni bir kavramdır. Düzenli tekrar ve örnek cümlelerle çalışıldığında yönetilebilir hâle gelir.",
      },
      {
        q: "Goethe ile TestDaF arasında nasıl seçim yaparım?",
        a: "Almanya'da üniversite başvurusu için hangi belgenin kabul edildiğini üniversiteden öğrenin. Genel dil belgesi için Goethe-Zertifikat yaygın kullanılır.",
      },
      {
        q: "Sınav modüllerini tek tek alabilir miyim?",
        a: "Goethe-Zertifikat B1 ve üzeri modüler yapıdadır. Güncel koşulları sınav kurumundan doğrulayın.",
      },
      {
        q: "Dersler Almanca mı işleniyor?",
        a: "Başlangıçta Türkçe açıklama kullanılır, düzey yükseldikçe ders ağırlıklı Almanca yürür.",
      },
      {
        q: "Bu hedefe ne kadar sürede ulaşırım?",
        a: "Süre; başlangıç düzeyine, haftalık ders sayısına ve tekrar düzeninize bağlıdır. Plan ilk görüşmede birlikte çıkarılır.",
      },
    ],
    related: ["dunya-dilleri", "fransizca-ozel-ders", "ingilizce-ozel-ders", "ogrenci-koclugu"],
  },
  {
    slug: "fransizca-ozel-ders",
    title: "Fransızca Özel Ders: DELF, DALF, TCF, TEF",
    description:
      "Birebir Fransızca dersi: telaffuz, liaison ve yazım. DELF, DALF, TCF ve TEF hazırlığı. Zoom ile tüm Türkiye'de, İstanbul'da evde yüz yüze.",
    h1: "Fransızca Özel Ders: İstanbul ve Online",
    lead: "Fransızca derslerinde yazıldığı gibi okunmayan bir dili duyarak öğrenmek öne çıkar. Telaffuz ve dinleme ilk dersten itibaren çalışılır; sınav hedefi varsa DELF, DALF, TCF ya da TEF planı eklenir.",
    image: {
      src: "/images/maarif-academic-mentorship.jpg",
      alt: "Erkek öğretmen kız öğrenciye ders anlatıyor",
    },
    audience: [
      "Fransa ya da Frankofon ülkelerde üniversite planlayanlar",
      "Liseden Fransızca dersi alan ve destek isteyenler",
      "Akademik alanda Fransızca kaynak okuması gerekenler",
      "Yeni bir dil öğrenip sertifikayla belgelemek isteyen yetişkinler",
    ],
    sections: [
      {
        heading: "Fransızcayı duyarak öğrenmek",
        paragraphs: [
          "Fransızcada yazım ile söyleyiş arasındaki fark büyüktür. Sessiz harfler, birbirine bağlanan kelimeler ve nazal ünlüler yazıdan tahmin edilemez.",
          "Bu yüzden her ders kısa dinleme ve yüksek sesle okuma ile açılır. Öğretmen telaffuz hatalarını anında düzeltir; kayıtlı tekrar için ders sonunda çalışılan cümleler listelenir.",
        ],
      },
      {
        heading: "Telaffuzda sık takılınan yerler",
        items: [
          { title: "Liaison", text: "Kelime sonundaki sessiz harfin, ardından ünlü ile başlayan kelime gelince okunması. Hangi bağlantının zorunlu, hangisinin serbest olduğu örneklerle öğrenilir." },
          { title: "Nazal ünlüler", text: "On, an, in gibi burundan çıkan sesler; Türkçede karşılığı yoktur ve çift yönlü tekrar ister." },
          { title: "Ön ünlüler", text: "u ve eu sesleri; dilin ve dudağın konumu üzerinde çalışılır." },
          { title: "Dişil ve eril isimler", text: "Artikel ve sıfat uyumu telaffuzu da etkiler." },
        ],
      },
      {
        heading: "Sınavlar: DELF, DALF, TCF, TEF",
        paragraphs: [
          "DELF ve DALF, Fransız Millî Eğitim Bakanlığı adına verilen diplomalardır. DELF dört bağımsız diplomadan oluşur: A1, A2, B1 ve B2. DALF ise ileri düzey için C1 ve C2 diplomalarını içerir. Her diplomada dinleme, okuma, yazma ve konuşma ölçülür. France Éducation international, DELF diplomasının ömür boyu geçerli olduğunu belirtiyor.",
          "TCF, diploma değil bir testtir; amaca göre farklı sürümleri vardır. TEF ise Paris Île-de-France Ticaret ve Sanayi Odası'nın hazırladığı bir sınavdır. Bazı Fransız üniversiteleri iki sınavdan birini kabul eder; gerekli puanı kurum belirler.",
        ],
      },
    ],
    process: [
      { title: "Başvuru", text: "Fransızca seviyenizi ve varsa hedef sınavı iletirsiniz." },
      { title: "Düzey seçimi", text: "A1 ile mi başlanacağı, yoksa ön bilgiden mi devam edileceği ilk görüşmede netleşir." },
      { title: "Öğretmen", text: "Alanında en az 5 yıl deneyimli bir Fransızca öğretmeni atanır." },
      { title: "İlk ders", text: "Tanışma, kısa dinleme testi ve öğrenme stili analizi yapılır." },
    ],
    week: [
      { when: "1. ders", what: "Telaffuz ve liaison, yeni fiil kalıbı" },
      { when: "Ders arası", what: "Kısa ses kaydı dinleme ve tekrar" },
      { when: "2. ders", what: "Konuşma ve diktede hata düzeltme" },
      { when: "Hafta sonu", what: "Kısa yazma görevi" },
    ],
    teachers:
      "Fransızca öğretmenlerimiz dilde en az 5 yıl deneyimlidir. Dersler birebir yapıldığı için telaffuz düzeltmesi derse yayılır; her ders sonunda ders sonu raporu, ayda bir performans değerlendirmesi verilir.",
    faq: [
      {
        q: "Fransızca Türkçe konuşanlar için zor mu?",
        a: "Yazım ile telaffuz arasındaki fark ilk başta zorlayıcıdır. Düzenli dinleme ve yüksek sesle okuma bu aşamayı kolaylaştırır.",
      },
      {
        q: "DELF mi TCF mi almalıyım?",
        a: "DELF bir diplomadır, TCF bir testtir. Hangisinin kabul edildiği başvurduğunuz kuruma göre değişir; önce kurumdan öğrenin.",
      },
      {
        q: "DALF'a doğrudan girebilir miyim?",
        a: "DALF, C1 ve C2 düzeylerini hedefler. Mevcut düzeyiniz uygun değilse önce DELF basamaklarından ilerlemek daha düzenli olur.",
      },
      {
        q: "Çocuklara Fransızca öğretiyor musunuz?",
        a: "Evet, okul öncesi ve ilkokulda ders 60 dakikadır; daha çok oyun ve ses tekrarıyla ilerler.",
      },
      {
        q: "Fransızca özel dersi yüz yüze mi online mı daha uygun?",
        a: "Telaffuz çalışması ikisinde de yapılabilir. Online derste Zoom üzerinden ses kalitesi önemlidir; kulaklık kullanmanızı öneririz.",
      },
    ],
    related: ["dunya-dilleri", "ispanyolca-ozel-ders", "italyanca-ozel-ders", "ingilizce-ozel-ders"],
  },
  {
    slug: "rusca-ozel-ders",
    title: "Rusça Özel Ders: Kiril, Hâller, TORFL",
    description:
      "Birebir Rusça dersi: Kiril alfabesi, altı hâl, fiil görünüşü ve TORFL/TRKI hazırlığı. Zoom ile tüm Türkiye'de, İstanbul'da evde yüz yüze.",
    h1: "Rusça Özel Ders: İstanbul ve Online",
    lead: "Rusça, Kiril alfabesi ve hâl ekleri yüzünden ilk bakışta zor görünür. Derslerde önce okuma becerisi kazanılır, ardından hâl sistemi küçük parçalara bölünerek çalışılır.",
    image: {
      src: "/images/istanbul-home-tutoring.jpg",
      alt: "Evde erkek öğrenciyle birebir ders",
    },
    audience: [
      "Rusya veya Rusça konuşulan ülkelerde ticaret yapanlar",
      "Turizm sektöründe çalışanlar ve Rus müşterilerle iletişim kuranlar",
      "Rusya'da eğitim planlayan öğrenciler",
      "Rus edebiyatını aslından okumak isteyenler",
    ],
    sections: [
      {
        heading: "Sıfırdan okumayı öğrenmek: Kiril",
        paragraphs: [
          "Kiril alfabesinin 33 harfinden birçoğu Latin harflerine benzer ama farklı sesler verir. Önce harfler ses ile eşleştirilir, sonra kısa kelimeler ve tabelalar okunur.",
          "İlk derslerde basılı ve el yazısı harfler birlikte tanıtılır; çünkü Rusçada el yazısı bazı harflerde farklıdır. Okuma hızı arttıkça kısa diyaloglara ve gündelik metinlere geçilir, böylece alfabe ezberden çıkıp kullanıma girer.",
        ],
      },
      {
        heading: "Rusçanın üç temel zorluğu",
        items: [
          { title: "Altı hâl", text: "İsim, sıfat ve zamir hâle göre çekimlenir. Türkçedeki hâl eklerine benzerlik, öğrenmeyi kolaylaştıran bir noktadır." },
          { title: "Fiil görünüşü", text: "Her eylemin tamamlanmış ve tamamlanmamış bir hâli vardır. Hangisinin ne zaman kullanılacağı örneklerle oturtulur." },
          { title: "Vurgu ve hareket fiilleri", text: "Vurgunun yeri kelimeye göre değişir. Gitmek, gelmek gibi hareket fiilleri yöne ve araca göre farklı biçimler alır." },
        ],
      },
      {
        heading: "TORFL / TRKI sınav sistemi",
        paragraphs: [
          "TORFL, Rusçayı yabancı dil olarak öğrenenler için hazırlanmış devlet sertifikasyon sistemidir; Rusça adıyla TRKI olarak da bilinir. Seviyeler Elementary (TEU), Basic (TBU) ve TRKI-1, TRKI-2, TRKI-3, TRKI-4 şeklinde sıralanır.",
          "Bu seviyeler yaklaşık olarak CEFR'nin A1'den C2'ye uzanan düzeyleriyle eşleştirilir. Sınavı yalnızca yetkili kurumlar yapar; başvuru koşulları kurumdan doğrulanmalıdır.",
        ],
      },
    ],
    process: [
      { title: "Hedef görüşmesi", text: "Rusçayı neden öğrenmek istediğinizi anlatırsınız: ticaret, eğitim ya da kişisel ilgi." },
      { title: "Alfabeden başlama", text: "Kirili bilmiyorsanız ilk haftalar okuma ve yazma üzerine kurulur." },
      { title: "Öğretmen", text: "Alanında en az 5 yıl deneyimli Rusça öğretmeni atanır." },
      { title: "İlk ders", text: "Harf-ses eşlemesi ve öğrenme stili analizi yapılır." },
    ],
    week: [
      { when: "1. ders", what: "Alfabe ve yeni hâl konusu" },
      { when: "Ders arası", what: "Harf yazma ve kelime kartları" },
      { when: "2. ders", what: "Okuma metni ve fiil görünüşü uygulaması" },
      { when: "Hafta sonu", what: "Kısa dinleme" },
    ],
    teachers:
      "Rusça öğretmenlerimiz alanlarında en az 5 yıl deneyimlidir. Kiril, hâl ve görünüş konuları aşama aşama, ders sonu raporuyla takip edilir; ayda bir performans değerlendirmesi yapılır.",
    faq: [
      {
        q: "Kirili öğrenmek ne kadar sürer?",
        a: "Harfleri tanımak çoğu öğrenci için kısa sürer. Akıcı okuma ise düzenli tekrar ister; süre kişiye göre değişir.",
      },
      {
        q: "Rusçadaki hâl sistemi çok zor mu?",
        a: "Türkçe konuşanlar hâl eklerine alışkın olduğu için kavramı yabancı bulmaz. Zorluk, ekin cins ve çoğula göre değişmesindedir.",
      },
      {
        q: "TORFL sınavı Türkiye'de yapılıyor mu?",
        a: "Sınav yeri ve tarihi ile ilgili güncel bilgiyi yetkili kurumdan öğrenmenizi öneririz; biz bu konuda bilgi vermiyoruz.",
      },
      {
        q: "Ticari Rusça öğrenebilir miyim?",
        a: "Evet. Fatura, sipariş, fiyat teklifi ve e-posta gibi kalıplar derslere alınır; hangi sektörde çalıştığınızı belirtirseniz kelime listesi buna göre hazırlanır.",
      },
      {
        q: "Evde yüz yüze ders için şart var mı?",
        a: "İstanbul'un tüm ilçelerinde mümkündür. Online ders için bilgisayar ve kulaklık yeterlidir.",
      },
    ],
    related: ["dunya-dilleri", "arapca-ozel-ders", "ingilizce-ozel-ders", "cince-ozel-ders"],
  },
  {
    slug: "italyanca-ozel-ders",
    title: "İtalyanca Özel Ders: CELI, CILS, TOLC",
    description:
      "Birebir İtalyanca dersi; CELI ve CILS dil belgeleri ile İtalya üniversite giriş testi TOLC arasındaki fark. Zoom ile tüm Türkiye'de ve İstanbul'da evde.",
    h1: "İtalyanca Özel Ders: İstanbul ve Online",
    lead: "İtalyanca dersleri iki ayrı hedefe göre planlanır: dil belgesi almak ya da İtalya'da üniversiteye başvururken gerekli sınavlara hazırlanmak. İkisi aynı şey değildir.",
    image: {
      src: "/images/sss-universite-ogrencileri.jpg",
      alt: "İki üniversite öğrencisi defterleriyle çalışıyor",
    },
    audience: [
      "İtalya'da lisans ya da yüksek lisans yapmayı düşünenler",
      "Tasarım, müzik, mimarlık ve sanat alanında İtalyanca öğrenmek isteyenler",
      "İtalya ile ticaret ya da turizm bağlantısı olanlar",
      "Kültürel merakla başlayan yetişkinler",
    ],
    sections: [
      {
        heading: "Dil belgesi ile giriş testi aynı şey değil",
        paragraphs: [
          "CELI ve CILS, İtalyancayı yabancı dil olarak öğrenenlerin düzeyini belgeleyen sınavlardır. Çoğu İtalya üniversitesi yabancı adaylardan bu tür bir İtalyanca belgesi isteyebilir.",
          "TOLC ise bir dil belgesi değil, İtalya üniversitelerinin kullandığı giriş testidir. CISIA tarafından hazırlanır ve hangi TOLC'un alınacağı seçilen bölüme göre değişir. Yabancı öğrenciler için hangi testin gerektiği ilgili üniversitenin uluslararası öğrenci ofisinden öğrenilmelidir.",
          "TOLC'a girmek tek başına kayıt hakkı vermez; başvuru koşulları üniversiteye göre değişir. Bu yüzden önce hedef üniversitenin duyurusunu okuyup, dil belgesi ve giriş testi şartını ayrı ayrı not almanız yararlı olur.",
        ],
      },
      {
        heading: "İtalyancanın dikkat gerektiren yönleri",
        items: [
          { title: "Çift ünsüzler", text: "Pala ile palla farklı kelimelerdir. Dinleme ve yüksek sesle okuma ile ayırt etme çalışılır." },
          { title: "Edat ve artikel birleşmesi", text: "di, a, da, in gibi edatlar artikelle birleşir. Tablolar yerine cümle içinde tekrar edilir." },
          { title: "Fiil çekimleri", text: "Kip ve zaman çeşitliliği geniştir; gündelik konuşmada önce şimdiki ve geçmiş zamanlar oturtulur." },
          { title: "Congiuntivo", text: "Dilek ve şüphe kipi, B1 ve B2 düzeyinde ağırlık kazanır." },
        ],
      },
    ],
    process: [
      { title: "Hedef netleşmesi", text: "Dil belgesi mi, üniversite başvurusu mu, genel öğrenim mi olduğunu belirtirsiniz." },
      { title: "Düzey", text: "Sıfırdan başlayanlar A1'den; bilgisi olanlar kısa değerlendirme sonrası uygun yerden devam eder." },
      { title: "Öğretmen", text: "En az 5 yıl deneyimli bir İtalyanca öğretmeni belirlenir." },
      { title: "İlk ders", text: "Telaffuz ve öğrenme stili analiziyle çalışma yöntemi seçilir." },
    ],
    week: [
      { when: "1. ders", what: "Yeni dil bilgisi ve çift ünsüz telaffuzu" },
      { when: "Ders arası", what: "Kısa dinleme ve kelime kartları" },
      { when: "2. ders", what: "Konuşma, edat-artikel çalışması" },
    ],
    teachers:
      "İtalyanca öğretmenlerimiz alanlarında en az 5 yıl deneyimlidir. TOLC hazırlığı istiyorsanız bölümünüzü forma yazın, uygunluk ayrıca değerlendirilir. Her derste ders sonu raporu hazırlanır.",
    faq: [
      {
        q: "TOLC bir İtalyanca sertifikası mı?",
        a: "Hayır. TOLC, İtalya üniversitelerinin giriş testidir. İtalyanca düzeyinizi belgelemek için CELI ya da CILS gibi sınavlar kullanılır.",
      },
      {
        q: "Hangi TOLC'a girmem gerekiyor?",
        a: "Bölümünüze göre değişir. Yabancı öğrenci olarak gerekli testi, başvuracağınız üniversitenin uluslararası öğrenci ofisinden doğrulayın.",
      },
      {
        q: "CELI ile CILS arasındaki fark nedir?",
        a: "İkisi de İtalyanca yeterlilik belgesidir; CELI Perugia, CILS ise Siena'daki yabancılar üniversitesi tarafından verilir. Kurumunuzun hangisini kabul ettiğine bakın.",
      },
      {
        q: "TOLC için de ders veriyor musunuz?",
        a: "TOLC bölümlere göre farklı konuları kapsar. Hangi alanda hazırlık istediğinizi forma yazarsanız uygun bir plan öneririz.",
      },
      {
        q: "İtalyanca, İspanyolca ile birlikte öğrenilebilir mi?",
        a: "Benzer yapıları vardır, bu yüzden karışma riski olur. Önce birini oturtup diğerine geçmek daha düzenli bir yoldur. İkisini birlikte istiyorsanız dersleri ayrı günlere koymak karışıklığı azaltır.",
      },
    ],
    related: ["dunya-dilleri", "ispanyolca-ozel-ders", "fransizca-ozel-ders", "ingilizce-ozel-ders"],
  },
  {
    slug: "ispanyolca-ozel-ders",
    title: "İspanyolca Özel Ders: DELE ve SIELE",
    description:
      "Birebir İspanyolca dersi: ser ile estar, geçmiş zamanlar, subjuntivo. DELE ve SIELE hazırlığı. Zoom ile tüm Türkiye'de, İstanbul'da evde yüz yüze.",
    h1: "İspanyolca Özel Ders: İstanbul ve Online",
    lead: "İspanyolcanın telaffuzu yazıma yakın olduğu için konuşmaya erken başlanır. Zorluk fiil çekimlerinde ve ruh hâli kipi olan subjuntivoda toplanır.",
    image: {
      src: "/images/vip-mentorship.jpg",
      alt: "Kütüphanede öğretmen ve öğrenci birlikte çalışıyor",
    },
    audience: [
      "İspanya ve Latin Amerika'da yaşamayı ya da çalışmayı düşünenler",
      "Seyahat için konuşma düzeyinde İspanyolca isteyenler",
      "Üniversitede İspanyolca bölümü ya da hazırlığı olanlar",
      "İkinci veya üçüncü yabancı dil olarak seçenler",
    ],
    sections: [
      {
        heading: "Sınavlar: DELE ve SIELE",
        paragraphs: [
          "DELE, Instituto Cervantes'in verdiği diplomadır ve CEFR'nin A1'den C2'ye bütün düzeylerini kapsar. Cervantes, diplomanın süresiz geçerli olduğunu belirtir.",
          "SIELE ise diploma değil sertifikadır. Dört beceriyi ayrı ayrı değerlendirir ve sonuç bir rapor olarak verilir. Geçerlilik süresi ve bölüm yapısı sınav yönetiminin güncel duyurusuna göre değişebilir, bu yüzden kayıt öncesi kontrol edilmelidir.",
          "İkisinden hangisinin kabul edildiği başvuru yaptığınız kuruma bağlıdır.",
        ],
      },
      {
        heading: "İspanyolcada çalışılan kritik konular",
        items: [
          { title: "Ser ve estar", text: "İkisi de olmak fiilidir; kalıcı ve geçici durum, yer ve nitelik gibi ayrımlar örneklerle oturtulur." },
          { title: "Geçmiş zamanlar", text: "Pretérito ve imperfecto arasındaki fark, bir olayın bittiği ile arka planının anlatıldığı yerler üzerinden çalışılır." },
          { title: "Subjuntivo", text: "Dilek, şüphe ve duygu bildiren ifadelerden sonra kullanılan kip. B1 ve sonrasında yoğun çalışılır." },
          { title: "Bölgesel farklar", text: "İspanya ve Latin Amerika arasında kelime ve hitap farkları var. Hedef bölgenizi ilk derste söylemeniz yeterli." },
        ],
      },
      {
        heading: "Konuşmayı öne alan akış",
        paragraphs: [
          "Her ders kısa bir diyalogla açılır. Ders öncesi gönderilen materyal, derste soru-cevap ve role-play ile kullanılır. Yazılı çalışma hafta içine bırakılır. Restoran, yol tarifi ve randevu gibi gündelik durumlar sırayla canlandırılır.",
        ],
      },
    ],
    process: [
      { title: "Başvuru", text: "İspanyolca düzeyinizi ve hedef bölgenizi iletirsiniz." },
      { title: "Plan", text: "Gün, saat ve format seçilir; sınav hedefi varsa DELE ya da SIELE planı eklenir." },
      { title: "Öğretmen", text: "En az 5 yıl deneyimli bir İspanyolca öğretmeni belirlenir." },
      { title: "İlk ders", text: "Tanışma ve öğrenme stili analizi yapılır, konuşmaya hemen başlanır." },
    ],
    week: [
      { when: "1. ders", what: "Yeni fiil zamanı, diyalog çalışması" },
      { when: "Ders arası", what: "Fiil çekimi tekrarı ve kısa dinleme" },
      { when: "2. ders", what: "Ser/estar ve geçmiş zaman uygulaması" },
      { when: "Hafta sonu", what: "Kısa yazma, bilgi kartları" },
    ],
    teachers:
      "İspanyolca öğretmenlerimiz alanlarında en az 5 yıl deneyimlidir. Ders sonu raporlarında fiil çekimi ve zaman yanlışları ayrı kaydedilir; ayda bir performans değerlendirmesi yapılır.",
    faq: [
      {
        q: "İspanyolca kolay bir dil mi?",
        a: "Telaffuzu düzenlidir, bu yüzden konuşmaya erken başlanır. Fiil çekimi ve subjuntivo ise zaman ve tekrar ister.",
      },
      {
        q: "DELE ile SIELE arasında fark nedir?",
        a: "DELE bir diplomadır ve düzey bazında alınır. SIELE sertifikadır ve beceri bazında rapor sunar. Kurumunuzun hangisini kabul ettiğine bakın.",
      },
      {
        q: "İspanya mı Latin Amerika İspanyolcası mı öğrenmeliyim?",
        a: "Temel dil aynıdır. Telaffuz ve bazı kelime farklarını hedef bölgenize göre ders içine alırız.",
      },
      {
        q: "Fransızca bildiğim için İspanyolcayı hızlı öğrenir miyim?",
        a: "Ortak kelimeler işinizi kolaylaştırır; öte yandan benzer yapılar karışabilir. Bu konuda hata defteri kullanılır.",
      },
      {
        q: "Online derste konuşma pratiği yapılabilir mi?",
        a: "Evet. Zoom üzerinden canlı diyalog ve role-play yapılır.",
      },
    ],
    related: ["dunya-dilleri", "italyanca-ozel-ders", "fransizca-ozel-ders", "ingilizce-ozel-ders"],
  },
  {
    slug: "arapca-ozel-ders",
    title: "Arapça Özel Ders: Alfabe, Kök, ALPT",
    description:
      "Birebir Arapça dersi: sağdan sola yazı, harekeler, kök sistemi ve fasih Arapça. ALPT yeterlik sınavı. Zoom ile tüm Türkiye'de, İstanbul'da evde.",
    h1: "Arapça Özel Ders: İstanbul ve Online",
    lead: "Arapça dersleri alfabe ve okumayla başlar, ardından kelime kökü mantığına geçer. Ders içeriği fasih Arapça (Fusha) üzerine kurulur.",
    image: {
      src: "/images/university-academic-seminar.jpg",
      alt: "Kütüphanede erkek öğretmen ve öğrenci ders çalışıyor",
    },
    audience: [
      "İlahiyat öğrencileri ve dinî metinleri aslından okumak isteyenler",
      "Arap ülkeleriyle iş yapan ya da yaşamayı planlayanlar",
      "Üniversitede Arapça hazırlık ya da bölüm dersi alanlar",
      "Arap dili ve edebiyatına ilgi duyanlar",
    ],
    sections: [
      {
        heading: "Yazı sistemi",
        paragraphs: [
          "Arapça sağdan sola yazılır ve harfler kelimedeki konumuna göre farklı şekil alır. Başta, ortada, sonda ve tek başına olmak üzere her harfin birkaç biçimi vardır.",
          "Kısa ünlüler genellikle yazılmaz; harekeler öğretim metinlerinde gösterilir ve okuma pratiği sırasında yavaş yavaş bırakılır. İlk dersler bu yüzden yazı ve okuma üzerinedir. Yazı elle de çalışıldığı için defter ve kalem hazır bulundurmanız istenir.",
        ],
      },
      {
        heading: "Kök sistemi",
        items: [
          { title: "Üç harfli kök", text: "Arapçada kelimelerin çoğu üç harfli bir kökten türer. Bir kökü öğrenmek, ona bağlı onlarca kelimeyi tanımayı kolaylaştırır." },
          { title: "Vezinler", text: "Kök, belirli kalıplara oturtularak fail, mef'ul ve fiil gibi anlamlar türetir." },
          { title: "Cümle yapısı", text: "İsim cümlesi ve fiil cümlesi ayrımı, sıfat ve isim uyumu, tekil-ikil-çoğul çekimi." },
        ],
      },
      {
        heading: "Fasih Arapça ve lehçeler",
        paragraphs: [
          "Fusha, yazılı Arapçanın, haber ve resmî dilin standart biçimidir. Günlük konuşma ise ülkeye göre lehçe değiştirir. Lehçe tercihiniz varsa ilk görüşmede belirtin; uygunluk ona göre değerlendirilir.",
          "ALPT (Arabic Language Proficiency Test), Arapça yeterlik düzeyini ölçmeye yönelik bir sınavdır. Sınavın yapısı ve kabul gördüğü kurumlar için sınavı yöneten kurumun güncel bilgisine bakılmalıdır.",
        ],
      },
    ],
    process: [
      { title: "Amaç görüşmesi", text: "Dinî metin, günlük konuşma ya da sınav hedefini belirtirsiniz." },
      { title: "Alfabe veya düzey", text: "Sıfırdan başlayanlar yazı ve okumayla; biliyorsa kısa ön çalışmayla devam eder." },
      { title: "Öğretmen", text: "En az 5 yıl deneyimli bir Arapça öğretmeni belirlenir." },
      { title: "İlk ders", text: "Harf bağlantıları ve öğrenme stili analizi yapılır." },
    ],
    week: [
      { when: "1. ders", what: "Harf şekilleri, okuma ve yeni kök" },
      { when: "Ders arası", what: "Yazı alıştırması ve kelime kartları" },
      { when: "2. ders", what: "Cümle yapısı ve yüksek sesle okuma" },
      { when: "Hafta sonu", what: "Kök-vezin tekrarı" },
    ],
    teachers:
      "Arapça öğretmenlerimiz alanlarında en az 5 yıl deneyimlidir. Okuma, yazı ve kök çalışması ders sonu raporunda ayrı başlıklarla izlenir; ayda bir performans değerlendirmesi yapılır.",
    faq: [
      {
        q: "Arapça alfabesini öğrenmek zor mu?",
        a: "Yeni bir yazı sistemi olduğu için ilk haftalar yoğundur. Harf bağlantıları düzenli yazma ile oturur.",
      },
      {
        q: "Kur'an okumak için mi, konuşmak için mi öğreneyim?",
        a: "Amaç, ders içeriğini etkiler. Dinî metin hedefinde okuma ve dil bilgisi, konuşma hedefinde diyalog ağırlık kazanır.",
      },
      {
        q: "Lehçe öğretiyor musunuz?",
        a: "Ders içeriği fasih Arapça üzerine kurulur. Lehçe tercihini ilk görüşmede belirtin.",
      },
      {
        q: "ALPT için sınav tarihi ve ücret bilgisi veriyor musunuz?",
        a: "Hayır. Sınavın güncel koşullarını sınavı düzenleyen kurumdan öğrenmenizi öneririz.",
      },
      {
        q: "Arapça ile Farsça veya Osmanlıca bilmek yardımcı olur mu?",
        a: "Ortak kelime sayısı yüksektir ama dil bilgisi yapısı farklıdır. Bu bilgi kelime ezberini hızlandırabilir; öğretmen, tanıdık kelimeleri ilk derslerde sizinle birlikte işaretler.",
      },
    ],
    related: ["dunya-dilleri", "rusca-ozel-ders", "cince-ozel-ders", "ingilizce-ozel-ders"],
  },
  {
    slug: "cince-ozel-ders",
    title: "Çince Özel Ders: Pinyin, Tonlar, HSK",
    description:
      "Birebir Çince dersi: pinyin, dört ton, karakter yazımı ve HSK, HSKK sınavları. Zoom ile tüm Türkiye'de, İstanbul'da evde yüz yüze.",
    h1: "Çince Özel Ders: İstanbul ve Online",
    lead: "Çince derslerinde dört ana ton ve karakter yazımı ilk haftalardan çalışılır. Sınav hedefi olanlar HSK ve konuşma sınavı HSKK için ayrı plana alınır.",
    image: {
      src: "/images/online-interactive-lesson.jpg",
      alt: "Kulaklıklı bir öğrenci laptopla canlı online derse katılıyor",
    },
    audience: [
      "Çin ile ticaret yapan ya da tedarik sürecinde çalışanlar",
      "Çin'de eğitim ya da burs planlayan öğrenciler",
      "Kültürel merakla yeni bir dil öğrenmek isteyenler",
      "Çocuğuna erken yaşta farklı bir dil kazandırmak isteyen aileler",
    ],
    sections: [
      {
        heading: "Tonlar: anlamı değiştiren ses yüksekliği",
        paragraphs: [
          "Standart Çincede (Mandarin) dört ana ton ve bir hafif ton vardır. Aynı hece, tonuna göre farklı anlamlara gelir. Türkçede ton anlam ayırmadığı için ilk haftalar dinleme ve taklit ağırlıklı geçer.",
          "Telaffuz, pinyin adı verilen Latin harfli yazımla öğrenilir; ardından pinyin ile karakterler eşleştirilir. Öğretmen sesi kaydetmenizi isteyebilir; ton farkını kendi kaydınızdan duymak düzeltmeyi hızlandırır.",
        ],
      },
      {
        heading: "Karakterler",
        items: [
          { title: "Çizgi sırası", text: "Her karakter belirli bir çizgi sırasıyla yazılır. El yazısı çalışması, karakteri hatırlamaya yardımcı olur." },
          { title: "Bileşenler", text: "Karakterler, anlam ve ses ipucu veren parçalardan kurulur. Bu parçaları tanımak yeni karakterleri çözmeyi kolaylaştırır." },
          { title: "Ölçü sözcükleri", text: "Sayılan nesneye göre değişen sözcükler; cümle kurmada sık hata noktasıdır." },
          { title: "Dil bilgisi", text: "Çincede çekim yoktur; zaman ve ilişki, kelime sırası ve kısa sözcüklerle verilir." },
        ],
      },
      {
        heading: "HSK ve HSKK",
        paragraphs: [
          "HSK, Çince yeterliğini ölçen sınavdır; HSKK ise konuşma becerisine ayrılmış ayrı bir sınavdır. HSK'nin yeni standardı (HSK 3.0) dokuz seviyeli yapıdadır ve devreye alınma süreci sürmektedir.",
          "Hangi sürümün sınavına gireceğiniz, kaydolacağınız döneme göre değişebilir. Bu yüzden kayıt öncesinde chinesetest.cn üzerindeki güncel duyuruya bakmanızı, sonra hazırlık planını buna göre yapmanızı öneririz.",
        ],
      },
    ],
    process: [
      { title: "Hedef", text: "Çince için amacınızı ve sınav planınızı iletirsiniz." },
      { title: "Başlangıç", text: "Pinyin ve tonlar ile başlanır; karakter çalışması ders akışına yerleştirilir." },
      { title: "Öğretmen", text: "En az 5 yıl deneyimli bir Çince öğretmeni belirlenir." },
      { title: "İlk ders", text: "Ton duyma çalışması ve öğrenme stili analiziyle yöntem belirlenir." },
    ],
    week: [
      { when: "1. ders", what: "Ton çalışması ve yeni kelime grubu" },
      { when: "Ders arası", what: "Karakter yazımı ve kısa dinleme" },
      { when: "2. ders", what: "Cümle kurma ve konuşma uygulaması" },
      { when: "Hafta sonu", what: "Bilgi kartlarıyla karakter tekrarı" },
    ],
    teachers:
      "Çince öğretmenlerimiz alanlarında en az 5 yıl deneyimlidir. Ton ve karakter hataları hata defterine yazılır, ders sonu raporunda tekrar listelenir; ayda bir performans değerlendirmesi yapılır.",
    faq: [
      {
        q: "Çince karakterlerini ezberlemek şart mı?",
        a: "Okumak için karakterler gereklidir. Pinyin ile konuşma ve dinleme önce başlayabilir, karakterler paralel eklenir.",
      },
      {
        q: "Tonları kulaktan nasıl ayırt ederim?",
        a: "Düzenli dinleme ve öğretmenle taklit çalışması gerekir. Online derste kulaklık kullanmanızı öneririz.",
      },
      {
        q: "Hangi HSK sürümüne hazırlanmalıyım?",
        a: "HSK'nin yeni standardı kademeli olarak devreye giriyor. Sınav merkezinin kaydolacağınız dönemdeki duyurusuna bakın.",
      },
      {
        q: "Çocuğum için Çince uygun mu?",
        a: "Okul öncesi ve ilkokul için ders 60 dakikadır; oyun, ses ve şarkı ağırlıklı ilerler.",
      },
      {
        q: "Kantonca da öğretiyor musunuz?",
        a: "Ders içeriği standart Çince (Mandarin) üzerine kuruludur. Başka bir çeşit istiyorsanız formda belirtin; uygunluk ayrıca değerlendirilir.",
      },
    ],
    related: ["dunya-dilleri", "arapca-ozel-ders", "rusca-ozel-ders", "ingilizce-ozel-ders"],
  },
];
