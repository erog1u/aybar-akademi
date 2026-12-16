import type { LandingPage } from "./types";

const UCRET = "Ücret; ders, format ve programa göre belirlenir. Form ya da telefonla teklif alabilirsiniz.";

export const istanbulPages: LandingPage[] = [
  {
    slug: "istanbul-ozel-ders",
    title: "İstanbul Evde Birebir Özel Ders",
    description:
      "İstanbul'un tüm ilçelerinde öğrencinin evinde birebir özel ders: okul dersleri, sınav hazırlık, yabancı dil, sanat ve spor. Planlama form ya da telefonla.",
    h1: "İstanbul Özel Ders: Evde Yüz Yüze",
    lead:
      "AYBARİst AKADEMİ öğretmenleri İstanbul'un her ilçesinde öğrencinin evine gelir ve dersi birebir yapar. Okul öncesinden üniversiteye, sınav hazırlıktan sanata kadar dersin kapsamını görüşmede birlikte belirleriz.",
    image: { src: "/images/istanbul-home-tutoring.jpg", alt: "Evde erkek öğrenciyle birebir ders yapan öğretmen" },
    audience: [
      "Çocuğunun dersini kendi odasında, tanıdığı ortamda görmek isteyen aileler",
      "Trafikte zaman kaybetmeden, evden ders almak isteyen lise ve üniversite öğrencileri",
      "İş çıkışı kendi programına göre çalışmak isteyen yetişkinler (ALES, KPSS, yabancı dil)",
      "Okul öncesi ve ilkokul çağında, kısa ve sakin bir ders düzeni arayan aileler",
    ],
    sections: [
      {
        heading: "Hangi derslerde evde birebir destek alınır",
        items: [
          { title: "Okul dersleri", text: "Okul öncesi, ilkokul, ortaokul ve lisedeki tüm sınıf düzeyleri ve dersler." },
          { title: "Sınav hazırlık", text: "LGS, YKS, YDT, KPSS, ALES ve MEB-AGS için birebir çalışma programları." },
          { title: "Yabancı dil", text: "İngilizce, Almanca, Fransızca, Rusça, İtalyanca, İspanyolca, Arapça ve Çince." },
          { title: "Üniversite dersleri", text: "Psikoloji, Sosyoloji, Felsefe, İşletme, İktisat, Hukuk ve diğer bölümlerin akademik dersleri." },
          { title: "Sanat ve spor", text: "Müzik, şan, piyano, keman, gitar, dans; yüzme ve tenis." },
        ],
      },
      {
        heading: "Evde ders nasıl işler",
        paragraphs: [
          "Dersler 90 dakikadır; okul öncesi ve ilkokulda 60 dakika. Öğretmen, görüşmede belirlenen gün ve saatte evinize gelir. Çalışma masası, sessiz bir köşe ve gerekiyorsa kitap ya da defter yeterlidir.",
          "Dersin hemen ardından veliye ders sonu raporu iletilir. Ayda bir performans değerlendirmesi hazırlanır. Böylece dersin evde yapılması, velinin süreçten uzak kalması anlamına gelmez.",
          "İlçe sınırı yoktur ama öğretmenin yol süresi gün ve saat planını etkiler. Bu yüzden planlamada önce adresinizi ve uygun zamanlarınızı sorarız.",
        ],
      },
      {
        heading: "Evde ders ile online ders arasında seçim",
        paragraphs: [
          "Evde ders, öğretmenin öğrencinin yanında oturduğu, defteri ve çalışma masasını doğrudan gördüğü bir düzendir. Küçük yaşlarda ve el becerisi gereken derslerde (müzik, dans, yazı çalışması) bu yakınlık işi kolaylaştırır.",
          "Online ders ise İstanbul içinde de tercih edilebilir; örneğin trafikte yol süresi uzun olan ilçelerde. İki biçimi birlikte kullanmak da mümkündür: hafta içi online, hafta sonu evde gibi.",
          "Hangisinin sizin için uygun olduğunu ilk görüşmede birlikte karar veririz. Kararı sonradan değiştirmek de mümkündür.",
        ],
      },
    ],
    process: [
      { title: "İletişim", text: "Telefon, WhatsApp ya da form ile ulaşırsınız." },
      { title: "Ders ve program", text: "Ders, seviye, gün, saat ve ilçe belirlenir." },
      { title: "Öğretmen", text: "Alanında deneyimli uygun öğretmen eşleştirilir." },
      { title: "İlk ders", text: "Öğretmen evinize gelir, tanışma ve öğrenme stili analizi yapılır." },
    ],
    week: [
      { when: "1. ders", what: "Hafta içi akşam, evde konu anlatımı ve soru çözümü" },
      { when: "Ders arası", what: "Hata defteri ve kısa ödev çalışması" },
      { when: "2. ders", what: "Hafta sonu sabahı, eksik konuların tekrarı" },
    ],
    teachers:
      "Öğretmenlerimiz kendi alanlarında en az 5 yıl deneyimlidir. Öğrenci ya da yeni mezun çalıştırmayız. Eve gelecek öğretmen, ders ve seviyeye göre sizinle konuşularak belirlenir.",
    faq: [
      { q: "Hangi ilçelere gidiyorsunuz?", a: "İstanbul'un tüm ilçelerinde evde yüz yüze ders yapılır. Kadıköy, Beşiktaş ve Bakırköy için ayrı sayfalarımız vardır." },
      { q: "Ders dışarıda bir yerde de yapılabilir mi?", a: "Standart model öğrencinin evidir. Başka bir yer isterseniz görüşmede konuşabilirsiniz." },
      { q: "Aynı gün ders başlayabilir mi?", a: "Uygun öğretmen ve zaman varsa aynı gün dahil, istenen zamanda başlanabilir." },
      { q: "Evde online ders de alabilir miyim?", a: "Evet. Tüm Türkiye için Zoom üzerinden canlı online ders de vardır." },
      { q: "Ücret nedir?", a: UCRET },
    ],
    related: ["bakirkoy-ozel-ders", "besiktas-ozel-ders", "kadikoy-ozel-ders", "istanbul-ales-ozel-ders", "ogrenci-koclugu"],
  },
  {
    slug: "istanbul-ales-ozel-ders",
    title: "İstanbul ALES Özel Ders",
    description:
      "İstanbul'da evinizde yüz yüze ALES özel dersi: sayısal ve sözel akıl yürütme çalışması, gün ve saat planı, ders sonu raporu. Teklif için form.",
    h1: "İstanbul ALES Özel Ders: Evde Yüz Yüze",
    lead:
      "ALES, ÖSYM tarafından yapılan ve sayısal ile sözel akıl yürütmeyi ölçen bir sınavdır. İstanbul'da öğretmen evinize gelir; çalışmayı sizin iş ve ders takviminize göre kurarız.",
    image: { src: "/images/sss-universite-ogrencileri.jpg", alt: "Defterleriyle çalışan iki üniversite öğrencisi" },
    audience: [
      "Lisansüstü başvurusu için ALES'e girecek mezun ve son sınıf öğrencileri",
      "Akademik kadro başvurusunda ALES puanı arayan araştırma görevlisi adayları",
      "Gün içinde çalışıp akşam ya da hafta sonu ders alabilecek adaylar",
      "Sayısal ya da sözel testte kendini zayıf bulan, evde sessiz çalışmak isteyenler",
    ],
    sections: [
      {
        heading: "Sınav ve dersin kapsamı",
        paragraphs: [
          "ALES'i ÖSYM yapar. Sınavda sayısal ve sözel testler bulunur; sayısal test sayısal ve mantıksal akıl yürütmeyi, sözel test sözel akıl yürütmeyi ölçer. Soru sayısı ve süre ÖSYM'nin o yıla ait kılavuzunda yer alır, başvurudan önce oradan kontrol edilmelidir.",
          "Derste önce hangi testte zorlandığınızı görürüz. Sonra konu anlatımı, soru çözümü ve süre yönetimi çalışmalarını sizin hedefinize göre sıralarız.",
        ],
      },
      {
        heading: "Evde ders düzeni",
        items: [
          { title: "Sayısal çalışma", text: "Sayılar, problemler, geometri ve mantık sorularında yöntem çalışması." },
          { title: "Sözel çalışma", text: "Paragraf, sözcük ve cümle sorularında okuma hızı ve dikkat çalışması." },
          { title: "Deneme sonrası inceleme", text: "Çözdüğünüz denemeyi derste birlikte açar, hata defterine yazarız." },
          { title: "Çalışma saati", text: "Mesai sonrası akşam ve hafta sonu seçenekleri görüşmede planlanır." },
        ],
      },
      {
        heading: "Hedef puan konusunda",
        paragraphs: [
          "Programlar sizin hedef puanınıza ve mevcut düzeyinize göre yazılır. Belirli bir puan ya da sonuç taahhüdü vermeyiz.",
        ],
      },
      {
        heading: "Kimler evde ders almayı tercih ediyor",
        paragraphs: [
          "Çalışan adaylar mesai çıkışında yola çıkmadan evde ders alabilir. Öğretmen sizin masanızda, sizin defterinizle çalışır.",
          "Ders aralarında çözülmesi gereken soru setleri önceden belirlenir. Bir sonraki derste hangi sorunun neden yanlış yapıldığı konuşulur.",
        ],
      },
    ],
    process: [
      { title: "Hedef ve tarih", text: "Hedef program, planlanan sınav dönemi ve bugünkü düzeyiniz alınır." },
      { title: "Gün ve saat", text: "Mesai ve diğer yükümlülüklere göre haftalık zaman belirlenir." },
      { title: "Öğretmen", text: "Sayısal ya da sözel ağırlığa göre uygun öğretmen atanır." },
      { title: "İlk ders", text: "Kısa bir seviye çalışması yapılır, program buna göre yazılır." },
    ],
    week: [
      { when: "1. ders", what: "Sayısal konu anlatımı ve soru çözümü" },
      { when: "Ders arası", what: "Sözel paragraf soruları, süre tutarak" },
      { when: "2. ders", what: "Deneme incelemesi ve hata defteri" },
      { when: "Hafta sonu", what: "Kısa bilgi kartı tekrarı" },
    ],
    teachers:
      "ALES derslerini ilgili alanda en az 5 yıl deneyimli öğretmenler verir. Öğrenci veya yeni mezun çalışmaz. Öğretmen, sayısal ya da sözel ihtiyacınıza göre seçilir.",
    faq: [
      { q: "ALES için evde ders mi, online ders mi daha uygun?", a: "İstanbul'da yaşıyorsanız ikisi de mümkündür. Evde derste yol süresi olmaz, online derste öğretmen ekranı paylaşır. Tercih çalışma düzeninize bağlıdır." },
      { q: "Yalnız sayısal ya da yalnız sözel çalışılabilir mi?", a: "Evet. Hangi testte zorlandığınıza göre program tek alanda ya da iki alanda kurulur." },
      { q: "Deneme sınavı çözdürülüyor mu?", a: "Deneme çalışması programa eklenir. Sonuçlar derste birlikte incelenir." },
      { q: "İş yerinden çıkışta ders alabilir miyim?", a: "Gün ve saati siz belirlersiniz. Akşam ve hafta sonu planları yapılabilir." },
      { q: "Bu sayfa ile KPSS sayfası arasındaki fark nedir?", a: "ALES akademik başvurular için akıl yürütmeyi ölçer. KPSS kamu personeli seçimi içindir ve farklı testler içerir." },
      { q: "Ücret nedir?", a: UCRET },
    ],
    related: ["ales-ozel-ders", "istanbul-kpss-ozel-ders", "meb-ags-ozel-ders", "ogrenci-koclugu", "istanbul-ozel-ders"],
  },
  {
    slug: "istanbul-kpss-ozel-ders",
    title: "İstanbul KPSS Özel Ders",
    description:
      "İstanbul'da KPSS için öğrencinin evinde birebir özel ders: Genel Yetenek ve Genel Kültür çalışması, haftalık plan ve ders sonu raporu.",
    h1: "İstanbul KPSS Özel Ders: Evde Yüz Yüze",
    lead:
      "KPSS, kamu personeli seçimi için ÖSYM'nin yaptığı bir sınavdır. İstanbul'da öğretmen evinize gelir; Genel Yetenek ve Genel Kültür çalışmasını sizin boş zamanınıza göre planlarız.",
    image: { src: "/images/university-academic-seminar.jpg", alt: "Kütüphanede erkek öğretmen ve öğrenci" },
    audience: [
      "Lisans, ön lisans ya da lise mezunu olup KPSS'ye hazırlanan adaylar",
      "Çalışırken sınava hazırlanan ve ders saatini kendi programına uydurmak isteyenler",
      "Genel Yetenek testinde Türkçe ya da matematik tarafını güçlendirmek isteyenler",
      "Konuları baştan görmek isteyen, uzun süre ara vermiş adaylar",
    ],
    sections: [
      {
        heading: "Derste çalışılan alanlar",
        items: [
          { title: "Genel Yetenek", text: "Türkçe ve matematik ağırlıklı, soru çözümüne dayalı çalışma." },
          { title: "Genel Kültür", text: "Tarih, coğrafya ve vatandaşlık konularında konu tekrarı ve soru çalışması." },
        ],
      },
      {
        heading: "Sınavın yapısı konusunda",
        paragraphs: [
          "Hangi testin hangi başvuru için gerektiği ve soru sayıları ÖSYM'nin güncel kılavuzunda yazar. Biz derste program kurarken sizin başvurunuzun hangi teste dayandığını önce sorarız.",
          "Derste çözdüğünüz soruların gerekçesi öğretmenle birlikte konuşulur. Ders öncesinde paylaşılan kısa materyal, konu anlatımına ayrılan süreyi kısaltır ve soru çözümüne daha fazla zaman bırakır. Hata defteri her derste güncellenir; yanlış yapılan sorular bir sonraki derste yeniden açılır. Ay sonunda performans değerlendirmesi, hangi bölümde ilerleme olduğunu ve hangisinin tekrar istediğini gösterir.",
        ],
      },
      {
        heading: "Çalışma düzeni ve takip",
        paragraphs: [
          "Her derste neyin bittiği, neyin kaldığı yazılır. Ay sonunda performans değerlendirmesi hazırlanır; böylece hangi konunun tekrar gerektirdiği net görülür.",
          "Bilgi kartları, Genel Kültür gibi ezber ağırlıklı alanlarda ders aralarında kısa tekrar sağlar. Soru hattı ise öğretmen müsait olduğunda cevap verir.",
          "KPSS'ye ilk kez hazırlanıyorsanız ders, konu sırasını kurmakla başlar. Daha önce girdiyseniz önceki denemenizdeki zayıf noktalardan yola çıkılır.",
        ],
      },
    ],
    process: [
      { title: "Başvuru türü", text: "Lisans, ön lisans ya da orta öğretim ve alan seçimi alınır." },
      { title: "Gün ve saat", text: "Çalışma ve kişisel programa göre haftalık düzen kurulur." },
      { title: "Öğretmen", text: "Genel Yetenek ve Genel Kültür için uygun öğretmen belirlenir." },
      { title: "İlk ders", text: "Eksik konuların listesi çıkarılır, tekrar sırası yazılır." },
    ],
    week: [
      { when: "1. ders", what: "Türkçe paragraf ve dil bilgisi, evde konu anlatımı" },
      { when: "Ders arası", what: "Tarih konusundan soru seti" },
      { when: "2. ders", what: "Matematik problemleri ve hata defteri" },
      { when: "Hafta sonu", what: "Genel Kültür bilgi kartları" },
    ],
    teachers:
      "KPSS dersleri ilgili alanda en az 5 yıl deneyimli öğretmenlerce verilir. Öğrenci veya yeni mezun çalışmaz. Eşleştirme, sizin başvuru türünüze göre yapılır.",
    faq: [
      { q: "KPSS için hangi ilçelere gelebiliyorsunuz?", a: "İstanbul'un tüm ilçelerinde evde yüz yüze ders yapılır." },
      { q: "Bir seferde yalnız Genel Kültür alabilir miyim?", a: "Evet. İhtiyacınıza göre tek alan ya da birkaç alan seçilebilir." },
      { q: "Öğretmen adayıyım, hangi sayfaya bakmalıyım?", a: "Öğretmen adayları için [MEB-AGS sayfasına](/meb-ags-ozel-ders/) bakabilirsiniz." },
      { q: "Mesai sonrası ders yapılır mı?", a: "Gün ve saat sizin müsaitliğinize göre belirlenir." },
      { q: "Ders materyali nasıl verilir?", a: "Dersten önce kısa materyal paylaşılır. Dersi, bu materyali tartışarak başlatırız." },
      { q: "Ücret nedir?", a: UCRET },
    ],
    related: ["kpss-ozel-ders", "istanbul-ales-ozel-ders", "meb-ags-ozel-ders", "ogrenci-koclugu", "istanbul-ozel-ders"],
  },
  {
    slug: "istanbul-sanat-dersleri-ozel-ders",
    title: "İstanbul Sanat Dersleri Özel Ders",
    description:
      "İstanbul'da evinizde birebir müzik, şan, piyano, keman, gitar ve dans dersi. Enstrüman ve ortam hazırlığı, gün ve saat planı görüşmede belirlenir.",
    h1: "İstanbul Sanat Dersleri: Evde Yüz Yüze",
    lead:
      "Müzik, şan, piyano, keman, gitar ve dans dersleri İstanbul'da öğrencinin evinde birebir yapılır. Enstrüman ve oda düzeni dersten önce konuşulur.",
    image: { src: "/images/arts-music-studio.jpg", alt: "Piyano başında öğretmen ve öğrenci" },
    audience: [
      "İlk kez enstrümana başlayacak çocuk ve yetişkinler",
      "Okul müzik dersine ek destek isteyen öğrenciler",
      "Sesini geliştirmek isteyen şan öğrencileri",
      "Dans için evde sessiz ve kısa ders düzeni arayan aileler",
    ],
    sections: [
      {
        heading: "Alanlar",
        items: [
          { title: "Müzik", text: "Nota okuma, ritim ve temel müzik bilgisi." },
          { title: "Şan", text: "Nefes, ses kullanımı ve repertuvar çalışması." },
          { title: "Piyano, keman, gitar", text: "Duruş, teknik ve parça çalışması, öğrencinin seviyesine göre." },
          { title: "Dans", text: "Farklı türlerde adım ve ritim çalışması, evdeki alana göre." },
        ],
      },
      {
        heading: "Evde derste dikkat edilenler",
        paragraphs: [
          "Enstrümanın evde bulunup bulunmadığı ilk görüşmede sorulur. Piyano ya da klavye, gitar ve keman için öğrencinin çalışabileceği bir köşe gerekir. Dans için ise kısa bir hareket alanı yeterli olur.",
          "Ders gün ve saati, evdeki çalışma düzenine göre birlikte belirlenir. Çocuklarda ders sırasında ebeveynin odada bulunup bulunmayacağı da görüşmede konuşulur. Yetişkin öğrenciler için hafta içi akşam ya da hafta sonu seçilebilir. Öğrenme stili analizi, ilk derste öğrencinin görerek mi, duyarak mı, yaparak mı daha rahat öğrendiğini belirler ve parça seçimi buna göre yapılır.",
          "Okul öncesi ve ilkokul çağındaki çocuklarda ders 60 dakikadır. Daha büyük öğrenciler için standart süre 90 dakikadır.",
        ],
      },
      {
        heading: "Seviyeye göre ilerleme",
        paragraphs: [
          "Başlangıç seviyesinde ilk haftalarda duruş, tutuş ve temel ritimle başlanır. Orta seviyede parça çalışması yapılır; öğretmen nota, tempo ve ifade üzerine geri bildirim verir.",
          "Her ders sonunda veliye ders sonu raporu iletilir. Ders arasında çalışılması gereken kısım, kısa bir not olarak öğrenciye bırakılır.",
          "İstanbul'da yaşıyorsanız ve online dersi tercih ederseniz Online Sanat Dersleri sayfasına bakabilirsiniz.",
        ],
      },
    ],
    process: [
      { title: "Alan ve seviye", text: "Hangi enstrüman ya da dalda, hangi seviyeden başlanacağı konuşulur." },
      { title: "Evdeki düzen", text: "Enstrüman, oda ve çalışma saati bilgisi alınır." },
      { title: "Öğretmen", text: "Alanında deneyimli öğretmen eşleştirilir." },
      { title: "İlk ders", text: "Tanışma ve öğrenme stili analizi yapılır, ilk parça seçilir." },
    ],
    week: [
      { when: "1. ders", what: "Evde teknik çalışma ve yeni parça" },
      { when: "Ders arası", what: "Öğretmenin verdiği kısa günlük tekrar" },
      { when: "2. ders", what: "Parçanın bütünlüğü ve geri bildirim" },
    ],
    teachers:
      "Sanat öğretmenlerimiz kendi alanlarında en az 5 yıl deneyimlidir. Öğrenci ve yeni mezun çalışmaz. Eşleştirme, öğrencinin yaşı ve seviyesi göz önüne alınarak yapılır.",
    faq: [
      { q: "Enstrümanım yoksa derse başlayabilir miyim?", a: "Bu ilk görüşmede konuşulur. Hangi aletin hangi aşamada gerektiği, dalına göre değişir." },
      { q: "Çocuğum kaç yaşından başlayabilir?", a: "Yaş ve dal görüşmede değerlendirilir. Okul öncesi dersleri 60 dakikadır." },
      { q: "Derslerde nota bilmek gerekir mi?", a: "Hayır. Başlangıç seviyesinden ilerlenir." },
      { q: "Sesli ders komşuları rahatsız eder mi?", a: "Gün ve saat bunu hesaba katarak planlanır. Gerekirse uygun saat birlikte seçilir." },
      { q: "Online sanat dersi ile farkı nedir?", a: "Online derste Zoom ve kamera açısı belirleyicidir. Evde derste öğretmen elinizi ve duruşunuzu doğrudan görür." },
    ],
    related: ["sanat-dersleri-ozel-ders", "istanbul-spor-dersleri-ozel-ders", "istanbul-ozel-ders", "ozel-egitim-sanat-spor"],
  },
  {
    slug: "istanbul-spor-dersleri-ozel-ders",
    title: "İstanbul Spor Dersleri Özel Ders",
    description:
      "İstanbul'da birebir yüzme ve tenis dersi. Havuz ya da kort yeri ve uygunluğu görüşmede belirlenir. Gün, saat ve ilçe planı form ya da telefonla.",
    h1: "İstanbul Spor Dersleri: Yüz Yüze Birebir",
    lead:
      "Yüzme ve tenis dersleri İstanbul'da birebir yapılır. Havuz ya da kort yeri ve uygunluğu sizinle görüşülerek belirlenir.",
    image: { src: "/images/sss-ortaokul-ogrencileri.jpg", alt: "Bahçede defterleriyle iki öğrenci" },
    audience: [
      "Yüzmeyi baştan öğrenmek isteyen çocuk ve yetişkinler",
      "Tenise başlamak ya da tekniğini düzeltmek isteyenler",
      "Grup yerine birebir ilgi isteyen aileler",
      "Haftalık programı yoğun, esnek gün ve saat arayanlar",
    ],
    sections: [
      {
        heading: "Dersin yeri nasıl belirlenir",
        paragraphs: [
          "Ders yeri görüşmede belirlenir. Havuz ya da kortun uygunluğu ve kullanım koşulları o tesise göre netleşir.",
          "Hava, saat ve tesis uygunluğu planı etkiler. Açık havadaki kortlarda yağmur gibi durumlarda dersin başka bir güne alınıp alınmayacağı ilk görüşmede konuşulur. Bu yüzden gün ve saat seçeneklerini birkaç alternatifle bırakmanız işi kolaylaştırır. Ders sonu raporu, o gün çalışılan tekniği ve bir sonraki derste hedeflenen adımı özetler.",
        ],
      },
      {
        heading: "Dallar",
        items: [
          { title: "Yüzme", text: "Suya alışma, nefes ve temel stil çalışması. Öğrencinin seviyesine göre adım adım ilerler." },
          { title: "Tenis", text: "Duruş, raket tutuşu, vuruş tekniği ve kort içi hareket." },
          { title: "Ders süresi", text: "Okul öncesi ve ilkokulda 60 dakika, diğer yaşlarda standart olarak 90 dakika; spor derslerinde süre görüşmede netleştirilir." },
        ],
      },
      {
        heading: "Başlamadan önce konuşulanlar",
        paragraphs: [
          "Görüşmede sağlık durumuyla ilgili velinin ya da yetişkin öğrencinin vermek istediği bilgi dinlenir. Bunun yerine geçecek bir muayene ya da doktor görüşü bu sayfanın konusu değildir.",
          "Yüzmede çocuğun suyla ilk tanışması ve alışması, dersin ilk bölümünü belirler. Tenisde raket, ayakkabı ve kıyafet gibi ihtiyaçlar ilk dersten önce konuşulur.",
          "Her dersin ardından veliye ders sonu raporu iletilir.",
        ],
      },
    ],
    process: [
      { title: "Dal ve seviye", text: "Yüzme ya da tenis, yaş ve mevcut düzey alınır." },
      { title: "Yer ve zaman", text: "Havuz ya da kort ve gün-saat uygunluğu birlikte belirlenir." },
      { title: "Eğitmen", text: "Alanında deneyimli öğretmen eşleştirilir." },
      { title: "İlk ders", text: "Tanışma yapılır, seviye gözlenir ve ilk çalışma planı konuşulur." },
    ],
    week: [
      { when: "1. ders", what: "Yüzmede suya alışma ve nefes, teniste duruş ve vuruş" },
      { when: "Ders arası", what: "Eğitmenin önerdiği kısa kuru çalışma" },
      { when: "2. ders", what: "Geçen dersin tekniği ve bir yenisi" },
    ],
    teachers:
      "Spor öğretmenlerimiz kendi branşlarında en az 5 yıl deneyimlidir. Öğrenci ya da yeni mezun çalışmaz. Çocuklarda yaş grubuna uygun eşleştirme yapılır.",
    faq: [
      { q: "Ders hangi havuzda ya da kortta yapılır?", a: "Ders yeri görüşmede belirlenir. Uygunluk, ders başlamadan önce netleştirilir." },
      { q: "Ücret nedir?", a: UCRET },
      { q: "Hangi yaş gruplarına ders veriliyor?", a: "Çocuklara ve yetişkinlere. Yaş ve düzey görüşmede alınır." },
      { q: "Evde spor dersi yapılır mı?", a: "Yüzme ve tenis tesis gerektirir. Evde yalnızca kısa kuru çalışma gündeme gelebilir." },
      { q: "Online spor dersi ile farkı nedir?", a: "Online derste suda ya da kortta uygulama yoktur. Pratik için bu sayfadaki yüz yüze dersler uygundur." },
    ],
    related: ["spor-dersleri-ozel-ders", "istanbul-sanat-dersleri-ozel-ders", "istanbul-ozel-ders", "ozel-egitim-sanat-spor"],
  },
  {
    slug: "bakirkoy-ozel-ders",
    title: "Bakırköy Özel Ders",
    description:
      "Bakırköy'de Ataköy, Yeşilköy, Florya, Yeşilyurt ve çevresinde evde birebir özel ders. Okul dersleri, sınav, yabancı dil, sanat ve spor. Teklif için arayın.",
    h1: "Bakırköy Özel Ders: Evde Yüz Yüze",
    lead:
      "Bakırköy'de dersler öğrencinin evinde yapılır. Kurumun adresi Bakırköy'dedir ama ders yeri ofis değil, sizin evinizdir.",
    image: { src: "/images/hero-one-on-one.jpg", alt: "Kadın öğretmen ve kız öğrenci birebir derste" },
    audience: [
      "Ataköy, Yeşilköy ve Florya'da yaşayan okul çağındaki öğrenciler",
      "Zeytinlik, Osmaniye ve İncirli'de ders arayan aileler",
      "Yeşilyurt ve Kartaltepe çevresinde yaşayan lise ve üniversite öğrencileri",
      "Sahil hattında evinde ders almak isteyen yetişkinler",
    ],
    sections: [
      {
        heading: "Bakırköy'de alabileceğiniz dersler",
        paragraphs: [
          "Bakırköy'de okul takviyesi, LGS ve YKS hazırlığı, yabancı dil dersleri ve piyano, gitar gibi sanat dersleri alabilirsiniz. Listede olmayan bir ders için de görüşebiliriz.",
          "Dersler 90 dakikadır; okul öncesi ve ilkokulda 60 dakikadır.",
          "Öğrenme stili analizi ilk derste yapılır. Sonrasında ders öncesi kısa materyal, hata defteri ve bilgi kartları kullanılır. Öğretmen müsait olduğunda dersler arasında soru da sorabilirsiniz.",
        ],
      },
      {
        heading: "Semtlere göre planlama",
        items: [
          { title: "Ataköy, Yeşilköy, Florya", text: "Sahil hattında yol süresini hesaba katarak gün ve saati birlikte seçeriz." },
          { title: "Zeytinlik, Osmaniye, İncirli", text: "Okul çıkışı ve akşam saatleri için hafta içi plan yapılır." },
          { title: "Yeşilyurt ve çevresi", text: "Komşu semtlerden gelen taleplerde gün ve saat, öğretmenin yol süresine göre seçilir." },
        ],
      },
      {
        heading: "Adres bilgisi",
        paragraphs: [
          "Adresimiz: Carousel AVM - Workinton, Zeytinlik Mah. Fişekhane Cad. No:5 İçkapı No:17 Bakırköy/İstanbul. Dersler adresimizde değil, evinizde yapılır. Başka bir ilçede şubemiz bulunmaz.",
        ],
      },
      {
        heading: "Bakırköy'de evde dersin düzeni",
        paragraphs: [
          "Öğretmen belirlenen saatte evinize gelir, çalışma masası ve sessiz bir köşe yeterlidir. Okul çağındaki çocuklarda ders öncesi kısa bir materyal paylaşılır, dersin başında o konuşulur.",
          "Her dersin sonunda veliye ders sonu raporu, ay sonunda ise performans değerlendirmesi verilir. Öğrenme stili analizi ilk derste yapılır.",
          "Sınav yaklaşan öğrencilerde hafta sonu planı da kurulabilir. Yabancı dil ve sanat derslerinde gün ve saat aileye göre belirlenir.",
        ],
      },
    ],
    process: [
      { title: "İletişim", text: "Telefon, WhatsApp ya da form ile semtinizi ve dersi iletirsiniz." },
      { title: "Zaman", text: "Gün ve saat, yol süresi göz önüne alınarak belirlenir." },
      { title: "Öğretmen", text: "Dersin alanında deneyimli öğretmen atanır." },
      { title: "İlk ders", text: "Öğretmen evinize gelir, tanışma ve öğrenme stili analizi yapılır." },
    ],
    week: [
      { when: "1. ders", what: "Okul çıkışı, evde konu çalışması" },
      { when: "Ders arası", what: "Hata defteri ve kısa materyal" },
      { when: "Hafta sonu", what: "Deneme ya da yazılı tekrarı" },
    ],
    teachers:
      "Bakırköy'deki derslerde de öğretmenlerimiz alanlarında en az 5 yıl deneyimlidir. Öğrenci ya da yeni mezun çalışmaz.",
    faq: [
      { q: "Bakırköy dışında da ders veriyor musunuz?", a: "Evet. İstanbul'un tüm ilçelerinde evde yüz yüze ders yapılır." },
      { q: "Ofisinize gelerek ders alabilir miyim?", a: "Dersler öğrencinin evinde yapılır." },
      { q: "Ataköy ya da Florya'ya ders için gelir misiniz?", a: "Evet. Semt adresiniz planlama sırasında sorulur." },
      { q: "Okul sonrası saatlerde ders mümkün mü?", a: "Gün ve saat sizinle belirlenir; okul sonrası ve akşam saatleri de seçilebilir." },
      { q: "Ücret nedir?", a: UCRET },
    ],
    related: ["istanbul-ozel-ders", "besiktas-ozel-ders", "kadikoy-ozel-ders", "lgs-ozel-ders", "ingilizce-ozel-ders"],
  },
  {
    slug: "besiktas-ozel-ders",
    title: "Beşiktaş Özel Ders",
    description:
      "Beşiktaş'ta Etiler, Levent, Bebek, Ortaköy ve Arnavutköy'de evde birebir özel ders. Okul, sınav, dil ve üniversite dersleri. Teklif için form.",
    h1: "Beşiktaş Özel Ders: Evde Yüz Yüze",
    lead:
      "Beşiktaş'ta öğretmen evinize gelir. Etiler, Levent, Bebek, Ortaköy ve Arnavutköy gibi semtlerde gün ve saati sizinle belirleriz.",
    image: { src: "/images/maarif-academic-mentorship.jpg", alt: "Erkek öğretmen kız öğrenciye ders anlatırken" },
    audience: [
      "Etiler ve Levent'te yaşayan lise ve ortaokul öğrencileri",
      "Bebek, Ortaköy ve Arnavutköy'de evde ders isteyen aileler",
      "Yabancı dilini evde, iş saatleri dışında çalışmak isteyen yetişkinler",
      "Üniversitede akademik ders desteği arayan öğrenciler",
    ],
    sections: [
      {
        heading: "Beşiktaş'ta alabileceğiniz dersler",
        paragraphs: [
          "Beşiktaş'ta yabancı dil dersleri, lise ve üniversite düzeyinde akademik destek ve sınav hazırlık dersleri alabilirsiniz. Diller arasında İngilizce, Almanca, Fransızca, İtalyanca ve İspanyolca vardır. Listede olmayan bir ders için de görüşebiliriz.",
        ],
      },
      {
        heading: "Semt bazlı notlar",
        items: [
          { title: "Etiler ve Levent", text: "Yetişkin dil dersleri için iş çıkışı ve akşam saatleri seçilebilir." },
          { title: "Bebek ve Arnavutköy", text: "Gün ve saat, öğretmenin yol süresine göre seçilir." },
          { title: "Ortaköy ve çevresi", text: "Okul takviyesi ve sınav hazırlık için hafta içi ve hafta sonu seçenekleri vardır." },
        ],
      },
      {
        heading: "Yüz yüze dersin düzeni",
        paragraphs: [
          "Dersler 90 dakikadır, okul öncesi ve ilkokulda 60 dakikadır. Her dersin ardından veliye ders sonu raporu iletilir. Ayda bir performans değerlendirmesi hazırlanır.",
          "Ofisimiz Bakırköy'dedir. Beşiktaş'ta şubemiz yoktur; öğretmen dersi evinizde verir. İlk derste öğrenme stili analizi yapılır, ders öncesi kısa materyal paylaşılır. Dersler arasında öğretmen müsait olduğunda soru sorabilirsiniz.",
        ],
      },
      {
        heading: "Yetişkinler ve üniversite öğrencileri",
        paragraphs: [
          "İşe giden yetişkinler dil dersini evde alabilir. Konuşma, yazı ve iş yazışması gibi başlıklar derste öğretmenle belirlenir.",
          "Üniversite öğrencileri için Psikoloji, Sosyoloji, Felsefe, İşletme, İktisat, Siyaset Bilimi, Hukuk ve İletişim gibi bölümlerin akademik dersleri evde birebir verilir. Öğretmen dersin kapsamını ilk görüşmede sizinle netleştirir.",
          "Dersin ardından kısa bir hata defteri çalışması yapılır; bu defter bir sonraki derse taşınır.",
        ],
      },
    ],
    process: [
      { title: "İletişim", text: "Semt, ders ve seviye bilgisi telefon, WhatsApp veya form ile alınır." },
      { title: "Gün ve saat", text: "Trafik ve yol süresi hesaba katılarak zaman belirlenir." },
      { title: "Öğretmen", text: "Uygun öğretmen eşleştirilir." },
      { title: "İlk ders", text: "Evde tanışma ve öğrenme stili analizi yapılır." },
    ],
    week: [
      { when: "1. ders", what: "İş çıkışı akşam, yabancı dilde konuşma ve dilbilgisi" },
      { when: "Ders arası", what: "Kısa okuma ve kelime kartları" },
      { when: "2. ders", what: "Hafta sonu sabahı, yazma ve geri bildirim" },
    ],
    teachers:
      "Beşiktaş'a gelen öğretmenler alanlarında en az 5 yıl deneyimlidir. Öğrenci veya yeni mezun çalışmaz. Kurucumuz Bahadır AYBAR, MEB-AGS Eğitim Bilimleri ve üniversite Felsefe, Sosyoloji, Psikoloji derslerini bizzat verir.",
    faq: [
      { q: "Beşiktaş'ın hangi semtlerine geliyorsunuz?", a: "Etiler, Levent, Bebek, Ortaköy, Arnavutköy ve diğer semtlere. İlçenin tamamında ders yapılır." },
      { q: "Beşiktaş'ta şubeniz var mı?", a: "Hayır. Kurum adresi Bakırköy'dedir. Dersler öğrencinin evinde yapılır." },
      { q: "Yabancı dil dersi için hangi diller var?", a: "İngilizce, Almanca, Fransızca, Rusça, İtalyanca, İspanyolca, Arapça ve Çince." },
      { q: "Yetişkin olarak ders alabilir miyim?", a: "Evet. Yetişkinlere yönelik dersler de verilmektedir." },
      { q: "Ücret nedir?", a: UCRET },
    ],
    related: ["istanbul-ozel-ders", "bakirkoy-ozel-ders", "kadikoy-ozel-ders", "ingilizce-ozel-ders", "almanca-ozel-ders"],
  },
  {
    slug: "kadikoy-ozel-ders",
    title: "Kadıköy Özel Ders",
    description:
      "Kadıköy'de Moda, Göztepe, Erenköy, Suadiye, Caddebostan, Bostancı ve Acıbadem'de evde birebir özel ders. Okul, sınav, dil ve sanat. Teklif için arayın.",
    h1: "Kadıköy Özel Ders: Evde Yüz Yüze",
    lead:
      "Kadıköy'de dersler öğrencinin evinde yapılır. Moda'dan Bostancı'ya, Koşuyolu'ndan Acıbadem'e kadar semt bilgisi planlamada sorulur.",
    image: { src: "/images/vip-mentorship.jpg", alt: "Kütüphanede öğretmen ve öğrenci" },
    audience: [
      "Moda, Göztepe ve Erenköy'de yaşayan okul çağındaki çocuklar",
      "Suadiye, Caddebostan ve Bostancı'da ders isteyen aileler",
      "Koşuyolu ve Acıbadem'de evde çalışmak isteyen lise öğrencileri",
      "Müzik ya da dil dersini evde almak isteyen yetişkinler",
    ],
    sections: [
      {
        heading: "Kadıköy'de alabileceğiniz dersler",
        paragraphs: [
          "Kadıköy'de okul takviyesi, LGS ve YKS hazırlığı, müzik dersleri ve yabancı dil dersleri alabilirsiniz. Müzikte piyano, gitar, keman ve şan evde yapılır. Listede olmayan bir ders için de görüşebiliriz.",
          "Dersler 90 dakikadır. Okul öncesi ve ilkokulda 60 dakikadır.",
        ],
      },
      {
        heading: "Semt ve ders düzeni",
        items: [
          { title: "Moda, Göztepe, Erenköy", text: "Okul çıkışı ve akşam saatleri için hafta içi planlar yapılır." },
          { title: "Suadiye, Caddebostan, Bostancı", text: "Sahil hattında, yol süresi ve trafik hesaba katılarak gün ve saat seçilir." },
          { title: "Koşuyolu ve Acıbadem", text: "Lise ve üniversite öğrencileri için sınav ve akademik destek planlanır." },
          { title: "Enstrüman evde", text: "Müzik derslerinde enstrümanın evde olup olmadığı ilk görüşmede konuşulur." },
        ],
      },
      {
        heading: "Kurum adresi",
        paragraphs: [
          "Kurumun adresi Bakırköy'dedir. Kadıköy'de şubemiz yoktur; öğretmen dersi evinizde verir. Planlamada önce yaşadığınız semti, ardından uygun gün ve saatleri sorarız. İlk derste öğrenme stili analizi yapılır ve ders öncesi kısa materyal paylaşılır.",
        ],
      },
      {
        heading: "Müzik dersleri evde nasıl yürür",
        paragraphs: [
          "Ders öğrencinin odasında ya da ailenin belirlediği ortamda yapılır. Ders gün ve saati okul çıkışına ve evin düzenine göre birlikte belirlenir.",
          "Müzik dışındaki derslerde de evde çalışma kolaylığı vardır. Öğretmen defterinize bakar, hata defterinizi birlikte açar.",
          "Her dersin sonunda veliye rapor gider. Ayda bir performans değerlendirmesi yapılır.",
        ],
      },
    ],
    process: [
      { title: "İletişim", text: "Semt, ders ve seviye bilgisini telefon, WhatsApp ya da formla iletirsiniz." },
      { title: "Gün ve saat", text: "Yaşadığınız semte ve yol süresine göre zaman netleşir." },
      { title: "Öğretmen", text: "Dersin alanında deneyimli uygun öğretmen belirlenir." },
      { title: "İlk ders", text: "Evde tanışma, öğrenme stili analizi ve ilk çalışma yapılır." },
    ],
    week: [
      { when: "1. ders", what: "Okul çıkışı, evde müzik ya da okul dersi" },
      { when: "Ders arası", what: "Kısa ders öncesi materyal ve hata defteri" },
      { when: "Hafta sonu", what: "Tekrar ve parça ya da konu bütünlemesi" },
    ],
    teachers:
      "Kadıköy'deki derslerde öğretmenler alanlarında en az 5 yıl deneyimlidir. Öğrenci ya da yeni mezun çalışmaz.",
    faq: [
      { q: "Kadıköy'ün hangi semtlerine geliyorsunuz?", a: "Moda, Göztepe, Erenköy, Suadiye, Caddebostan, Bostancı, Koşuyolu, Acıbadem ve ilçenin diğer semtlerine." },
      { q: "Kadıköy'de bir şubeniz var mı?", a: "Hayır. Adresimiz Bakırköy'dedir. Dersler evinizde yapılır." },
      { q: "Piyano dersi için evde piyano gerekir mi?", a: "Bu, ilk görüşmede sorulur. Enstrüman durumuna göre plan yapılır." },
      { q: "Ders kaç dakika sürer?", a: "Standart ders 90 dakikadır. Okul öncesi ve ilkokulda 60 dakikadır." },
      { q: "Ücret nedir?", a: UCRET },
    ],
    related: ["istanbul-ozel-ders", "bakirkoy-ozel-ders", "besiktas-ozel-ders", "istanbul-sanat-dersleri-ozel-ders", "ingilizce-ozel-ders"],
  },
  {
    slug: "ozel-egitim-sanat-spor",
    title: "Özel Eğitim, Sanat ve Spor",
    description:
      "Özel eğitim desteği, sanat dersleri ve spor dersleri tek başlıkta. Hangisinin size uygun olduğunu, yüz yüze ve online seçenekleri bu sayfadan seçin.",
    h1: "Özel Eğitim, Sanat ve Spor",
    lead:
      "Bu başlık altında okul dersleri dışındaki üç alan yer alır: özel eğitim desteği, sanat dersleri ve spor dersleri. Her biri kendi sayfasında anlatılır.",
    image: { src: "/images/model-coaching-bridge.jpg", alt: "Eğitimci, veli ve öğrenci yol haritası başında" },
    audience: [
      "Çocuğu için özel eğitim desteği arayan aileler",
      "Müzik, şan, piyano, keman, gitar ya da dans öğrenmek isteyenler",
      "Yüzme ya da tenis dersi arayanlar",
      "Evde mi online mı ders alacağına henüz karar vermemiş aileler",
    ],
    sections: [
      {
        heading: "Hangi sayfaya gitmeli",
        items: [
          { title: "Özel Eğitim", text: "Özel gereksinimli çocuklar için birebir yüz yüze ve online eğitim desteği." },
          { title: "Online Sanat Dersleri", text: "Zoom üzerinden canlı müzik, şan, piyano, keman, gitar ve dans. Tüm Türkiye." },
          { title: "Online Spor Dersleri", text: "Teknik anlatım, kondisyon ve video değerlendirme. Suda ya da kortta uygulama yoktur." },
          { title: "AYBARİst AKADEMİ", text: "Kurum, kurucu ve çalışma yaklaşımı hakkında bilgi." },
        ],
      },
      {
        heading: "Evde ders mi, online ders mi",
        paragraphs: [
          "İstanbul'da yaşıyorsanız sanat ve spor derslerinin yüz yüze hali için İstanbul sayfalarına bakabilirsiniz. Yüz yüze ders evde, spor derslerinde havuz ya da kort gibi tesislerde yapılır.",
          "İstanbul dışındaysanız online sayfalar sizin içindir. Online derslerde öğretmen yanınızda değildir, bu yüzden kamera ve ses düzeni önemlidir.",
          "Ders süresi standart olarak 90 dakikadır; okul öncesi ve ilkokulda 60 dakikadır.",
        ],
      },
    ],
    process: [
      { title: "Alan seçimi", text: "Özel eğitim, sanat ya da spor alanından biri belirlenir." },
      { title: "Format", text: "Evde yüz yüze ya da Zoom ile online karar verilir." },
      { title: "Gün ve saat", text: "Uygun zamanlar alınır." },
      { title: "İlk görüşme", text: "Öğretmen ya da destek veren kişiyle tanışılır." },
    ],
    week: [
      { when: "1. ders", what: "Seçilen alanda ilk tanışma" },
      { when: "Ders arası", what: "Kısa tekrar çalışması" },
      { when: "2. ders", what: "Geri bildirim ve yeni adım" },
    ],
    teachers:
      "Sanat ve spor öğretmenlerimiz alanlarında en az 5 yıl deneyimlidir. Öğrenci ya da yeni mezun çalışmaz. Özel eğitim için eşleştirme görüşmeden sonra yapılır.",
    faq: [
      { q: "Hangi sayfa bana uygun?", a: "Özel eğitim için Özel Eğitim, online sanat ya da spor için ilgili online sayfa, İstanbul'da yüz yüze için İstanbul sayfaları." },
      { q: "Online ders için nerede olmam gerekir?", a: "Online dersler tüm Türkiye için geçerlidir. Zoom ve internet bağlantısı yeterlidir." },
      { q: "Yüz yüze ders İstanbul dışında olur mu?", a: "Hayır. Yüz yüze ders İstanbul'da yapılır. Diğer şehirler için online ders vardır." },
      { q: "Ders ne kadar sürer?", a: "Standart 90 dakikadır; okul öncesi ve ilkokulda 60 dakikadır." },
      { q: "Ücret nedir?", a: UCRET },
    ],
    related: ["ozel-egitim", "sanat-dersleri-ozel-ders", "spor-dersleri-ozel-ders", "istanbul-sanat-dersleri-ozel-ders", "aybarist-akademi"],
  },
  {
    slug: "ozel-egitim",
    title: "Özel Eğitim Desteği",
    description:
      "AYBARİst AKADEMİ özel eğitim desteği: birebir yüz yüze ve online. Görüşme, veliden alınacak bilgiler, ortam, ders süresi ve rapor süreci bu sayfada.",
    h1: "Özel Eğitim: Yüz Yüze ve Online",
    lead:
      "Özel gereksinimli çocuklar için birebir eğitim desteği yüz yüze ve online sunulur. Aşağıda kurumun açıklaması ve sürecin işleyişi yer alır.",
    image: { src: "/images/veli-ogretmen-gorusmesi.jpg", alt: "Aile ve eğitimci masada görüşürken" },
    audience: [
      "Çocuğu için birebir eğitim desteği arayan aileler",
      "Otizm, disleksi ya da DEHB ile ilgili eğitim desteği isteyen veliler",
      "Evde ya da online destekten hangisinin uygun olduğunu merak eden aileler",
      "Okul destek derslerine ek olarak destek arayan veliler",
    ],
    sections: [
      {
        heading: "Kurumun açıklaması",
        paragraphs: [
          "Özel gereksinimli çocuklarımızın potansiyelini keşfetmek için AYBARİst AKADEMİ'de uzman kadromuzla birebir yüz yüze ve online Özel Eğitim desteği sunuyoruz. Otizmli çocuklara, Disleksi ve DEHB olanlara eğitim süreçlerinde bilimsel temelli yaklaşımlarla yanınızdayız. Bireysel gelişimi destekleyen Floortime terapisi, ABA terapisi, Ergoterapi ile Dil ve Konuşma Terapisi alanlarında çocuğunuza özel planlanan kapsamlı çözümlerle geleceğe güvenle hazırlanmasını sağlıyoruz.",
        ],
      },
      {
        heading: "İlk görüşme",
        paragraphs: [
          "Telefon, WhatsApp ya da form ile ulaşırsınız. Görüşmede çocuğun yaşı, eğitim düzeyi ve ailenin ne tür bir destek aradığı konuşulur.",
          "Veliden mevcut raporlar, okulun bildirimleri ve çocuğun günlük düzeni hakkında bilgi istenebilir. Bu bilgiler yalnız planlama içindir ve paylaşmak sizin tercihinizdir.",
        ],
      },
      {
        heading: "Ortam, süre ve rapor",
        items: [
          { title: "Ortam", text: "Yüz yüze destekte yer ve düzen görüşmede belirlenir. Online destekte sessiz bir oda ve ekran yeterlidir." },
          { title: "Ders süresi", text: "Standart süre 90 dakikadır; okul öncesi ve ilkokulda 60 dakikadır. Çocuğun durumuna göre süre görüşmede konuşulur." },
          { title: "Rapor", text: "Her dersin sonunda veliye ders sonu raporu, ayda bir performans değerlendirmesi verilir." },
          { title: "Aile ile iletişim", text: "Veli, süreçte hangi bilgiyi ne sıklıkla almak istediğini belirtir." },
        ],
      },
      {
        heading: "Veliden istenebilecek bilgiler",
        paragraphs: [
          "Görüşmede çocuğun yaşı, okula gidip gitmediği, gün içindeki düzeni ve ailenin öncelikleri sorulur. Elinizde varsa okulun ya da ilgili kurumların paylaştığı raporları göstermeniz planlamada işe yarar, ancak zorunlu değildir.",
          "Bu sayfadaki destek, okul derslerinin yerine geçmez; onlara ek olarak planlanır. Gerekirse okul destek dersi ve koçluk da ayrıca konuşulur.",
        ],
      },
    ],
    process: [
      { title: "İletişim", text: "Telefon, WhatsApp ya da form ile başvurulur." },
      { title: "Görüşme", text: "Çocuğun durumu ve beklentiler velinin anlattığı kadarıyla alınır." },
      { title: "Planlama", text: "Format, gün, saat ve süre birlikte belirlenir." },
      { title: "İlk ders", text: "Tanışma yapılır, çocuğun ortama alışması gözlenir." },
    ],
    week: [
      { when: "1. ders", what: "Tanışma ve ortama alışma" },
      { when: "Ders arası", what: "Velinin gözlem ve notları" },
      { when: "2. ders", what: "Önceki derse dönüş ve yeni çalışma" },
    ],
    teachers:
      "Eşleştirme, çocuğun ihtiyacı ve veliden alınan bilgilerle yapılır. Kimin ders vereceği ve hangi alanda çalışacağı görüşmede netleştirilir.",
    faq: [
      { q: "Bu destek tıbbi tanı veya tedavi yerine geçer mi?", a: "Hayır. Tanı ve tedavi için hekim ve yetkili sağlık kuruluşlarına başvurulmalıdır." },
      { q: "Yüz yüze mi online mı olmalı?", a: "İkisi de sunulur. Çocuğun yaşı ve ev düzeni görüşmede değerlendirilir." },
      { q: "Rapor ya da tanı belgesi göstermem gerekir mi?", a: "Zorunlu değildir. Paylaşırsanız planlamaya yardımcı olabilir." },
      { q: "Veli derse katılabilir mi?", a: "Bu görüşmede konuşulur ve çocuğun durumuna göre belirlenir." },
      { q: "Ücret nedir?", a: UCRET },
    ],
    related: ["ozel-egitim-sanat-spor", "ogrenci-koclugu", "egitim-danismanligi", "istanbul-ozel-ders", "aybarist-akademi"],
  },
  {
    slug: "sanat-dersleri-ozel-ders",
    title: "Online Sanat Dersleri Özel Ders",
    description:
      "Zoom üzerinden canlı birebir müzik, şan, piyano, keman, gitar ve dans dersi. Tüm Türkiye. Kamera açısı, ses ve nota paylaşımı için teknik hazırlık.",
    h1: "Online Sanat Dersleri: Zoom ile Canlı",
    lead:
      "Müzik, şan, piyano, keman, gitar ve dans dersleri Zoom üzerinden canlı ve birebir yapılır. Öğretmen elinizi, duruşunuzu ve sesinizi kamera ve mikrofondan izler.",
    image: { src: "/images/online-interactive-lesson.jpg", alt: "Kulaklıklı kız öğrenci laptopla canlı online derste" },
    audience: [
      "İstanbul dışında yaşayan ve yanında öğretmen bulamayan öğrenciler",
      "Yoğun programı nedeniyle yolda zaman kaybetmek istemeyen yetişkinler",
      "Piyano, gitar ya da keman çalışırken tekniğini ekran üzerinden düzeltmek isteyenler",
      "Dansta evde kısa bir alanda çalışmak isteyen gençler",
    ],
    sections: [
      {
        heading: "Teknik hazırlık",
        items: [
          { title: "Bağlantı", text: "Zoom kurulu bir bilgisayar, tablet ya da telefon ve kararlı internet." },
          { title: "Ses", text: "Kulaklık ve mikrofon. Şan ve enstrüman dersinde ses kalitesi önemlidir." },
          { title: "Kamera açısı", text: "Piyanoda eller ve klavye, gitar ve kemanda sol el ve duruş, dansta tüm vücut görünür olmalı." },
          { title: "Nota ve ekran paylaşımı", text: "Öğretmen ekranını ya da notayı paylaşır; siz de çalıştığınız parçayı gösterebilirsiniz." },
        ],
      },
      {
        heading: "Online dersin sınırları",
        paragraphs: [
          "Zoom'da ses gecikmesi olabilir ve iki kişi aynı anda çalamaz. Bu nedenle öğretmen genellikle önce gösterir, sonra siz çalarsınız. Gecikme küçük parçalarda çalışmayı bölebilir; ders akışı buna göre kurulur.",
          "Dans dersinde yer açmanız gerekir. Kısa hareket alanı yeterlidir, ama kameranın tüm vücudu görmesi için geriye çekilmeniz istenebilir.",
          "Dersler 90 dakikadır; okul öncesi ve ilkokulda 60 dakikadır. Pratik için evde ya da İstanbul'da yüz yüze ders de seçilebilir.",
        ],
      },
      {
        heading: "Alana göre online düzen",
        paragraphs: [
          "Şan dersinde ses ayarı önemlidir: kulaklık ya da dışarıdan hoparlör kullanımı, yankı olmayan bir oda seçimi derste birlikte test edilir. Keman ve gitarda kamera, sol eli ve tuşe bölgesini görecek biçimde yerleştirilir.",
          "Piyano çalışanlar için kamera ya yandan ya da üstten bakar. Öğretmenin hem elleri hem pedalı görmesi gerekiyorsa ikinci bir cihaz kullanılabilir.",
          "Her dersin sonunda veliye ders sonu raporu, ayda bir performans değerlendirmesi gönderilir.",
        ],
      },
    ],
    process: [
      { title: "Alan ve seviye", text: "Enstrüman, şan ya da dans için başlangıç seviyesi alınır." },
      { title: "Teknik deneme", text: "Zoom, ses ve kamera düzeni bir deneme ile hazırlanır." },
      { title: "Öğretmen", text: "Deneyimli öğretmen eşleştirilir." },
      { title: "İlk ders", text: "Tanışma ve öğrenme stili analizi online yapılır." },
    ],
    week: [
      { when: "1. ders", what: "Zoom üzerinde teknik çalışma ve yeni parça" },
      { when: "Ders arası", what: "Kısa kayıtlı çalışma, öğretmen derste dinler" },
      { when: "2. ders", what: "Nota paylaşımı ile parçanın düzeltilmesi" },
    ],
    teachers:
      "Online sanat öğretmenlerimiz de alanlarında en az 5 yıl deneyimlidir. Öğrenci ya da yeni mezun çalışmaz. Eşleştirme öğrencinin seviyesine göre yapılır.",
    faq: [
      { q: "Hangi uygulamayla ders yapılıyor?", a: "Dersler Zoom üzerinden canlı yapılır." },
      { q: "Ses gecikmesi dersi etkiler mi?", a: "Birlikte çalmak zorlaşır. Öğretmen gösterir, öğrenci çalar ve geri bildirim verilir." },
      { q: "Nota nasıl paylaşılır?", a: "Ekran paylaşımı ile ya da önceden gönderilen dosya ile." },
      { q: "Başka şehirden ders alabilir miyim?", a: "Evet. Online dersler tüm Türkiye için geçerlidir." },
      { q: "Ücret nedir?", a: UCRET },
    ],
    related: ["istanbul-sanat-dersleri-ozel-ders", "spor-dersleri-ozel-ders", "ozel-egitim-sanat-spor", "ingilizce-ozel-ders"],
  },
  {
    slug: "spor-dersleri-ozel-ders",
    title: "Online Spor Dersleri Özel Ders",
    description:
      "Online spor dersi: yüzme ve tenis için teknik anlatım, karada hareket ve kondisyon, video değerlendirme ve antrenman planı. Havuz ve kort pratiği ayrıdır.",
    h1: "Online Spor Dersleri: Teknik ve Kondisyon",
    lead:
      "Yüzme suda, tenis kortta öğrenilir ve bunlar uzaktan öğretilemez. Online derste teknik anlatım, karada hareket ve kondisyon çalışması, video değerlendirme ve antrenman planı yapılır.",
    image: { src: "/images/programs-global-study.jpg", alt: "Kadın öğretmen ve öğrenci tablet ve defterle çalışırken" },
    audience: [
      "Yüzme ya da tenis tekniğini önce teorik olarak anlamak isteyenler",
      "Antrenman planı ve kondisyon programı arayan sporcular",
      "Kendi çekimiyle teknik değerlendirme almak isteyenler",
      "İstanbul dışında yaşayıp pratik için yer bulmuş öğrenciler",
    ],
    sections: [
      {
        heading: "Online derste neler yapılır",
        items: [
          { title: "Teknik anlatım", text: "Yüzmede nefes ve kulaç düzeni, teniste duruş ve vuruş açıları Zoom üzerinde anlatılır." },
          { title: "Karada hareket", text: "Kol ve bacak hareketleri, esneme ve denge, evde ya da bahçede yapılır." },
          { title: "Video değerlendirme", text: "Havuzda ya da kortta çektiğiniz kısa görüntü derste birlikte izlenir ve teknik düzeltmeler anlatılır." },
          { title: "Antrenman planı", text: "Haftalık kondisyon ve tekrar planı yazılır." },
        ],
      },
      {
        heading: "Neler yapılamaz",
        paragraphs: [
          "Suda gözetim, nefes kontrolü ya da raketle birebir düzeltme online dersle yapılamaz. Yüzme öğrenmek isteyen birinin suda eğitmenle çalışması gerekir.",
          "Pratik için İstanbul'daysanız İstanbul spor dersleri sayfasına bakabilirsiniz. Havuz ya da kort yeri orada görüşmede belirlenir. Başka şehirdeyseniz pratik yeri sizin sorumluluğunuzdadır.",
          "Dersler 90 dakikadır; okul öncesi ve ilkokulda 60 dakikadır.",
        ],
      },
      {
        heading: "Videoyla değerlendirme nasıl çalışır",
        paragraphs: [
          "Siz havuzda ya da kortta kısa bir çekim yaparsınız; yandan ve önden ayrı açılar öğretmenin işini kolaylaştırır. Derste görüntü yavaşlatılarak izlenir, düzeltilecek noktalar tek tek anlatılır.",
          "Kondisyon planı yaşa ve seviyeye göre yazılır. Ders arasında hangi egzersizin kaç tekrar yapılacağı not olarak iletilir.",
          "Çocuklarda videoyu ve evdeki kondisyon çalışmasını veli yönlendirir. Çekim sırasında suda ya da kortta bulunan yetişkinin güvenliği velinin sorumluluğundadır.",
        ],
      },
    ],
    process: [
      { title: "Hedef", text: "Yüzme ya da tenis, seviye ve ne istediğiniz alınır." },
      { title: "Teknik hazırlık", text: "Zoom ve kamera düzeni, video çekim yöntemi anlatılır." },
      { title: "Eğitmen", text: "Alanında deneyimli öğretmen eşleştirilir." },
      { title: "İlk ders", text: "Tanışma yapılır, mevcut teknik görüntü ya da anlatımla incelenir." },
    ],
    week: [
      { when: "1. ders", what: "Zoom ile teknik anlatım ve karada hareket" },
      { when: "Ders arası", what: "Antrenman planındaki kondisyon çalışması" },
      { when: "Hafta sonu", what: "Pratikte çekilen görüntü" },
      { when: "2. ders", what: "Videonun değerlendirilmesi ve düzeltmeler" },
    ],
    teachers:
      "Online spor öğretmenlerimiz kendi branşlarında en az 5 yıl deneyimlidir. Öğrenci ya da yeni mezun çalışmaz.",
    faq: [
      { q: "Online ders ile yüzme öğrenilir mi?", a: "Hayır. Suda uygulama online verilemez. Online ders teknik anlatım ve değerlendirme içindir." },
      { q: "Video çekimini nasıl yapacağım?", a: "Derste kamera açısı ve süre anlatılır. Kısa görüntüler yeterlidir." },
      { q: "Evde hangi çalışmalar yapılır?", a: "Karada hareket, esneme ve kondisyon. Alan küçük olabilir." },
      { q: "Tenis için kort gerekir mi?", a: "Pratik için evet. Teknik anlatım ve kondisyon çalışması kortsuz yapılır." },
      { q: "Ücret nedir?", a: UCRET },
    ],
    related: ["istanbul-spor-dersleri-ozel-ders", "sanat-dersleri-ozel-ders", "ozel-egitim-sanat-spor", "ogrenci-koclugu"],
  },
  {
    slug: "aybarist-akademi",
    title: "AYBARİst AKADEMİ Hakkında",
    description:
      "AYBARİst AKADEMİ birebir özel ders ve koçluk kurumudur. Kurucu Bahadır AYBAR, çalışma yaklaşımı, yüz yüze ve online ders seçenekleri, iletişim yolları.",
    h1: "AYBARİst AKADEMİ: Birebir Özel Ders ve Koçluk",
    lead:
      "AYBARİst AKADEMİ, okul öncesinden üniversiteye ve yetişkinlere kadar birebir özel ders veren bir kurumdur. Dersler İstanbul'da evde yüz yüze, Türkiye geneli Zoom üzerinden canlı online yapılır.",
    image: { src: "/images/world-languages-study.jpg", alt: "Dünya küresi olan masada konuşan iki kişi" },
    audience: [
      "Okul, sınav ya da dil dersi için birebir destek arayan öğrenciler ve aileler",
      "KPSS, ALES ve MEB-AGS adayları",
      "Sanat ya da spor dersi arayanlar",
      "Kurumu tanımak, ders sürecini öğrenmek isteyenler",
    ],
    sections: [
      {
        heading: "Kurum ve kurucu",
        paragraphs: [
          "Kurucumuz Bahadır AYBAR 33 yıllık deneyime sahiptir. MEB-AGS Eğitim Bilimleri ve Türk Millî Eğitim Sistemi derslerini ve üniversitelerde Felsefe, Sosyoloji ve Psikoloji derslerini bizzat verir.",
          "Diğer derslerimizi alanında en az 5 yıl deneyimli öğretmenler yürütür. Öğrenci ya da yeni mezun çalıştırmayız.",
          "Adresimiz: Carousel AVM - Workinton, Zeytinlik Mah. Fişekhane Cad. No:5 İçkapı No:17 Bakırköy/İstanbul. Başka ilçede şubemiz yoktur.",
        ],
      },
      {
        heading: "Çalışma yaklaşımı",
        items: [
          { title: "Tanışma ve stil analizi", text: "İlk derste öğrencinin öğrenme stili analiz edilir." },
          { title: "Ders öncesi materyal", text: "Ters Yüz Sınıf modeliyle öğrenci derse kısa bir materyalle hazırlanır." },
          { title: "Hata defteri ve bilgi kartları", text: "Yapılan yanlışlar ve unutulan bilgiler düzenli olarak kaydedilir." },
          { title: "Soru hattı", text: "Öğretmen müsait olduğunda dersler arasında soru sorulabilir." },
          { title: "Veli bilgilendirme", text: "Her ders sonunda rapor, ayda bir performans değerlendirmesi." },
        ],
      },
      {
        heading: "Nasıl ulaşılır",
        paragraphs: [
          "Telefon, WhatsApp ya da web sitesindeki form ile ulaşabilirsiniz. Ders, seviye, gün, saat ve ders biçimi konuşulduktan sonra uygun öğretmen belirlenir. Koçluk desteği de ayrıca seans olarak alınabilir.",
        ],
      },
      {
        heading: "Hangi derslerde destek alınır",
        paragraphs: [
          "Okul öncesinden liseye tüm sınıf düzeylerinde okul dersleri, LGS, YKS, YDT, KPSS, ALES ve MEB-AGS hazırlığı, İngilizce, Almanca, Fransızca, Rusça, İtalyanca, İspanyolca, Arapça ve Çince, müzik, şan, piyano, keman, gitar, dans, yüzme ve tenis verilir.",
          "Sayfa başlıkları üstteki menüde ayrı ayrı yer alır. Hangi sayfaya bakacağınızı bilmiyorsanız doğrudan arayabilirsiniz.",
        ],
      },
    ],
    process: [
      { title: "İletişim", text: "Telefon, WhatsApp ya da form ile ulaşırsınız." },
      { title: "Planlama", text: "Ders, seviye, gün-saat ve online ya da yüz yüze biçim belirlenir." },
      { title: "Öğretmen", text: "Uygun öğretmen atanır." },
      { title: "İlk ders", text: "Tanışma ve öğrenme stili analizi yapılır." },
    ],
    week: [
      { when: "1. ders", what: "Konu anlatımı ve soru çözümü" },
      { when: "Ders arası", what: "Kısa materyal ve hata defteri" },
      { when: "Hafta sonu", what: "Bilgi kartlarıyla tekrar" },
    ],
    teachers:
      "Öğretmenlerimiz alanlarında en az 5 yıl deneyimlidir. Öğretmen adı ve kadro bilgisi eşleştirmeden sonra sizinle konuşulur.",
    faq: [
      { q: "Dersler yüz yüze mi online mı?", a: "İkisi de var. İstanbul'da evde yüz yüze, tüm Türkiye'de Zoom ile canlı online." },
      { q: "Dersler birebir mi?", a: "Evet, tüm dersler birebirdir." },
      { q: "Ders süresi ne kadar?", a: "Standart 90 dakikadır; okul öncesi ve ilkokulda 60 dakikadır." },
      { q: "Koçluk alınabilir mi?", a: "Evet. Zaman yönetimi, ders programı, erteleme, çalışma teknikleri ve sınav kaygısı konularında ayrıca seans alınabilir." },
      { q: "Başka ilçede şubeniz var mı?", a: "Hayır. Adresimiz Bakırköy'dedir. İstanbul'un tüm ilçelerinde ders evde yapılır." },
      { q: "Ücret nedir?", a: UCRET },
    ],
    related: ["istanbul-ozel-ders", "ogrenci-koclugu", "egitim-danismanligi", "ozel-egitim-sanat-spor", "yks-tyt-ayt-ozel-ders"],
  },
];
