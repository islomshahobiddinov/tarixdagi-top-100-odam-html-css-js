const historicalFigures = [
  {
    id: 1,
    name: "Muhammad payg'ambar (s.a.v.)",
    category: "Din",
    years: "570 - 632",
    country: "Arabiston (Makka/Madina)",
    short_desc: "Islom dini asoschisi, tarixdagi eng nufuzli diniy va siyosiy yetakchi.",
    bio: "Muhammad (s.a.v.) nafaqat buyuk din arbobi, balki Arabiston qabilalarini yagona davlat ostida birlashtirgan ulkan siyosiy va harbiy arbobdir. Uning ta'limotlari butun dunyo bo'ylab sivilizatsiya, ilm-fan va madaniyat rivojiga mislsiz ta'sir ko'rsatgan. Michael Hart o'zining 'Tarixdagi eng nufuzli 100 shaxs' kitobida uni birinchi o'ringa qo'ygan.",
    quote: "Sizlarning eng yaxshingiz axloqi go'zal bo'lganingizdir.",
    achievements: [
      "Islom dinining yoyilishi va Qur'oni Karimning yetkazilishi",
      "Arabiston yarim orolidagi tarqoq qabilalarni yagona davlatga birlashtirish",
      "Adolat, inson huquqlari va axloqqa asoslangan yangi jamiyat barpo etish",
      "Jahon tarixidagi eng tez rivojlangan imperiya va madaniyat poydevorini qo'yish"
    ],
    accent: { from: "#059669", to: "#10b981" }
  },
  {
    id: 2,
    name: "Isaac Newton",
    category: "Fan va Texnika",
    years: "1643 - 1727",
    country: "Angliya",
    short_desc: "Klassik fizika va matematika asoschisi, butunjahon tortishish qonuni kashfiyotchisi.",
    bio: "Ser Isaac Newton tarixdagi eng buyuk olimlardan biri bo'lib, uning 'Tabiat falsafasining matematik asoslari' asari klassik mexanika va fizika fanlarining asosi bo'lib xizmat qiladi. U yorug'lik tabiati (optika) va differensial hisobni (matematik analiz) kashf etgan.",
    quote: "Agar men boshqalardan uzoqroqni ko'ra olgan bo'lsam, bu gigantlarning yelkasida turganim tufaylidir.",
    achievements: [
      "Harakatning uchta qonuni va butunjahon tortishish qonuni",
      "Differensial va integral hisobning yaratilishi (matematika)",
      "Yorug'likning spektral tabiati kashfiyoti va birinchi ko'zguli teleskop",
      "Ilmiy inqilobning eng yuqori cho'qqisiga olib kelishi"
    ],
    accent: { from: "#2563eb", to: "#3b82f6" }
  },
  {
    id: 3,
    name: "Iso Masih (Jesus)",
    category: "Din",
    years: "Mil. avv. 4 - Mil. 30/33",
    country: "Falastin",
    short_desc: "Xristianlik dinining markaziy shaxsi va ta'limot asoschisi.",
    bio: "Iso Masih dunyodagi eng yirik dinlardan biri — xristianlikning poydevoridir. Uning sevgi, rahm-shafqat, kechirim va ma'naviy poklanish haqidagi ta'limotlari jahon madaniyati, falsafasi va siyosatiga 2000 yildan ortiq vaqt davomida bevosita ta'sir ko'rsatib kelmoqda.",
    quote: "Sizga qanday munosabatda bo'lishlarini xohlasangiz, boshqalarga ham shunday munosabatda bo'ling.",
    achievements: [
      "Dunyodagi eng ko'p ergashuvchiga ega bo'lgan xristianlik dini asoschisi",
      "G'arb sivilizatsiyasining axloqiy va huquqiy prinsiplarini shakllantirish",
      "Yillar hisobining yangi eraga (milodiy taqvimga) o'zgartirilishi"
    ],
    accent: { from: "#d97706", to: "#f59e0b" }
  },
  {
    id: 4,
    name: "Budda (Siddhartha Gautama)",
    category: "Din",
    years: "Mil. avv. 563 - Mil. avv. 483",
    country: "Hindiston / Nepal",
    short_desc: "Buddaviylik dini va falsafasi asoschisi.",
    bio: "Siddhartha Gautama oliy ma'naviy uyg'onishga erishib, Budda (Uyg'ongan) nomini oldi. U azob-uqubatlardan qutulish, meditatsiya va ichki xotirjamlikka erishishning 'O'rta yo'li' va 'To'rt oliy haqiqat' ta'limotini yaratdi. Bu falsafa butun Sharqiy Osiyoga keng tarqaldi.",
    quote: "Sizni g'azabingiz uchun jazolashmaydi, sizni g'azabingizning o'zi jazolaydi.",
    achievements: [
      "Buddaviylik dinining yaratilishi va yoyilishi",
      "Karma, reinkarnatsiya va Nirvana tushunchalarining tizimlashtirilishi",
      "Osiyo madaniyati va falsafiy tafakkuriga chuqur ta'siri"
    ],
    accent: { from: "#b45309", to: "#d97706" }
  },
  {
    id: 5,
    name: "Konfutsiy",
    category: "Falsafa",
    years: "Mil. avv. 551 - Mil. avv. 479",
    country: "Xitoy",
    short_desc: "Xitoylik mutafakkir va faylasuf, konfutsiylik ta'limoti asoschisi.",
    bio: "Konfutsiy Xitoy jamiyati, davlat boshqaruvi va shaxsiy axloq qoidalarini belgilab bergan buyuk faylasufdir. Uning ta'limotlari oilaviy sadoqat, kattalarga hurmat va davlatning adolatli boshqarilishiga asoslanadi va butun Sharqiy Osiyo madaniyatining o'zagini tashkil qiladi.",
    quote: "O'zingizga ravo ko'rmagan narsani boshqalarga ham ravo ko'rmang.",
    achievements: [
      "Xitoy davlat boshqaruvi va imtihon tizimining asosi bo'lgan Konfutsiylik ta'limoti",
      "Jamiyatda oila, ijtimoiy tartib va axloq normalarini tizimlashtirish",
      "Sharqiy Osiyo qadriyatlari va mentalitetiga ko'rsatgan 2500 yillik ta'siri"
    ],
    accent: { from: "#db2777", to: "#ec4899" }
  },
  {
    id: 6,
    name: "Al-Xorazmiy",
    category: "Fan va Texnika",
    years: "780 - 850",
    country: "Xorazm (O'zbekiston)",
    short_desc: "Algoritm va Algebra fanlari asoschisi, buyuk matematik va astronom.",
    bio: "Muhammad ibn Muso al-Xorazmiy jahon ilm-faniga ulkan hissa qo'shgan. Uning 'Al-Kitob al-muxtasar fi hisob al-jabr va al-muqobala' asari algebra faniga asos soldi. Uning ismi lotinchalashtirilib 'Algoritm' shaklida, kitobidagi 'Al-jabr' so'zi esa 'Algebra' shaklida fan tiliga kirdi. Raqamlarni, xususan nolinchi raqamni hisoblash tizimini G'arbga tanishtirdi.",
    quote: "Agar inson go'zal axloqli bo'lsa - u 1 ga teng. Boy bo'lsa, unga 0 qo'shing, 10 bo'ladi. Aqlli bo'lsa yana 0 qo'shing, 100 bo'ladi. Ammo 1 bo'lgan axloq ketsa, faqat nollar qoladi.",
    achievements: [
      "Algebra faniga asos solish va chiziqli hamda kvadrat tenglamalarni yechish usullari",
      "'Algoritm' tushunchasini fanga kiritish (zamonaviy dasturlash asosi)",
      "Hind raqamlari (o'nlik tizim)ni ommalashtirish va noldan foydalanish",
      "Yer o'lchamlarini aniqlash va mukammal astronomik jadvallar (Zij) tuzish"
    ],
    accent: { from: "#0284c7", to: "#0ea5e9" }
  },
  {
    id: 7,
    name: "Abu Ali ibn Sino (Avicenna)",
    category: "Fan va Texnika",
    years: "980 - 1037",
    country: "Buxoro (O'zbekiston)",
    short_desc: "Zamonaviy tibbiyot otasi, buyuk qomusiy olim va faylasuf.",
    bio: "Ibn Sino G'arbda 'Avicenna' nomi bilan tanilgan buyuk qomusiy olimdir. Uning 'Al-Qonun fit-tibb' (Tibbiyot qonunlari) asari Yevropa dorilfununlarida 600 yildan ortiq vaqt davomida asosiy darslik sifatida o'qitilgan. U farmakologiya, anatomiya va yuqumli kasalliklar borasida o'z davridan asrlar oldinga o'tib ketgan.",
    quote: "Ruh kasalliklarini davolash orqali jismoniy kasalliklarni yengish mumkin, zero ruhiyat tananing hukmdoridir.",
    achievements: [
      "'Tibbiyot qonunlari' - dunyodagi eng mashhur tibbiy darslik muallifi",
      "Kasalliklarning mikrob va suv orqali tarqalishi haqidagi birinchi ilmiy nazariya",
      "Karantin tizimini va puls tashxisini yaratish",
      "Falsafa, astronomiya, kimyo va musiqa bo'yicha 450 dan ortiq asarlar yozish"
    ],
    accent: { from: "#4f46e5", to: "#6366f1" }
  },
  {
    id: 8,
    name: "Pavel Havoriy (Saint Paul)",
    category: "Din",
    years: "5 - 67",
    country: "Kilikiya (Hozirgi Turkiya)",
    short_desc: "Xristianlik ilohiyoti va ta'limotini yoygan eng muhim missioner.",
    bio: "Pavel xristianlikni yahudiylik doirasidan olib chiqib, butun Rim imperiyasi bo'ylab global din darajasiga ko'tarilishida asosiy rolni o'ynadi. Uning Yangi Ahd (Injil) tarkibiga kirgan maktublari xristian ilohiyotining falsafiy asosini tashkil qiladi.",
    quote: "Sevgi sabrli va mehribondir. Sevgi hasad qilmaydi, maqtanishni bilmaydi.",
    achievements: [
      "Xristianlikning Rim va Yevropada keng yoyilishiga erishish",
      "Injil kitobining muhim qismi bo'lgan maktublarni yozish",
      "Dinni g'ayriyahudiylar uchun ham ochiq va tushunarli qilish"
    ],
    accent: { from: "#b45309", to: "#f59e0b" }
  },
  {
    id: 9,
    name: "Iogan Gutenberg",
    category: "Fan va Texnika",
    years: "1400 - 1468",
    country: "Germaniya",
    short_desc: "Kitob bosish texnologiyasi (bosmaxona) kashfiyotchisi.",
    bio: "Gutenberg harakatlanuvchi harflardan foydalanib kitob bosish texnologiyasini kashf qildi. Bu kashfiyot Yevropada ilmiy, diniy va madaniy axborotning tez tarqalishiga, savodxonlikning oshishiga va Uyg'onish (Renessans) davrining boshlanishiga turtki berdi.",
    quote: "Matbaa - bu dunyoga nur va bilim tarqatuvchi eng katta chiroqdir.",
    achievements: [
      "Mexanik harakatlanuvchi metall harfli matbaa mashinasi kashfiyoti",
      "Bilim va kitoblar narxining keskin pasayishi, ommaviy savodxonlikning boshlanishi",
      "Ilmiy va intellektual inqiloblarning tezlashishi"
    ],
    accent: { from: "#7c3aed", to: "#8b5cf6" }
  },
  {
    id: 10,
    name: "Albert Einstein",
    category: "Fan va Texnika",
    years: "1879 - 1955",
    country: "Germaniya / AQSh",
    short_desc: "Nisbiylik nazariyasi asoschisi, zamonaviy fizika otasi.",
    bio: "Albert Einstein nisbiylik nazariyasini (umumiy va maxsus) yaratib, insoniyatning vaqt, makon va gravitatsiya haqidagi tasavvurini butunlay o'zgartirdi. Uning E=mc² formulasi massa va energiya tengligini ko'rsatib, atom energetikasi davrini boshlab berdi. 1921-yilda Nobel mukofotini olgan.",
    quote: "Tasavvur bilimdan muhimroqdir. Chunki bilim cheklangan, tasavvur esa butun dunyoni qamrab oladi.",
    achievements: [
      "Maxsus va Umumiy nisbiylik nazariyalarini yaratish",
      "Fotoeffekt qonunini kashf etish va Nobel mukofotiga loyiq ko'rilish",
      "Kvant mexanikasi va kosmologiya fanlariga poydevor qo'yish"
    ],
    accent: { from: "#2563eb", to: "#60a5fa" }
  },
  {
    id: 11,
    name: "Lui Paster",
    category: "Fan va Texnika",
    years: "1822 - 1895",
    country: "Fransiya",
    short_desc: "Mikrobiologiya asoschisi, pasterizatsiya va vaksinalar yaratuvchisi.",
    bio: "Lui Paster kasalliklarning mikrobial kelib chiqish nazariyasini isbotladi. U sut va boshqa mahsulotlarni mikroblardan tozalash usuli - 'pasterizatsiya'ni ixtiro qildi, shuningdek, quturish va kuydirgi kasalliklariga qarshi birinchi samarali vaksinalarni yaratdi. Millionlab insonlar hayotini saqlab qoldi.",
    quote: "Fan chegara bilmaydi, chunki bilim butun insoniyatga tegishli va dunyoni yorituvchi mash'aldir.",
    achievements: [
      "Kasalliklarning mikrob nazariyasini isbotlash",
      "Quturish, kuydirgi va vabo kabi xavfli kasalliklarga qarshi vaksinalar",
      "Pasterizatsiya jarayonini kashf etish va oziq-ovqat xavfsizligini ta'minlash"
    ],
    accent: { from: "#059669", to: "#34d399" }
  },
  {
    id: 12,
    name: "Galileo Galiley",
    category: "Fan va Texnika",
    years: "1564 - 1642",
    country: "Italiya",
    short_desc: "Kuzatuv astronomiyasi va eksperimental fizika asoschisi.",
    bio: "Galiley teleskopni takomillashtirib, osmon jismlarini kuzatgan birinchi olimlardan biri bo'ldi. U Yupiter yo'ldoshlari va Venera fazalarini kashf etib, Kopernikning geliotsentrik (Yer Quyosh atrofida aylanadi) nazariyasini qo'llab-quvvatlagani uchun cherkov tazyiqiga uchradi.",
    quote: "Shunga qaramay, u aylanmoqda!",
    achievements: [
      "Astronomik teleskopni ixtiro qilish va takomillashtirish",
      "Yupiter yo'ldoshlari, Quyosh dog'lari va Oy kraterlarini kashf etish",
      "Harakat va mexanika qonunlarining eksperimental asoslarini yaratish"
    ],
    accent: { from: "#0891b2", to: "#22d3ee" }
  },
  {
    id: 13,
    name: "Aristotel",
    category: "Falsafa",
    years: "Mil. avv. 384 - Mil. avv. 322",
    country: "Qadimgi Gretsiya",
    short_desc: "Qomusiy olim va faylasuf, mantiq ilmining asoschisi.",
    bio: "Platonning shogirdi va Aleksandr Makedonskiyning ustozi Aristotel deyarli barcha fan sohalariga (fizika, biologiya, metafizika, etika, estetika, mantiq va siyosat) asos solgan yoki chuqur hissa qo'shgan. G'arb va Sharq falsafasining poydevori uning qarashlari ustiga qurilgan.",
    quote: "Aql nafaqat bilimga, balki bilimni amalda qo'llash qobiliyatiga ham bog'liqdir.",
    achievements: [
      "Deduktiv mantiq (sillogizm) tizimini birinchi bo'lib yaratish",
      "Biologiya, fizika va axloq falsafalarining klassik tizimini qurish",
      "O'rta asrlar falsafiy va ilmiy uyg'onishiga (jumladan Sharq va G'arb renessanslariga) eng katta ta'sir"
    ],
    accent: { from: "#dc2626", to: "#ef4444" }
  },
  {
    id: 14,
    name: "Evklid",
    category: "Fan va Texnika",
    years: "Mil. avv. 325 - Mil. avv. 265",
    country: "Qadimgi Gretsiya (Aleksandriya)",
    short_desc: "Geometriya fanining asoschisi, 'Ibtido' asari muallifi.",
    bio: "Evklidning 'Ibtido' (Elements) kitobi matematika va geometriya tarixidagi eng muvaffaqiyatli darslik hisoblanadi. U geometriya aksiomalarini tizimlashtirib, mantiqiy isbotlar zanjirini yaratdi. Bu kitob 2000 yildan ortiq vaqt davomida matematikaning asosi bo'lib keldi.",
    quote: "Geometriyaga olib boradigan shohona yo'l yo'q.",
    achievements: [
      "Evklid geometriyasining aksiomaviy asoslarini yaratish",
      "Matematik isbotlash metodologiyasini shakllantirish",
      "Sonlar nazariyasi va Evklid algoritmini (EKUB topish) kashf etish"
    ],
    accent: { from: "#2563eb", to: "#3b82f6" }
  },
  {
    id: 15,
    name: "Muso payg'ambar (Moses)",
    category: "Din",
    years: "Mil. avv. XIV - XIII asr",
    country: "Misr / Falastin",
    short_desc: "Yahudiylik dinining eng muhim payg'ambari va qonun chiqaruvchisi.",
    bio: "Muso payg'ambar Tavrotni (Qonunni) qabul qilgan va yahudiy xalqini Misr asirligidan olib chiqib, Vada qilingan zaminga boshlagan buyuk yetakchidir. U qabul qilgan 'O'nta vasiyat' (Ten Commandments) butun dunyo huquqi va axloqiga ulkan ta'sir qilgan.",
    quote: "Robbim, bag'rimni keng qilgin va ishimni oson qilgin.",
    achievements: [
      "Tavrot ilohiy kitobining yetkazilishi va Yahudiylik dinining shakllanishi",
      "O'nta vasiyat orqali G'arb qonunchiligi va axloqiga poydevor qo'yilishi",
      "Isroil xalqini ozodlikka yetaklash"
    ],
    accent: { from: "#d97706", to: "#fbbf24" }
  },
  {
    id: 16,
    name: "Charlz Darvin",
    category: "Fan va Texnika",
    years: "1809 - 1882",
    country: "Angliya",
    short_desc: "Tabiatshunos olim, evolyutsion nazariya asoschisi.",
    bio: "Charlz Darvin o'zining 'Turlarning kelib chiqishi' asarida barcha tirik organizmlar umumiy ajdodlardan tabiiy tanlanish natijasida evolyutsion tarzda rivojlanganligini ilmiy isbotlab berdi. Bu nazariya biologiya va hayot haqidagi fanlarning tushunilishini tubdan o'zgartirdi.",
    quote: "Eng kuchli yoki eng aqlli turlar omon qolmaydi, balki o'zgarishlarga eng yaxshi moslashadiganlari omon qoladi.",
    achievements: [
      "Tabiiy tanlanish orqali evolyutsion rivojlanish nazariyasi",
      "Biologiya fanini ilmiy va eksperimental tizimga aylantirish",
      "Insoniyatning tabiatdagi o'rni haqidagi dunyoqarashni o'zgartirish"
    ],
    accent: { from: "#059669", to: "#10b981" }
  },
  {
    id: 17,
    name: "Amir Temur",
    category: "Siyosat va Harb",
    years: "1336 - 1405",
    country: "Movarounnahr (O'zbekiston)",
    short_desc: "Buyuk sarkarda va davlat arbobi, Temuriylar saltanati asoschisi.",
    bio: "Sohibqiron Amir Temur dunyo tarixidagi eng yirik va qudratli imperiyalardan birini barpo etgan buyuk sarkardadir. U O'rta Osiyoda ilm-fan, me'morchilik, adabiyot va san'atning yuksak darajada rivojlanishiga (Temuriylar Renessansiga) zamin yaratdi. Uning 'Temur tuzuklari' asari davlat boshqaruvi va harbiy san'atning yuksak namunasidir.",
    quote: "Kuch - adolatdadir.",
    achievements: [
      "Yarim dunyoni qamrab olgan qudratli Temuriylar imperiyasini barpo etish",
      "Temuriylar Renessansining boshlanishi va Samarqandni jahon madaniyati markaziga aylantirish",
      "Oltin O'rda va Usmonli imperiyasini mag'lub etib, Yevrosiyo geosiyosatini o'zgartirish",
      "Davlat boshqaruvi bo'yicha 'Temur tuzuklari' qo'llanmasini yaratish"
    ],
    accent: { from: "#dc2626", to: "#b91c1c" }
  },
  {
    id: 18,
    name: "Qin Shi Huang",
    category: "Siyosat va Harb",
    years: "Mil. avv. 259 - Mil. avv. 210",
    country: "Xitoy",
    short_desc: "Xitoyning birinchi imperatori, mamlakatni birlashtirgan arbob.",
    bio: "Qin Shi Huang bir-biri bilan urushayotgan tarqoq qirolliklarni zabt etib, yagona Xitoy imperiyasini tuzdi. U Buyuk Xitoy devorini qurishni boshladi, yozuv, o'lchov va pul tizimini standartlashtirdi. Terracotta armiyasi uning qabri yaqinida dafn etilgan.",
    quote: "Mening saltanatim o'n ming avlod davom etadi.",
    achievements: [
      "Tarqoq Xitoy davlatlarini ilk bor yagona imperiyaga birlashtirish",
      "Buyuk Xitoy devorining asosiy qismlarini qurish",
      "Yozuv, o'lchov, qonunchilik va pul birligini standartlashtirish"
    ],
    accent: { from: "#7f1d1d", to: "#b91c1c" }
  },
  {
    id: 19,
    name: "Oktavian Avgust",
    category: "Siyosat va Harb",
    years: "Mil. avv. 63 - Mil. 14",
    country: "Rim imperiyasi",
    short_desc: "Rim imperiyasining birinchi va eng buyuk imperatori.",
    bio: "Yuliy Cezarning jiyani va asrandi o'g'li bo'lgan Oktavian fuqarolar urushlariga chek qo'yib, Rim respublikasini imperiyaga aylantirdi. U Pax Romana (Rim tinchligi) davrini boshlab berdi, bu davr davomida Yevropa va O'rta yer dengizi hududlarida iqtisodiyot va madaniyat gullab-yashnadi.",
    quote: "Men Rimni g'ishtdan qurilgan holatda qabul qildim va uni marmar holida qoldirdim.",
    achievements: [
      "Rim imperiyasiga asos solish va boshqaruv tizimini isloh qilish",
      "200 yillik ichki tinchlik va barqarorlik (Pax Romana) davrini boshlash",
      "Rim me'morchiligi, san'ati va adabiyotini yuksak cho'qqiga olib chiqish"
    ],
    accent: { from: "#1e3a8a", to: "#3b82f6" }
  },
  {
    id: 20,
    name: "Nikolay Kopernik",
    category: "Fan va Texnika",
    years: "1473 - 1543",
    country: "Polsha",
    short_desc: "Geliotsentrik koinot modelining asoschisi, astronom.",
    bio: "Kopernik Quyosh tizimining markazida Yer emas, balki Quyosh turishini isbotlagan geliotsentrik tizimni taklif qildi. Bu kashfiyot insoniyatning koinotdagi o'rni haqidagi diniy tushunchalarni o'zgartirdi va zamonaviy astronomiya faniga poydevor qo'ydi.",
    quote: "Koinotning markazida Quyosh taxtda o'tiradi.",
    achievements: [
      "Geliotsentrik nazariyaning matematik va ilmiy asoslanishi",
      "Ilmiy inqilobning (Kopernik burilishi) boshlanishi",
      "Koinot tuzilishi haqidagi geosentrik (Ptolemey) modelni rad etish"
    ],
    accent: { from: "#0284c7", to: "#38bdf8" }
  },
  {
    id: 21,
    name: "Antuan Lavuazye",
    category: "Fan va Texnika",
    years: "1743 - 1794",
    country: "Fransiya",
    short_desc: "Kimyo fanining otasi, massaning saqlanish qonunini isbotlagan olim.",
    bio: "Lavuazye zamonaviy kimyoning asoschisidir. U yonish jarayonida kislorodning rolini kashf qildi, kimyoviy elementlar nomenklaturasini yaratdi va modda massasining saqlanish qonunini isbotladi. Kimyoni sifat tahlilidan miqdoriy tahlilga o'tkazdi.",
    quote: "Tabiatda hech narsa yo'qolmaydi va yangidan yaratilmaydi, hamma narsa faqat shaklini o'zgartiradi.",
    achievements: [
      "Massaning saqlanish qonunini isbotlash",
      "Kislorod va vodorod elementlarini aniqlash va nomlash",
      "Kimyoviy elementlar va birikmalarning birinchi tizimli nomenklaturasi",
      "Flogiston nazariyasini ilmiy asosda rad etish"
    ],
    accent: { from: "#0891b2", to: "#06b6d4" }
  },
  {
    id: 22,
    name: "Konstantin I (Buyuk Konstantin)",
    category: "Siyosat va Harb",
    years: "272 - 337",
    country: "Rim imperiyasi",
    short_desc: "Xristianlikni qonuniylashtirgan va Konstantinopol shahriga asos solgan Rim imperatori.",
    bio: "Konstantin Buyuk Rim imperiyasini qayta birlashtirdi va poytaxtni Rimdan Konstantinopolga (hozirgi Istanbul) ko'chirdi. U Milan edikti (313-yil) orqali xristianlikni ta'qib qilishni tugatib, uni rasmiy din darajasiga ko'tardi. Bu Yevropa tarixini butunlay o'zgartirib yubordi.",
    quote: "Ushbu belgi bilan g'alaba qozonasan.",
    achievements: [
      "Xristianlikning ta'qib qilinishini tugatish va uni davlat diniga aylantirish poydevorini qo'yish",
      "Dunyoning eng buyuk tarixiy shaharlaridan biri bo'lgan Konstantinopolga asos solish",
      "Nikiya birinchi cherkov kengashini chaqirish (xristianlik aqidalarini tizimlashtirish)"
    ],
    accent: { from: "#5b21b6", to: "#7c3aed" }
  },
  {
    id: 23,
    name: "Jeyms Vatt",
    category: "Fan va Texnika",
    years: "1736 - 1819",
    country: "Shotlandiya / Angliya",
    short_desc: "Bug' mashinasini takomillashtirgan ixtirochi, Sanoat inqilobi otasi.",
    bio: "Jeyms Vatt bug' dvigatelini takomillashtirib, uning samaradorligini o'n baravar oshirdi. Bu kashfiyot zavod va fabrikalarni mexanizatsiyalash, parovoz va paroxodlarning yaratilishiga olib keldi va insoniyat tarixidagi eng katta burilishlardan biri - Sanoat inqilobini boshlab berdi.",
    quote: "Mening eng katta maqsadim tabiat kuchlarini inson xizmatiga bo'ysundirish edi.",
    achievements: [
      "Samarali aylanma harakatli bug' mashinasi ixtirosi",
      "Ot kuchi tushunchasini kashf etish va quvvat o'lchov birligining uning sharafiga 'Vatt' deb nomlanishi",
      "Sanoat inqilobining texnik asosi bo'lib xizmat qilish"
    ],
    accent: { from: "#3f3f46", to: "#71717a" }
  },
  {
    id: 24,
    name: "Maykl Faradey",
    category: "Fan va Texnika",
    years: "1791 - 1867",
    country: "Angliya",
    short_desc: "Elektromagnit induksiya qonuni kashfiyotchisi, elektrik muhandislik otasi.",
    bio: "Faradey fizika va kimyo sohalarida inqilob qildi. U elektromagnit induksiya, diamagnetizm va elektroliz qonunlarini kashf etdi. U yaratgan elektromagnit aylanma qurilmalar zamonaviy elektr motorlar va generatorlarning asosi bo'ldi.",
    quote: "Faqat bir narsa aniq: hech narsa imkonsiz emas, ayniqsa ilm-fan olamida.",
    achievements: [
      "Elektromagnit induksiya qonunini kashf etish (dinamo va transformator asosi)",
      "Birinchi elektr motori va generator prototipini yaratish",
      "Elektroliz qonunlarini yaratish va Faraday qafasi ixtirosi"
    ],
    accent: { from: "#0284c7", to: "#0ea5e9" }
  },
  {
    id: 25,
    name: "Jeyms Klerk Maksvell",
    category: "Fan va Texnika",
    years: "1831 - 1879",
    country: "Shotlandiya / Angliya",
    short_desc: "Klassik elektromagnit nazariya yaratuvchisi, fizik.",
    bio: "Maksvell elektr, magnetizm va yorug'likni yagona elektromagnit maydon nazariyasiga (Maksvell tenglamalari) birlashtirdi. U yorug'lik elektromagnit to'lqin ekanligini ko'rsatdi va radio, televideniye hamda radar texnologiyalariga yo'l ochdi. U Eynshteyn va Nyuton bilan teng darajada ko'riladi.",
    quote: "Fizika o'z qonunlarini matematika tili bilan ifodalaydi.",
    achievements: [
      "Elektromagnit maydonning 4 ta fundamental tenglamasini yaratish",
      "Yorug'likning elektromagnit tabiati va radioto'lqinlar mavjudligi bashorati",
      "Gazlarning kinetik nazariyasi (Maksvell-Bolsman taqsimoti)"
    ],
    accent: { from: "#1d4ed8", to: "#2563eb" }
  },
  {
    id: 26,
    name: "Martin Lyuter",
    category: "Din",
    years: "1483 - 1546",
    country: "Germaniya",
    short_desc: "Protestantlik reformatsiyasi yetakchisi, protestantizm asoschisi.",
    bio: "Martin Lyuter katolik cherkovining indulgensiyalar (gunohni sotib olish) sotish amaliyotiga qarshi '95 tezis'ni e'lon qildi. Bu Yevropada katolik cherkovining qudratini sindirib, Protestantlik reformatsiyasini boshladi va yangi nasroniy oqimlarining vujudga kelishiga sabab bo'ldi.",
    quote: "Men shu yerda turibman. Boshqacha yo'l tuta olmayman. Xudo menga yordam bersin.",
    achievements: [
      "Protestantlik reformatsiyasini boshlash va Yevropa xristianligini bo'lish",
      "Bibliyani nemis tiliga tarjima qilib, nemis adabiy tili va savodxonligiga hissa qo'shish",
      "G'arbda diniy erkinlik va shaxsiy vijdon tushunchalarini shakllantirish"
    ],
    accent: { from: "#854d0e", to: "#a16207" }
  },
  {
    id: 27,
    name: "George Washington",
    category: "Siyosat va Harb",
    years: "1732 - 1799",
    country: "AQSh",
    short_desc: "AQShning birinchi prezidenti, mustaqillik urushi bosh qo'mondoni.",
    bio: "Vashington AQSh mustaqillik urushida Kontinental armiyani boshqarib, Buyuk Britaniya ustidan g'alaba qozondi. AQSh Konstitutsiyasini ishlab chiqishda yetakchilik qildi va birinchi prezident bo'lib saylandi. U o'z xohishi bilan hokimiyatdan ketib, demokratik an'anaga asos soldi.",
    quote: "Haqiqiy do'stlik asta-sekin o'sadigan daraxtdir.",
    achievements: [
      "AQSh mustaqilligini qo'lga kiritish va AQSh armiyasini g'alabaga yetaklash",
      "Dunyoning birinchi prezidentlik va konstitutsiyaviy respublikasini barpo etish",
      "Prezidentlik muddatini ikki muddat bilan cheklash an'anasini boshlab berish"
    ],
    accent: { from: "#1e3a8a", to: "#1e40af" }
  },
  {
    id: 28,
    name: "Karl Marks",
    category: "Falsafa",
    years: "1818 - 1883",
    country: "Germaniya",
    short_desc: "Marksizm falsafasi va ilmiy kommunizm asoschisi.",
    bio: "Karl Marks 'Kapital' va 'Kommunistik partiya manifesti' (Engels bilan birga) asarlari orqali kapitalizm tanqidini va sotsialistik inqilob nazariyasini ilgari surdi. Uning g'oyalari XX asrda SSSR, Xitoy va boshqa ko'plab sotsialistik davlatlarning vujudga kelishiga, shuningdek, dunyo ishchilar harakatiga ulkan ta'sir qildi.",
    quote: "Faylasuflar dunyoni faqat turlicha tushuntirdilar, gap uni o'zgartirishda.",
    achievements: [
      "Marksistik falsafa va tarixiy materializm nazariyasini yaratish",
      "Jahon ishchilar huquqlari va sotsialistik harakatlarning shakllanishi",
      "XX asr davlat tuzilmalari va geosiyosatining mafkuraviy asosi bo'lish"
    ],
    accent: { from: "#991b1b", to: "#dc2626" }
  },
  {
    id: 29,
    name: "Aka-uka Raytlar (Orville & Wilbur)",
    category: "Fan va Texnika",
    years: "1867 - 1948 / 1871 - 1912",
    country: "AQSh",
    short_desc: "Dunyodagi birinchi boshqariladigan samolyot ixtirochilari.",
    bio: "Orvill va Uilbur Raytlar 1903-yilda tarixdagi birinchi dvigatelli, boshqariladigan va havoga ko'tarila oladigan samolyot parvozini amalga oshirdilar. Ularning uch o'qli boshqarish tizimi zamonaviy aviatsiyaning asosi bo'lib xizmat qiladi.",
    quote: "Parvoz qilish orzusi bizga ajdodlarimizdan qolgan eng oliy merosdir.",
    achievements: [
      "Tarixdagi birinchi boshqariladigan dvigatelli samolyot parvozi (1903)",
      "Aerodinamik boshqaruv tizimi va parvoz mexanikasi prinsiplari",
      "Aviatsiya sanoati va global transport tizimining boshlanishi"
    ],
    accent: { from: "#0369a1", to: "#0284c7" }
  },
  {
    id: 30,
    name: "Chingizxon",
    category: "Siyosat va Harb",
    years: "1162 - 1227",
    country: "Mongoliya",
    short_desc: "Mo'g'ullar imperiyasi asoschisi, buyuk va shafqatsiz fathchi.",
    bio: "Chingizxon tarqoq ko'chmanchi qabilalarni birlashtirib, dunyo tarixidagi eng yirik hududiy tutash imperiyani barpo etdi. Uning fathlari Osiyo va Yevrosiyo xalqlari demografiyasi, madaniyati va savdo yo'llarini (Ipak yo'lini uning himoyasi ostida qayta tiklash) butunlay o'zgartirib yubordi.",
    quote: "Mening qilgan ishlarim - Xudoning sizlarga yuborgan jazosidir. Agar gunoh qilmaganingizda, Xudo sizga meni yubormas edi.",
    achievements: [
      "Tarixdagi eng yirik tutash hududga ega bo'lgan Mo'g'ullar imperiyasini barpo etish",
      "Yozma qonunlar to'plami ('Yasa') va tezkor pochta-aloqa tizimini yaratish",
      "Sharq va G'arb o'rtasidagi savdo va madaniy aloqalarni (Pax Mongolica) birlashtirish"
    ],
    accent: { from: "#451a03", to: "#78350f" }
  },
  {
    id: 31,
    name: "Adam Smit",
    category: "Falsafa",
    years: "1723 - 1790",
    country: "Shotlandiya / Angliya",
    short_desc: "Zamonaviy iqtisodiyot fani va kapitalizm otasi.",
    bio: "Adam Smit 'Xalqlar boyligi' (The Wealth of Nations) asarida erkin bozor iqtisodiyoti, mehnat taqsimoti va iqtisodiyotdagi 'ko'rinmas qo'l' (invisible hand) tamoyillarini bayon qildi. Uning g'oyalari zamonaviy kapitalistik iqtisodiy tizimning poydevoriga aylandi.",
    quote: "Har bir inson o'z manfaati yo'lida harakat qilsa, jamiyat ham o'z-o'zidan rivojlanadi.",
    achievements: [
      "Zamonaviy iqtisodiyot fanining asosi bo'lgan 'Xalqlar boyligi' kitobi",
      "Laissez-faire (erkin bozor) va talab-taklif qonuniyatlari",
      "Mehnat taqsimoti va iqtisodiy erkinlik nazariyalari"
    ],
    accent: { from: "#047857", to: "#059669" }
  },
  {
    id: 32,
    name: "Uilyam Shekspir",
    category: "Adabiyot va San'at",
    years: "1564 - 1616",
    country: "Angliya",
    short_desc: "Dramaturg va shoir, ingliz tilining eng buyuk yozuvchisi.",
    bio: "Shekspir ingliz tili va jahon dramaturgiyasiga eng katta ta'sir ko'rsatgan ijodkordir. Uning 'Gamlet', 'Romeo va Juletta', 'Qirol Lir', 'Otello' kabi asarlari inson tabiati, hissiyotlari va psixologiyasini eng mukammal tarzda ochib bergan. U ingliz tiliga minglab yangi so'zlarni kiritdi.",
    quote: "Hayot - bu teatr, undagi insonlar esa shunchaki aktyorlardir.",
    achievements: [
      "Jahon dramaturgiyasining eng mashhur pesalarini yozish (38 ta pesa, 154 ta sonet)",
      "Ingliz tili lug'at tarkibini boyitish (1700 dan ortiq yangi so'z va iboralar)",
      "Inson psixologiyasi va adabiy xarakter yaratishda yangi standartlar belgilash"
    ],
    accent: { from: "#6d28d9", to: "#7c3aed" }
  },
  {
    id: 33,
    name: "Alisher Navoiy",
    category: "Adabiyot va San'at",
    years: "1441 - 1501",
    country: "Xuroson (Hirot, O'zbekiston/Afg'oniston)",
    short_desc: "Turkiy adabiyot asoschisi, buyuk shoir, mutafakkir va davlat arbobi.",
    bio: "Nizomiddin Mir Alisher Navoiy turkiy (eski o'zbek) tilini adabiy til darajasiga ko'targan va uning fors tili bilan tenglasha olishini 'Muhokamat ul-lug'atayn' asarida isbotlagan buyuk siymodir. Uning eng mashhur asari besh dostondan iborat 'Xamsa' jahon adabiyoti durdonasidir. Shuningdek, u yirik madaniyat homiysi va vazir bo'lgan.",
    quote: "Oz-oz o'rganib dono bo'lur, qatra-qatra yig'ilib daryo bo'lur.",
    achievements: [
      "Turkiy tilda ilk bor mukammal va ulkan 'Xamsa' (Beshlik) dostonini yozish",
      "O'zbek adabiy tili va turkiy she'riyat maktabini yaratish",
      "Hirotda yuzlab maktablar, shifoxonalar, kutubxonalar va ko'priklar qurdirish",
      "Temuriylar davridagi ilm va san'at ahlining eng katta homiysi bo'lish"
    ],
    accent: { from: "#db2777", to: "#e11d48" }
  },
  {
    id: 34,
    name: "Jon Dalton",
    category: "Fan va Texnika",
    years: "1766 - 1844",
    country: "Angliya",
    short_desc: "Modda tuzilishining atom nazariyasi asoschisi, kimyogar.",
    bio: "Jon Dalton fizika va kimyo fanlariga zamonaviy atom nazariyasini olib kirdi. U har bir kimyoviy element o'ziga xos atomlardan tashkil topganini va kimyoviy jarayonlarda atomlar qayta guruhlanishini isbotladi. Shuningdek, u o'zi chalingan rang ko'rligi — 'daltonizm' kasalligini birinchi bo'lib ta'rifladi.",
    quote: "Agar men boshqalar ko'rmagan narsalarni ko'ra olgan bo'lsam, bu sabr-toqatli mehnatim natijasidir.",
    achievements: [
      "Zamonaviy kimyoviy atom nazariyasini yaratish",
      "Nisbiy atom massalari jadvalini birinchi bo'lib tuzish",
      "Rang ko'rligi (daltonizm) kasalligi kashfiyoti va tavsifi"
    ],
    accent: { from: "#047857", to: "#10b981" }
  },
  {
    id: 35,
    name: "Aleksandr Makedonskiy",
    category: "Siyosat va Harb",
    years: "Mil. avv. 356 - Mil. avv. 323",
    country: "Makedoniya (Gretsiya)",
    short_desc: "Tarixdagi eng buyuk sarkardalardan biri, ellinizm davri asoschisi.",
    bio: "Aleksandr Makedonskiy (Sharqda Iskandar Zulqarnayn deb ham ataladi) Gretsiyadan Hindistongacha bo'lgan ulkan imperiyani zabt etdi. U janglarda biror marta mag'lub bo'lmagan. Uning fathlari natijasida yunon madaniyati va Sharq madaniyati qo'shilib, ellinistik madaniyat va sivilizatsiya davri boshlandi.",
    quote: "Qo'rquv ustidan g'alaba qozongan kishi har qanday to'siqni yenga oladi.",
    achievements: [
      "Fors imperiyasi va Yevrosiyodagi ulkan hududlarni zabt etish",
      "G'arb va Sharq sivilizatsiyalarini birlashtirgan ellinizm davrini boshlash",
      "Aleksandriya (Misr) kabi ko'plab madaniy va ilmiy shaharlarga asos solish"
    ],
    accent: { from: "#9a3412", to: "#ea580c" }
  },
  {
    id: 36,
    name: "Napoleon Bonapart",
    category: "Siyosat va Harb",
    years: "1769 - 1821",
    country: "Fransiya",
    short_desc: "Fransiya imperatori, harbiy daho va qonun islohotchisi.",
    bio: "Napoleon Fransiyadagi inqilobiy tartibsizliklarni tugatib, imperator bo'ldi. U butun Yevropada urushlar olib bordi va harbiy taktikani inqilob qildi. U yaratgan 'Napoleon kodeksi' (Fuqarolik kodeksi) zamonaviy Yevropa va dunyo huquq tizimining poydevoriga aylandi.",
    quote: "G'alaba qozonish uchun jasorat va yana bir bor jasorat kerak.",
    achievements: [
      "Fransiya imperiyasini barpo etish va butun Yevropa qonunchiligini o'zgartirish",
      "G'arb huquq tizimining asosi bo'lgan 'Napoleon Fuqarolik Kodeksi'",
      "Fransuz ta'lim, moliya va ma'muriy tizimlarini isloh qilish"
    ],
    accent: { from: "#1e3a8a", to: "#4338ca" }
  },
  {
    id: 37,
    name: "Nikola Tesla",
    category: "Fan va Texnika",
    years: "1856 - 1943",
    country: "Xorvatiya / AQSh",
    short_desc: "O'zgaruvchan tok (AC) tizimi va elektrotexnika daxosi.",
    bio: "Nikola Tesla o'zgaruvchan tok tizimi, asinxron motor va simsiz aloqa kashfiyotlari bilan ikkinchi sanoat inqilobini boshlab bergan. Uning kashfiyotlari zamonaviy elektrotexnika, energetika va radio texnologiyalarining asosi bo'lib xizmat qiladi.",
    quote: "Agar koinot sirlarini tushunmoqchi bo'lsangiz, energiya, chastota va tebranishlar haqida o'ylang.",
    achievements: [
      "O'zgaruvchan tok (AC) elektr energiyasi tizimini yaratish va ommalashtirish",
      "Tesla transformatori (katushka) va simsiz quvvat uzatish tajribalari",
      "Radioaloqa, masofadan boshqarish va neon yoritish sohasidagi patentlar"
    ],
    accent: { from: "#0d9488", to: "#14b8a6" }
  },
  {
    id: 38,
    name: "Antoni van Levenguk",
    category: "Fan va Texnika",
    years: "1632 - 1723",
    country: "Niderlandiya",
    short_desc: "Mikroskop yaratuvchisi, mikroskopik dunyoni kashf etgan birinchi olim.",
    bio: "Levenguk o'zi yaratgan o'ta aniq linzali mikroskoplar yordamida birinchi marta bakteriyalar, bir hujayrali organizmlar, qizil qon tanachalari va spermatozoidlarni kuzatgan. U biologiyaga mikroskopik dunyo va mikrobiologiya tushunchasini olib kirdi.",
    quote: "Men hech qachon shon-shuhrat ortidan quvmadim, shunchaki haqiqatni bilishga qiziqdim.",
    achievements: [
      "Yuqori quvvatli bir linzali mikroskoplarni yasash",
      "Bakteriyalar va mikroorganizmlarni kashf etish va tasvirlash (1676)",
      "Mikroskopiya va gistologiya fanlariga asos solish"
    ],
    accent: { from: "#15803d", to: "#22c55e" }
  },
  {
    id: 39,
    name: "Tomas Edison",
    category: "Fan va Texnika",
    years: "1847 - 1931",
    country: "AQSh",
    short_desc: "Tarixdagi eng sermahsul ixtirochi va tadbirkor.",
    bio: "Tomas Edison 1000 dan ortiq patentga ega bo'lgan buyuk ixtirochidir. U uzoq muddat yonadigan cho'g'lanma elektr chirog'i, fonograf (tovush yozish qurilmasi) va kinetoskopni (kino kamerasi) ixtiro qilgan. U dunyodagi birinchi sanoat tadqiqot laboratoriyasini tashkil etgan.",
    quote: "Daho - bu bir foiz ilhom va to'qson to'qqiz foiz ter to'kishdir.",
    achievements: [
      "Tijoratbop va uzoq yonadigan cho'g'lanma chiroq ixtirosi",
      "Fonograf (tovushni yozib oluvchi va qayta eshittiruvchi qurilma)",
      "Birinchi ommaviy elektr tarqatish tizimi va kinokamera yaratish"
    ],
    accent: { from: "#d97706", to: "#eab308" }
  },
  {
    id: 40,
    name: "Guglielmo Markoni",
    category: "Fan va Texnika",
    years: "1874 - 1937",
    country: "Italiya",
    short_desc: "Simsiz telegraf va radioaloqa ixtirochisi, tadbirkor.",
    bio: "Markoni radioto'lqinlar orqali simsiz ma'lumot uzatish tizimini muvaffaqiyatli sinovdan o'tkazdi va uni tijoratlashtirdi. 1901-yilda birinchi marta transatlantik radiosignal uzatishga erishdi. U 1909-yilda Nobel mukofotini oldi.",
    quote: "Kashfiyotlar odatda tasodif va qat'iyat birlashganda ro'y beradi.",
    achievements: [
      "Simsiz telegraf tizimining ixtirosi va patenti",
      "Birinchi transatlantik radioaloqa tizimini yo'lga qo'yish",
      "Radio aloqa texnologiyasi orqali dengizda qutqaruv ishlarini inqilob qilish"
    ],
    accent: { from: "#4338ca", to: "#4f46e5" }
  },
  {
    id: 41,
    name: "Adolf Gitler",
    category: "Siyosat va Harb",
    years: "1889 - 1945",
    country: "Avstriya / Germaniya",
    short_desc: "Natsistlar Germaniyasi diktatori, Ikkinchi jahon urushi tashkilotchisi.",
    bio: "Gitler o'zining irqchi va militaristik mafkurasi bilan Ikkinchi jahon urushini boshladi, bu urush 50 milliondan ortiq insonning halok bo'lishiga olib keldi. Uning hukmronligi davrida millionlab yahudiylar va boshqa millatlar Xolokost genotsidi natijasida vahshiylarcha o'ldirilgan. U salbiy ma'noda dunyo tarixini butunlay o'zgartirgan shaxsdir.",
    quote: "Agar urushda g'olib bo'lsang, tushuntirishing shart emas. Agar yutqazsang, tushuntirish uchun u yerda bo'lmasliging kerak.",
    achievements: [
      "Natsizm rejimining o'rnatilishi va totalitar davlat qurilishi (Salbiy)",
      "Ikkinchi jahon urushining boshlanishi va Yevropaning vayron etilishi",
      "Xolokost genotsidi orqali insoniyatga qarshi eng katta jinoyatlardan birini amalga oshirish"
    ],
    accent: { from: "#1c1917", to: "#44403c" }
  },
  {
    id: 42,
    name: "Platon",
    category: "Falsafa",
    years: "Mil. avv. 427 - Mil. avv. 347",
    country: "Qadimgi Gretsiya",
    short_desc: "G'arb falsafasi asoschisi, Afina akademiyasi tashkilotchisi.",
    bio: "Sokratning shogirdi va Aristotelning ustozi bo'lgan Platon dunyoning g'oyaviy (idealistik) nazariyasini ('G'oyalar dunyosi') yaratdi. Uning 'Respublika' asari davlat boshqaruvi va adolat haqidagi eng mashhur falsafiy asardir. U G'arbdagi birinchi oliy o'quv yurti — Akademiyaga asos solgan.",
    quote: "Yozilgan so'zlar faqat eslatish uchundir, haqiqiy bilim esa faqat suhbatda tug'iladi.",
    achievements: [
      "Platonizm va idealistik falsafa maktabining yaratilishi",
      "Afina Akademiyasiga asos solish (G'arb oliy ta'limining poydevori)",
      "'Respublika', 'Sokrat himoyasi' kabi mashhur dialoglarni yozish"
    ],
    accent: { from: "#b91c1c", to: "#dc2626" }
  },
  {
    id: 43,
    name: "Vilgelm Rentgen",
    category: "Fan va Texnika",
    years: "1845 - 1923",
    country: "Germaniya",
    short_desc: "Rentgen (X-ray) nurlarini kashf etgan fizik olim.",
    bio: "Rentgen 1895-yilda to'lqin uzunligi juda qisqa bo'lgan va jism hamda to'qimalardan o'ta oladigan elektromagnit nurlanishni (Rentgen nurlari) kashf qildi. Bu kashfiyot tibbiyot diagnostikasida inqilob qildi. U fizika bo'yicha eng birinchi Nobel mukofotini olgan (1901).",
    quote: "Men o'ylash uchun emas, tadqiq qilish uchun kelganman.",
    achievements: [
      "Rentgen (X-ray) nurlarining kashf etilishi",
      "Tibbiy vizualizatsiya va tibbiy rentgenologiya fanining tug'ilishi",
      "Tarixdagi birinchi Nobel fizika mukofoti sovrindori bo'lish"
    ],
    accent: { from: "#0f766e", to: "#0d9488" }
  },
  {
    id: 44,
    name: "Aleksandr Fleming",
    category: "Fan va Texnika",
    years: "1881 - 1955",
    country: "Shotlandiya / Angliya",
    short_desc: "Penitsillin (birinchi samarali antibiotik) kashfiyotchisi.",
    bio: "Fleming 1928-yilda tasodifan 'Penicillium notatum' mog'or zamburug'ining bakteriyalarni o'ldirish xususiyatini aniqladi. Bu kashfiyot antibiotiklar davrini boshlab berdi va infeksion kasalliklar (o'pka yallig'lanishi, gangrena va vabo) tufayli o'lim ko'rsatkichini keskin kamaytirdi. Nobel mukofoti sohibi.",
    quote: "Tabiat penitsillinni yaratdi, men esa shunchaki uni topdim.",
    achievements: [
      "Penitsillin antibiotigining kashf etilishi",
      "Tibbiyotda antibiotik terapiyasining boshlanishi",
      "Yuz millionlab insonlarni bakterial infeksiyalardan qutqarish"
    ],
    accent: { from: "#059669", to: "#10b981" }
  },
  {
    id: 45,
    name: "Simon Bolivar",
    category: "Siyosat va Harb",
    years: "1783 - 1830",
    country: "Venesuela / Janubiy Amerika",
    short_desc: "Janubiy Amerikaning ispan mustamlakasidan ozod etgan buyuk yetakchisi.",
    bio: "Bolivar 'El Libertador' (Ozodlik beruvchi) nomi bilan tanilgan bo'lib, Venesuela, Kolumbiya, Ekvador, Peru va Boliviyani (bu davlat uning sharafiga nomlangan) Ispaniya imperiyasidan ozod qildi. U Lotin Amerikasini yagona federatsiya (Buyuk Kolumbiya) ostida birlashtirishga harakat qildi.",
    quote: "Qullikda yashagandan ko'ra, ozodlik uchun kurashib o'lgan afzal.",
    achievements: [
      "Janubiy Amerikaning beshta davlatini Ispaniya imperiyasidan ozod qilish",
      "Buyuk Kolumbiya respublikasini tashkil etish va uning prezidenti bo'lish",
      "Lotin Amerikasining eng buyuk milliy qahramoniga aylanish"
    ],
    accent: { from: "#b45309", to: "#d97706" }
  },
  {
    id: 46,
    name: "Oliver Kromvel",
    category: "Siyosat va Harb",
    years: "1599 - 1658",
    country: "Angliya",
    short_desc: "Angliya inqilobi yetakchisi, lord-protektor.",
    bio: "Kromvel Angliya fuqarolar urushida parlament armiyasini boshqarib, qirol Karl I ni qatl qildirdi va Angliyani qisqa muddat respublika (Hamdo'stlik) deb e'lon qilib, uni 'Lord-protektor' sifatida boshqardi. U Angliyani kuchli dengiz va harbiy davlatga aylantirdi.",
    quote: "Rasmda mening barcha nuqsonlarim va ajinlarimni ko'rsating, aks holda men sizga pul to'lamayman.",
    achievements: [
      "Angliyada mutloq monarxiya rejimini ag'darish",
      "Yangi namunadagi parlament armiyasini tuzish va g'alaba qozonish",
      "Angliyaning xalqaro miqyosdagi harbiy-dengiz nufuzini oshirish"
    ],
    accent: { from: "#334155", to: "#475569" }
  },
  {
    id: 47,
    name: "Jon Lokk",
    category: "Falsafa",
    years: "1632 - 1704",
    country: "Angliya",
    short_desc: "Liberalizm asoschisi, empirik faylasuf.",
    bio: "Jon Lokk inson tabiati, davlat boshqaruvi va inson huquqlari haqida yozgan. U inson ongi tug'ilganda bo'sh taxta ('Tabula rasa') bo'lishini, bilim tajriba orqali olinishini ilgari surdi. Uning 'hayot, erkinlik va mulkka ega bo'lish' tabiiy huquqlari AQSh mustaqillik deklaratsiyasining asosi bo'ldi.",
    quote: "Yangi g'oyalar har doim shubha bilan kutib olinadi va odatda boshqa sababsiz rad etiladi, chunki ular hali keng tarqalmagan.",
    achievements: [
      "Liberalizm siyosiy falsafasining asosini yaratish",
      "Hokimiyatlarning bo'linishi (qonun chiqaruvchi va ijro etuvchi) tamoyili",
      "Empirizm falsafiy oqimi va inson huquqlari konsepsiyasi"
    ],
    accent: { from: "#a21caf", to: "#c084fc" }
  },
  {
    id: 48,
    name: "Lyudvig van Betxoven",
    category: "Adabiyot va San'at",
    years: "1770 - 1827",
    country: "Germaniya / Avstriya",
    short_desc: "Klassitsizm va romantizm davri oralig'idagi eng buyuk kompozitor.",
    bio: "Betxoven jahon musiqa tarixidagi eng nufuzli kompozitorlardan biridir. U umrining oxirida butunlay kar bo'lib qolganiga qaramay, o'zining eng buyuk asarlarini, jumladan, To'qqizinchi simfoniyani (Yevropa Ittifoqi madhiyasi - 'Quvonch odasi'ni o'z ichiga olgan) yozgan.",
    quote: "Musiqa - har qanday donolik va falsafadan ko'ra yuksakroq vahiydir.",
    achievements: [
      "9 ta monumental simfoniya, 32 ta fortepiano sonatasi va boshqa ko'plab asarlar",
      "Klassik musiqani romantizm davriga olib o'tish",
      "Eshitish qobiliyatini yo'qotgan holda ham daho asarlarni yaratishda davom etish"
    ],
    accent: { from: "#4c1d95", to: "#6d28d9" }
  },
  {
    id: 49,
    name: "Verner Geyzenberg",
    category: "Fan va Texnika",
    years: "1901 - 1976",
    country: "Germaniya",
    short_desc: "Kvant mexanikasi asoschilaridan biri, noaniqlik prinsipi muallifi.",
    bio: "Geyzenberg kvant mexanikasini yaratishga qo'shgan hissasi uchun 1932-yilda Nobel mukofotiga sazovor bo'lgan. Uning 'Noaniqlik prinsipi' (Uncertainty Principle) mikrodunyoda zarrachaning koordinatasi va impulsini bir vaqtda aniq o'lchash imkonsizligini ko'rsatib, klassik fizikani inqilob qildi.",
    quote: "Biz kuzatadigan narsa tabiatning o'zi emas, balki tabiatning bizning savollarimizga bergan javobidir.",
    achievements: [
      "Kvant mexanikasining matritsaviy shaklini yaratish",
      "Geyzenberg noaniqlik prinsipining kashf etilishi (1927)",
      "Yadro fizikasi va elementar zarrachalar nazariyasiga qo'shgan hissasi"
    ],
    accent: { from: "#1d4ed8", to: "#3b82f6" }
  },
  {
    id: 50,
    name: "Lui Dager",
    category: "Fan va Texnika",
    years: "1787 - 1851",
    country: "Fransiya",
    short_desc: "Fotografiya ixtirochisi, dagerotipiya tizimi yaratuvchisi.",
    bio: "Lui Dager tarixdagi birinchi amaliy fotografik jarayon - dagerotipiyani ixtiro qildi. U mis plastinka ustiga kumush xlorid yordamida tasvirni muhrlash orqali fotografiya sanoatiga asos soldi. Bu ixtiro vizual axborot tarqalishi va tarixni hujjatlashtirishda yangi davr ochdi.",
    quote: "Men tasvirni quyosh nuri yordamida abadiy muhrlash usulini topdim.",
    achievements: [
      "Dagerotipiya - birinchi ommaviy va amaliy fotografiya usuli ixtirosi (1839)",
      "Tasviriy san'at va jurnalistikada vizual inqilobni boshlash",
      "Fotografiya sanoatiga poydevor qo'yish"
    ],
    accent: { from: "#475569", to: "#64748b" }
  },
  {
    id: 51,
    name: "Rene Dekart",
    category: "Falsafa",
    years: "1596 - 1650",
    country: "Fransiya",
    short_desc: "Zamonaviy ratsionalizm falsafasi va analitik geometriya asoschisi.",
    bio: "Rene Dekart zamonaviy falsafaning otasi hisoblanadi. U 'Fikrlayapman, demak mavjudman' (Cogito, ergo sum) g'oyasi orqali shubhani haqiqatga erishish vositasi deb bildi. Matematikada koordinata tizimini (Dekart koordinatalari) ixtiro qildi, bu algebra va geometriyani birlashtirdi.",
    quote: "Fikrlayapman, demak men mavjudman.",
    achievements: [
      "Metodologik shubha va ratsionalistik falsafani tizimlashtirish",
      "Dekart koordinatalar tizimi va analitik geometriya ixtirosi",
      "Falsafadagi ong va tana dualizmi muammosini shakllantirish"
    ],
    accent: { from: "#be185d", to: "#db2777" }
  },
  {
    id: 52,
    name: "Mikelanjelo Buonarroti",
    category: "Adabiyot va San'at",
    years: "1475 - 1564",
    country: "Florensiya (Italiya)",
    short_desc: "Uyg'onish davrining buyuk haykaltaroshi, rassomi va me'mori.",
    bio: "Mikelanjelo intellektual va badiiy daho sifatida Italiya Renessansining yuksak cho'qqisini ifodalaydi. Uning 'Dovud' (David) va 'Pyeta' haykallari, shuningdek, Rimdagi Sikstin kapellasi shiftiga chizgan freskalari jahon tasviriy san'atining eng buyuk asarlari hisoblanadi.",
    quote: "Men haykalni mramor ichida ko'raman va uning atrofidagi ortiqcha qismlarni yo'qotib, uni ozod qilaman.",
    achievements: [
      "'Dovud' va 'Pyeta' kabi jahon haykaltaroshligi durdonalari",
      "Sikstin kapellasi shiftidagi ulkan freskalar tasviri ('Odam alayhissalomning yaratilishi')",
      "Rimdagi Avliyo Pyotr sobori gumbazi me'morchiligi"
    ],
    accent: { from: "#6b21a8", to: "#8b5cf6" }
  },
  {
    id: 53,
    name: "Rim papasi Urban II",
    category: "Siyosat va Harb",
    years: "1042 - 1099",
    country: "Fransiya / Rim",
    short_desc: "Birinchi salib yurishini boshlagan Rim papasi.",
    bio: "Urban II 1095-yilda Klermon yig'ilishida xristianlarni Falastinni musulmonlardan tortib olishga va muqaddas urushga chaqirdi. Uning bu da'vati 200 yildan ortiq davom etgan va Yevropa hamda Yaqin Sharq tarixini butunlay o'zgartirgan shafqatsiz Salib yurishlarini boshlab berdi.",
    quote: "Xudo shuni xohlaydi!",
    achievements: [
      "Birinchi salib yurishining e'lon qilinishi va tashkil etilishi (1095)",
      "Yevropa ritsarlarini yagona diniy g'oya ostida birlashtirish",
      "Musulmon va xristian dunyolari o'rtasidagi asrlar davom etgan to'qnashuvlar poydevorini qo'yish"
    ],
    accent: { from: "#7f1d1d", to: "#991b1b" }
  },
  {
    id: 54,
    name: "Umar ibn al-Xattob",
    category: "Siyosat va Harb",
    years: "584 - 644",
    country: "Arabiston (Makka/Madina)",
    short_desc: "Ikkinchi odil xalifa, Islom davlatining eng buyuk ma'muriy islohotchisi.",
    bio: "Umar ibn al-Xattob adolati tufayli 'Al-Foruq' (Haqni nohaqdan ajratuvchi) deb nom olgan. Uning davrida Islom xalifaligi hududi nihoyatda kengayib, Vizantiya va Sosoniylar imperiyalari mag'lub etildi. U mukammal davlat boshqaruvi, sud, soliq va moliya (Baytul-mol) tizimlarini barpo etgan.",
    quote: "Agar Furot bo'yida bir qo'y adashib o'lsa, buning uchun Umar javobgar bo'lishidan qo'rqaman.",
    achievements: [
      "Islom xalifaligini yirik imperiyaga aylantirish (Suriya, Misr, Iroq va Eron fathi)",
      "Hijriy taqvimni (yil hisobini) joriy etish",
      "Sud tizimi, devonlar, soliq boshqarmasi va muntazam armiyani tashkil etish",
      "Adolat mezonlari bo'yicha tarixda eng mashhur hukmdorlardan biriga aylanish"
    ],
    accent: { from: "#065f46", to: "#047857" }
  },
  {
    id: 55,
    name: "Buyuk Ashoka",
    category: "Siyosat va Harb",
    years: "Mil. avv. 304 - Mil. avv. 232",
    country: "Hindiston (Maurya imperiyasi)",
    short_desc: "Hindistonni birlashtirgan va Buddaviylikni yoygan imperator.",
    bio: "Ashoka shafqatsiz fath urushlaridan so'ng, Kalinga jangidagi qirg'inlardan dahshatga tushib, zo'ravonlikdan voz kechdi va Buddaviylikni qabul qildi. U buddizm prinsiplariga asoslangan insonparvar qonunlarni tosh ustunlarga yozdirdi va bu dinning butun Osiyo bo'ylab yoyilishiga eng katta hissa qo'shdi.",
    quote: "Barcha insonlar mening farzandlarimdir.",
    achievements: [
      "Maurya imperiyasini kengaytirish va deyarli butun Hindistonni birlashtirish",
      "Buddaviylikni davlat mafkurasiga aylantirish va xalqaro miqyosda yoyish",
      "Kasalxonalar qurish, hayvonlarni himoya qilish va bag'rikenglik qonunlarini qabul qilish"
    ],
    accent: { from: "#9a3412", to: "#c2410c" }
  },
  {
    id: 56,
    name: "Avgustin Avreliy (Saint Augustine)",
    category: "Din",
    years: "354 - 430",
    country: "Shimoliy Afrika (Rim imperiyasi)",
    short_desc: "Xristian falsafasi va ilohiyotining eng yirik namoyandasi.",
    bio: "Avreliy Avgustin 'Tavba' (Confessions) va 'Xudo shahri haqida' (De civitate Dei) asarlari orqali xristian ilohiyoti va o'rta asrlar falsafiy dunyoqarashini shakllantirdi. Uning g'oyalari katolik cherkovi doktrinasining asosi hisoblanadi.",
    quote: "Agar tushunmoqchi bo'lsang, birinchi navbatda ishongin.",
    achievements: [
      "O'rta asrlar xristian falsafasining asoslarini yaratish",
      "Asriy gunoh va ilohiy inoyat haqidagi ta'limotlarni tizimlashtirish",
      "Cherkov va davlat munosabatlarining falsafiy modelini ishlab chiqish"
    ],
    accent: { from: "#78350f", to: "#92400e" }
  },
  {
    id: 57,
    name: "Uilyam Garvey",
    category: "Fan va Texnika",
    years: "1578 - 1657",
    country: "Angliya",
    short_desc: "Qon aylanish tizimini birinchi bo'lib to'liq kashf etgan shifokor.",
    bio: "Uilyam Garvey yurakning nasos kabi ishlashini va qonning tomirlar orqali butun tana bo'ylab yopiq doira bo'ylab aylanishini ilmiy isbotlab berdi. Bu kashfiyot qadimgi Galen nazariyalarini rad etdi va zamonaviy fiziologiya hamda kardiologiya fanlariga asos soldi.",
    quote: "Hamma narsa tuxumdan boshlanadi.",
    achievements: [
      "Katta va kichik qon aylanish doiralarining to'liq mexanizmini kashf etish (1628)",
      "Fiziologiya fanining eksperimental asoslarini yaratish",
      "Yurak va tomirlar funksiyasini to'g'ri tushuntirib berish"
    ],
    accent: { from: "#991b1b", to: "#c2410c" }
  },
  {
    id: 58,
    name: "Ernest Rezerford",
    category: "Fan va Texnika",
    years: "1871 - 1937",
    country: "Yangi Zelandiya / Angliya",
    short_desc: "Yadro fizikasi otasi, atomning planetar modelini yaratgan olim.",
    bio: "Rezerford elementar zarrachalarning tarqalish tajribalari orqali atom markazida musbat zaryadlangan kichik yadro borligini va elektronlar uning atrofida aylanishini kashf qildi. U alfa va beta nurlanishni aniqladi va elementlarning sun'iy transmutatsiyasini amalga oshirdi. Nobel mukofoti sohibi.",
    quote: "Fizikadan boshqa barcha fanlar - bu shunchaki pochta markalarini yig'ishdir.",
    achievements: [
      "Atomning planetar (yadro) modelini kashf etish (1911)",
      "Radioaktiv yarim yemirilish qonunini va alfa/beta zarrachalarni kashf etish",
      "Elementlarning sun'iy yemirilishini (yadro reaksiyasini) birinchi bo'lib amalga oshirish"
    ],
    accent: { from: "#1e3a8a", to: "#0284c7" }
  },
  {
    id: 59,
    name: "Jan Kalvin",
    category: "Din",
    years: "1509 - 1564",
    country: "Fransiya / Shveysariya",
    short_desc: "Kalvinizm oqimi asoschisi, protestant islohotchisi.",
    bio: "Kalvin Protestantlik reformatsiyasining eng muhim namoyandalaridan biridir. Uning Jenevada yaratgan diniy va siyosiy tizimi hamda taqdir azaliy ekanligi ('Predestination') haqidagi ta'limoti Shveysariya, Niderlandiya, Shotlandiya va AQSh (puritanlar) madaniyati va iqtisodiy rivojlanishiga (kapitalizm ruhiyatiga) kuchli ta'sir qildi.",
    quote: "Insonning qalbi - butun dunyodan ham kengroqdir.",
    achievements: [
      "Protestantizmning eng yirik tizimlaridan biri - Kalvinizmga asos solish",
      "Jenevani protestantizmning intellektual va diniy markaziga aylantirish",
      "Taqdirning azaliyligi haqidagi diniy doktrinani ishlab chiqish"
    ],
    accent: { from: "#854d0e", to: "#5f370e" }
  },
  {
    id: 60,
    name: "Gregor Mendel",
    category: "Fan va Texnika",
    years: "1822 - 1884",
    country: "Avstriya (Hozirgi Chexiya)",
    short_desc: "Genetika fanining asoschisi, irsiyat qonuniyatlarini kashf etgan olim.",
    bio: "Gregor Mendel monastir bog'ida no'xat o'simliklari ustida o'tkazgan tajribalari orqali belgilarning avloddan-avlodga o'tish qonuniyatlarini (Mendel qonunlari) kashf qildi. Uning ishlari u hayotligida tan olinmagan bo'lsa-da, XX asr boshida qayta kashf etilib, zamonaviy genetika fanining asosiga aylandi.",
    quote: "Mening vaqtim hali keladi.",
    achievements: [
      "Irsiyatning fundamental qonunlarini kashf etish (Dominantlik va retsessivlik)",
      "Genetika fanining ilmiy poydevorini qo'yish",
      "Tajribalarga matematik-statistik tahlil usullarini kiritish"
    ],
    accent: { from: "#166534", to: "#15803d" }
  },
  {
    id: 61,
    name: "Maks Plank",
    category: "Fan va Texnika",
    years: "1858 - 1947",
    country: "Germaniya",
    short_desc: "Kvant nazariyasi asoschisi, fizik olim.",
    bio: "Maks Plank energiyaning uzluksiz emas, balki alohida porsiyalar - kvantlar shaklida nurlanishini kashf etdi. U fanga fundamental konstanta - Plank doimiysini kiritdi. Bu kashfiyot kvant fizikasining boshlanishi bo'lib, Eynshteyn va keyingi fiziklar uchun yo'l ochdi. 1918-yilgi Nobel mukofoti sohibi.",
    quote: "Fan haqiqatni to'liq tushunishga harakat qiladi, lekin bunga hech qachon erisha olmaydi, chunki inson o'zi o'rganayotgan tabiatning bir qismidir.",
    achievements: [
      "Kvant nazariyasining yaratilishi va mikrodunyo fizikasini asoslash",
      "Plank doimiysining ($h$) kashf etilishi",
      "Nurlanish qonunining yaratilishi"
    ],
    accent: { from: "#1e40af", to: "#1d4ed8" }
  },
  {
    id: 62,
    name: "Jozef Lister",
    category: "Fan va Texnika",
    years: "1827 - 1912",
    country: "Angliya",
    short_desc: "Jarrohlikda antiseptika va sanitariya tizimi asoschisi.",
    bio: "Lister Lui Pasterning mikrob nazariyasidan foydalanib, jarrohlik asboblari va jarohatlarni karbol kislotasi (fenol) bilan tozalash - antiseptika usulini yaratdi. Bu kashfiyot jarrohlikdan keyingi infeksion o'lim holatlarini keskin kamaytirdi va tibbiy operatsiyalarni xavfsiz qildi.",
    quote: "Jarrohning eng katta quroli - uning tozaligi va ehtiyotkorligidir.",
    achievements: [
      "Antiseptik jarrohlik usulini kashf etish va joriy qilish",
      "Karbol kislotasini dezinfeksiyalovchi vosita sifatida qo'llash",
      "Operatsiyadan keyingi gangrena va infeksiyalar tufayli o'limni 90% gacha kamaytirish"
    ],
    accent: { from: "#0d9488", to: "#0f766e" }
  },
  {
    id: 63,
    name: "Nikolaus Otto",
    category: "Fan va Texnika",
    years: "1832 - 1891",
    country: "Germaniya",
    short_desc: "To'rt taktli ichki yonuv dvigateli ixtirochisi.",
    bio: "Nikolaus Otto to'rt taktli gazli ichki yonuv dvigatelini ixtiro qildi. U taklif etgan sikl (Otto sikli) bugungi kundagi deyarli barcha yengil avtomobillar, mototsikllar va yuk mashinalarining harakatlanish asosini tashkil qiladi. Bu kashfiyot transport inqilobiga olib keldi.",
    quote: "Muvaffaqiyat - bu uzoq va sabrli izlanishlarning shirin mevasi.",
    achievements: [
      "To'rt taktli ichki yonuv dvigatelining ixtirosi va patenti (1876)",
      "Avtomobilsozlik sanoati va zamonaviy transport vositalarining vujudga kelishiga zamin yaratish",
      "Sanoat dvigatellarini kichraytirish va quvvatini oshirish"
    ],
    accent: { from: "#374151", to: "#4b5563" }
  },
  {
    id: 64,
    name: "Fransisko Pisarro",
    category: "Siyosat va Harb",
    years: "1478 - 1541",
    country: "Ispaniya",
    short_desc: "Inklar imperiyasini zabt etgan ispan konkistadori.",
    bio: "Pisarro kichik harbiy otryad bilan Janubiy Amerikadagi ulkan va boy Inklar imperiyasini shafqatsizlarcha tor-mor keltirdi va uning hududlarini Ispaniya mustamlakasiga aylantirdi. Bu Lotin Amerikasi madaniyati, tili va demografiyasini butunlay o'zgartirgan voqea bo'ldi.",
    quote: "Men bu yerga oltin uchun kelganman, xuddi boshqalar kabi.",
    achievements: [
      "Inklar imperiyasini zabt etish va Ataxualpa imperatorini asirga olish",
      "Liman shahriga asos solish (hozirgi Peru poytaxti)",
      "Ispaniya imperiyasining Janubiy Amerikadagi hukmronligini o'rnatish (Salbiy/Tarixiy ta'sir)"
    ],
    accent: { from: "#7c2d12", to: "#7f1d1d" }
  },
  {
    id: 65,
    name: "Ernan Kortes",
    category: "Siyosat va Harb",
    years: "1485 - 1547",
    country: "Ispaniya",
    short_desc: "Atsteklar imperiyasini zabt etgan ispan konkistadori.",
    bio: "Kortes hozirgi Meksika hududidagi qudratli Atsteklar imperiyasini zabt etdi va Tenochtitlan shahrini vayron qildi. Uning g'alabasi mahalliy aholining Yevropa kasalliklari va urushlardan qirilishiga olib keldi va Yangi Ispaniya (Meksika) mustamlakasiga asos soldi.",
    quote: "Biz shunday kasallikka chalinganmizki, uni faqat oltin davolay oladi.",
    achievements: [
      "Atsteklar imperiyasini tor-mor etish va Meksikani Ispaniyaga bo'ysundirish",
      "Mahalliy qabilalar bilan ittifoq tuzib, harbiy strategiya qo'llash",
      "Yevropa va Amerika qit'alari o'rtasidagi global aloqalar va almashinuvlarni boshlash"
    ],
    accent: { from: "#7c2d12", to: "#991b1b" }
  },
  {
    id: 66,
    name: "Tomas Jefferson",
    category: "Siyosat va Harb",
    years: "1743 - 1826",
    country: "AQSh",
    short_desc: "AQSh mustaqillik deklaratsiyasi muallifi, uchinchi prezident.",
    bio: "Jefferson demokratik prinsiplar, inson huquqlari va diniy erkinlik tarafdori bo'lgan buyuk mutafakkir va siyosatchidir. U 1776-yilda AQSh Mustaqillik deklaratsiyasini yozdi. Prezidentligi davrida Luiziana hududini sotib olib, AQSh hududini ikki barobar kengaytirdi.",
    quote: "Biz barcha insonlar teng yaratilganiga va ularga Yaratuvchi tomonidan daxlsiz huquqlar berilganiga ishonamiz.",
    achievements: [
      "AQSh Mustaqillik Deklaratsiyasini yozish va e'lon qilish",
      "Luizianani sotib olish (AQSh hududini kengaytirish)",
      "Diniy erkinlik to'g'risidagi qonun va Virjiniya universitetiga asos solish"
    ],
    accent: { from: "#1e3a8a", to: "#1d4ed8" }
  },
  {
    id: 67,
    name: "Qirolicha Izabella I",
    category: "Siyosat va Harb",
    years: "1451 - 1504",
    country: "Kastiliya (Ispaniya)",
    short_desc: "Ispaniyani birlashtirgan va Kolumb sayohatini moliyalashtirgan qirolicha.",
    bio: "Izabella Aragonlik Ferdinand bilan turmush qurib, Kastiliya va Aragon qirolliklarini birlashtirdi va yagona Ispaniya davlatiga asos soldi. U Rekonkistani yakunlab, Granada amirligini tugatdi. Xristofor Kolumbning Amerika qit'asini kashf etish sayohatini moliyalashtirib, dunyo tarixini tubdan o'zgartirdi.",
    quote: "Men uchun eng buyuk narsa - dinimni va qirolligimni himoya qilishdir.",
    achievements: [
      "Ispaniya qirolligini birlashtirish va Rekonkistani muvaffaqiyatli tugatish",
      "Xristofor Kolumbning tarixiy ekspeditsiyasini moliyalashtirish",
      "Ispaniyaning global mustamlaka imperiyasiga aylanish poydevorini qo'yish"
    ],
    accent: { from: "#7f1d1d", to: "#b91c1c" }
  },
  {
    id: 68,
    name: "Iosif Stalin",
    category: "Siyosat va Harb",
    years: "1878 - 1953",
    country: "Gruziya / SSSR",
    short_desc: "Sovet Ittifoqi diktatori, Ikkinchi jahon urushidagi sovet yetakchisi.",
    bio: "Stalin Lenin vafotidan keyin SSSRni mutloq hokimiyat bilan boshqardi. U qishloq xo'jaligini kollektivlashtirdi va tezkor sanoatlashtirishni amalga oshirdi. Ikkinchi jahon urushida ittifoqchilar g'alabasida katta rol o'ynadi. Uning davrida millionlab insonlar qatag'on qilingan (Gulag), o'lim lagerlariga yuborilgan va qatag'on qurboni bo'lgan.",
    quote: "G'oyalar qurollardan ham kuchliroqdir. Biz dushmanlarimizga qurol saqlashga ruxsat bermaymiz, nega g'oyalarga ega bo'lishlariga yo'l qo'yishimiz kerak?",
    achievements: [
      "SSSRni yadroviy va sanoat qudratiga ega bo'lgan o'ta yirik superdavlatga aylantirish",
      "Ikkinchi jahon urushida fashizm ustidan qozonilgan g'alabadagi yetakchilik",
      "Totalitar rejim va millionlab insonlarni qatag'on qilish (Salbiy)"
    ],
    accent: { from: "#7f1d1d", to: "#451a03" }
  },
  {
    id: 69,
    name: "Yuliy Cezar",
    category: "Siyosat va Harb",
    years: "Mil. avv. 100 - Mil. avv. 44",
    country: "Rim respublikasi",
    short_desc: "Rimlik diktator, buyuk sarkarda va siyosatchi.",
    bio: "Gaius Julius Caesar Galliyani zabt etib, Rim hududlarini kengaytirdi va Rubikon daryosidan o'tib, fuqarolar urushida g'alaba qozondi. U o'zini umrbod diktator deb e'lon qildi, bu Rim Respublikasining tugashi va Imperiyaga aylanishiga zamin yaratdi. U senatorlar fitnasi natijasida o'ldirilgan.",
    quote: "Keldim, ko'rdim, g'alaba qozondim (Veni, vidi, vici).",
    achievements: [
      "Galliyani zabt etish va Rim imperiyasi chegaralarini kengaytirish",
      "Yuliy taqvimini (Julian calendar) joriy etish (365 kunlik tizim)",
      "Rim respublikasidan Rim imperiyasiga o'tish jarayonini boshlab berish"
    ],
    accent: { from: "#991b1b", to: "#7f1d1d" }
  },
  {
    id: 70,
    name: "Buyuk Karl (Charlemagne)",
    category: "Siyosat va Harb",
    years: "747 - 814",
    country: "Franklar qirolligi (G'arbiy Yevropa)",
    short_desc: "Franklar qiroli, G'arbiy Yevropani birlashtirgan imperator.",
    bio: "Karl G'arbiy va Markaziy Yevropani birlashtirib, Karolinglar imperiyasiga asos soldi. Rim papasi uni 'Muqaddas Rim imperatori' deb e'lon qildi. Uning hukmronligi davrida Yevropada madaniy va ta'limiy tiklanish (Karolinglar uyg'onishi) boshlandi. U Fransiya va Germaniya davlatchiligining otasi hisoblanadi.",
    quote: "Boshqa tilga ega bo'lish - ikkinchi ruhga ega bo'lish demakdir.",
    achievements: [
      "G'arbiy Yevropani ilk bor Rim inqirozidan keyin yagona davlat ostida birlashtirish",
      "Muqaddas Rim imperiyasi poydevorini qo'yish",
      "Yevropada maktablar ochish va madaniy renessansni boshlash"
    ],
    accent: { from: "#1e3a8a", to: "#4f46e5" }
  },
  {
    id: 71,
    name: "Eduard Jenner",
    category: "Fan va Texnika",
    years: "1749 - 1823",
    country: "Angliya",
    short_desc: "Chechak kasalligiga qarshi birinchi vaksina yaratuvchisi.",
    bio: "Jenner chechak kasalligini oldini olish uchun sigir chechagidan foydalanib birinchi vaksinani yaratdi (vaksinatsiya atamasi lotincha 'vacca' - sigir so'zidan olingan). Bu kashfiyot immunologiya faniga asos soldi va insoniyat tarixidagi eng xavfli kasallik - chechakning butunlay yo'q qilinishiga olib keldi.",
    quote: "Insoniyatga ko'rsatilgan eng katta xizmat - uning sog'lig'ini saqlashdir.",
    achievements: [
      "Dunyodagi birinchi chechak vaksinasining kashf etilishi (1796)",
      "Immunologiya fanining tug'ilishi",
      "Tarixda millionlab insonlarni o'ldirgan chechak epidemiyasini tugatish"
    ],
    accent: { from: "#059669", to: "#10b981" }
  },
  {
    id: 72,
    name: "Vilgelm I Bosqinchi (William the Conqueror)",
    category: "Siyosat va Harb",
    years: "1028 - 1087",
    country: "Normandiya / Angliya",
    short_desc: "Angliyani bosib olgan normandiyalik gertsog, qirol.",
    bio: "Normandiya gertsogi bo'lgan Vilgelm 1066-yilda Angliyaga bostirib kirib, Gastings jangida g'alaba qozondi va ingliz taxtini egalladi. U Angliyadagi anglo-sakson sulolasi hukmronligiga chek qo'ydi, fransuz-normand madaniyati va feodal tizimini olib kirdi, ingliz tilini tubdan o'zgartirdi.",
    quote: "Kuchli bo'l, zero faqat kuchlilar taqdirini o'zlari belgilaydi.",
    achievements: [
      "Normandlar tomonidan Angliyaning bosib olinishi (1066)",
      "Angliyada markazlashgan feodal davlat va 'Qiyomat kitobi' (aholi va mulk ro'yxati) yaratilishi",
      "Zamonaviy ingliz tili va madaniyatining shakllanishiga asos bo'lish"
    ],
    accent: { from: "#3f2b96", to: "#a8c0ff" }
  },
  {
    id: 73,
    name: "Sigmund Freyd",
    category: "Falsafa",
    years: "1856 - 1939",
    country: "Avstriya",
    short_desc: "Psixoanaliz asoschisi, psixiatr.",
    bio: "Freyd inson ruhiyatini tadqiq qilib, ong osti (subconscious) tushunchasini fanga kiritdi. U inson xatti-harakatlari ong ostidagi yashirin orzu va istaklar (jumladan libido) bilan boshqarilishini isbotlovchi psixoanaliz nazariyasini yaratdi. Bu psixologiya, adabiyot va san'atga ulkan ta'sir qildi.",
    quote: "Aytilmagan his-tuyg'ular hech qachon o'lmaydi. Ular tiriklayin ko'miladi va keyinchalik yanada xunukroq ko'rinishda namoyon bo'ladi.",
    achievements: [
      "Psixoanaliz nazariyasi va psixoterapiya metodini yaratish",
      "Id, Ego va Super-Ego tushunchalarini kiritish",
      "Tushlar ta'biri va ong ostining inson hayotidagi rolini isbotlash"
    ],
    accent: { from: "#86198f", to: "#d946ef" }
  },
  {
    id: 74,
    name: "Jan-Jak Russo",
    category: "Falsafa",
    years: "1712 - 1778",
    country: "Shveysariya / Fransiya",
    short_desc: "Ma'rifatparvar faylasuf, ijtimoiy shartnoma nazariyasi muallifi.",
    bio: "Russo pedagogika, siyosat va falsafa bo'yicha yozgan asarlari bilan mashhur. Uning 'Ijtimoiy shartnoma' (The Social Contract) asaridagi 'Inson ozod tug'iladi, lekin hamma yerda zanjirbanddir' g'oyasi va xalq suvereniteti haqidagi qarashlari Fransuz inqilobining mafkuraviy asosi bo'ldi.",
    quote: "Inson erkin tug'iladi, ammo hamma joyda u kishanlangan.",
    achievements: [
      "Ijtimoiy shartnoma va zamonaviy demokratiya prinsiplarini ishlab chiqish",
      "Pedagogikada bolalarga erkin va tabiiy tarbiya berish nazariyasi ('Emil')",
      "Fransuz inqilobiga eng kuchli mafkuraviy ta'sir ko'rsatish"
    ],
    accent: { from: "#be185d", to: "#fda4af" }
  },
  {
    id: 75,
    name: "Tomas Maltus",
    category: "Falsafa",
    years: "1766 - 1834",
    country: "Angliya",
    short_desc: "Demograf va iqtisodchi, demografik o'sish nazariyasi muallifi.",
    bio: "Maltus aholining geometrik progressiya bo'yicha, oziq-ovqat ishlab chiqarishning esa arifmetik progressiya bo'yicha o'sishini va bu kelajakda ocharchilik va inqirozlarga ('Maltus tuzog'i') olib kelishini ilgari surdi. Uning g'oyalari iqtisod, demografiya va Darvin evolyutsion nazariyasiga ta'sir qilgan.",
    quote: "Aholi soni yashash uchun zarur bo'lgan vositalar miqdori bilan cheklanadi.",
    achievements: [
      "Aholi o'sishi va resurslar muvozanati haqidagi birinchi tizimli demografik nazariya",
      "Zamonaviy oilani rejalashtirish va demografik siyosat tushunchalarining kelib chiqishi"
    ],
    accent: { from: "#52525b", to: "#71717a" }
  },
  {
    id: 76,
    name: "Mirzo Ulug'bek",
    category: "Fan va Texnika",
    years: "1394 - 1449",
    country: "Temuriylar saltanati (Sultoniya / Samarqand)",
    short_desc: "Buyuk astronom, matematik va davlat hukmdori.",
    bio: "Temurning nabirasi bo'lgan Mirzo Ulug'bek Samarqandda o'z davrining eng mukammal rasadxonasini (Ulug'bek rasadxonasi) qurdi. U 1018 ta yulduzning joylashuvini aniqlagan 'Ziji jadidi Ko'ragoniy' astronomik jadvalini tuzdi. Uning hisob-kitoblari o'ta aniq bo'lib, o'rta asrlarda astronomiyani eng yuqori cho'qqiga olib chiqdi. Shuningdek, u Samarqand, Buxoro va G'ijduvonda madrasalar (universitetlar) barpo etdi.",
    quote: "Ilm o'rganmoq har bir muslim va muslima uchun farzdir.",
    achievements: [
      "Samarqandda ulkan rasadxona va eng mukammal sekstant qurilishi",
      "1018 ta yulduzning aniq koordinatalarini o'z ichiga olgan 'Zij' jadvalini tuzish",
      "Bir yilning davomiyligini o'ta aniqlik bilan (bor-yo'g'i 25 soniya farq bilan) hisoblash",
      "Samarqandni ilm-fan va astronomiyaning jahon markaziga aylantirish"
    ],
    accent: { from: "#1e3a8a", to: "#0284c7" }
  },
  {
    id: 77,
    name: "Abu Rayhon Beruniy",
    category: "Fan va Texnika",
    years: "973 - 1048",
    country: "Xorazm (O'zbekiston)",
    short_desc: "Qomusiy olim, astronom, geodeziya otasi va Hindshunoslik asoschisi.",
    bio: "Beruniy matematika, astronomiya, geografiya, mineralogiya va tarix sohalarida o'z davrining eng buyuk olimi bo'lgan. U teleskopsiz Yerning radiusini o'ta aniqlik bilan hisoblab chiqqan (xatolik 1% dan kam). U Yevrosiyodan tashqarida yana bir qit'a (Amerika) borligini Eynshteyn va Kolumbdan bir necha asr avval ilmiy bashorat qilgan. Uning Hindiston madaniyati va tarixiga oid asarlari dunyodagi ilk antropologik tadqiqotlardan biridir.",
    quote: "Haqiqatni izlash - insoniy sharafning eng yuqori cho'qqisidir.",
    achievements: [
      "Yer o'lchamlarini (radiusini) oddiy asboblar yordamida o'ta aniq o'lchash",
      "G'arbiy yarim sharda yangi qit'a (Amerika) borligini nazariy isbotlash",
      "Hindiston tarixi, dini va madaniyatini o'rganib, 'Hindshunoslik' faniga asos solish",
      "Astronomiya, mineralogiya va geodeziya bo'yicha 150 dan ortiq fundamental asarlar yaratish"
    ],
    accent: { from: "#0f766e", to: "#14b8a6" }
  },
  {
    id: 78,
    name: "Zahiriddin Muhammad Bobur",
    category: "Siyosat va Harb",
    years: "1483 - 1530",
    country: "Farg'ona / Hindiston",
    short_desc: "Boburiylar (Buyuk Mo'g'ullar) imperiyasi asoschisi, buyuk shoir va tarixchi.",
    bio: "Bobur yoshligida Movarounnahrda taxt uchun kurash olib bordi, so'ngra Afg'oniston va Hindistonni zabt etib, 300 yildan ortiq hukm surgan qudratli Boburiylar sulolasiga asos soldi. Uning 'Boburnoma' asari o'sha davr tarixi, tabiati va geografiyasiga oid eng mashhur yozma yodgorliklardan biridir. Uning g'azal va ruboiylari o'zbek adabiyotining yuksak namunalaridir.",
    quote: "Har kimki vafo qilsa, vafo topqusidur, har kimki jofa qilsa, jofa topqusidur.",
    achievements: [
      "Hindistonda qudratli Boburiylar (Mughal) imperiyasiga asos solish",
      "Tarixiy-biografik janrdagi durdona asar - 'Boburnoma'ni yozish",
      "Hindistonda ulkan bunyodkorlik ishlari (Toj Mahal kabi me'moriy obidalarning poydevori)ni boshlab berish",
      "Turkiy va fors tillarida yuksak she'riy devonlar yaratish"
    ],
    accent: { from: "#b91c1c", to: "#ea580c" }
  },
  {
    id: 79,
    name: "Imom Buxoriy",
    category: "Din",
    years: "810 - 870",
    country: "Buxoro (O'zbekiston)",
    short_desc: "Hadis ilmining eng buyuk namoyandasi, muhaddislar sultoni.",
    bio: "Abu Abdulloh Muhammad ibn Ismoil al-Buxoriy islom olamidagi eng nufuzli hadisshunos olimdir. U hayoti davomida yuz minglab hadislarni o'rganib, ularning eng ishonchli (sahihi)larini saralab chiqdi. Uning 'Al-Jome' as-sahih' (Sahihi Buxoriy) kitobi musulmon olamida Qur'ondan keyingi eng ishonchli manba deb tan olingan.",
    quote: "Dunyoda ilmdan ko'ra najotkorroq narsa yo'q va bo'lmaydi ham.",
    achievements: [
      "Hadis ilmini tizimlashtirish va ilmiy tanqid (tahlil) metodini yaratish",
      "Qur'ondan keyingi ikkinchi ishonchli manba hisoblangan 'Sahihi Buxoriy' asarini yozish",
      "600 mingdan ortiq hadis ichidan eng to'g'rilarini saralab chiqish"
    ],
    accent: { from: "#047857", to: "#10b981" }
  },
  {
    id: 80,
    name: "Fransis Bekon",
    category: "Falsafa",
    years: "1561 - 1626",
    country: "Angliya",
    short_desc: "Empirizm va ilmiy metod asoschisi, faylasuf va davlat arbobi.",
    bio: "Bekon zamonaviy ilm-fan taraqqiyotida ulkan ro'l o'ynagan induktiv metod (tajriba va kuzatishga asoslangan ilmiy metod)ni ishlab chiqdi. U o'zining 'Bilim - bu kuch' (Scientia potentia est) shiori bilan insoniyatni tabiat sirlarini ilmiy tadqiq etishga chaqirdi.",
    quote: "Bilim - bu kuchdir.",
    achievements: [
      "Zamonaviy ilmiy metodologiyaning (Bekon metodi) yaratilishi",
      "Empirizm va ilmiy tadqiqot tizimining falsafiy asoslanishi",
      "'Yangi Organon' asarida inson zehnining xatolarini (idollarini) tahlil qilish"
    ],
    accent: { from: "#c026d3", to: "#d946ef" }
  },
  {
    id: 81,
    name: "Volter (Voltaire)",
    category: "Falsafa",
    years: "1694 - 1778",
    country: "Fransiya",
    short_desc: "Ma'rifatparvar faylasuf, so'z erkinligi va bag'rikenglik himoyachisi.",
    bio: "Fransua-Mari Aruet (taxallusi Volter) o'zining hajviy asarlari, falsafiy maktublari va cherkov mutaassibligiga qarshi chiqishlari bilan mashhur. U diniy bag'rikenglik, so'z erkinligi va cherkovni davlatdan ajratish g'oyalari uchun kurashdi. Uning fikrlari ma'rifat davri va erkin fikrlash taraqqiyotiga kuchli ta'sir qildi.",
    quote: "Sizning fikringizga qo'shilmasligim mumkin, ammo uni aytish huquqingiz uchun jonimni berishga tayyorman.",
    achievements: [
      "Inson huquqlari, fuqarolik erkinligi va din erkinligi himoyachisi bo'lish",
      "Fransuz ma'rifatchilik harakatining eng faol yetakchisi bo'lish",
      "Tarixiy tahlilda dinlardan xoli dunyoviy metodni joriy etish"
    ],
    accent: { from: "#db2777", to: "#ec4899" }
  },
  {
    id: 82,
    name: "Leonhard Euler",
    category: "Fan va Texnika",
    years: "1707 - 1783",
    country: "Shveysariya / Rossiya",
    short_desc: "Tarixdagi eng sermahsul va buyuk matematiklardan biri.",
    bio: "Eyler matematika, fizika, mexanika, astronomiya va optikaga ulkan hissa qo'shgan. U funksiya tushunchasini, matematik belgilarni ($e, i, \pi, \Sigma$) tizimlashtirdi va topologiya faniga asos soldi. U deyarli butunlay ko'r bo'lib qolganida ham matematik hisob-kitoblarni xotirasida davom ettirgan.",
    quote: "Hozir men kamroq chalg'iyman, chunki ko'zlarim ko'rmaydi.",
    achievements: [
      "Matematik analiz, sonlar nazariyasi va grafiklar nazariyasining yaratilishi",
      "Eyler formulasi va koordinata tizimidagi o'zgarishlar",
      "Mexanika va gidrodinamikaning matematik modellarini ishlab chiqish"
    ],
    accent: { from: "#2563eb", to: "#1d4ed8" }
  },
  {
    id: 83,
    name: "Jan-Batist Lamark",
    category: "Fan va Texnika",
    years: "1744 - 1829",
    country: "Fransiya",
    short_desc: "Birinchi evolyutsion nazariya yaratuvchisi, biolog.",
    bio: "Lamark birinchi bo'lib tirik organizmlarning atrof-muhit ta'sirida o'zgarishi va bu orttirilgan belgilarning avlodga o'tishi haqidagi evolyutsion nazariyani taklif etgan. U fanga 'Biologiya' atamasini kiritgan olimlardan biridir. Uning nazariyasi keyinchalik Darvin g'oyalariga zamin yaratdi.",
    quote: "Tabiat o'z ishlarida hech qachon shoshilmaydi, u har doim asta-sekin va bosqichma-bosqich harakat qiladi.",
    achievements: [
      "Evolyutsion g'oyani tizimli ilmiy nazariya darajasiga ko'tarish",
      "Fanga 'Biologiya' terminini kiritish",
      "Umurtqasiz hayvonlar zoologiyasini birinchi bo'lib mukammal tizimlashtirish"
    ],
    accent: { from: "#059669", to: "#34d399" }
  },
  {
    id: 84,
    name: "Enriko Fermi",
    category: "Fan va Texnika",
    years: "1901 - 1954",
    country: "Italiya / AQSh",
    short_desc: "Birinchi yadro reaktori yaratuvchisi, atom bombasi otalaridan biri.",
    bio: "Fermi ham nazariy, ham eksperimental fizikada daho bo'lgan olimdir. U birinchi nazorat qilinadigan zanjirli yadro reaksiyasini (yadro reaktorini) amalga oshirdi. Neytronlar bilan bombardimon qilish orqali yangi radioaktiv elementlarni kashf qilgani uchun Nobel mukofotini oldi. Kvant statistikasiga (Fermi-Dirak) asos soldi.",
    quote: "Tabiatdagi hodisalarni tushuntirish uchun ishlatiladigan modellar imkon qadar sodda bo'lishi kerak.",
    achievements: [
      "Dunyodagi birinchi boshqariladigan yadro reaktorini qurish ('Chicago Pile-1')",
      "Neytronlar yordamida yadro reaksiyalarini kashf etish (Nobel mukofoti, 1938)",
      "Kvant mexanikasi va atom fizikasining poydevorini qurish"
    ],
    accent: { from: "#1d4ed8", to: "#3b82f6" }
  },
  {
    id: 85,
    name: "Robert Oppenxeymer",
    category: "Fan va Texnika",
    years: "1904 - 1967",
    country: "AQSh",
    short_desc: "Atom bombasi yaratilishiga rahbarlik qilgan 'Manxetten loyihasi' ilmiy direktori.",
    bio: "Oppenxeymer Ikkinchi jahon urushi davrida dunyodagi birinchi yadro qurolini yaratishga qaratilgan 'Manxetten loyihasi' ilmiy rahbari bo'lgan. Birinchi sinovdan so'ng, u yadro qurolining dahshatli kuchini anglab, uni cheklash va tinchlik tarafdoriga aylandi. U qora tuynuklar nazariyasiga ham hissa qo'shgan.",
    quote: "Endi men dunyolarni vayron qiluvchi O'limga aylandim.",
    achievements: [
      "Dunyoning ilk yadroviy qurolining muvaffaqiyatli yaratilishiga ilmiy rahbarlik qilish",
      "Nazariy fizika, astrofizika va qora tuynuklar fizikasiga qo'shgan hissasi",
      "Urushdan keyin yadroviy qurollarni tarqatmaslik nazoratini qo'llab-quvvatlash"
    ],
    accent: { from: "#334155", to: "#475569" }
  },
  {
    id: 86,
    name: "Mahatma Gandi",
    category: "Siyosat va Harb",
    years: "1869 - 1948",
    country: "Hindiston",
    short_desc: "Hindiston mustaqillik harakati yetakchisi, tinch kurash (Satyagraxa) otasi.",
    bio: "Mohandas Karamchand Gandi mustamlakachi Buyuk Britaniyaga qarshi zo'ravonliksiz kurash, fuqarolik bo'ysunmasligi va tinch namoyishlar orqali Hindiston mustaqilligiga erishgan buyuk yetakchidir. Uning g'oyalari butun dunyo fuqarolik huquqlari va tinchlik harakatlariga ilhom berdi.",
    quote: "Dunyoda o'zing ko'rishni xohlagan o'zgarishga aylan.",
    achievements: [
      "Zo'ravonliksiz kurash ('Satyagraxa') tamoyili orqali Hindiston mustaqilligini qo'lga kiritish",
      "Irqiy kamsitish va kastachilik tizimiga qarshi kurash",
      "Dunyo tinchlik harakatlarining ma'naviy yo'lboshchisiga aylanish"
    ],
    accent: { from: "#d97706", to: "#eab308" }
  },
  {
    id: 87,
    name: "Nelson Mandela",
    category: "Siyosat va Harb",
    years: "1918 - 2013",
    country: "Janubiy Afrika Respublikasi",
    short_desc: "Aparteid rejimiga qarshi kurashchi, JARning birinchi qora tanli prezidenti.",
    bio: "Mandela JARdagi oq tanlilar hukmronligi va aparteid (irqiy ajratish) tizimiga qarshi kurashgani uchun 27 yil qamoqda o'tirdi. Ozodlikka chiqqach, u mamlakatda tinch yo'l bilan demokratik saylovlar o'tkazilishini ta'minladi va prezident bo'ldi. Nobel tinchlik mukofoti sovrindori (1993).",
    quote: "Muvaffaqiyatga erishganim bilan emas, necha marta yiqilib qayta turganim bilan meni baholang.",
    achievements: [
      "JARda aparteid (irqiy kamsitish) tizimini butunlay tugatish",
      "27 yillik mahbuslikdan so'ng xalqni o'ch olishga emas, milliy yarashuvga boshlash",
      "JAR tarixidagi ilk demokratik yo'l bilan saylangan birinchi qora tanli prezident"
    ],
    accent: { from: "#059669", to: "#d97706" }
  },
  {
    id: 88,
    name: "Martin Lyuter King",
    category: "Siyosat va Harb",
    years: "1929 - 1968",
    country: "AQSh",
    short_desc: "AQSh qora tanlilarining fuqarolik huquqlari uchun tinch kurashgan yetakchisi.",
    bio: "King AQShda afroamerikaliklar kamsitilishiga qarshi zo'ravonliksiz fuqarolik bo'ysunmasligi harakatini boshqargan ruhoniydir. Uning 'Menda tush bor' (I Have a Dream) nutqi inson huquqlari tarixidagi eng ta'sirli nutq hisoblanadi. U 1964-yilda Nobel tinchlik mukofotini olgan.",
    quote: "Menda tush bor: kun kelib to'rtta kichik farzandim terisining rangi bilan emas, balki fe'l-atvori bilan baholanadigan davlatda yashaydi.",
    achievements: [
      "AQShda irqiy kamsitishga qarshi fuqarolik huquqlari harakatini boshqarish",
      "Fuqarolik huquqlari to'g'risidagi qonunning (1964) qabul qilinishiga erishish",
      "Tinchliksevar va zo'ravonliksiz kurash g'oyalarini ommalashtirish"
    ],
    accent: { from: "#1e3a8a", to: "#4f46e5" }
  },
  {
    id: 89,
    name: "Qirolicha Viktoriya",
    category: "Siyosat va Harb",
    years: "1819 - 1901",
    country: "Buyuk Britaniya",
    short_desc: "Britaniya imperiyasining oltin davrida (Viktoriya davri) hukmronlik qilgan qirolicha.",
    bio: "Viktoriya 63 yildan ortiq hukmronlik qildi. Uning davrida Britaniya imperiyasi dunyoning chorak qismini va aholisini qamrab olgan eng yirik imperiyaga aylandi. Sanoat inqilobi, madaniy va harbiy yutuqlar cho'qqiga chiqdi. U 'Viktoriya davri' deb ataladigan butun bir davr timsolidir.",
    quote: "Menga o'yinchoqlar kerak emas, menga bilim beradigan kitoblar bering.",
    achievements: [
      "Britaniya imperiyasining eng yuqori sanoat va harbiy cho'qqisiga rahbarlik qilish",
      "Yevropaning ko'plab qirollik sulolalari bilan qarindoshlik rishtalarini bog'lash ('Yevropa buvisi')",
      "Konstitutsiyaviy monarxiyaning ramziy va barqaror modelini yaratish"
    ],
    accent: { from: "#312e81", to: "#4338ca" }
  },
  {
    id: 90,
    name: "Yohan Sebastyan Bax",
    category: "Adabiyot va San'at",
    years: "1685 - 1750",
    country: "Germaniya",
    short_desc: "Barokko davrining buyuk nemis kompozitori va organ ijrochisi.",
    bio: "Bax polifoniya va kontrapunkt san'atini eng yuqori cho'qqiga olib chiqqan kompozitordir. U 1000 dan ortiq musiqiy asarlar yaratdi. Uning asarlari matematik mukammallik va chuqur hissiyotlarga to'la bo'lib, keyingi barcha Yevropa musiqasining asosi hisoblanadi.",
    quote: "Musiqa Xudoning ulug'vorligini madh etish va qalbni tinchlantirish uchun xizmat qilishi kerak.",
    achievements: [
      "Barokko musiqasining mukammal polifonik tizimini yaratish",
      "Klavir, organ va orkestr uchun 1000 dan ortiq durdona asarlar yozish",
      "G'arb klassik musiqiy garmoniyasining asoslarini belgilab berish"
    ],
    accent: { from: "#581c87", to: "#7e22ce" }
  },
  {
    id: 91,
    name: "Volfgang Amadey Motsart",
    category: "Adabiyot va San'at",
    years: "1756 - 1791",
    country: "Avstriya",
    short_desc: "Klassik davrning eng daho va sermahsul kompozitori.",
    bio: "Motsart bolaligidanoq mo''jizaviy daho sifatida tanilgan va 35 yillik qisqa umri davomida 600 dan ortiq asar yozgan. Uning simfoniyalari, operalari ('Figaroning uylanishi', 'Sehrli fleyta') va konsertlari musiqiy mukammallik, yengillik va go'zallik ramzidir.",
    quote: "Musiqa hatto eng dahshatli vaziyatda ham quloqni og'ritmasligi, balki uni zabt etishi kerak.",
    achievements: [
      "600 dan ortiq musiqiy janrlarning eng oliy namunasini yaratish",
      "Jahon opera san'atida yangi dramatik va musiqiy standartlar joriy etish",
      "Yengil, garmonik va mukammal ohanglar ustasi sifatida nom qozonish"
    ],
    accent: { from: "#4c1d95", to: "#7c3aed" }
  },
  {
    id: 92,
    name: "Pablo Pikasso",
    category: "Adabiyot va San'at",
    years: "1881 - 1973",
    country: "Ispaniya / Fransiya",
    short_desc: "Kubizm oqimi asoschisi, XX asr tasviriy san'atining eng nufuzli rassomi.",
    bio: "Pikasso rassomlik, haykaltaroshlik va grafikada yangi yo'nalishlarni ochgan. U Georges Braque bilan birgalikda tasvirni geometrik shakllarda berish - Kubizm oqimiga asos soldi. Uning urush dahshatlarini aks ettiruvchi 'Gernika' asari XX asrning eng kuchli siyosiy va badiiy manifestlaridan biridir.",
    quote: "Men ko'rgan narsamni emas, o'ylagan narsamni chizaman.",
    achievements: [
      "Kubizm va zamonaviy tasviriy san'at inqilobining boshlanishi",
      "'Gernika', 'Avinyonlik qizlar' kabi XX asrning eng qimmatli durdona asarlarini yaratish",
      "Tasviriy san'atda shakl va perspektivani erkin talqin qilish yo'lini ochish"
    ],
    accent: { from: "#db2777", to: "#f43f5e" }
  },
  {
    id: 93,
    name: "Lao-Szi",
    category: "Falsafa",
    years: "Mil. avv. VI asr",
    country: "Xitoy",
    short_desc: "Daochilik (Taoizm) diniy-falsafiy oqimi asoschisi.",
    bio: "Lao-Szi tabiat qonunlari, koinot muvozanati va insonning unga uyg'un yashashi haqidagi 'Dao de szin' (Yo'l va fazilat kitobi) muallifidir. Uning 'harakatsizlik orqali harakat qilish' (Vu-vey) falsafasi Xitoy va Sharqiy Osiyo dunyoqarashiga Konfutsiy bilan teng ravishda chuqur ta'sir qilgan.",
    quote: "Ming chaqirimlik yo'l ham birinchi qadamdan boshlanadi.",
    achievements: [
      "Daoizm falsafasi va tabiiylik, muvozanat g'oyalarini yaratish",
      "'Dao de szin' asari orqali Sharq donishmandligi poydevorini qurish",
      "Yin va Yang koinot kuchlari muvozanati nazariyasi"
    ],
    accent: { from: "#a21caf", to: "#c084fc" }
  },
  {
    id: 94,
    name: "Pifagor",
    category: "Fan va Texnika",
    years: "Mil. avv. 570 - Mil. avv. 495",
    country: "Qadimgi Gretsiya / Italiya",
    short_desc: "Matematik va faylasuf, Pifagor teoremasi muallifi.",
    bio: "Pifagor sonlar koinotning asosini tashkil qiladi deb hisoblagan maktab (pifagorchilar) asoschisidir. U to'g'ri burchakli uchburchakning tomonlari orasidagi bog'liqlikni isbotladi (Pifagor teoremasi). Shuningdek, u musiqa garmoniyasi va astronomiyada matematik qonuniyatlarni kashf etdi.",
    quote: "Sonlar dunyoni boshqaradi.",
    achievements: [
      "Pifagor teoremasining isbotlanishi va geometriyaga kiritilishi",
      "Musiqiy tonlar va garmoniyalarning matematik proporsiyalarini kashf etish",
      "Koinotning matematik qonunlar asosida qurilgani g'oyasini ilgari surish"
    ],
    accent: { from: "#1d4ed8", to: "#3b82f6" }
  },
  {
    id: 95,
    name: "Xristofor Kolumb",
    category: "Kashfiyotlar",
    years: "1451 - 1506",
    country: "Italiya / Ispaniya",
    short_desc: "Amerikani kashf etgan dengizchi, buyuk sayyoh.",
    bio: "Kolumb Osiyoga yangi g'arbiy yo'l topish maqsadida Ispaniya homiyligida Atlantika okeanini suzib o'tdi va 1492-yilda Amerika qit'asini (Bagama orollarini) kashf qildi. Bu kashfiyot G'arbiy yarim sharning mustamlakalashtirilishi, xalqaro savdo va ikki qit'aning global almashinuviga (Kolumb almashinuvi) olib keldi.",
    quote: "Ufqdan ortga suza olmasligingizga ishonmaguningizcha, yangi okeanlarni kashf eta olmaysiz.",
    achievements: [
      "Yangi Dunyo (Amerika qit'asi)ning kashf etilishi (1492)",
      "Yevropa va Amerika o'rtasida global migratsiya, savdo va aloqalarning boshlanishi",
      "Geografik kashfiyotlar davrining eng yirik voqeasini amalga oshirish"
    ],
    accent: { from: "#0f766e", to: "#0d9488" }
  },
  {
    id: 96,
    name: "Vasko da Gama",
    category: "Kashfiyotlar",
    years: "1469 - 1524",
    country: "Portugaliya",
    short_desc: "Yevropadan Hindistonga boradigan dengiz yo'lini kashf etgan dengizchi.",
    bio: "Vasko da Gama Afrika qit'asini janubdan aylanib o'tib, Yevropadan Hindistonga to'g'ridan-to'g'ri boruvchi dengiz yo'lini ochdi. Bu Portugaliyaning ziravorlar savdosida monopoliyasiga va Osiyoda Yevropa mustamlakachiligi davrining boshlanishiga olib keldi.",
    quote: "Dengiz bizga yangi zaminlarni va cheksiz imkoniyatlarni va'da qiladi.",
    achievements: [
      "Yevropadan Hindistonga boradigan birinchi dengiz yo'lini ochish (1498)",
      "Afrika atrofidagi murakkab navigatsiya yo'llarini xaritaga tushirish",
      "Portugaliyani jahon savdo va dengiz yetakchisiga aylantirish"
    ],
    accent: { from: "#0369a1", to: "#0284c7" }
  },
  {
    id: 97,
    name: "Fernan Magellan",
    category: "Kashfiyotlar",
    years: "1480 - 1521",
    country: "Portugaliya / Ispaniya",
    short_desc: "Tarixdagi birinchi dunyo bo'ylab dengiz sayohatiga rahbarlik qilgan sayyoh.",
    bio: "Magellan Ispaniya nomidan g'arb tomonga suzib, Tinch okeanini kesib o'tgan birinchi dengizchi bo'ldi va uning ekspeditsiyasi yerning sharsimon ekanligini amalda isbotladi. U o'zi sayohat davomida (Filippinda) halok bo'lgan bo'lsa-da, uning floti dunyo bo'ylab sayohatni yakunladi.",
    quote: "Cherkov yerning yassi ekanligini aytadi, lekin men oyni ko'rdim va uning soyasi dumaloq ekanini bilaman.",
    achievements: [
      "Tarixdagi birinchi dunyo bo'ylab suzib o'tish ekspeditsiyasi (1519-1522)",
      "Tinch okeanini kashf etish va unga nom berish",
      "Magellan bo'g'ozini xaritaga tushirish va yer sharsimonligining to'liq isboti"
    ],
    accent: { from: "#0d9488", to: "#14b8a6" }
  },
  {
    id: 98,
    name: "Marko Polo",
    category: "Kashfiyotlar",
    years: "1254 - 1324",
    country: "Venetsiya (Italiya)",
    short_desc: "Osiyo va Xitoy bo'ylab sayohat qilgan va u haqida yozgan buyuk sayyoh.",
    bio: "Marko Polo Ipak yo'li orqali Xitoyga (Qubilayxon saroyiga) yetib borib, u yerda 17 yil yashadi. Uning 'Dunyoning mo''jizalari haqida kitob' asari Yevropaliklarga Sharq sivilizatsiyasi, qog'oz pul, ko'mir va ziravorlar haqida birinchi batafsil ma'lumotni berdi va Kolumb kabi sayyohlarni ruhlantirdi.",
    quote: "Men ko'rgan narsalarimning yarmini ham yozmadim, chunki baribir menga ishonishmasdi.",
    achievements: [
      "Yevropa va Xitoy o'rtasidagi sayohat va madaniy aloqalar",
      "Sharq sivilizatsiyasini G'arbga tanitgan eng mashhur sayohatnoma muallifi bo'lish",
      "Geografiya va kartografiyaning rivojlanishiga ta'siri"
    ],
    accent: { from: "#b45309", to: "#d97706" }
  },
  {
    id: 99,
    name: "Aleksandr Bell",
    category: "Fan va Texnika",
    years: "1847 - 1922",
    country: "Shotlandiya / AQSh",
    short_desc: "Telefon ixtirochisi, aloqa muhandisi.",
    bio: "Aleksandr Grem Bell 1876-yilda tovush tebranishlarini elektr signallari yordamida uzatuvchi birinchi amaliy telefon apparatini ixtiro qildi va patentladi. U Bell Telephone Company kompaniyasiga asos solib, global telekommunikatsiya inqilobini boshladi.",
    quote: "Eshik yopilganda boshqa bir eshik ochiladi, lekin biz ko'pincha yopilgan eshikka uzoq afsus bilan qaraymiz va ochilganini ko'rmaymiz.",
    achievements: [
      "Telefon apparati kashfiyoti va patenti (1876)",
      "Global telefon aloqa tarmog'i va sanoatining yaratilishi",
      "Eshitish qobiliyati cheklangan insonlar ta'limiga qo'shgan hissasi"
    ],
    accent: { from: "#0284c7", to: "#0ea5e9" }
  },
  {
    id: 100,
    name: "Alan Turing",
    category: "Fan va Texnika",
    years: "1912 - 1954",
    country: "Angliya",
    short_desc: "Kompyuter fanlari va sun'iy intellekt otasi, Enigma kodini buzgan daho.",
    bio: "Alan Turing zamonaviy kompyuter va dasturlash prinsiplarining asosi bo'lgan 'Turing mashinasi' modelini yaratdi. Ikkinchi jahon urushida nemislarning o'ta maxfiy 'Enigma' shifrini buzish mexanizmini ixtiro qilib, urushni 2 yilga qisqartirdi va millionlab insonlarni qutqardi. Shuningdek, u sun'iy intellekt darajasini aniqlovchi 'Turing testi'ni taklif qilgan.",
    quote: "Ba'zida hech kim tasavvur qila olmaydigan insonlar, hech kim tasavvur qila olmaydigan ishlarni amalga oshiradilar.",
    achievements: [
      "Zamonaviy kompyuterlar asosi bo'lgan universal Turing mashinasi nazariyasi",
      "Ikkinchi jahon urushida natsistlarning Enigma shifrini buzish ('Bombe' qurilmasi)",
      "Sun'iy intellekt poydevori bo'lgan 'Turing testi' va kompyuter hisoblash nazariyasi"
    ],
    accent: { from: "#4f46e5", to: "#8b5cf6" }
  }
];
