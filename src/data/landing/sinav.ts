import type { LandingPage } from "./types";

export const sinavPages: LandingPage[] = [
  {
    slug: "sinav-hazirlik",
    title: "Sınav Hazırlık Özel Ders Programları",
    description:
      "YKS, LGS, KPSS, MEB-AGS, ALES, YDT ve YDS için birebir sınav hazırlık dersleri. Hangi sınavın kime uygun olduğunu bu sayfada okuyun.",
    h1: "Sınav Hazırlık Özel Ders: İstanbul ve Online",
    lead: "Sınav hazırlık dersleri birebir yapılır. Aşağıdaki sınavlardan hedefinize uyanı seçin, ders planı o sınavın yapısına göre kurulur.",
    image: { src: "/images/vip-mentorship.jpg", alt: "Kütüphanede öğretmen ve öğrenci birebir ders çalışırken" },
    audience: [
      "8. sınıf öğrencileri ve velileri",
      "Lise öğrencileri ve YKS'ye hazırlanan mezunlar",
      "Kamu görevi için KPSS'ye hazırlanan lisans mezunları",
      "Öğretmen adayları",
      "Akademik personel ya da lisansüstü başvurusu için ALES'e girecekler",
    ],
    sections: [
      {
        heading: "Hangi sınav kime göre",
        items: [
          { title: "LGS", text: "Ortaokul 8. sınıf öğrencileri için; liselere yerleşmede kullanılan merkezî sınavdır." },
          { title: "YKS", text: "Üniversiteye girmek isteyen lise öğrencileri ve mezunları için; TYT ve AYT oturumlarından oluşur." },
          { title: "KPSS", text: "Kamu kurumlarında çalışmak isteyen adaylar içindir; bu sayfadaki KPSS dersi Genel Yetenek ve Genel Kültür'ü kapsar." },
          { title: "MEB-AGS", text: "MEB'in öğretmen istihdamı kapsamında ÖSYM'nin uyguladığı sınavdır; öğretmen adaylarına yöneliktir." },
          { title: "ALES", text: "Akademik personel ve lisansüstü eğitime başvuracak adaylar içindir." },
          { title: "YDT", text: "YKS'nin üçüncü oturumu olan Yabancı Dil Testi. İngilizce, Almanca, Fransızca, Rusça ve Arapça için ders verilir." },
          { title: "YDS", text: "ÖSYM'nin yabancı dil sınavıdır. İngilizce, Almanca, Fransızca, Arapça, Rusça, İspanyolca, İtalyanca ve Çince için ders verilir." },
        ],
      },
      {
        heading: "Seçim yaparken",
        paragraphs: [
          "Önce sınavın adını ve sizin için geçerli olup olmadığını netleştirin. Emin değilseniz telefon ya da form ile yazın, hangi sınava hazırlanmanız gerektiğini birlikte konuşalım.",
        ],
      },
    ],
    process: [
      { title: "Sınavı belirleyin", text: "Aşağıdaki listeden sınav sayfasına girin, kapsamı okuyun." },
      { title: "İletişime geçin", text: "Telefon, WhatsApp ya da form ile ders, seviye ve gün/saat bilgisini iletin." },
      { title: "Format seçin", text: "Online ya da İstanbul'da yüz yüze ders için tercihinizi belirtin." },
      { title: "İlk ders", text: "Tanışma ve öğrenme stili analiziyle plan şekillenir." },
    ],
    week: [
      { when: "1. ders", what: "Sınavın zayıf kalan alanında konu anlatımı" },
      { when: "Ders arası", what: "Hata defteri ve kısa ön materyal" },
      { when: "Hafta sonu", what: "Deneme çözümü ve yanlışların işlenmesi" },
    ],
    teachers:
      "Sınav hazırlık dersleri, kendi alanında en az 5 yıl deneyimi olan öğretmenlerce verilir. Öğrenci ya da yeni mezun öğretmen çalışmaz.",
    faq: [
      { q: "Birden fazla sınav için ders alınabilir mi?", a: "Evet. Ders ve program ayrı ayrı belirlendiği için ikisi birlikte planlanabilir." },
      { q: "Sınav hazırlığında koçluk da alınabilir mi?", a: "Evet. Koçlarla ayrıca seans alınabilir; ayrıntı için Koçluk sayfasına bakın." },
      { q: "Ders süresi ne kadar?", a: "Standart ders 90 dakikadır." },
      { q: "Ücret nasıl belirlenir?", a: "Ücret; ders, format ve programa göre belirlenir, form ya da telefonla teklif alabilirsiniz." },
      { q: "Yüz yüze dersler nerede yapılır?", a: "İstanbul'un tüm ilçelerinde öğrencinin evinde yapılır. Online dersler tüm Türkiye için Zoom üzerinden yapılır." },
    ],
    related: ["yks-tyt-ayt-ozel-ders", "lgs-ozel-ders", "kpss-ozel-ders", "meb-ags-ozel-ders", "ales-ozel-ders", "ydt-ozel-ders", "yds-ozel-ders"],
  },

  {
    slug: "yks-tyt-ayt-ozel-ders",
    title: "YKS Özel Ders: TYT ve AYT Hazırlık",
    description:
      "YKS için TYT ve AYT birebir özel ders. İstanbul'da evde yüz yüze, Türkiye genelinde Zoom ile canlı. Plan puan türünüze göre kurulur.",
    h1: "YKS Özel Ders: İstanbul ve Online",
    lead: "TYT ve AYT derslerini birebir alırsınız: İstanbul'da evinizde yüz yüze ya da Türkiye'nin her yerinden Zoom ile canlı. Ders planı hedef puan türünüze ve eksik konularınıza göre kurulur.",
    image: { src: "/images/exam-strategy-notebook.jpg", alt: "Birebir ders sırasında defter üzerinde çalışan eller" },
    audience: [
      "12. sınıf öğrencileri",
      "YKS'ye yeniden girecek mezunlar",
      "TYT Matematik ya da Türkçe testinde takılan öğrenciler",
      "Okul derslerini YKS konularıyla birlikte yürütmek isteyen 11. sınıflar",
      "Sayısal, eşit ağırlık ya da sözel puan türüne hazırlananlar",
    ],
    sections: [
      {
        heading: "YKS'nin yapısı (ÖSYM 2026 kılavuzuna göre)",
        paragraphs: [
          "TYT'de Türkçe ve Temel Matematik testleri 40'ar soru, Sosyal Bilimler ve Fen Bilimleri testleri 20'şer sorudur. Toplam 120 soru için 165 dakika verilir.",
          "AYT'de Türk Dili ve Edebiyatı-Sosyal Bilimler-1, Sosyal Bilimler-2, Matematik ve Fen Bilimleri testleri vardır. Her test 40 sorudur, süre 180 dakikadır. Aday, puan türüne göre gereken testleri cevaplar.",
          "Sınav yapısı ÖSYM tarafından her yıl yayımlanan kılavuzla belirlenir. Yeni kılavuz çıktığında plan buna göre gözden geçirilir.",
        ],
      },
      {
        heading: "Verilen dersler",
        items: [
          { title: "Sayısal alan", text: "Matematik, Geometri, Fizik, Kimya, Biyoloji." },
          { title: "Sözel alan", text: "Türk Dili ve Edebiyatı, Tarih, Coğrafya." },
          { title: "Felsefe grubu", text: "Felsefe, Psikoloji, Sosyoloji, Mantık." },
          { title: "YKS koçluğu", text: "Çalışma programı ve takip için ayrıca seans alınabilir." },
        ],
      },
      {
        heading: "Puan türüne göre çalışma",
        items: [
          { title: "Sayısal (SAY)", text: "TYT'nin yanında AYT Matematik ve Fen Bilimleri testleri hesaba girer. Ders yükü Matematik ile fen derslerinde toplanır." },
          { title: "Eşit ağırlık (EA)", text: "AYT'den Matematik ile Türk Dili ve Edebiyatı-Sosyal Bilimler-1 testleri kullanılır." },
          { title: "Sözel (SÖZ)", text: "AYT'den Türk Dili ve Edebiyatı-Sosyal Bilimler-1 ile Sosyal Bilimler-2 testleri kullanılır." },
        ],
      },
    ],
    process: [
      { title: "Hedefi belirleyin", text: "Hedef bölüm, puan türü, ders günleri ve online ya da yüz yüze tercihi netleşir." },
      { title: "Öğretmen belirlenir", text: "Seçilen derslerde en az 5 yıl deneyimi olan öğretmen atanır." },
      { title: "İlk ders", text: "Tanışma ve öğrenme stili analizi yapılır; elinizde deneme sonuçları varsa eksik konular bunlardan çıkarılır." },
      { title: "Takip", text: "Her ders sonunda veliye rapor gider, hata defteri güncellenir, ayda bir performans değerlendirmesi yapılır." },
    ],
    week: [
      { when: "1. ders", what: "Temel Matematik'te zayıf konunun anlatımı ve soru çözümü" },
      { when: "Ders arası", what: "Hata defterindeki sorular, ders öncesi kısa materyal" },
      { when: "2. ders", what: "AYT Matematik ya da Fen konusu; bilgi kartlarıyla önceki dersin tekrarı" },
      { when: "Hafta sonu", what: "TYT ya da AYT denemesi; çıkan hatalar defterde toplanır" },
    ],
    teachers:
      "YKS dersleri, kendi alanında en az 5 yıl deneyimli öğretmenlerce verilir. Öğrenci veya yeni mezun öğretmen çalışmaz. Dersler birebirdir; öğretmen yalnız sizin programınıza odaklanır.",
    faq: [
      { q: "TYT ve AYT için ayrı ders gerekir mi?", a: "Dersler puan türüne göre seçilir. Sayısal puan için Matematik ve fen dersleri, sözel için Edebiyat, Tarih ve Coğrafya öne çıkar. Hangisinin gerektiğini ilk görüşmede birlikte belirleriz." },
      { q: "Mezunum, yalnızca birkaç dersten destek alabilir miyim?", a: "Evet. Dersler birebir olduğundan tüm programı almak zorunda kalmadan istediğiniz dersleri seçebilirsiniz." },
      { q: "11. sınıftayım, okul derslerini de çalışabilir miyim?", a: "Evet. Okula takviye dersleri lise düzeyinde verilir; okul konuları ve YKS konuları aynı planda ele alınabilir." },
      { q: "Online ders nasıl yapılır?", a: "Zoom üzerinden canlı ve birebir yapılır. Türkiye'nin her yerinden katılabilirsiniz." },
      { q: "Yüz yüze ders İstanbul'un hangi ilçelerinde var?", a: "Tüm ilçelerinde, öğrencinin evinde." },
      { q: "Ücret nasıl belirlenir?", a: "Ücret; ders, format ve programa göre belirlenir. Form ya da telefonla teklif alabilirsiniz." },
    ],
    related: ["sinav-hazirlik", "ydt-ozel-ders", "ogrenci-koclugu", "egitim-danismanligi", "lgs-ozel-ders", "istanbul-ozel-ders"],
  },

  {
    slug: "lgs-ozel-ders",
    title: "LGS Özel Ders: 8. Sınıf Hazırlık",
    description:
      "LGS için birebir özel ders. Evinizde yüz yüze (İstanbul) ya da Zoom ile online. Matematik, Fen, Türkçe, Sosyal Bilgiler ve İngilizce desteği.",
    h1: "LGS Özel Ders: İstanbul ve Online",
    lead: "8. sınıf öğrencileri için LGS derslerini birebir veriyoruz. Ders İstanbul'da evinizde yüz yüze ya da Zoom ile canlı online yapılır.",
    image: { src: "/images/sss-ortaokul-ogrencileri.jpg", alt: "Bahçede defterleriyle duran iki ortaokul öğrencisi" },
    audience: [
      "8. sınıf öğrencileri",
      "7. sınıfta temel eksiklerini kapatıp LGS'ye hazırlanmak isteyenler",
      "Sayısal oturumda Matematik ya da Fen'de zorlananlar",
      "Okul derslerini LGS çalışmasıyla birlikte yürütmek isteyen aileler",
    ],
    sections: [
      {
        heading: "LGS'nin yapısı (MEB 2026 kılavuzuna göre)",
        paragraphs: [
          "Merkezî sınav 8. sınıf öğretim programına dayanır ve 90 çoktan seçmeli sorudan oluşur. Aynı gün iki oturumda uygulanır.",
          "Birinci oturum sözeldir: 50 soru, 75 dakika. Türkçe 20, T.C. İnkılap Tarihi ve Atatürkçülük 10, Din Kültürü ve Ahlak Bilgisi 10, Yabancı Dil 10 sorudur.",
          "İkinci oturum sayısaldır: 40 soru, 80 dakika. Matematik ve Fen Bilimleri 20'şer sorudur.",
        ],
      },
      {
        heading: "Verdiğimiz dersler",
        items: [
          { title: "Matematik ve Fen Bilgisi", text: "Sayısal oturumun iki testi; konu anlatımı ve soru çözümü." },
          { title: "Türkçe", text: "Paragraf ve dil bilgisi soruları için ders planı." },
          { title: "Sosyal Bilgiler ve İngilizce", text: "Okul programıyla uyumlu takviye." },
          { title: "LGS koçluğu", text: "Okul, ödev ve deneme çalışmasını dengeleyen bir program için koçlardan seans alınabilir." },
        ],
      },
      {
        heading: "Sınav neyi ölçer",
        paragraphs: [
          "Her alanda 8. sınıf kazanımları esas alınır. Sorular okuduğunu anlama, yorumlama, sonuç çıkarma, problem çözme ve analiz becerilerini ölçmeyi hedefler.",
          "Bu yüzden ders, yalnızca konu anlatımıyla bitmez; öğrenci soru tiplerini tanır, hatalarını defterine işler ve aynı tipi bir sonraki derste yeniden çözer.",
        ],
      },
    ],
    process: [
      { title: "Başvuru", text: "Telefon, WhatsApp ya da form ile sınıf düzeyi, hangi derslerde destek istediğiniz ve gün/saat bilgisi alınır." },
      { title: "Format", text: "Evde yüz yüze mi, Zoom ile online mı olacağı belirlenir." },
      { title: "İlk ders", text: "Öğretmen öğrenciyle tanışır; öğrenme stili analiziyle çalışma yöntemi seçilir." },
      { title: "Veliye rapor", text: "Her dersin sonunda veliye ders sonu raporu gönderilir, ayda bir performans değerlendirmesi yapılır." },
    ],
    week: [
      { when: "1. ders", what: "Matematik: okulda işlenen konunun LGS tarzı sorularla pekiştirilmesi" },
      { when: "Ders arası", what: "Hata defteri ve ders öncesi kısa materyal" },
      { when: "2. ders", what: "Fen Bilimleri ya da Türkçe paragraf çalışması" },
      { when: "Hafta sonu", what: "Deneme çözümü ve yanlış soruların gözden geçirilmesi" },
    ],
    teachers:
      "Dersleri, alanında en az 5 yıl deneyimli öğretmenler verir. Öğretmen derse gelmeden önce öğrenciye kısa bir materyal gönderir; öğrenci derse konuya hazır girer. Evde takıldığı soruyu fotoğraflayıp soru hattından iletebilir, öğretmen müsait olduğunda yanıtlar.",
    faq: [
      { q: "Sınav hangi sınıfın programına dayanır?", a: "8. sınıf öğretim programına. Ders planı okuldaki konularla birlikte ilerler." },
      { q: "LGS için ders ne zaman başlamalı?", a: "Başlangıç tarihi öğrencinin eksiklerine ve sınava kalan süreye göre belirlenir. Ders günleri size uygun saate göre kurulur." },
      { q: "Okul derslerine de destek alınabilir mi?", a: "Evet. İlkokul ve ortaokul düzeyinde okula takviye dersleri de verilir." },
      { q: "Ders süresi ne kadar?", a: "Ortaokul dersleri 90 dakikadır; 60 dakikalık süre okul öncesi ve ilkokul içindir." },
      { q: "Veli süreci nasıl takip eder?", a: "Her ders sonunda rapor gelir. Ayrıca ayda bir performans değerlendirmesi yapılır." },
    ],
    related: ["sinav-hazirlik", "ogrenci-koclugu", "egitim-danismanligi", "yks-tyt-ayt-ozel-ders", "istanbul-ozel-ders"],
  },

  {
    slug: "kpss-ozel-ders",
    title: "KPSS Genel Yetenek Genel Kültür Dersi",
    description:
      "KPSS Genel Yetenek - Genel Kültür için birebir canlı online özel ders. Zoom ile Türkiye genelinden katılın, plan zayıf konularınıza göre kurulur.",
    h1: "KPSS Özel Ders: Online",
    lead: "KPSS Genel Yetenek ve Genel Kültür derslerini Zoom üzerinden canlı ve birebir veriyoruz. İstanbul'da yüz yüze ders için ayrı sayfamız var.",
    image: { src: "/images/sss-universite-ogrencileri.jpg", alt: "Defterleriyle duran iki üniversite öğrencisi" },
    audience: [
      "Kamu kurumlarında çalışmak için KPSS'ye hazırlanan lisans mezunları",
      "Ders saatini kendi programına göre ayarlamak isteyenler",
      "Matematik ve problem sorularında net kaybeden adaylar",
      "Tarih ve Coğrafya'da bilgi eksiği olanlar",
      "Başka şehirde yaşayıp online ders arayanlar",
    ],
    sections: [
      {
        heading: "Sınavın yapısı (ÖSYM 2026 Lisans kılavuzuna göre)",
        paragraphs: [
          "Genel Yetenek ve Genel Kültür aynı oturumda uygulanır. Her test 60 sorudur; toplam 120 soru için 130 dakika verilir. Testler ayrı değerlendirilir, doğru cevap sayısından yanlış cevap sayısının dörtte biri çıkarılır.",
          "Genel Yetenek yarı yarıya sözel ve sayısaldır. Sözel kısım sözel akıl yürütme, dil bilgisi ve yazım kurallarını, sayısal kısım sayısal ve mantıksal akıl yürütmeyi ölçer.",
          "Genel Kültür'de Tarih yaklaşık yüzde 45, Türkiye Coğrafyası yüzde 30, Temel Yurttaşlık Bilgisi yüzde 15, Türkiye ve dünya ile ilgili genel konular yüzde 10 ağırlıktadır. Ön lisans ve ortaöğretim düzeyinin kılavuzu ayrıdır.",
        ],
      },
      {
        heading: "Verilen dersler",
        items: [
          { title: "Türkçe", text: "Sözel akıl yürütme, dil bilgisi, paragraf." },
          { title: "Matematik", text: "Problemler ve sayısal mantık." },
          { title: "Tarih ve Coğrafya", text: "Genel Kültür'ün en ağır bölümleri." },
          { title: "Vatandaşlık", text: "Temel Yurttaşlık Bilgisi konuları." },
        ],
      },
      {
        heading: "Çalışma önceliği",
        paragraphs: [
          "Genel Kültür'de Tarih ve Türkiye Coğrafyası birlikte yaklaşık yüzde 75 ağırlıktadır. Tarih dört başlıktan oluşur: Osmanlı Öncesi Türk Devletleri, Osmanlı Tarihi, Atatürk İlkeleri ve İnkılap Tarihi, Çağdaş Türk ve Dünya Tarihi.",
          "Genel Yetenek'te soruların yarısı sayısaldır. Plan, hangi testte net kaybettiğinize göre bu iki taraf arasında paylaştırılır.",
        ],
      },
    ],
    process: [
      { title: "Başvuru", text: "Telefon, WhatsApp ya da form ile hangi derslerden destek istediğinizi ve uygun gün/saatleri yazarsınız." },
      { title: "Öğretmen", text: "Seçtiğiniz derslerde en az 5 yıl deneyimli öğretmen belirlenir." },
      { title: "Zoom'da ilk ders", text: "Tanışma ve öğrenme stili analizi yapılır, eksik konular belirlenir." },
      { title: "Takip", text: "Hata defteri tutulur; ders sonu raporu ve aylık performans değerlendirmesi hazırlanır." },
    ],
    week: [
      { when: "1. ders", what: "Matematik problemleri: işçi, hareket ve yüzde" },
      { when: "Ders arası", what: "Bilgi kartlarıyla Tarih tekrarı" },
      { when: "2. ders", what: "Türkçe paragraf ve sözel mantık" },
      { when: "Hafta sonu", what: "Genel Kültür denemesi, Coğrafya yanlışlarının işlenmesi" },
    ],
    teachers:
      "Dersleri alanında en az 5 yıl deneyimli öğretmenler verir. Derse gelmeden önce kısa bir materyal gönderilir ve her dersin son dakikalarında konu bilgi kartlarına dökülür; bir sonraki ders bu kartlarla başlar.",
    faq: [
      { q: "Bu sayfadaki ders yüz yüze mi, online mı?", a: "Canlı online. Zoom ile tüm Türkiye'den katılabilirsiniz. Evde yüz yüze ders İstanbul KPSS sayfamızda anlatılıyor." },
      { q: "Öğretmenlik için KPSS Eğitim Bilimleri dersi var mı?", a: "Öğretmen adayları için MEB-AGS sayfasına bakın." },
      { q: "Yalnız Matematik ya da yalnız Tarih dersi alabilir miyim?", a: "Evet. Dersler birebir olduğu için istediğiniz konuya odaklanılır." },
      { q: "Çalışırken ders saatleri ayarlanır mı?", a: "Evet. Gün ve saat sizin uygunluğunuza göre belirlenir." },
      { q: "Ders süresi ne kadar?", a: "Standart ders 90 dakikadır." },
      { q: "Ders sırasında anlamadığım soruyu ne zaman sorabilirim?", a: "Evde çalışırken takıldığınız soruyu soru hattından iletebilirsiniz. Öğretmen müsait olduğunda sesli, yazılı ya da videolu çözümle yanıtlar." },
    ],
    related: ["istanbul-kpss-ozel-ders", "meb-ags-ozel-ders", "ales-ozel-ders", "sinav-hazirlik", "ogrenci-koclugu"],
  },

  {
    slug: "meb-ags-ozel-ders",
    title: "MEB-AGS Özel Ders: Öğretmen Adayları",
    description:
      "MEB-AGS için birebir özel ders. Eğitim Bilimleri dersleri kurucumuz Bahadır AYBAR tarafından verilir. İstanbul'da yüz yüze ve online.",
    h1: "MEB-AGS Özel Ders: İstanbul ve Online",
    lead: "MEB-AGS'nin bütün bölümleri birebir özel ders olarak verilir. Eğitim Bilimleri ve Türk Millî Eğitim Sistemi dersleri bizzat kurucumuz Bahadır AYBAR ile yapılır.",
    image: { src: "/images/maarif-academic-mentorship.jpg", alt: "Erkek öğretmenin kız öğrenciye ders anlattığı birebir çalışma" },
    audience: [
      "Öğretmen olmak için AGS'ye hazırlananlar",
      "Eğitim Bilimleri bölümüne yoğun hazırlanması gereken adaylar",
      "30 soruluk Eğitim Bilimleri bölümünde net kaybeden adaylar",
      "Mevzuat ve Anayasa konularını baştan çalışması gerekenler",
      "Sözel ve Sayısal Yetenek için ders arayan adaylar",
    ],
    sections: [
      {
        heading: "AGS'nin yapısı (ÖSYM 2026 kılavuzu ve konu dağılımı)",
        paragraphs: [
          "Akademi Giriş Sınavı 80 çoktan seçmeli sorudur, süre 110 dakikadır. Öğretmenlik Alan Bilgisi Testi (ÖABT) ayrı bir oturumdur; bu sayfa AGS dersleri içindir.",
          "ÖSYM'nin yaklaşık ağırlıklarına göre bölümler şöyledir: Eğitim Bilimleri ve Türk Millî Eğitim Sistemi 30, Sözel Yetenek 15, Sayısal Yetenek 15, Mevzuat 8, Tarih 6, Türkiye Coğrafyası 6 soru.",
        ],
      },
      {
        heading: "Eğitim Bilimleri: kurucumuzla (30 soru)",
        paragraphs: [
          "Bu bölümün dersleri birebir özel ders olarak bizzat Bahadır AYBAR tarafından verilir.",
        ],
        items: [
          { title: "Kavramlar ve kuramlar", text: "Eğitimin temel kavram ve kuramları." },
          { title: "Öğretim", text: "Öğretim yöntem ve teknikleri, sınıf yönetimi, program okuryazarlığı." },
          { title: "Ölçme ve psikoloji", text: "Ölçme ve değerlendirme, gelişim ve öğrenme psikolojisi, rehberlik." },
          { title: "Sistem", text: "Türk Millî Eğitim Sistemi ve Türkiye Yüzyılı Maarif Modeli." },
        ],
      },
      {
        heading: "Sınavın diğer bölümleri",
        items: [
          { title: "Sözel Yetenek (15 soru)", text: "Sözcükte ve cümlede anlam, anlatım, paragrafta anlam, sözel mantık." },
          { title: "Sayısal Yetenek (15 soru)", text: "Temel matematik, grafik ve tablo okuma ve yorumlama, mantıksal muhakeme problemleri." },
          { title: "Mevzuat (8 soru)", text: "T.C. Anayasası ve insan hakları, 1739 Millî Eğitim Temel Kanunu, 222 İlköğretim ve Eğitim Kanunu, 7528 Öğretmenlik Mesleği Kanunu." },
          { title: "Tarih (6) ve Türkiye Coğrafyası (6)", text: "İslamiyet öncesi Türk tarihi, Osmanlı, Atatürk İlkeleri ve İnkılap Tarihi, çağdaş Türk ve dünya tarihi; fiziki, beşerî ve ekonomik coğrafya." },
        ],
      },
    ],
    process: [
      { title: "Bölümleri seçin", text: "Tüm AGS için ya da yalnız zorlandığınız bölümler için ders planı çıkarılır." },
      { title: "Format", text: "İstanbul'da evde yüz yüze ya da Zoom ile online ders seçilir." },
      { title: "İlk ders", text: "Tanışma ve öğrenme stili analizi yapılır, bölüm bölüm eksikler belirlenir." },
      { title: "Takip", text: "Her ders sonunda rapor yazılır, hata defteri tutulur, ayda bir performans değerlendirmesi yapılır." },
    ],
    week: [
      { when: "1. ders", what: "Eğitim Bilimleri: ölçme ve değerlendirme" },
      { when: "Ders arası", what: "Bilgi kartları ve kısa ders öncesi materyal" },
      { when: "2. ders", what: "Mevzuat ya da Sözel Yetenek" },
      { when: "Hafta sonu", what: "80 soruluk deneme; bölüm bazında net kaybının incelenmesi" },
    ],
    teachers:
      "Eğitim Bilimleri ve Türk Millî Eğitim Sistemi dersleri kurucumuz Bahadır AYBAR tarafından verilir. Kurucumuzun 33 yıllık deneyimi vardır. Diğer bölümlerin dersleri de birebirdir ve alanında en az 5 yıl deneyimli öğretmenlerimizce yapılır.",
    faq: [
      { q: "AGS ile ÖABT aynı mıdır?", a: "Hayır. ÖSYM kılavuzuna göre AGS ve ÖABT iki ayrı oturumdur. Bu sayfa AGS dersleri içindir." },
      { q: "Tüm bölümler birebir mi?", a: "Evet. Eğitim Bilimleri, Sözel Yetenek, Sayısal Yetenek, Mevzuat, Tarih ve Türkiye Coğrafyası birebir özel ders olarak verilir." },
      { q: "Eğitim Bilimleri derslerini kim veriyor?", a: "Kurucumuz Bahadır AYBAR bizzat verir." },
      { q: "Yalnız Mevzuat dersi alabilir miyim?", a: "Evet. İstediğiniz bölümü seçebilirsiniz." },
      { q: "KPSS Genel Yetenek dersiyle farkı nedir?", a: "AGS'de Eğitim Bilimleri ve Mevzuat vardır. KPSS Genel Yetenek - Genel Kültür için KPSS sayfamıza bakın." },
      { q: "Online ders var mı?", a: "Evet, Zoom üzerinden canlı. İstanbul'da evinizde yüz yüze de alabilirsiniz." },
    ],
    related: ["kpss-ozel-ders", "ales-ozel-ders", "sinav-hazirlik", "egitim-danismanligi", "istanbul-kpss-ozel-ders"],
  },

  {
    slug: "ales-ozel-ders",
    title: "ALES Özel Ders: Sayısal ve Sözel",
    description:
      "ALES için birebir canlı online özel ders. Sayısal ve Sözel testlere göre plan, Zoom ile Türkiye genelinden katılım. İstanbul yüz yüze için ayrı sayfa.",
    h1: "ALES Özel Ders: Online",
    lead: "ALES Sayısal ve Sözel derslerini Zoom üzerinden canlı ve birebir veriyoruz. Evde yüz yüze ders almak isterseniz İstanbul ALES sayfasına geçebilirsiniz.",
    image: { src: "/images/online-interactive-lesson.jpg", alt: "Kulaklıklı öğrencinin laptopla canlı online derse katıldığı çalışma" },
    audience: [
      "Lisansüstü başvurusu için ALES puanı gerekenler",
      "Akademik personel kadrosuna başvuracak adaylar",
      "Sayısal Testte Geometri ya da Matematik'te takılanlar",
      "Sözel akıl yürütme sorularında vakit yetiştiremeyenler",
      "Sınav öncesi kısa ve yoğun plan isteyen çalışanlar",
    ],
    sections: [
      {
        heading: "Sınavın yapısı (ÖSYM 2026 kılavuzuna göre)",
        paragraphs: [
          "ALES iki testten oluşur. Sayısal Testte sayısal ve mantıksal akıl yürütmeyi ölçen 50, Sözel Testte sözel akıl yürütmeyi ölçen 50 soru vardır. Cevaplama süresi 150 dakikadır.",
          "Her adaya sayısal ağırlıklı, sözel ağırlıklı ve eşit ağırlıklı olmak üzere üç puan hesaplanır. Başvuracağınız programın hangi puanı istediğini ilgili kurumun ilanından kontrol etmeniz gerekir. Sonuçlar açıklandığı tarihten itibaren 5 yıl geçerlidir.",
        ],
      },
      {
        heading: "Verilen dersler",
        items: [
          { title: "Türkçe ve Sözel Mantık", text: "Sözcük, cümle ve paragraf çözümü; sözel mantık soruları." },
          { title: "Matematik ve Geometri", text: "Sayısal Testin temel konuları." },
          { title: "Sayısal Mantık", text: "Tablo, grafik ve mantıksal muhakeme soruları." },
        ],
      },
      {
        heading: "Süre ve puan ağırlığı",
        paragraphs: [
          "100 soru için 150 dakika, soru başına ortalama bir buçuk dakika demektir. Derslerde konu bilgisinin yanında süre kullanımı da çalışılır.",
          "Sayısal puanda Sayısal Test 0,75, Sözel Test 0,25 ağırlıkla hesaba girer. Sözel puanda oranlar tersine döner; eşit ağırlıkta ikisi 0,50'dir.",
        ],
      },
    ],
    process: [
      { title: "Puan türünü seçin", text: "Başvuracağınız programa göre hangi testin ağırlıklı çalışılacağı konuşulur." },
      { title: "Öğretmen", text: "Seçtiğiniz derse en az 5 yıl deneyimli öğretmen belirlenir." },
      { title: "İlk ders", text: "Tanışma, öğrenme stili analizi ve eksik konu tespiti Zoom üzerinden yapılır." },
      { title: "Deneme ve rapor", text: "Deneme sonuçlarına göre hata defteri güncellenir; ders sonu raporu ve aylık değerlendirme hazırlanır." },
    ],
    week: [
      { when: "1. ders", what: "Sayısal Test: sayı problemleri ve geometri" },
      { when: "Ders arası", what: "Kısa materyal ve hata defterinden soru tekrarı" },
      { when: "2. ders", what: "Sözel Test: paragraf ve sözel mantık" },
      { when: "Hafta sonu", what: "150 dakikalık deneme, süre yönetimi analizi" },
    ],
    teachers:
      "ALES dersleri, alanında en az 5 yıl deneyimli öğretmenlerce verilir. Online derste öğretmen yalnız sizinle ilgilenir; ders öncesi kısa materyal gönderir, ders sonunda yazılı rapor bırakır.",
    faq: [
      { q: "Bu ders yüz yüze mi, online mı?", a: "Canlı online. İstanbul'da yüz yüze ALES dersi için İstanbul ALES sayfamıza bakın." },
      { q: "ALES puanı kaç yıl geçerli?", a: "ÖSYM kılavuzuna göre sonuç, açıklandığı tarihten itibaren 5 yıl geçerlidir." },
      { q: "Yalnız Sayısal ya da yalnız Sözel dersi alınabilir mi?", a: "Evet. Dersler birebir olduğu için eksik olduğunuz alana ağırlık verilir." },
      { q: "Çalışırken ders saatleri ayarlanır mı?", a: "Gün ve saat, sizin uygunluğunuza göre belirlenir." },
      { q: "Deneme sonuçları nasıl kullanılır?", a: "Sonuçlar analiz edilir, yanlış çıkan soru tipleri hata defterine işlenir ve sonraki dersin konusunu belirler." },
      { q: "Ücret nasıl belirlenir?", a: "Ücret; ders, format ve programa göre belirlenir, form ya da telefonla teklif alabilirsiniz." },
    ],
    related: ["istanbul-ales-ozel-ders", "kpss-ozel-ders", "meb-ags-ozel-ders", "sinav-hazirlik", "ogrenci-koclugu"],
  },

  {
    slug: "ydt-ozel-ders",
    title: "YDT Özel Ders: YKS Yabancı Dil Testi",
    description:
      "YDT için birebir özel ders: İngilizce, Almanca, Fransızca, Rusça ve Arapça. İstanbul'da evde yüz yüze ya da Zoom ile canlı online.",
    h1: "YDT Özel Ders: İstanbul ve Online",
    lead: "Üniversiteye DİL puanıyla girecek adaylar için YDT derslerini birebir veriyoruz. Beş dilden biri seçilir: İngilizce, Almanca, Fransızca, Rusça ya da Arapça.",
    image: { src: "/images/programs-global-study.jpg", alt: "Kadın öğretmen ve öğrenci tablet ve defterle çalışırken" },
    audience: [
      "DİL puanıyla lisans programı tercih edecek 12. sınıf öğrencileri",
      "Yabancı dil bölümlerini hedefleyen mezunlar",
      "Dil alanını seçmiş 11. sınıf öğrencileri",
      "Paragraf ve kelime sorularında süre yetiştiremeyen adaylar",
    ],
    sections: [
      {
        heading: "Sınavın yapısı (ÖSYM 2026 kılavuzuna göre)",
        paragraphs: [
          "YDT, YKS'nin üçüncü oturumudur. Tek testte 80 soru vardır ve süre 120 dakikadır. Aday, başvuruda seçtiği dilin soru kitapçığını alır.",
          "DİL puanında TYT'nin ağırlığı yüzde 40, YDT'nin ağırlığı yüzde 60'tır. TYT puanı hesaplanmayan adayın DİL puanı da hesaplanmaz. Bu yüzden YDT'ye çalışırken TYT'yi bırakmamak gerekir.",
          "Sınav yapısını ÖSYM her yıl yayımladığı kılavuzla belirler. Yeni kılavuz çıktığında ders planı buna göre gözden geçirilir.",
        ],
      },
      {
        heading: "Ders verilen diller",
        items: [
          { title: "İngilizce", text: "Dil bilgisi, kelime ve okuma çalışması." },
          { title: "Almanca ve Fransızca", text: "Okulda alınan dil düzeyine göre başlangıç noktası belirlenir." },
          { title: "Rusça ve Arapça", text: "Farklı alfabe nedeniyle okuma hızı ayrıca çalışılır." },
        ],
      },
      {
        heading: "Süre kullanımı",
        paragraphs: [
          "80 soru için 120 dakika, soru başına ortalama bir buçuk dakika demektir. Kısa sorularda kazanılan süre uzun metinlere kalır. Denemelerde hangi soru türünün ne kadar sürdüğü not edilir.",
        ],
      },
    ],
    process: [
      { title: "Dil ve hedef", text: "Sınava gireceğiniz dil, hedef bölüm ve ders günleri konuşulur." },
      { title: "Öğretmen", text: "Seçtiğiniz dilde en az 5 yıl deneyimli öğretmen belirlenir." },
      { title: "İlk ders", text: "Tanışma ve öğrenme stili analizi yapılır, eksik konular çıkarılır." },
      { title: "Takip", text: "Ders sonunda rapor hazırlanır, hata defteri güncellenir, ayda bir performans değerlendirmesi yapılır." },
    ],
    week: [
      { when: "1. ders", what: "Dil bilgisi konusu ve soru çözümü" },
      { when: "Ders arası", what: "Kelime listesi ve hata defteri" },
      { when: "2. ders", what: "Okuma parçası ve paragraf soruları" },
      { when: "Hafta sonu", what: "120 dakikalık deneme ve yanlışların incelenmesi" },
    ],
    teachers:
      "YDT derslerini, kendi dilinde en az 5 yıl deneyimli öğretmenler verir. Öğrenci ya da yeni mezun öğretmen çalışmaz. Dersler birebirdir.",
    faq: [
      { q: "YDT'ye giren aday TYT'ye de girmek zorunda mı?", a: "Evet. TYT puanı hesaplanmayan adayın DİL puanı da hesaplanmaz." },
      { q: "YDT ile YDS aynı sınav mı?", a: "Hayır. YDT üniversiteye giriş sınavı YKS'nin bir oturumudur. YDS ise yabancı dil düzeyini ölçen ayrı bir sınavdır." },
      { q: "TYT için de ders alabilir miyim?", a: "Evet. TYT dersleri YKS programında verilir, iki program birlikte planlanabilir." },
      { q: "Dersler nerede yapılır?", a: "İstanbul'un tüm ilçelerinde öğrencinin evinde yüz yüze, Türkiye genelinde Zoom üzerinden canlı." },
      { q: "Ders süresi ne kadar?", a: "Standart ders 90 dakikadır." },
      { q: "Ücret nasıl belirlenir?", a: "Ücret; ders, format ve programa göre belirlenir, form ya da telefonla teklif alabilirsiniz." },
    ],
    related: ["yds-ozel-ders", "yks-tyt-ayt-ozel-ders", "ingilizce-ozel-ders", "dunya-dilleri", "ogrenci-koclugu"],
  },

  {
    slug: "yds-ozel-ders",
    title: "YDS Özel Ders: Sekiz Dilde Hazırlık",
    description:
      "YDS için birebir özel ders: İngilizce, Almanca, Fransızca, Arapça, Rusça, İspanyolca, İtalyanca ve Çince. İstanbul'da yüz yüze ya da online.",
    h1: "YDS Özel Ders: İstanbul ve Online",
    lead: "YDS derslerini sekiz dilde birebir veriyoruz. Akademik kadro, lisansüstü başvuru ya da kurumdaki dil puanı için hazırlanıyorsanız plan, gireceğiniz dilin sınav biçimine göre kurulur.",
    image: { src: "/images/sss-universite-ogrencileri.jpg", alt: "Kütüphanede defterleriyle duran iki üniversite öğrencisi" },
    audience: [
      "Lisansüstü başvurusunda dil puanı istenen adaylar",
      "Akademik kariyer planlayanlar",
      "Yabancı dil tazminatı için sınava girecek kamu çalışanları",
      "Daha önce sınava girmiş, puanını yükseltmek isteyenler",
    ],
    sections: [
      {
        heading: "Sınavın yapısı (ÖSYM 2026 kılavuzuna göre)",
        paragraphs: [
          "İngilizce, Almanca, Fransızca, Arapça, Rusça, İspanyolca ve İtalyanca için sınav 80 çoktan seçmeli sorudan oluşur. Sorular sözcük bilgisi, dil bilgisi, çeviri ve okuduğunu anlama alanlarındadır. 2026 YDS oturumlarında süre 180 dakikadır.",
          "Çince sınavı farklıdır. Test yerine yazılı çeviri yapılır: dört metin Çinceden Türkçeye, dört metin Türkçeden Çinceye çevrilir.",
        ],
      },
      {
        heading: "Dillere göre uygulama",
        items: [
          { title: "İngilizce, Almanca, Fransızca, Arapça, Rusça", text: "2026'da YDS'nin iki döneminde de yer aldı. Bir dönemde yalnız bir dilden sınava girilebilir." },
          { title: "İspanyolca ve İtalyanca", text: "ÖSYM'nin e-Sınav binalarında elektronik ortamda yapılır (e-YDS). Tarihi ÖSYM takviminde ayrıca duyurulur." },
          { title: "Çince", text: "2026'da YDS'nin ilk döneminde, çeviri sınavı olarak yer aldı." },
        ],
      },
      {
        heading: "Puanın geçerliliği",
        paragraphs: [
          "Geçerlilik süresini puanı isteyen kurumun kendi mevzuatı belirler. Yabancı dil tazminatında puan, sınav tarihinden itibaren beş yıl geçerlidir. Başvuracağınız kurumun istediği en düşük puanı ve süreyi ilanından kontrol edin.",
        ],
      },
    ],
    process: [
      { title: "Hedef puan", text: "Başvuracağınız kurumun istediği dil ve puan konuşulur." },
      { title: "Öğretmen", text: "Seçtiğiniz dilde en az 5 yıl deneyimli öğretmen belirlenir." },
      { title: "İlk ders", text: "Tanışma ve öğrenme stili analizi yapılır, zayıf soru türleri çıkarılır." },
      { title: "Takip", text: "Deneme sonuçlarına göre hata defteri güncellenir, ders sonu raporu hazırlanır." },
    ],
    week: [
      { when: "1. ders", what: "Dil bilgisi ve sözcük soruları" },
      { when: "Ders arası", what: "Kelime tekrarı ve kısa okuma metni" },
      { when: "2. ders", what: "Çeviri ve okuduğunu anlama" },
      { when: "Hafta sonu", what: "Süre tutularak deneme ve yanlışların incelenmesi" },
    ],
    teachers:
      "YDS derslerini, kendi dilinde en az 5 yıl deneyimli öğretmenler verir. Öğretmen yalnız sizinle ilgilenir; ders öncesi kısa materyal gönderir.",
    faq: [
      { q: "YDS ile e-YDS arasında ne fark var?", a: "e-YDS, YDS'nin bilgisayar başında yapılan biçimidir. Kâğıt üzerindeki YDS sınav merkezlerinde, e-YDS ÖSYM'nin e-Sınav binalarında uygulanır." },
      { q: "Aynı dönemde iki dilden sınava girebilir miyim?", a: "Hayır. ÖSYM kılavuzuna göre bir dönemde yalnız bir yabancı dilden girilebilir." },
      { q: "YDS puanı kaç yıl geçerli?", a: "Süreyi puanı isteyen kurum belirler. Yabancı dil tazminatında beş yıldır." },
      { q: "Çalışıyorum, ders saatleri ayarlanır mı?", a: "Gün ve saat, uygunluğunuza göre belirlenir." },
      { q: "Dersler nerede yapılır?", a: "Online dersler Zoom üzerinden canlı yapılır. İstanbul'un tüm ilçelerinde evde yüz yüze ders de alabilirsiniz." },
      { q: "Ücret nasıl belirlenir?", a: "Ücret; ders, format ve programa göre belirlenir, form ya da telefonla teklif alabilirsiniz." },
    ],
    related: ["ydt-ozel-ders", "ales-ozel-ders", "ingilizce-ozel-ders", "ielts-toefl-hazirlik", "dunya-dilleri"],
  },

  {
    slug: "kocluk",
    title: "Eğitim Koçluğu ve Danışmanlık",
    description:
      "Öğrenci koçluğu ve eğitim danışmanlığı: çalışma düzeni, takip, hangi ders ve sınav sorularına yön verme. Hangisini seçeceğinizi öğrenin.",
    h1: "Koçluk: İstanbul ve Online",
    lead: "Koçluk iki başlıkta yürür. Çalışma düzeni ve takip için Öğrenci Koçluğu, hangi sınav, ders ve formatı seçeceğiniz konusunda yön için Eğitim Danışmanlığı.",
    image: { src: "/images/programs-global-study.jpg", alt: "Kadın öğretmen ve öğrenci tablet ve defterle çalışırken" },
    audience: [
      "Çalışma programı kuramayan öğrenciler",
      "Dersi erteleyen ya da planına uymakta zorlanan öğrenciler",
      "Hangi sınava hazırlanacağına karar veremeyen aileler",
      "Özel dersle birlikte takip isteyen veliler",
    ],
    sections: [
      {
        heading: "Hangisini seçmeli",
        items: [
          { title: "Öğrenci Koçluğu", text: "Öğrenci çalışmaya başlamış ama düzen ya da takip eksikse." },
          { title: "Eğitim Danışmanlığı", text: "Hangi sınav, ders, program ya da format uygun diye sormak istiyorsanız." },
        ],
      },
      {
        heading: "Özel derse ek olarak",
        paragraphs: [
          "Özel dersin yanında koçluk alınabilir; eğitim koçundan ayrıca seans da alınabilir.",
        ],
      },
    ],
    process: [
      { title: "Durumu anlatın", text: "Telefon, WhatsApp ya da form ile sorunuzu iletin." },
      { title: "Başlık seçilir", text: "Koçluk mu, danışmanlık mı gerektiği belirlenir." },
      { title: "Görüşme", text: "Öğrenci ya da veli ile planlama yapılır." },
      { title: "Takip", text: "Süreç, performans takibi ve düzenli geri bildirimle izlenir." },
    ],
    week: [
      { when: "1. adım", what: "İlk görüşme ve hedefin belirlenmesi" },
      { when: "Hafta içi", what: "Çalışma programının uygulanması" },
      { when: "Hafta sonu", what: "Haftanın gözden geçirilmesi" },
    ],
    teachers:
      "Eğitim koçları AYBARİst AKADEMİ bünyesinde çalışır. Özel derslerin öğretmenleri de alanında en az 5 yıl deneyimlidir.",
    faq: [
      { q: "Koçluk psikolojik tedavi midir?", a: "Hayır. Koçluk çalışma düzeni ve takip içindir; terapi ya da tedavi hizmeti değildir." },
      { q: "Özel dersin yanında koçluk alınabilir mi?", a: "Evet. Eğitim koçundan seans da alınabilir." },
      { q: "Koçluk online mı, yüz yüze mi yapılır?", a: "Koçluk formatı için telefon ya da form ile bilgi alabilirsiniz." },
      { q: "Hangisini seçmeliyim?", a: "Çalışma düzeni ve takip için Öğrenci Koçluğu, sınav ya da program seçimi için Eğitim Danışmanlığı. Emin değilseniz ilk görüşmede birlikte belirlenir." },
      { q: "Başvuru nasıl yapılır?", a: "Telefon, WhatsApp ya da sayfadaki form ile." },
    ],
    related: ["ogrenci-koclugu", "egitim-danismanligi", "sinav-hazirlik", "yks-tyt-ayt-ozel-ders"],
  },

  {
    slug: "ogrenci-koclugu",
    title: "Öğrenci Koçluğu: Çalışma Düzeni",
    description:
      "Öğrenci koçluğunda zaman yönetimi, ders programı, çalışma teknikleri ve takip birebir kurulur. Özel dersle birlikte ya da ayrı seansla alınabilir.",
    h1: "Öğrenci Koçluğu: İstanbul ve Online",
    lead: "Öğrenci koçluğu, çalışma düzenini kurmak ve sürdürmek içindir. Program hazırlanır, uygulama takip edilir, aksayan yerde değiştirilir. Koçluk bir baskı aracı değil, öğrencinin yol arkadaşlığıdır.",
    image: { src: "/images/model-coaching-bridge.jpg", alt: "Eğitimci, veli ve öğrencinin yol haritası başında görüşmesi" },
    audience: [
      "Ders çalışma saatlerini düzenleyemeyen ortaokul ve lise öğrencileri",
      "Sınav yılında program ve takip isteyen LGS, YKS adayları",
      "KPSS ya da ALES'e çalışırken zamanını planlayamayan yetişkinler",
      "Çocuğunun çalışma düzenini yakından izlemek isteyen veliler",
      "Özel dersine ek olarak yöntem desteği arayan öğrenciler",
    ],
    sections: [
      {
        heading: "Koçluk neleri kapsar",
        items: [
          { title: "Zaman yönetimi ve ders programı", text: "Okul, kurs ve kişisel zamanı dengeleyen, sürdürülebilir haftalık program." },
          { title: "Erteleme", text: "Görevlerin vaktinde yapılması için takip ve geri bildirim." },
          { title: "Çalışma teknikleri", text: "Hızlı okuma, kalıcı not alma, hafıza teknikleri ve zihin haritaları." },
          { title: "Sınav kaygısı", text: "Sınav stresini çalışma planı ve sınav stratejisi çerçevesinde ele alma." },
        ],
      },
      {
        heading: "Takip nasıl yapılır",
        paragraphs: [
          "Hedef kısa ve uzun vade için yazılır. Deneme ve yazılı sonuçları analiz edilir, program aksayan yerde güncellenir. Öğrenciye geri bildirim açık biçimde verilir, aile süreç hakkında bilgilendirilir.",
          "Amaç, öğrencinin çalışmayı baskıyla değil kendi hedefi doğrultusunda istekle yapmasıdır. Bu yüzden program önce hedefle birlikte konuşulur, sonra takvime dökülür.",
        ],
      },
      {
        heading: "Kime nasıl uyarlanır",
        items: [
          { title: "Ortaokul ve lise", text: "Okul ödevi, kurs ve ders çalışması aynı haftalık planda toplanır; deneme sonuçları düzenli analiz edilir." },
          { title: "LGS ve YKS adayları", text: "Sınav tarihine kadar hangi konunun ne zaman biteceği Yol Haritası ile görselleştirilir." },
          { title: "Yetişkin adaylar", text: "İş, ders ve sosyal hayat arasındaki zaman dengelenir; erteleme eğilimi takip edilir." },
        ],
      },
    ],
    process: [
      { title: "Başvuru", text: "Telefon, WhatsApp ya da form ile öğrencinin sınıf düzeyi ve sorusu alınır." },
      { title: "Hedef ve mevcut düzen", text: "Hedef lise, üniversite ya da sınav belirlenir; mevcut çalışma saatleri konuşulur." },
      { title: "Program", text: "Haftalık ders programı ve çalışma tekniği seçilir." },
      { title: "İzleme", text: "Uygulama izlenir, sonuçlara göre program değiştirilir." },
    ],
    week: [
      { when: "Pazartesi", what: "Haftanın çalışma hedeflerinin belirlenmesi" },
      { when: "Hafta içi", what: "Günlük programın uygulanması, ertelenen işlerin kayda alınması" },
      { when: "Hafta sonu", what: "Deneme sonuçlarının incelenmesi, programın güncellenmesi" },
    ],
    teachers:
      "AYBARİst AKADEMİ bünyesinde çok sayıda eğitim koçu çalışır. Koçlarla ayrıca seans alınabilir; seans düzeni hakkında telefonla bilgi alabilirsiniz. Özel ders de alıyorsanız koç ve öğretmen aynı hedef için çalışır.",
    faq: [
      { q: "Koçluk psikolojik tedavi ya da terapi midir?", a: "Hayır. Koçluk çalışma düzeni ve takip içindir." },
      { q: "Özel dersin yanında koçluk alınabilir mi?", a: "Evet. Eğitim koçundan seans da alınabilir." },
      { q: "Sınav kaygısı koçlukta nasıl ele alınır?", a: "Sınav öncesi çalışma planı, deneme çözme düzeni ve zaman yönetimi üzerinden." },
      { q: "Veli süreci nasıl izler?", a: "Veliye ders sonu raporu ve aylık performans değerlendirmesi gönderilir." },
      { q: "Hangi sınavlar için koçluk alınabilir?", a: "Özellikle LGS, YKS, KPSS ve ALES gibi kritik sınavların hazırlık sürecinde alınır." },
    ],
    related: ["kocluk", "egitim-danismanligi", "yks-tyt-ayt-ozel-ders", "lgs-ozel-ders", "sinav-hazirlik"],
  },

  {
    slug: "egitim-danismanligi",
    title: "Eğitim Danışmanlığı: Doğru Programı Seçin",
    description:
      "Hangi sınav, ders, program ve format size uygun? Eğitim danışmanlığında bu sorulara yön verilir, veli görüşmesi yapılır.",
    h1: "Eğitim Danışmanlığı: İstanbul ve Online",
    lead: "Eğitim danışmanlığı, hangi sınava hazırlanılacağı, hangi derslerin alınacağı ve hangi formatın uygun olduğu sorularına yön vermek içindir. Veli ile görüşme yapılır.",
    image: { src: "/images/veli-ogretmen-gorusmesi.jpg", alt: "Aile ve eğitimcinin masada görüşmesi" },
    audience: [
      "Çocuğu için hangi sınava hazırlanacağına karar veremeyen veliler",
      "Hangi derslerden destek alacağını bilmeyen öğrenciler",
      "Online mi yüz yüze mi tercih edeceğini düşünenler",
      "Özel ders, koçluk ya da ikisi arasında seçim yapacaklar",
    ],
    sections: [
      {
        heading: "Hangi konularda yön verilir",
        items: [
          { title: "Sınav", text: "LGS, YKS, KPSS, MEB-AGS ya da ALES; hangisi hedefinize uygun." },
          { title: "Ders", text: "Hangi derslerde, hangi seviyeden başlanacağı." },
          { title: "Program", text: "Özel ders, koçluk ya da birlikte alınması." },
          { title: "Format", text: "İstanbul'da evde yüz yüze ya da Zoom ile online." },
        ],
      },
      {
        heading: "Veli görüşmesi",
        paragraphs: [
          "Aileler çocuklarının akademik gelişimi hakkında bilgilendirilir. Evde ya da okulda baskı oluşturmadan nasıl destek verilebileceği konusunda pedagojik yönlendirme yapılır.",
        ],
      },
      {
        heading: "Karar noktaları",
        items: [
          { title: "Online ya da yüz yüze", text: "Online dersler tüm Türkiye'de Zoom ile, yüz yüze dersler İstanbul'un tüm ilçelerinde öğrencinin evinde yapılır." },
          { title: "Ders süresi", text: "Standart ders 90 dakikadır; okul öncesi ve ilkokulda 60 dakikadır." },
          { title: "Gün ve saat", text: "Zamanlama öğrencinin ya da velinin uygun olduğu gün ve saate göre kurulur." },
        ],
      },
    ],
    process: [
      { title: "Başvuru", text: "Telefon, WhatsApp ya da form ile durumunuzu yazarsınız." },
      { title: "Görüşme", text: "Öğrencinin sınıf düzeyi ya da mezuniyet durumu, hedefi ve mevcut çalışma düzeni konuşulur. Hazırlıklı gelmek için bu bilgileri not etmeniz yeterlidir." },
      { title: "Öneri", text: "Uygun sınav, ders, program ve format belirtilir." },
      { title: "Yönlendirme", text: "İlgili sayfa ya da ders için süreç başlatılır." },
    ],
    week: [
      { when: "Başvuru günü", what: "Telefon ya da form ile iletişim" },
      { when: "Görüşme", what: "Hedef ve eksiklerin konuşulması" },
      { when: "Görüşme sonrası", what: "Önerilen dersin gün ve saatinin belirlenmesi" },
    ],
    teachers:
      "Danışmanlık sonrasında özel ders başlarsa dersleri, alanında en az 5 yıl deneyimli öğretmenler verir. Öğrenci ya da yeni mezun öğretmen çalışmaz.",
    faq: [
      { q: "Eğitim danışmanlığı neleri kapsar?", a: "Hangi sınav, ders, program ve formatın uygun olduğuna yön verilir; veli ile görüşme yapılır." },
      { q: "Koçluktan farkı nedir?", a: "Koçluk çalışma düzenini kurar ve izler. Danışmanlık hangi yolun seçileceğine yön verir." },
      { q: "Danışmanlık sonrası ders almak gerekir mi?", a: "Bu bilgi, görüşmede netleştirilir." },
      { q: "Başvuru nasıl yapılır?", a: "Telefon, WhatsApp ya da sayfadaki form ile." },
      { q: "Görüşmeye veli de katılır mı?", a: "Evet. Aileler süreç hakkında bilgilendirilir ve yönlendirilir." },
    ],
    related: ["kocluk", "ogrenci-koclugu", "sinav-hazirlik", "yks-tyt-ayt-ozel-ders", "lgs-ozel-ders"],
  },

  // Bahadır Bey'in metni (21.12.2026), birebir. "Özel eğitim", tanı adı ya da tedavi ifadesi eklenmez.
  {
    slug: "bireysellestirilmis-akademik-programlar",
    title: "Bireyselleştirilmiş Akademik Programlar",
    description:
      "Öğrencinin öğrenme hızına ve odaklanma ihtiyacına göre ev ortamında birebir ders desteği, akademik rehberlik ve çalışma planı.",
    h1: "Bireyselleştirilmiş Öğrenmeye Dayalı Akademik Programlar",
    lead: "Her öğrencinin öğrenme hızı, algılama biçimi ve odaklanma ihtiyaçları birbirinden farklıdır.",
    image: { src: "/images/istanbul-home-tutoring.jpg", alt: "Evde birebir ders çalışan öğretmen ve öğrenci" },
    sections: [
      {
        heading: "Bireyselleştirilmiş Öğrenme ve Akademik Koçluk",
        paragraphs: [
          "AYBARİst AKADEMİ olarak, tek tip eğitim kalıplarının ötesine geçiyor; farklı öğrenme ve odaklanma ihtiyaçları bulunan öğrencilerin ailelerine, deneyimli eğitimcilerle ev ortamında birebir akademik destek seçeneklerinin değerlendirilmesi konusunda rehberlik ediyoruz. Amacımız, her öğrencinin kendi potansiyelini en verimli şekilde ortaya çıkarabileceği güvenli ve destekleyici bir öğrenme deneyimi sunmaktır.",
        ],
      },
      {
        heading: "Hizmet Kapsamımız ve Yaklaşımımız",
        items: [
          { title: "Farklı Öğrenme İhtiyaçlarına Yönelik Birebir Ders Desteği", text: "Her çocuğun bilgiyi işleme ve odaklanma süreci kendine özgüdür. Deneyimli eğitimcilerimiz, öğrencinin dikkat süresini ve öğrenme stilini gözeterek ders anlatımlarını kişiselleştirir. Ev ortamının sunduğu güven ve konfor içinde, dikkat dağıtıcı unsurlardan uzak, tamamen öğrenciye odaklanan birebir derslerle okul müfredatına yönelik etkili konu takviyesi sağlanır." },
          { title: "Bireysel Öğrenme Tempolarına Uygun Akademik Rehberlik", text: "Öğrenme bir yarış değil, kişisel bir yolculuktur. Öğrencinin kendi hızında ilerlemesine olanak tanıyan akademik rehberlik yaklaşımımızla; eksik konuların baskı hissedilmeden tamamlanmasını ve öğrenilen bilgilerin kalıcı hale gelmesini destekliyoruz. Süreç boyunca öğrenciye sadece ders başarısı değil, aynı zamanda özgüven ve kendi öğrenme sorumluluğunu alma bilinci kazandırılır." },
          { title: "Öğrenme Çeşitliliğine Dayalı Birebir Akademik Programlar", text: "Görsel, işitsel veya uygulamalı öğrenme eğilimlerine göre şekillenen esnek programlarımızla öğrenme çeşitliliğini bir avantaja dönüştürüyoruz. Birebir akademik programlarımız kapsamında; sürdürülebilir çalışma alışkanlıkları kazanma, etkili ders planlama ve zaman yönetimi becerileri üzerine çalışılarak öğrencinin hem bugünkü okul hayatında hem de gelecekteki akademik hedeflerinde sağlam adımlarla ilerlemesi hedeflenir." },
        ],
      },
      {
        heading: "Neden Ev Ortamında Birebir Destek?",
        items: [
          { title: "Kişiye Özel Odaklanma", text: "Öğrencinin anlık ihtiyaçlarına ve enerji düzeyine göre esneyebilen ders akışı." },
          { title: "Güvenli Öğrenme Alanı", text: "Öğrencinin kendini en rahat hissettiği ev ortamında, kaygıdan uzak verimli çalışma imkânı." },
          { title: "Bütüncül Gelişim", text: "Sadece sınav veya not odaklı değil; planlama, organizasyon ve öz disiplin becerilerini geliştiren koçluk yaklaşımı." },
        ],
        closing: "Çocuğunuzun bireysel öğrenme yolculuğuna en uygun akademik destek modelini birlikte değerlendirmek için bizimle iletişime geçebilirsiniz.",
      },
    ],
    pair: "aile-danismanligi",
    // Müşterinin zorunlu tuttuğu metin; kaldırılmaz, formun üstünde kalır.
    notice:
      "AYBARİst AKADEMİ bünyesinde sunulan hizmetler okul müfredatına yönelik pedagojik takviye ve akademik öğrenci koçluğu ile sınırlıdır. Kurumumuz bünyesinde 5580 sayılı Kanun kapsamında özel eğitim ve rehabilitasyon merkezi faaliyeti yürütülmemekte; hiçbir tıbbi teşhis, tedavi, terapi, psikolojik danışma veya klinik müdahale hizmeti verilmemektedir.",
    related: ["ogrenci-koclugu", "egitim-danismanligi", "kocluk"],
  },
  // Bahadır Bey'in metni (21.12.2026), birebir. Yayın şartı: Aile Danışma Merkezleri Yönetmeliği (RG 07.11.2026/33423) açılış izin belgesi.
  {
    slug: "aile-danismanligi",
    title: "Aile Danışmanlığı",
    description:
      "Ebeveynler için aile danışmanlığı: sürece uyum, etkili ebeveynlik stratejileri, stres ve kaygı yönetimi, sağlıklı aile içi iletişim.",
    h1: "Aile Danışmanlığı",
    lead: "Her çocuğun gelişim yolculuğu kendine özgüdür ve bu yolculukta en büyük rehber ailesidir.",
    image: { src: "/images/veli-ogretmen-gorusmesi.jpg", alt: "Anne, baba ve çocuğun masada bir uzmanla görüşmesi" },
    sections: [
      {
        heading: "Güçlü Ebeveynler, Mutlu ve Potansiyelini Keşfeden Çocuklar",
        paragraphs: [
          "Kurumumuz bünyesinde sunulan Aile Danışmanlığı hizmeti; ebeveynlerin karşılaştıkları zorlukları aşmalarına, çocuklarıyla sağlıklı ve sürdürülebilir iletişim kurmalarına destek olmak amacıyla Uzman Aile Danışmanları tarafından profesyonel etik ilkeler ışığında yürütülmektedir.",
        ],
      },
      {
        heading: "Farklı Öğrenme İhtiyaçlarına Özel Bütüncül Yaklaşım",
        paragraphs: [
          "Özellikle farklı öğrenme ihtiyaçları bulunan ve Bireyselleştirilmiş Öğrenme Programlarından yararlanan öğrencilerimizin gelişim süreçlerinde, okul-aile iş birliğinin hayati bir rol oynadığına inanıyoruz.",
          "Alanında yetkin uzman kadromuz; farklı öğrenme stillerine sahip çocuklarımızın ailelerine yönelik sunduğu danışmanlık hizmetiyle şu alanlarda yanınızda yer alır:",
        ],
        items: [
          { title: "Sürece Uyum ve Kabullenme", text: "Çocuğun bireysel özelliklerini tanıma, gelişimsel ihtiyaçlarını doğru anlama ve aile içi duygusal dengeyi koruma." },
          { title: "Etkili Ebeveynlik Stratejileri", text: "Bireyselleştirilmiş eğitim hedeflerini ev ortamında destekleyecek pratik, bilimsel ve uygulanabilir yöntemler geliştirme." },
          { title: "Stres ve Kaygı Yönetimi", text: "Ebeveynlerin bakım ve eğitim sürecinde yaşayabilecekleri tükenmişlik, kaygı ve belirsizlik duygularıyla başa çıkma becerilerini güçlendirme." },
          { title: "Sağlıklı Aile İçi İletişim", text: "Kardeş ilişkileri ve eşler arası tutarlı ebeveyn tutumları oluşturarak aile sistemini bir bütün olarak destekleme." },
        ],
      },
      {
        heading: "Neden Profesyonel Aile Danışmanlığı?",
        paragraphs: [
          "Çocuğunuzun eğitim ve gelişim adımlarının kalıcı olabilmesi, aile ortamının bu süreci ne kadar doğru desteklediğiyle doğrudan ilişkilidir. Uzman Aile Danışmanlarımız, yargılayıcı olmayan, empatik ve çözüm odaklı yaklaşımlarıyla her ailenin kendi dinamiklerine uygun yol haritaları çizer.",
        ],
        closing: "Çocuğunuzun potansiyelini en üst düzeye çıkarırken kendinizi bu süreçte yalnız hissetmemek ve profesyonel rehberlik almak için uzmanlarımızla iletişime geçebilirsiniz.",
      },
    ],
    pair: "bireysellestirilmis-akademik-programlar",
    related: ["egitim-danismanligi", "ogrenci-koclugu", "kocluk"],
  },
];
