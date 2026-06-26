/* =========================================================================
   STUDY-DATA.JS — Konten "Study Mode" / Defense Prep untuk tiap slide.
   Urutan array HARUS sama dengan urutan <section class="slide"> di index.html
   (index 0 = slide pertama / cover, index 40 = slide terakhir / closing).
   Lihat README.md bagian "Study Mode" untuk cara menambah/mengubah soal.
   ========================================================================= */

const SELF_CHECK_DEFAULT = [
  "Bisakah saya menjelaskan slide ini dalam 30 detik tanpa membaca teks?",
  "Bisakah saya menjelaskan mengapa slide ini penting bagi alur sidang?",
  "Bisakah saya menjawab pertanyaan sulit (hard question) di slide ini?"
];

const STUDY_DATA = [

/* 0 — Halaman Judul (cover) */
{
  slideTitle: "Halaman Judul",
  section: "Sampul",
  understanding: "Ini halaman pembuka sidang: judul penelitian, nama, NIM, program studi, dan dosen pembimbing. Intinya menyampaikan satu kalimat besar — Anda meneliti seberapa efektif batu kapur Indonesia menyerap CO2 berulang kali lewat proses calcium looping.",
  whyItMatters: "Slide ini adalah kesan pertama penguji terhadap Anda. Kalimat judul memuat 3 variabel kunci penelitian — keterulangan siklus, penyerapan CO2, dan berbagai sumber batu kapur — yang akan terus dirujuk sepanjang sidang, jadi penguji langsung membentuk ekspektasi dari judul ini.",
  analogy: "Anggap judul ini seperti judul berita di koran: dari satu baris itu, pembaca (penguji) sudah tahu topik, sudut pandang, dan skala penelitian Anda sebelum membaca isi lengkapnya.",
  presentationScript: "Selamat pagi/siang, Bapak/Ibu dosen penguji. Perkenalkan, saya Fawwaz Athar Suandhito, NIM 13122087, dari Program Studi Sarjana Teknik Mesin, FTMD ITB. Pada kesempatan ini saya akan mempresentasikan Tugas Sarjana saya yang berjudul Studi Efektivitas Keterulangan Siklus Calcium Looping terhadap Penyerapan CO2 pada Berbagai Sumber Batu Kapur di Indonesia, dengan dosen pembimbing utama Prof. Dr. Ir. Prihadi Setyo Darmanto. Izinkan saya memulai dengan agenda presentasi pada slide berikutnya.",
  keyPoints: [
    "Topik: efektivitas keterulangan siklus calcium looping (CaL) untuk menyerap CO2.",
    "Objek penelitian: 6 sumber batu kapur Indonesia, diuji hingga 10 siklus.",
    "Program Studi Sarjana Teknik Mesin, FTMD ITB.",
    "Pembimbing utama: Prof. Dr. Ir. Prihadi Setyo Darmanto."
  ],
  questions: [
    {
      difficulty: "Easy",
      question: "Apa tiga variabel utama yang tersirat dari judul penelitian Anda?",
      examinerIntent: "Memastikan Anda memahami ruang lingkup penelitian sendiri sejak kalimat pertama.",
      suggestedAnswer: "Tiga variabel utama: (1) keterulangan siklus calcium looping (sampai 10 siklus), (2) penyerapan/daya serap CO2 sebagai indikator kinerja, dan (3) variasi sumber batu kapur di Indonesia (6 lokasi).",
      commonMistake: "Hanya menyebut 'calcium looping' tanpa menyinggung aspek keterulangan siklus dan variasi sumber, padahal keduanya adalah inti kebaruan penelitian."
    },
    {
      difficulty: "Medium",
      question: "Mengapa fokus penelitian diarahkan pada batu kapur dari berbagai sumber di Indonesia, bukan satu sumber saja?",
      examinerIntent: "Menguji apakah Anda memahami motivasi memilih 6 sampel sebagai bagian dari gap penelitian.",
      suggestedAnswer: "Karena karakteristik mineralogi batu kapur berbeda antar lokasi tambang di Indonesia, sehingga kinerja sorben CaO terhadap siklus berulang berpotensi berbeda pula. Membandingkan 6 sumber memberi gambaran representatif untuk industri semen nasional, bukan hanya satu lokasi.",
      commonMistake: "Menjawab hanya 'agar datanya lebih banyak' tanpa menyebut alasan ilmiah: variasi karakteristik mineral memengaruhi degradasi sorben."
    },
    {
      difficulty: "Hard",
      question: "Jika judul Anda diganti menjadi hanya 'Studi Calcium Looping pada Batu Kapur Indonesia', apa informasi penting yang hilang dan mengapa itu krusial?",
      examinerIntent: "Menguji pemahaman bahwa judul yang presisi mencerminkan kontribusi spesifik penelitian, bukan topik umum.",
      suggestedAnswer: "Yang hilang adalah penekanan pada 'keterulangan siklus' — yaitu pengujian sampai 10 siklus berulang, bukan sekali kalsinasi-karbonasi. Ini krusial karena gap penelitian yang diisi justru pada perilaku degradasi sorben pada banyak siklus, bukan performa CaL secara umum yang sudah banyak diteliti.",
      commonMistake: "Menjawab hanya soal redaksional/bahasa tanpa mengaitkannya ke gap penelitian dan kontribusi ilmiah yang ingin ditunjukkan."
    }
  ],
  selfCheck: SELF_CHECK_DEFAULT
},

/* 1 — Agenda Presentasi */
{
  slideTitle: "Agenda Presentasi",
  section: "Agenda",
  understanding: "Slide ini adalah peta perjalanan presentasi: 6 bab mulai dari latar belakang masalah, dasar teori, metode eksperimen, hasil data, kesimpulan, sampai saran penelitian lanjutan — semua mengikuti struktur laporan TA.",
  whyItMatters: "Penguji memakai slide ini untuk memprediksi alur logika Anda. Menyebutkan agenda dengan percaya diri menunjukkan Anda mengontrol struktur presentasi, bukan sekadar membaca slide demi slide secara linear tanpa kesadaran arah.",
  analogy: null,
  presentationScript: "Presentasi ini akan saya bagi menjadi enam bagian, mengikuti struktur laporan Tugas Sarjana. Saya akan mulai dari Bab 1 Pendahuluan yang membahas latar belakang dan urgensi masalah, dilanjutkan Bab 2 Tinjauan Pustaka mengenai prinsip calcium looping dan fluidisasi, lalu Bab 3 Metodologi yang menjelaskan alat dan prosedur eksperimen. Setelah itu saya akan memaparkan Bab 4 Hasil dan Pembahasan dengan data 10 siklus dari 6 sumber batu kapur, sebelum menutup dengan Bab 5 Kesimpulan dan Saran.",
  keyPoints: [
    "Bab 1: latar belakang, identifikasi masalah, tujuan, manfaat, batasan.",
    "Bab 2: tinjauan pustaka — CaL, kalsinasi-karbonasi, fluidisasi, karakterisasi.",
    "Bab 3: metodologi — sampel, alat uji, prosedur siklus.",
    "Bab 4 & 5: hasil-pembahasan (XRD/SEM/EDS) dan kesimpulan-saran."
  ],
  questions: [
    {
      difficulty: "Easy",
      question: "Ada berapa bab utama dalam laporan Tugas Sarjana ini dan apa isi masing-masing secara singkat?",
      examinerIntent: "Mengecek pemahaman struktur laporan secara keseluruhan.",
      suggestedAnswer: "Lima bab: Bab 1 Pendahuluan, Bab 2 Tinjauan Pustaka, Bab 3 Metodologi Penelitian, Bab 4 Hasil dan Pembahasan, Bab 5 Kesimpulan dan Saran.",
      commonMistake: "Melupakan Bab 2 (Tinjauan Pustaka) karena dianggap 'hanya teori', padahal dasar perhitungan konversi dan fluidisasi di Bab 3-4 semuanya berasal dari Bab 2."
    },
    {
      difficulty: "Medium",
      question: "Mengapa Bab 4 menjadi bab dengan porsi data terbanyak dalam penelitian ini?",
      examinerIntent: "Menguji apakah mahasiswa paham bahwa penelitian ini bersifat eksperimental dengan banyak variabel (6 sampel x 10 siklus x 3 metode karakterisasi).",
      suggestedAnswer: "Karena penelitian ini eksperimental: setiap siklus pada 6 sampel menghasilkan data massa, konversi, dan daya serap CO2, ditambah karakterisasi XRD, SEM, dan EDS pada beberapa titik siklus — sehingga volume data dan pembahasan jauh lebih besar dibanding bab lain.",
      commonMistake: "Menjawab 'karena itu bagian paling penting' tanpa menjelaskan alasan struktural dari desain eksperimen (6 sampel x 10 siklus)."
    },
    {
      difficulty: "Hard",
      question: "Jika Anda hanya diberi waktu setengah dari alokasi presentasi, bab mana yang akan Anda persingkat dan mengapa itu tidak mengurangi validitas argumen Anda?",
      examinerIntent: "Menguji kemampuan memprioritaskan argumen inti penelitian saat dibatasi waktu — kemampuan komunikasi ilmiah, bukan sekadar hafalan.",
      suggestedAnswer: "Saya akan mempersingkat penurunan rumus fluidisasi (Bab 3) karena itu adalah langkah pendukung teknis untuk memastikan kondisi operasi, bukan temuan utama. Hasil akhirnya (Qop = 2xUmf) tetap saya sampaikan, tapi derivasi langkah-demi-langkah bisa dirujuk ke laporan tertulis tanpa mengurangi validitas argumen di Bab 4 yang menjadi kontribusi utama.",
      commonMistake: "Memilih mempersingkat Bab 4 (hasil) karena dianggap 'sudah jelas dari grafik', padahal itu justru bagian paling dinilai karena merupakan temuan orisinal penelitian."
    }
  ],
  selfCheck: SELF_CHECK_DEFAULT
},

/* 2 — Latar Belakang: Emisi Industri Semen */
{
  slideTitle: "Latar Belakang — Emisi Industri Semen",
  section: "Bab I",
  understanding: "Industri semen menyumbang sekitar 7-8% emisi CO2 global. Sumbernya bukan cuma pembakaran bahan bakar, tapi juga reaksi kimia kalsinasi batu kapur (CaCO3 menjadi CaO + CO2) yang memang mengeluarkan CO2 secara alami — jadi sulit dihilangkan hanya dengan ganti bahan bakar bersih.",
  whyItMatters: "Slide ini membangun urgensi: kalau emisi semen sebagian besar berasal dari reaksi kimia fundamental (bukan cuma pembakaran), maka solusi seperti energi terbarukan saja tidak cukup — dibutuhkan teknologi penangkapan karbon seperti CaL. Ini jadi pijakan logis sebelum memperkenalkan CaL di slide berikutnya.",
  analogy: "Bayangkan memanggang kue: sebagian asap berasal dari kompor (bisa diganti listrik), tapi sebagian gas justru berasal dari reaksi adonan itu sendiri saat dipanaskan — itulah kalsinasi, gas yang keluar bukan dari 'apinya', tapi dari batu kapurnya sendiri.",
  presentationScript: "Untuk memulai, saya ingin menjelaskan mengapa topik ini relevan. Industri semen menyumbang sekitar 7 sampai 8 persen emisi CO2 global, dan keunikannya adalah emisi ini tidak hanya berasal dari pembakaran bahan bakar fosil, tetapi juga dari proses kalsinasi batu kapur itu sendiri — sekitar 60 persen emisi berasal dari dekomposisi kimia ini. Inilah yang membuat sektor semen disebut hard-to-abate, karena emisinya melekat pada reaksi kimia fundamental, bukan sekadar sumber energinya. Dengan kebutuhan semen Indonesia yang terus meningkat, tekanan untuk menemukan solusi mitigasi yang kompatibel dengan proses produksi yang sudah berjalan menjadi semakin besar.",
  keyPoints: [
    "Industri semen ≈ 7-8% emisi CO2 global.",
    "Emisi berasal dari 2 sumber: pembakaran bahan bakar DAN kalsinasi kimia CaCO3 → CaO + CO2.",
    "≈60% emisi berasal dari kalsinasi batu kapur — bukan dari pembakaran energi.",
    "Disebut hard-to-abate karena emisi melekat pada reaksi kimia, bukan hanya sumber energi."
  ],
  questions: [
    {
      difficulty: "Easy",
      question: "Apa sumber utama emisi CO2 dalam produksi semen?",
      examinerIntent: "Mengecek pemahaman dasar mengenai dua sumber emisi pada industri semen.",
      suggestedAnswer: "Dua sumber utama: pembakaran bahan bakar fosil untuk mencapai temperatur tinggi di kiln/precalciner, dan dekomposisi kimia (kalsinasi) batu kapur CaCO3 menjadi CaO yang melepaskan CO2.",
      commonMistake: "Hanya menyebut pembakaran bahan bakar dan melupakan kalsinasi, padahal kalsinasi adalah penyumbang terbesar (~60%)."
    },
    {
      difficulty: "Medium",
      question: "Mengapa industri semen disebut sektor yang sulit didekarbonisasi (hard-to-abate)?",
      examinerIntent: "Menguji pemahaman konseptual, bukan hafalan angka — apakah mahasiswa paham mengapa solusi energi terbarukan saja tidak cukup.",
      suggestedAnswer: "Karena sebagian besar emisinya berasal dari reaksi kimia fundamental (kalsinasi CaCO3), bukan hanya dari pembakaran energi. Walaupun bahan bakar diganti energi bersih, reaksi kalsinasi tetap melepaskan CO2 secara stoikiometris, sehingga butuh teknologi penangkapan karbon seperti CaL, bukan sekadar substitusi energi.",
      commonMistake: "Menjawab 'karena prosesnya butuh suhu sangat tinggi' saja, tanpa menyinggung bahwa sumber emisi kimia tidak hilang meski sumber panas diganti."
    },
    {
      difficulty: "Hard",
      question: "Jika seluruh kebutuhan energi pabrik semen diganti dengan energi terbarukan 100%, berapa persen emisi yang masih tersisa, dan apa implikasinya terhadap pemilihan teknologi CCS?",
      examinerIntent: "Menguji kemampuan menghubungkan data latar belakang dengan justifikasi pemilihan teknologi CaL secara kuantitatif.",
      suggestedAnswer: "Berdasarkan data pada slide, sekitar 60% emisi tetap tersisa karena berasal dari kalsinasi kimia batu kapur, bukan dari pembakaran energi. Implikasinya, solusi berbasis energi terbarukan tidak cukup; dibutuhkan teknologi penangkapan karbon langsung pada aliran gas proses, dan CaL relevan karena dapat diintegrasikan langsung pada titik emisi kalsiner dan kiln tersebut.",
      commonMistake: "Menjawab 'emisi akan menjadi nol' — ini salah karena mengabaikan kontribusi kalsinasi yang independen dari sumber energi."
    }
  ],
  selfCheck: SELF_CHECK_DEFAULT
},

/* 3 — Latar Belakang: Calcium Looping */
{
  slideTitle: "Latar Belakang — Calcium Looping",
  section: "Bab I",
  understanding: "Calcium Looping (CaL) memanfaatkan reaksi bolak-balik (reversibel) CaO + CO2 ⇌ CaCO3. CaO menangkap CO2 di karbonator (600-700°C), lalu CaCO3 yang terbentuk dipanaskan lagi di kalsiner (>850°C) untuk melepas CO2 murni dan meregenerasi CaO — siklus ini bisa diulang.",
  whyItMatters: "Slide ini menjawab 'kenapa CaL?' di antara banyak metode CCS. Keunggulannya: sorben murah (batu kapur), bisa terintegrasi langsung dengan pabrik semen yang sudah ada (CaO bekas masih bisa jadi bahan baku klinker) — beda dengan CCS amina yang mahal dan punya energy penalty besar.",
  analogy: "CaL itu seperti spons yang menyerap air (CO2) lalu diperas/dijemur (dipanaskan di kalsiner) untuk mengeluarkan airnya lagi, dan spons itu dipakai berulang. Tapi setiap kali diperas-jemur berulang, spons itu lambat laun mengeras dan daya serapnya menurun — itulah yang akan dibuktikan di Bab 4.",
  presentationScript: "Untuk menjawab kebutuhan solusi yang lebih kompatibel dengan industri semen, calcium looping muncul sebagai alternatif. Teknologi ini memanfaatkan reaksi reversibel antara CaO dan CO2: pada karbonator bertemperatur 600 sampai 700 derajat Celsius, CaO menangkap CO2 dari gas buang membentuk CaCO3, kemudian CaCO3 ini dipindahkan ke kalsiner bertemperatur di atas 850 derajat untuk diregenerasi kembali menjadi CaO dan CO2 murni yang siap disimpan. Keunggulan utamanya, sorben berbasis batu kapur ini murah, berlimpah, dan sorben yang sudah terdegradasi pun masih bernilai sebagai bahan baku klinker semen — sehingga CaL berpotensi diintegrasikan langsung ke pabrik semen yang sudah berjalan. Namun, seperti akan saya tunjukkan, ada tantangan utama: kapasitas serap CaO menurun akibat sintering pada siklus berulang.",
  keyPoints: [
    "Reaksi inti: CaO(s) + CO2(g) ⇌ CaCO3(s) — reversibel.",
    "Karbonator (600-700°C): menangkap CO2. Kalsiner (>850°C): regenerasi CaO + CO2 murni.",
    "Keunggulan: sorben murah & berlimpah, CaO bekas masih berguna sebagai bahan baku klinker.",
    "Tantangan utama: kapasitas serap CaO terdegradasi akibat sintering pada siklus berulang."
  ],
  questions: [
    {
      difficulty: "Easy",
      question: "Apa reaksi dasar yang digunakan dalam calcium looping?",
      examinerIntent: "Mengecek hafalan reaksi inti penelitian — wajib dikuasai sempurna.",
      suggestedAnswer: "CaO(s) + CO2(g) ⇌ CaCO3(s), reaksi reversibel: ke kanan adalah karbonasi (penyerapan CO2), ke kiri adalah kalsinasi (regenerasi sorben/pelepasan CO2).",
      commonMistake: "Menyebutkan reaksi sebagai satu arah saja (hanya kalsinasi atau hanya karbonasi) tanpa menyebut sifat reversibelnya, yang justru menjadi prinsip utama 'looping'."
    },
    {
      difficulty: "Medium",
      question: "Apa keunggulan CaL dibandingkan teknologi CCS berbasis amina untuk industri semen?",
      examinerIntent: "Menguji pemahaman komparatif terhadap teknologi CCS lain yang sudah disinggung di slide sebelumnya.",
      suggestedAnswer: "CaL menggunakan sorben CaO berbasis batu kapur yang murah dan berlimpah, dapat dioperasikan pada temperatur tinggi yang sesuai kondisi proses semen, serta sorben yang sudah terdegradasi tetap bernilai sebagai bahan baku klinker. Amina, sebaliknya, mahal, memiliki energy penalty besar, dan menghasilkan limbah kimia yang harus ditangani.",
      commonMistake: "Hanya menjawab 'CaL lebih murah' tanpa menyebut keunggulan integrasi proses (CaO bekas jadi bahan baku klinker) yang menjadi nilai tambah unik untuk pabrik semen."
    },
    {
      difficulty: "Hard",
      question: "Jika CaL terintegrasi langsung dengan pabrik semen (bukan sistem terpisah), apa konsekuensi terhadap kemurnian sorben dan bagaimana itu berkaitan dengan tujuan penelitian Anda menggunakan batu kapur mentah (bukan reagent grade)?",
      examinerIntent: "Menghubungkan latar belakang konseptual dengan keputusan metodologis: kenapa Anda memilih batu kapur lokal (impurity tinggi), bukan CaCO3 murni laboratorium.",
      suggestedAnswer: "Karena terintegrasi dengan pabrik semen, sorben yang dipakai pada praktiknya adalah batu kapur tambang yang masih mengandung mineral pengotor (silika, lempung, dsb), bukan CaCO3 reagent grade. Karena itu, penelitian ini secara sengaja menggunakan 6 sumber batu kapur asli Indonesia agar hasilnya merepresentasikan kondisi nyata industri, bukan kondisi ideal laboratorium yang sulit diterapkan langsung di lapangan.",
      commonMistake: "Menjawab tanpa mengaitkan ke keputusan pemilihan sampel batu kapur mentah — padahal inilah justifikasi metodologis paling penting dari latar belakang ini."
    }
  ],
  selfCheck: SELF_CHECK_DEFAULT
},

/* 4 — Gap Penelitian */
{
  slideTitle: "Gap Penelitian",
  section: "Bab I",
  understanding: "Studi-studi CaL sebelumnya umumnya hanya menguji sampai 5 siklus dan sering hanya 1-2 sumber batu kapur. Penelitian ini mengisi kekosongan itu: menguji 10 siklus pada 6 sumber batu kapur Indonesia sekaligus, dengan karakterisasi lengkap (XRD+SEM-EDS).",
  whyItMatters: "Ini slide paling penting untuk membela 'kebaruan' (novelty) penelitian Anda. Penguji pasti akan bertanya 'apa yang baru?' — jawabannya persis di slide ini: jumlah siklus 2x lebih banyak dari kebiasaan riset terdahulu, dan skala perbandingan sumber yang lebih luas.",
  analogy: "Kalau riset-riset sebelumnya seperti menguji daya tahan sepatu hanya 5 kali dipakai, penelitian ini menguji sampai 10 kali pakai — supaya kita tahu apakah sepatu itu masih layak dipakai lebih lama, atau justru sudah mulai rusak signifikan di pakaian ke-6 sampai ke-10.",
  presentationScript: "Lantas, di mana letak kebaruan penelitian saya dibanding studi-studi sebelumnya? Studi terdahulu mengenai calcium looping umumnya hanya mengevaluasi kinerja sorben sampai lima siklus, dan seringkali hanya menggunakan satu atau dua sumber batu kapur. Penelitian ini mengisi kekosongan tersebut dengan menguji sepuluh siklus kalsinasi-karbonasi pada enam sumber batu kapur Indonesia secara eksperimental, dilengkapi multi-karakterisasi material. Dengan demikian, penelitian ini diharapkan dapat memberikan gambaran awal mengenai kelayakan skala industri serta batas optimum siklus untuk pemilihan bahan baku sorben.",
  keyPoints: [
    "Studi terdahulu: umumnya ≤5 siklus, 1-2 sumber batu kapur saja.",
    "Penelitian ini: 10 siklus, 6 sumber batu kapur Indonesia sekaligus.",
    "Dilengkapi multi-karakterisasi: XRD + SEM + EDS.",
    "Dampak: gambaran awal kelayakan skala industri & batas optimum siklus."
  ],
  questions: [
    {
      difficulty: "Easy",
      question: "Berapa siklus yang umumnya diuji pada studi CaL terdahulu, dan berapa pada penelitian ini?",
      examinerIntent: "Mengecek hafalan angka kunci gap penelitian.",
      suggestedAnswer: "Studi terdahulu umumnya menguji hingga 5 siklus; penelitian ini menguji hingga 10 siklus.",
      commonMistake: "Menjawab dengan angka yang tertukar atau lupa menyebut bahwa jumlah sumber batu kapur (6 vs 1-2) juga menjadi bagian dari gap, bukan hanya jumlah siklus."
    },
    {
      difficulty: "Medium",
      question: "Mengapa menguji hanya sampai 5 siklus dianggap kurang merepresentasikan kondisi operasi nyata?",
      examinerIntent: "Menguji apakah mahasiswa paham hubungan antara gap penelitian dan pola degradasi sorben yang ditemukan di Bab 4.",
      suggestedAnswer: "Karena hasil penelitian ini sendiri menunjukkan bahwa penurunan performa paling tajam terjadi di siklus-siklus awal lalu melambat — sehingga pada siklus ke-5 tren penurunan belum sepenuhnya mendekati nilai residunya. Mengevaluasi sampai 10 siklus memberi gambaran lebih lengkap tentang seberapa jauh kapasitas serap akan menurun sebelum stabil.",
      commonMistake: "Menjawab tanpa mengaitkan ke pola degradasi non-linear (cepat di awal, melambat kemudian) yang justru menjadi temuan utama di Bab 4."
    },
    {
      difficulty: "Hard",
      question: "Bagaimana Anda membuktikan bahwa menambah jumlah siklus dari 5 menjadi 10 benar-benar memberi informasi baru, bukan sekadar mengulang tren yang sudah terlihat di 5 siklus pertama?",
      examinerIntent: "Menguji argumentasi ilmiah terhadap kontribusi inkremental — penguji ingin memastikan kebaruan bukan sekadar klaim, tapi terbukti dari data.",
      suggestedAnswer: "Dari hasil eksperimen, konversi karbonasi rata-rata turun tajam dari siklus 1 ke 3 (51,92% ke ~34%), namun dari siklus 6 sampai 10 penurunannya jauh lebih landai (menuju 16,60%). Jika eksperimen dihentikan di siklus 5, kita belum bisa memastikan apakah sorben mendekati nilai konversi residu (asimtotik) atau masih terus menurun signifikan. Data sampai siklus 10 inilah yang memperjelas pola pelambatan tersebut dan membedakan sumber batu kapur yang lebih stabil (Bayah, Cilacap) dari yang kurang stabil (Citeureup, Padang) — perbedaan yang baru terlihat jelas di siklus-siklus akhir.",
      commonMistake: "Hanya menjawab 'karena lebih banyak data lebih baik' tanpa argumen kuantitatif tentang kapan pola degradasi mulai melandai dan membedakan antar sampel."
    }
  ],
  selfCheck: SELF_CHECK_DEFAULT
},

/* 5 — Identifikasi Masalah */
{
  slideTitle: "Identifikasi Masalah",
  section: "Bab I",
  understanding: "Tiga pertanyaan inti yang membingkai seluruh penelitian: (1) bagaimana efektivitas penyerapan CO2 berubah saat siklus diulang, (2) bagaimana perbedaan sumber batu kapur memengaruhi laju penurunannya, (3) bagaimana hasil sampai 10 siklus bisa jadi gambaran batas keterulangan yang masih efektif.",
  whyItMatters: "Tiga pertanyaan ini adalah 'kontrak' penelitian — setiap bab sesudahnya (tujuan, metodologi, hasil, kesimpulan) harus terlihat menjawab persis tiga pertanyaan ini. Penguji sering memeriksa konsistensi: apakah kesimpulan Anda benar-benar menjawab identifikasi masalah ini satu-per-satu.",
  analogy: null,
  presentationScript: "Berdasarkan latar belakang dan gap yang telah saya uraikan, terdapat tiga pertanyaan inti yang menjadi landasan penelitian ini. Pertama, bagaimana efektivitas penyerapan CO2 pada batu kapur berubah ketika dijalankan berulang dalam beberapa siklus calcium looping. Kedua, bagaimana perbedaan karakteristik batu kapur dari berbagai sumber di Indonesia memengaruhi kinerja keterulangan siklus dan laju penurunan kapasitas penyerapan CO2. Ketiga, bagaimana hasil pengujian hingga sepuluh siklus dapat digunakan sebagai gambaran awal batas keterulangan siklus yang masih efektif untuk masing-masing sampel batu kapur. Ketiga pertanyaan ini akan saya jawab secara berurutan melalui tujuan penelitian pada slide berikutnya.",
  keyPoints: [
    "Pertanyaan 1: bagaimana efektivitas penyerapan CO2 berubah pada siklus berulang?",
    "Pertanyaan 2: bagaimana karakteristik sumber batu kapur memengaruhi laju penurunan?",
    "Pertanyaan 3: bagaimana data 10 siklus jadi gambaran batas keterulangan efektif?",
    "Ketiganya menjadi dasar penyusunan tujuan, metodologi, dan kesimpulan penelitian."
  ],
  questions: [
    {
      difficulty: "Easy",
      question: "Sebutkan tiga identifikasi masalah dalam penelitian ini.",
      examinerIntent: "Mengecek hafalan kerangka dasar penelitian.",
      suggestedAnswer: "(1) Bagaimana efektivitas penyerapan CO2 berubah saat siklus diulang; (2) bagaimana perbedaan sumber batu kapur memengaruhi laju penurunan kapasitas; (3) bagaimana hasil hingga 10 siklus dapat menggambarkan batas keterulangan yang masih efektif.",
      commonMistake: "Menjawab dengan kalimat yang sebenarnya adalah tujuan penelitian (kalimat aktif 'menganalisis...') bukan kalimat pertanyaan masalah — keduanya harus dibedakan meski berkaitan satu-satu."
    },
    {
      difficulty: "Medium",
      question: "Bagaimana identifikasi masalah kedua (pengaruh karakteristik sumber batu kapur) terjawab di Bab 4?",
      examinerIntent: "Menguji kemampuan menghubungkan rumusan masalah dengan bukti data hasil.",
      suggestedAnswer: "Terjawab melalui perbandingan antar 6 sampel pada Tabel 4.8 dan Gambar 4.3: Bayah, Cilacap, Narogong, dan Tuban menunjukkan penurunan daya serap di bawah 49%, sedangkan Citeureup dan Padang menurun lebih dari 65% — menunjukkan karakteristik mineralogi awal memang memengaruhi laju degradasi.",
      commonMistake: "Menjawab secara umum 'karena hasilnya berbeda-beda' tanpa merujuk ke data pembanding spesifik (persentase penurunan per sampel)."
    },
    {
      difficulty: "Hard",
      question: "Identifikasi masalah ketiga menyebut 'batas keterulangan siklus yang masih efektif' — apakah penelitian ini benar-benar menemukan batas tersebut secara definitif? Jelaskan keterbatasannya.",
      examinerIntent: "Menguji kejujuran ilmiah terhadap batas kemampuan penelitian — apakah mahasiswa bisa membedakan klaim kuat vs klaim awal/indikatif.",
      suggestedAnswer: "Tidak secara definitif. Penelitian ini hanya menguji hingga 10 siklus dan menunjukkan tren pelambatan penurunan menuju nilai konversi residu, namun belum mencapai titik stabil (asimtotik) yang jelas. Karena itu, di Bab 5 disarankan pengujian lebih dari 10 siklus untuk benar-benar menentukan batas keterulangan efektif secara pasti — penelitian ini baru memberi 'gambaran awal', bukan angka batas final.",
      commonMistake: "Mengklaim bahwa penelitian sudah menemukan 'batas pasti' siklus efektif — ini melebihi apa yang sebenarnya dibuktikan data, dan akan mudah dipatahkan penguji."
    }
  ],
  selfCheck: SELF_CHECK_DEFAULT
},

/* 6 — Tujuan Penelitian */
{
  slideTitle: "Tujuan Penelitian",
  section: "Bab I",
  understanding: "Tiga tujuan yang merupakan versi 'kalimat aktif' dari tiga identifikasi masalah: menganalisis efektivitas penyerapan CO2, mengevaluasi pengaruh karakteristik batu kapur, dan menentukan gambaran awal batas keterulangan siklus efektif.",
  whyItMatters: "Tujuan penelitian adalah ukuran keberhasilan TA — di akhir sidang, penguji akan mencocokkan apakah kesimpulan Anda (Bab 5) benar-benar mencapai ketiga tujuan ini. Hafalkan tujuan ini kata demi kata karena akan dirujuk berulang kali.",
  analogy: null,
  presentationScript: "Untuk menjawab tiga permasalahan tersebut, penelitian ini memiliki tiga tujuan. Pertama, menganalisis efektivitas penyerapan CO2 oleh CaO yang berasal dari berbagai sumber batu kapur Indonesia ketika digunakan berulang hingga sepuluh siklus calcium looping. Kedua, mengevaluasi pengaruh variasi karakteristik batu kapur dari berbagai sumber terhadap kinerja keterulangan siklus dan laju penurunan kapasitas penyerapan CO2. Ketiga, menentukan gambaran awal batas keterulangan siklus yang masih efektif berdasarkan hasil pengujian hingga sepuluh siklus untuk setiap sampel. Tujuan-tujuan inilah yang akan saya buktikan tercapai melalui data pada Bab 4.",
  keyPoints: [
    "Tujuan 1: analisis efektivitas penyerapan CO2 sampai 10 siklus.",
    "Tujuan 2: evaluasi pengaruh karakteristik batu kapur terhadap laju penurunan.",
    "Tujuan 3: gambaran awal batas keterulangan siklus yang masih efektif.",
    "Ketiganya simetris satu-satu dengan tiga identifikasi masalah sebelumnya."
  ],
  questions: [
    {
      difficulty: "Easy",
      question: "Sebutkan tiga tujuan penelitian ini.",
      examinerIntent: "Memastikan hafalan tujuan penelitian secara akurat.",
      suggestedAnswer: "(1) Menganalisis efektivitas penyerapan CO2 oleh CaO dari berbagai sumber batu kapur hingga 10 siklus; (2) mengevaluasi pengaruh karakteristik batu kapur terhadap kinerja keterulangan siklus; (3) menentukan gambaran awal batas keterulangan siklus yang masih efektif.",
      commonMistake: "Menyebutkan tujuan secara umum seperti 'meneliti calcium looping' tanpa kalimat aktif spesifik (menganalisis/mengevaluasi/menentukan) sesuai struktur laporan."
    },
    {
      difficulty: "Medium",
      question: "Bagaimana Anda membuktikan bahwa Tujuan 1 (analisis efektivitas) telah tercapai di akhir penelitian?",
      examinerIntent: "Menguji kemampuan menautkan tujuan dengan bukti kuantitatif konkret.",
      suggestedAnswer: "Tujuan 1 tercapai karena penelitian berhasil mengukur dan menunjukkan tren efektivitas secara kuantitatif: rata-rata konversi karbonasi menurun dari 51,92% pada siklus 1 menjadi 16,60% pada siklus 10, dan daya serap CO2 tertinggi pada siklus 10 dicapai sorben Bayah sebesar 0,135780 g CO2/g CaCO3.",
      commonMistake: "Menjawab secara kualitatif saja ('terbukti menurun') tanpa menyebutkan angka konversi atau daya serap spesifik sebagai bukti pencapaian tujuan."
    },
    {
      difficulty: "Hard",
      question: "Tujuan 3 menyebut 'menentukan gambaran awal batas keterulangan siklus yang masih efektif' — bagaimana Anda mendefinisikan 'masih efektif' secara operasional dalam penelitian ini, dan apakah definisi itu konsisten dipakai di seluruh Bab 4?",
      examinerIntent: "Menguji kedalaman berpikir metodologis — apakah mahasiswa punya kriteria objektif, bukan kesan subjektif, untuk kata 'efektif'.",
      suggestedAnswer: "Dalam penelitian ini, 'efektif' didekati secara kualitatif-komparatif melalui tren penurunan daya serap dan konversi karbonasi: sorben dianggap relatif masih efektif jika penurunannya tidak drastis dan mendekati nilai residu yang stabil (seperti Bayah, Cilacap, Narogong yang turun di bawah 49%), dibanding yang turun signifikan seperti Citeureup dan Padang (>65%). Saya mengakui ini belum memiliki ambang batas numerik formal (misalnya 'efektif jika daya serap >X g/g'), karena itulah disebut 'gambaran awal', dan penetapan ambang baku diusulkan sebagai penelitian lanjutan.",
      commonMistake: "Mengklaim ada angka ambang batas pasti untuk 'efektif' padahal laporan tidak mendefinisikan ambang numerik tersebut — ini akan terlihat dibuat-buat di depan penguji."
    }
  ],
  selfCheck: SELF_CHECK_DEFAULT
},

/* 7 — Manfaat Penelitian */
{
  slideTitle: "Manfaat Penelitian",
  section: "Bab I",
  understanding: "Tiga manfaat: akademis (memahami perubahan efektivitas sorben CaO), komparatif (informasi pembanding kinerja antar sumber batu kapur untuk industri), dan industrial (gambaran awal batas siklus sebelum sorben harus diganti/make-up).",
  whyItMatters: "Manfaat menjawab pertanyaan 'so what?' — kalau tujuan adalah apa yang dilakukan, manfaat adalah untuk siapa dan untuk apa hasilnya berguna. Penguji sering bertanya soal manfaat praktis untuk menilai relevansi penelitian di luar nilai akademis semata.",
  analogy: null,
  presentationScript: "Penelitian ini memberikan tiga manfaat. Secara akademis, penelitian ini memperdalam pemahaman mengenai perubahan efektivitas penyerapan CO2 pada penggunaan berulang sampai sepuluh siklus, sebagai dasar evaluasi kinerja sorben CaO. Secara komparatif, penelitian ini menyediakan informasi perbandingan kinerja batu kapur antar sumber di Indonesia, yang bisa menjadi rujukan awal bagi industri dalam memilih bahan baku sorben dengan stabilitas siklus terbaik. Dan secara industrial, penelitian ini mendukung pengembangan teknologi CCS berbasis CaO dengan memberikan gambaran awal mengenai batas keterulangan siklus sebelum penggantian sorben, atau make-up, diperlukan.",
  keyPoints: [
    "Manfaat akademis: dasar evaluasi kinerja sorben CaO pada siklus berulang.",
    "Manfaat komparatif: rujukan awal industri memilih sumber batu kapur terbaik.",
    "Manfaat industrial: estimasi batas siklus sebelum perlu make-up sorben.",
    "Ketiga manfaat menyasar audiens berbeda: akademisi, peneliti pembanding, dan industri."
  ],
  questions: [
    {
      difficulty: "Easy",
      question: "Sebutkan tiga manfaat penelitian ini.",
      examinerIntent: "Mengecek hafalan tiga kategori manfaat.",
      suggestedAnswer: "Manfaat akademis (dasar evaluasi kinerja sorben CaO), manfaat komparatif (rujukan perbandingan kinerja antar sumber batu kapur), dan manfaat industrial (gambaran batas siklus sebelum perlu make-up sorben).",
      commonMistake: "Menjawab manfaat secara umum 'membantu mengurangi emisi CO2' tanpa membedakan tiga kategori spesifik yang diminta laporan."
    },
    {
      difficulty: "Medium",
      question: "Apa yang dimaksud dengan 'make-up sorben' dalam konteks manfaat industrial, dan mengapa penelitian ini relevan untuk itu?",
      examinerIntent: "Menguji pemahaman istilah teknis dan kaitannya dengan operasi CaL skala industri.",
      suggestedAnswer: "Make-up sorben adalah penambahan/penggantian sorben segar untuk menggantikan sorben yang sudah terlalu terdegradasi reaktivitasnya dalam sistem CaL kontinu. Penelitian ini relevan karena menunjukkan pola dan kecepatan degradasi tiap sumber batu kapur hingga siklus ke-10, sehingga industri dapat memperkirakan kapan make-up sorben sebaiknya dilakukan agar efisiensi penangkapan CO2 tetap terjaga.",
      commonMistake: "Menjelaskan make-up sebagai 'perbaikan alat' — ini istilah operasional CaL untuk penggantian/penambahan sorben, bukan pemeliharaan mesin."
    },
    {
      difficulty: "Hard",
      question: "Manfaat komparatif mengklaim hasil ini bisa jadi 'rujukan awal industri'. Apa risiko jika industri langsung mengadopsi hasil skala laboratorium ini ke skala produksi tanpa kajian lanjutan?",
      examinerIntent: "Menguji kesadaran terhadap keterbatasan scale-up dan tanggung jawab ilmiah saat mengklaim manfaat praktis.",
      suggestedAnswer: "Risikonya, kondisi laboratorium (massa sampel 30 gram, reaktor fluidized bed skala kecil, atmosfer gas terkontrol presisi) sangat berbeda dari kondisi industri riil yang melibatkan ton material, distribusi panas yang tidak seragam, serta kontaminan dari proses lain. Karena itu, manfaat penelitian ini ditegaskan sebagai 'rujukan awal', bukan dasar desain langsung — diperlukan kajian skala pilot atau industri sebelum adopsi penuh, seperti disebutkan di bagian Saran.",
      commonMistake: "Menjawab seolah hasil laboratorium ini sudah cukup untuk langsung diterapkan di pabrik semen — ini bertentangan dengan batasan masalah yang menyatakan penelitian sepenuhnya skala laboratorium."
    }
  ],
  selfCheck: SELF_CHECK_DEFAULT
},

/* 8 — Batasan Masalah */
{
  slideTitle: "Batasan Masalah",
  section: "Bab I",
  understanding: "Penelitian dibatasi pada: 10 siklus per sampel, 6 sumber batu kapur Indonesia, ukuran partikel rata-rata 187,5 µm, murni eksperimen laboratorium (tanpa pemodelan numerik/skala industri), karakterisasi XRD/SEM-EDS dilakukan sebelum reaksi, dan fokus hanya pada penyerapan CO2 (bukan efisiensi energi/panas).",
  whyItMatters: "Batasan masalah adalah 'tameng' Anda di sidang — kalau penguji bertanya hal di luar lingkup (misal efisiensi energi proses, atau hasil di atas 10 siklus), Anda bisa menjawab dengan percaya diri bahwa itu memang di luar batasan yang ditetapkan, bukan kelemahan yang Anda lewatkan.",
  analogy: null,
  presentationScript: "Agar penelitian ini tetap fokus dan terukur, saya menetapkan beberapa batasan masalah. Pengujian dilakukan hingga siklus ke-10 untuk setiap sampel, menggunakan enam sampel batu kapur dari enam lokasi tambang berbeda di Indonesia, dengan ukuran partikel rata-rata 187,5 mikrometer hasil pengayakan mesh 120. Penelitian ini dilakukan sepenuhnya melalui penelitian laboratorium tanpa pemodelan numerik atau perhitungan skala industri. Karakterisasi XRD dan SEM-EDS digunakan untuk mengetahui komposisi mineral utama sebelum proses kalsinasi-karbonasi. Dan yang penting untuk digarisbawahi, fokus penelitian ini hanya pada keterulangan penyerapan CO2 oleh sorben CaO, tanpa menganalisis konsumsi energi, efisiensi panas, atau aspek rekayasa proses lainnya.",
  keyPoints: [
    "10 siklus kalsinasi-karbonasi per sampel, 6 sumber batu kapur Indonesia.",
    "Ukuran partikel rata-rata 187,5 µm (hasil sieve test mesh 120).",
    "Murni eksperimen laboratorium — tanpa pemodelan numerik/skala industri.",
    "Fokus hanya pada penyerapan CO2 — tidak mencakup efisiensi energi/panas proses."
  ],
  questions: [
    {
      difficulty: "Easy",
      question: "Berapa jumlah siklus dan jumlah sumber batu kapur yang menjadi batasan utama penelitian ini?",
      examinerIntent: "Mengecek dua angka batasan paling sering ditanyakan ulang sepanjang sidang.",
      suggestedAnswer: "10 siklus kalsinasi-karbonasi per sampel, menggunakan 6 sumber batu kapur dari enam lokasi tambang berbeda di Indonesia.",
      commonMistake: "Menyebutkan angka yang salah (misal 5 siklus, atau 5 sumber) karena tertukar dengan jumlah pada studi pembanding di slide gap penelitian."
    },
    {
      difficulty: "Medium",
      question: "Mengapa ukuran partikel dibatasi pada rerata 187,5 µm, dan apa konsekuensinya jika ukuran partikel divariasikan?",
      examinerIntent: "Menguji pemahaman bahwa ukuran partikel adalah variabel terkontrol yang sengaja diseragamkan demi validitas pembanding antar sampel.",
      suggestedAnswer: "Ukuran 187,5 µm dipilih dari hasil sieve test mesh 120 (partikel <250 µm) agar seluruh sampel memiliki kondisi fluidisasi dan luas permukaan awal yang sebanding, sehingga perbedaan hasil antar sampel murni mencerminkan karakteristik mineralogi, bukan perbedaan ukuran partikel. Jika ukuran divariasikan, laju perpindahan panas/massa dan kecepatan minimum fluidisasi (Umf) ikut berubah, sehingga membingungkan interpretasi penyebab perbedaan kinerja.",
      commonMistake: "Menjawab 'karena itu ukuran standar' tanpa menjelaskan alasan kontrol variabel agar perbandingan antar sampel tetap adil (apple-to-apple)."
    },
    {
      difficulty: "Hard",
      question: "Batasan masalah menyebut penelitian ini 'tidak menganalisis konsumsi energi'. Tetapi performa CaL erat dengan efisiensi energi industri. Bagaimana Anda mempertahankan validitas kontribusi penelitian ini meski aspek energi diabaikan?",
      examinerIntent: "Menguji kemampuan membela ruang lingkup penelitian terhadap kritik relevansi — bagian sulit yang sering dipertanyakan penguji.",
      suggestedAnswer: "Kontribusi penelitian ini valid karena fokusnya adalah karakterisasi dasar daya serap CO2 dan mekanisme degradasi sorben — sebuah prasyarat ilmiah sebelum analisis energi dapat dilakukan secara bermakna. Tanpa memahami profil degradasi per siklus dan per sumber batu kapur terlebih dahulu, perhitungan efisiensi energi proses justru tidak punya basis data yang valid. Penelitian ini secara eksplisit menempatkan diri sebagai studi karakterisasi dasar (lab-scale), dengan kajian energi/skala industri direkomendasikan sebagai penelitian lanjutan di Bab 5.",
      commonMistake: "Mengakui aspek energi 'memang penting tapi saya lewatkan saja' tanpa argumen bahwa karakterisasi dasar ini adalah prasyarat logis sebelum analisis energi dapat dilakukan."
    }
  ],
  selfCheck: SELF_CHECK_DEFAULT
},

/* 9 — Proses Produksi Semen */
{
  slideTitle: "Proses Produksi Semen",
  section: "Bab II",
  understanding: "Alur produksi semen: batu kapur ditambang → digiling di raw mill → dipanaskan di preheater/precalciner (800-900°C, kalsinasi mulai) → kiln putar (1.430-1.650°C, kalsinasi hampir sempurna + pembentukan klinker) → clinker cooler → digiling halus dengan gipsum → didistribusikan. Titik panas (precalciner+kiln) adalah sumber emisi CO2 terbesar.",
  whyItMatters: "Slide ini menjelaskan 'di titik mana' CaL bisa dipasang dalam proses nyata — yaitu pada aliran gas buang dari kiln/precalciner. Tanpa memahami alur ini, argumen integrasi CaL ke pabrik semen (yang disebut di slide Latar Belakang) tidak punya konteks teknis yang jelas.",
  analogy: "Bayangkan proses ini seperti memanggang roti dalam skala raksasa: batu kapur giling adalah 'adonan', precalciner adalah 'oven pemanasan awal', dan kiln adalah 'oven utama' bersuhu sangat tinggi tempat adonan benar-benar 'matang' menjadi klinker — dan asap terbanyak keluar justru dari oven utama ini.",
  presentationScript: "Sebelum membahas calcium looping lebih jauh, penting untuk memahami di mana posisi proses ini dalam alur produksi semen. Batu kapur diekstraksi dari quarry, lalu dihancurkan dan digiling di raw mill. Material ini kemudian dipanaskan di preheater dan precalciner pada temperatur 800 sampai 900 derajat Celsius, di mana reaksi kalsinasi CaCO3 menjadi CaO dan CO2 mulai berlangsung. Material kemudian memasuki kiln putar dengan temperatur puncak 1.430 sampai 1.650 derajat, tempat kalsinasi berlangsung hampir sempurna disertai pembentukan fasa klinker — dan pada tahap inilah emisi CO2 terbesar dihasilkan. Inilah yang menjadi alasan mengapa titik integrasi calcium looping yang paling potensial adalah pada aliran gas buang dari precalciner dan kiln tersebut.",
  keyPoints: [
    "Alur: quarry → raw mill → preheater/precalciner (800-900°C) → kiln (1.430-1.650°C) → clinker cooler → finish grinding.",
    "Kalsinasi CaCO3 → CaO + CO2 mulai di precalciner, hampir sempurna di kiln.",
    "Precalciner + kiln = titik emisi CO2 terbesar dalam rantai produksi semen.",
    "Titik ini sekaligus jadi lokasi integrasi paling potensial untuk teknologi CaL."
  ],
  questions: [
    {
      difficulty: "Easy",
      question: "Di tahap mana dalam proses produksi semen reaksi kalsinasi mulai terjadi?",
      examinerIntent: "Mengecek pemahaman dasar alur proses produksi semen.",
      suggestedAnswer: "Kalsinasi mulai berlangsung di preheater/precalciner pada temperatur sekitar 800-900°C, lalu berlangsung hampir sempurna di kiln putar pada temperatur 1.430-1.650°C.",
      commonMistake: "Menjawab kalsinasi terjadi di raw mill — padahal raw mill hanya proses penggilingan mekanis, belum ada reaksi kimia/panas tinggi."
    },
    {
      difficulty: "Medium",
      question: "Mengapa precalciner dan kiln menjadi titik integrasi yang paling potensial untuk teknologi CaL dibanding tahap lain seperti raw mill atau finish grinding?",
      examinerIntent: "Menguji pemahaman keterkaitan antara sumber emisi terbesar dan lokasi optimal pemasangan teknologi penangkapan karbon.",
      suggestedAnswer: "Karena precalciner dan kiln adalah sumber emisi CO2 terbesar dalam rantai produksi (gabungan dari kalsinasi kimia dan pembakaran bahan bakar), sehingga menangkap CO2 langsung dari aliran gas buang di titik ini memberikan dampak reduksi emisi paling signifikan dibanding memasang sistem capture di tahap lain yang emisinya jauh lebih kecil (seperti penggilingan yang dominan konsumsi listrik, bukan emisi proses kimia).",
      commonMistake: "Menjawab 'karena suhunya tinggi' saja tanpa mengaitkan ke besarnya volume emisi CO2 yang dihasilkan di titik tersebut."
    },
    {
      difficulty: "Hard",
      question: "Penelitian ini menggunakan kondisi reaktor laboratorium (950°C kalsinasi, 650°C karbonasi). Bagaimana kedua temperatur ini berhubungan dengan temperatur riil precalciner (800-900°C) dan kiln (1.430-1.650°C) pada proses produksi semen sesungguhnya?",
      examinerIntent: "Menguji kemampuan menghubungkan parameter eksperimen dengan kondisi proses industri riil — celah yang sering dieksplorasi penguji untuk menilai validitas eksternal penelitian.",
      suggestedAnswer: "Temperatur kalsinasi laboratorium (950°C) berada sedikit di atas rentang precalciner (800-900°C) namun jauh di bawah temperatur kiln (1.430-1.650°C) — dipilih karena 950°C sudah cukup untuk mendekomposisi CaCO3 secara representatif tanpa memerlukan temperatur ekstrem kiln yang justru ditujukan untuk pembentukan klinker, bukan sekadar kalsinasi sorben CaL. Temperatur karbonasi 650°C dipilih karena mendekati kondisi karbonator CaL pada konfigurasi tail-end, yang menangkap CO2 dari gas buang setelah keluar dari kiln/precalciner, bukan di dalam kiln itu sendiri. Jadi parameter laboratorium ini mensimulasikan unit CaL terpisah (tail-end), bukan mereplikasi kondisi di dalam kiln semen secara langsung.",
      commonMistake: "Menjawab bahwa temperatur laboratorium 'sama persis' dengan kondisi kiln semen — ini keliru karena reaktor CaL pada konfigurasi tail-end beroperasi independen dari temperatur ekstrem kiln itu sendiri."
    }
  ],
  selfCheck: SELF_CHECK_DEFAULT
},

/* 10 — Prinsip Dasar Siklus Kalsium */
{
  slideTitle: "Prinsip Dasar Siklus Kalsium",
  section: "Bab II",
  understanding: "Reaksi inti CaL: CaO(s) + CO2(g) ⇌ CaCO3(s), dikendalikan oleh temperatur dan tekanan parsial CO2 (Persamaan 2.1: ln P_CO2,eq = A − B/T). Pada temperatur menengah, kesetimbangan condong membentuk CaCO3 (karbonasi); pada temperatur tinggi, condong membentuk CaO (kalsinasi).",
  whyItMatters: "Persamaan kesetimbangan ini adalah alasan ilmiah mengapa karbonator dan kalsiner harus beroperasi pada rentang temperatur yang berbeda (bukan dipilih sembarangan) — ini jadi dasar untuk memahami pemilihan 950°C (kalsinasi) dan 650°C (karbonasi) yang akan dijelaskan di Bab 3.",
  analogy: "Bayangkan termostat kulkas vs oven: pada suhu 'dingin/menengah', uap air cenderung mengembun (analog CO2 'mengembun' jadi CaCO3); pada suhu 'panas', air justru menguap (analog CaCO3 'menguap' lepas jadi CaO+CO2). Temperatur menentukan arah mana reaksi 'memilih' jalan.",
  presentationScript: "Masuk ke tinjauan pustaka, prinsip dasar siklus kalsium bertumpu pada reaksi reversibel CaO plus CO2 membentuk CaCO3. Erans dan kawan-kawan pada 2016 menekankan bahwa arah reaksi ini dikendalikan terutama oleh temperatur dan tekanan parsial CO2, yang dinyatakan melalui hubungan kesetimbangan termodinamika pada Persamaan 2.1. Pada temperatur menengah, kesetimbangan condong ke pembentukan CaCO3, sedangkan pada temperatur tinggi bergeser ke pembentukan CaO. Prinsip kesetimbangan inilah yang menentukan batas operasi karbonator dan kalsiner dalam reaktor dual fluidized bed, dan akan menjadi dasar saya dalam memilih parameter temperatur eksperimen di Bab 3.",
  keyPoints: [
    "Reaksi inti: CaO(s) + CO2(g) ⇌ CaCO3(s).",
    "Persamaan 2.1: ln P_CO2,eq = A − B/T — kesetimbangan dikendalikan temperatur & tekanan parsial CO2.",
    "Temperatur menengah → condong membentuk CaCO3 (karbonasi).",
    "Temperatur tinggi → condong membentuk CaO (kalsinasi)."
  ],
  questions: [
    {
      difficulty: "Easy",
      question: "Variabel apa yang mengendalikan arah reaksi CaO + CO2 ⇌ CaCO3 menurut Persamaan 2.1?",
      examinerIntent: "Mengecek pemahaman dasar variabel pengendali reaksi kesetimbangan.",
      suggestedAnswer: "Temperatur (T) dan tekanan parsial CO2 kesetimbangan (P_CO2,eq) — dinyatakan dalam hubungan ln P_CO2,eq = A − B/T.",
      commonMistake: "Menjawab hanya 'temperatur' tanpa menyebut tekanan parsial CO2, padahal keduanya saling terkait dalam menentukan posisi kesetimbangan."
    },
    {
      difficulty: "Medium",
      question: "Mengapa karbonator dan kalsiner harus beroperasi pada rentang temperatur yang berbeda, bukan temperatur yang sama?",
      examinerIntent: "Menguji pemahaman bahwa pemilihan temperatur operasi bukan keputusan sembarangan, melainkan konsekuensi langsung dari kesetimbangan termodinamika CaO-CaCO3.",
      suggestedAnswer: "Karena pada temperatur menengah (karbonator), kesetimbangan condong membentuk CaCO3 sehingga CO2 dapat ditangkap secara efektif; sedangkan pada temperatur tinggi (kalsiner), kesetimbangan bergeser ke pembentukan CaO sehingga CO2 dilepaskan kembali. Jika kedua reaktor beroperasi di temperatur yang sama, salah satu arah reaksi (penyerapan atau pelepasan) tidak akan berlangsung optimal.",
      commonMistake: "Menjawab 'agar lebih efisien energi' tanpa menjelaskan dasar termodinamika kesetimbangan yang sebenarnya memaksa pemisahan temperatur ini."
    },
    {
      difficulty: "Hard",
      question: "Konstanta A dan B pada Persamaan 2.1 ditentukan secara empiris dari diagram kesetimbangan CaO-CaCO3. Apa risiko menggunakan konstanta empiris tersebut langsung untuk batu kapur Indonesia yang punya kandungan pengotor berbeda dari sampel referensi?",
      examinerIntent: "Menguji kemampuan berpikir kritis terhadap asumsi yang diwariskan dari literatur, dan kesadaran terhadap keterbatasan generalisasi data empiris.",
      suggestedAnswer: "Risikonya, konstanta A dan B tersebut diturunkan dari sistem CaO-CaCO3 murni (referensi termodinamika umum), sementara batu kapur Indonesia mengandung fasa minor seperti kuarsa atau kaolinit yang berpotensi sedikit menggeser perilaku kesetimbangan aktual akibat efek pengotor pada energi permukaan dan kinetika reaksi. Karena itu, persamaan ini dipakai sebagai acuan teoritis umum untuk menentukan rentang operasi yang masuk akal (950°C kalsinasi, 650°C karbonasi), bukan sebagai prediksi presisi tinggi untuk tiap sampel — validasi aktualnya tetap bergantung pada data eksperimen massa dan XRD yang diperoleh langsung.",
      commonMistake: "Menjawab bahwa konstanta tersebut 'pasti berlaku sama' untuk semua jenis batu kapur tanpa pengotor — ini mengabaikan variasi mineralogi yang justru menjadi fokus utama penelitian ini."
    }
  ],
  selfCheck: SELF_CHECK_DEFAULT
},

/* 11 — Tahap Kalsinasi */
{
  slideTitle: "Tahap Kalsinasi",
  section: "Bab II",
  understanding: "Kalsinasi adalah reaksi endotermik (ΔH°>0): CaCO3(s) → CaO(s) + CO2(g), berlangsung pada 850-950°C, 1 bar. Konversi kalsinasi (X1) dihitung dari selisih massa sebelum-sesudah pemanasan menggunakan Persamaan 2.3, dibagi rasio massa molar CO2 terhadap CaCO3.",
  whyItMatters: "Persamaan 2.3 adalah rumus yang langsung dipakai untuk mengisi seluruh kolom 'Konversi (%)' pada Tabel 4.2-4.7 di Bab 4 — jadi penguji bisa menanyakan langsung cara hitung dari data mentah massa awal/akhir tabel manapun, dan Anda harus bisa menjelaskan asal rumusnya dari slide ini.",
  analogy: "Kalsinasi seperti menjemur pakaian basah: berat pakaian (sampel) berkurang karena air (CO2) menguap keluar. Selisih berat sebelum-sesudah dijemur itulah yang dipakai untuk menghitung berapa persen air yang sudah hilang — sama seperti X1 dihitung dari selisih massa.",
  presentationScript: "Tahap kalsinasi merupakan proses endotermik yang menjadi inti regenerasi sorben, di mana CaCO3 terurai menjadi CaO dan CO2 sesuai Persamaan 2.2, dengan delta H lebih besar dari nol karena memerlukan masukan panas eksternal. Proses ini umumnya berlangsung pada 850 sampai 950 derajat Celsius dan tekanan sekitar 1 bar di dalam rotary kiln atau CFB calciner. Dalam eksperimen, tingkat konversi kalsinasi dihitung dari perubahan massa sampel menggunakan Persamaan 2.3, yang menghubungkan selisih massa M1 dan M2 dengan rasio massa molar CO2 terhadap CaCO3. Rumus inilah yang menjadi dasar perhitungan kolom konversi pada seluruh tabel data siklus di Bab 4 nanti.",
  keyPoints: [
    "Reaksi: CaCO3(s) → CaO(s) + CO2(g), endotermik (ΔH° > 0).",
    "Berlangsung pada 850-950°C, ~1 bar (rotary kiln/CFB calciner).",
    "Persamaan 2.3: X1 = (M1−M2)/M_CO2 ÷ (M1/M_CaCO3) × 100%.",
    "Rumus ini mendasari seluruh kolom 'Konversi (%)' tahap kalsinasi di Tabel 4.2-4.7."
  ],
  questions: [
    {
      difficulty: "Easy",
      question: "Apa reaksi kalsinasi dan sifat termodinamikanya (eksotermik atau endotermik)?",
      examinerIntent: "Mengecek hafalan reaksi dasar dan sifat termodinamikanya — sering tertukar dengan karbonasi.",
      suggestedAnswer: "CaCO3(s) → CaO(s) + CO2(g), bersifat endotermik (ΔH° > 0), artinya memerlukan masukan panas dari luar agar reaksi berlangsung.",
      commonMistake: "Tertukar menyebut kalsinasi sebagai eksotermik — padahal yang eksotermik adalah reaksi kebalikannya, yaitu karbonasi."
    },
    {
      difficulty: "Medium",
      question: "Jika massa awal sampel sebelum kalsinasi adalah M1 dan massa akhir setelah kalsinasi adalah M2, mengapa rumus konversi (Persamaan 2.3) perlu membagi dengan rasio massa molar CO2 terhadap CaCO3, bukan langsung memakai selisih massa saja?",
      examinerIntent: "Menguji pemahaman stoikiometri di balik rumus, bukan sekadar hafal rumusnya secara mekanis.",
      suggestedAnswer: "Karena selisih massa (M1−M2) hanya menunjukkan massa CO2 yang lepas, sedangkan untuk mengetahui seberapa besar persentase CaCO3 awal yang benar-benar terkonversi, selisih itu perlu dibandingkan dengan massa CaCO3 maksimum yang secara stoikiometri bisa menghasilkan CO2 sebanyak itu. Rasio massa molar M_CO2/M_CaCO3 mengonversi 'massa CO2 yang hilang' menjadi 'setara massa CaCO3 yang terdekomposisi', sehingga hasil akhirnya benar-benar persentase konversi CaCO3, bukan sekadar persentase kehilangan berat.",
      commonMistake: "Menjawab rumus itu 'hanya persentase kehilangan berat' — ini keliru karena rumus secara spesifik mengonversi kehilangan massa CO2 menjadi basis stoikiometri CaCO3."
    },
    {
      difficulty: "Hard",
      question: "Pada Tabel 4.2 (Citeureup), konversi kalsinasi siklus 1 adalah 98,37% tapi turun menjadi 31,36% pada siklus 10. Apa yang FISIK terjadi pada sampel sehingga konversi kalsinasi—bukan hanya konversi karbonasi—juga ikut turun, padahal kalsinasi 'hanya' melepas CO2 yang sudah ada?",
      examinerIntent: "Menguji pemahaman mendalam — banyak mahasiswa hanya bisa menjelaskan penurunan konversi karbonasi, tapi gagal menjelaskan mengapa konversi kalsinasi pun ikut turun drastis.",
      suggestedAnswer: "Konversi kalsinasi dihitung relatif terhadap massa CaCO3 yang ADA di awal siklus tersebut. Karena konversi karbonasi pada siklus sebelumnya sudah jauh menurun (sebagian CaO tidak berhasil bereaksi balik jadi CaCO3), maka pada siklus berikutnya, sebagian besar massa sampel sebenarnya sudah berupa CaO atau material yang sudah tersinter dan tidak murni CaCO3 lagi — sehingga walau dipanaskan, persentase massa yang benar-benar terdekomposisi (relatif terhadap massa sampel saat itu) menjadi lebih kecil. Ini menunjukkan efek kumulatif: degradasi karbonasi pada satu siklus 'mewarisi' masalah ke perhitungan konversi kalsinasi siklus berikutnya.",
      commonMistake: "Menjawab 'karena sintering membuat CaCO3 sulit terurai' saja tanpa menjelaskan keterkaitan rantai antara rendahnya konversi karbonasi siklus sebelumnya dan rendahnya basis massa CaCO3 yang tersedia di siklus berikutnya."
    }
  ],
  selfCheck: SELF_CHECK_DEFAULT
},

/* 12 — Tahap Karbonasi */
{
  slideTitle: "Tahap Karbonasi",
  section: "Bab II",
  understanding: "Karbonasi adalah reaksi eksotermik (ΔH°<0): CaO(s) + CO2(g) → CaCO3(s), berlangsung pada 600-700°C. Reaksinya cepat di awal (kontrol kinetik, permukaan CaO masih terbuka), lalu melambat (kontrol difusi) saat lapisan CaCO3 menebal dan menghalangi CO2 mencapai inti partikel. Konversi karbonasi (X2) dihitung dari Persamaan 2.3' menggunakan rasio massa molar CO2/CaO.",
  whyItMatters: "X2 (konversi karbonasi) adalah parameter PALING krusial di seluruh penelitian — ini yang langsung menentukan daya serap CO2 setiap siklus dan menjadi sumbu utama grafik Gambar 4.2-4.4. Penguji kemungkinan besar akan menanyakan slide ini sebagai dasar memahami semua grafik hasil.",
  analogy: "Karbonasi seperti spons yang baru pertama menyentuh air: di awal, air langsung terserap cepat ke seluruh pori. Tapi begitu permukaan luar spons sudah basah dan agak menggumpal, air berikutnya sulit menembus ke bagian dalam — itulah pergeseran dari 'kontrol kinetik cepat' ke 'kontrol difusi lambat'.",
  presentationScript: "Sebagai kebalikan dari kalsinasi, tahap karbonasi adalah reaksi eksotermik di mana CaO menangkap CO2 membentuk kembali CaCO3, berlangsung pada karbonator bertemperatur 600 sampai 700 derajat Celsius. Reaksi ini memiliki dua rezim: pertama, rezim kinetik cepat ketika permukaan CaO masih terbuka; kedua, rezim difusi lambat ketika lapisan produk CaCO3 mulai menebal dan menghambat CO2 mencapai inti partikel — fenomena ini ditunjukkan secara skematik pada Gambar 2.5. Konversi karbonasi, yang saya simbolkan X2, dihitung dari perubahan massa menggunakan Persamaan 2.3 aksen, dengan rasio massa molar CO2 terhadap CaO. Parameter X2 inilah yang menjadi indikator paling krusial dalam penelitian ini, karena secara langsung menentukan daya serap CO2 pada setiap siklus yang akan saya bahas mendalam di Bab 4.",
  keyPoints: [
    "Reaksi: CaO(s) + CO2(g) → CaCO3(s), eksotermik (ΔH° < 0), pada 600-700°C.",
    "Dua rezim: kinetik cepat (awal) → difusi lambat (saat lapisan CaCO3 menebal).",
    "Persamaan 2.3': X2 = (M2−M1)/M_CO2 ÷ (M1/M_CaO) × 100%.",
    "X2 (konversi karbonasi) = parameter paling krusial, langsung menentukan daya serap CO2."
  ],
  questions: [
    {
      difficulty: "Easy",
      question: "Mengapa reaksi karbonasi disebut eksotermik, dan apa konsekuensinya terhadap kebutuhan panas di karbonator?",
      examinerIntent: "Mengecek pemahaman dasar sifat termodinamika karbonasi dan implikasinya.",
      suggestedAnswer: "Karbonasi eksotermik (ΔH° < 0) berarti reaksi ini melepaskan panas, bukan memerlukan panas dari luar. Konsekuensinya, karbonator tidak memerlukan input panas eksternal sebesar kalsiner — panas yang dilepaskan bahkan bisa dimanfaatkan kembali untuk efisiensi energi sistem.",
      commonMistake: "Menjawab 'karbonasi butuh dipanaskan dari luar' — ini keliru, justru karbonasi melepas panas, kebalikan dari kalsinasi yang membutuhkan panas."
    },
    {
      difficulty: "Medium",
      question: "Apa perbedaan antara 'rezim kinetik cepat' dan 'rezim difusi lambat' pada tahap karbonasi, dan mana yang lebih menentukan nilai konversi akhir pada siklus-siklus akhir (misal siklus 10)?",
      examinerIntent: "Menguji pemahaman mekanisme dua-fase karbonasi dan kaitannya dengan pola degradasi jangka panjang.",
      suggestedAnswer: "Rezim kinetik cepat terjadi saat permukaan CaO masih terbuka, sehingga CO2 bereaksi langsung tanpa hambatan berarti — fase ini mendominasi pada siklus-siklus awal saat luas permukaan aktif masih besar. Rezim difusi lambat terjadi ketika lapisan CaCO3 sudah menebal sehingga CO2 harus berdifusi menembus lapisan tersebut untuk mencapai inti CaO yang belum bereaksi — fase ini semakin mendominasi pada siklus-siklus akhir karena sintering mempersempit pori dan memperpanjang jalur difusi, sehingga konversi total yang dicapai jauh lebih rendah (9,5%-21,4% pada siklus 10 dibanding 48,5%-56,5% pada siklus 1 di berbagai sampel).",
      commonMistake: "Menjelaskan kedua rezim secara terpisah tanpa menghubungkannya ke pola penurunan konversi yang teramati pada Tabel 4.2-4.7 dan Gambar 4.2."
    },
    {
      difficulty: "Hard",
      question: "Pada Tabel 4.8, konversi karbonasi siklus 10 Bayah (21,40%) jauh lebih tinggi dari Citeureup (9,50%), padahal keduanya sama-sama mengalami pergeseran dari kontrol kinetik ke kontrol difusi. Bagaimana Anda menjelaskan perbedaan ini menggunakan konsep rezim karbonasi, bukan hanya menyebut 'Bayah lebih stabil'?",
      examinerIntent: "Menguji kemampuan menjelaskan perbedaan kuantitatif antar sampel menggunakan mekanisme reaksi, bukan jawaban deskriptif dangkal.",
      suggestedAnswer: "Perbedaan ini menunjukkan bahwa transisi dari kontrol kinetik ke kontrol difusi terjadi lebih lambat dan kurang ekstrem pada Bayah dibanding Citeureup. Ini konsisten dengan hasil SEM (Tabel 4.9) yang menunjukkan struktur pori Bayah relatif lebih bertahan terhadap sintering, sehingga jalur difusi CO2 menuju inti partikel CaO tidak menyempit secepat pada Citeureup. Akibatnya, pada siklus ke-10, fraksi reaksi yang masih berada dalam rezim kinetik cepat (sebelum lapisan CaCO3 menutup total) relatif lebih besar pada Bayah, menghasilkan konversi akhir yang lebih tinggi.",
      commonMistake: "Menjawab semata 'karena karakteristik mineral Bayah lebih baik' tanpa mengaitkannya secara eksplisit ke mekanisme kontrol kinetik vs kontrol difusi yang menjadi dasar teori di slide ini."
    }
  ],
  selfCheck: SELF_CHECK_DEFAULT
},

/* 13 — Degradasi Sorben & Kapasitas Serap */
{
  slideTitle: "Degradasi Sorben & Kapasitas Serap",
  section: "Bab II",
  understanding: "Degradasi CaO terjadi karena sintering, penyumbatan pori, abrasi, dan fouling abu. Model semi-empiris Erans dkk. (2016), Persamaan 2.4, memprediksi konversi maksimum siklus ke-N (a_N) menurun tajam di awal lalu mendekati nilai konversi residu (a_∞) — pola yang juga teramati di data eksperimen ini.",
  whyItMatters: "Model a_N ini adalah 'kerangka teori pembanding' untuk hasil eksperimen Anda — saat Bab 4 menunjukkan penurunan tajam di awal lalu melambat, Anda bisa langsung mengaitkannya ke model literatur ini sebagai validasi bahwa hasil eksperimen Anda konsisten dengan teori yang sudah ada, bukan anomali.",
  analogy: "Bayangkan baterai HP yang dipakai isi-ulang berkali-kali: kapasitasnya turun paling cepat di beberapa puluh siklus pengisian pertama, lalu penurunannya melambat dan menetap di angka tertentu (tidak sampai nol). Itulah konversi residu a_∞ — sorben CaO tidak akan jadi nol persen reaktif, tapi menetap di nilai sisa yang relatif stabil.",
  presentationScript: "Selama siklus calcium looping berlangsung, sorben CaO mengalami penurunan reaktivitas bertahap akibat sintering, penyumbatan pori, abrasi, dan kemungkinan fouling abu. Erans dan kawan-kawan pada 2016 mengembangkan model semi-empiris pada Persamaan 2.4 yang banyak direkomendasikan untuk memprediksi kehilangan reaktivitas ini, di mana a_N adalah konversi maksimum pada siklus ke-N, a_0 konversi awal, a_∞ konversi residu, dan k konstanta laju degradasi. Model ini menunjukkan bahwa reaktivitas sorben menurun tajam pada lima sampai sepuluh siklus awal, lalu secara bertahap mendekati nilai asimtotik a_∞ — pola yang juga akan saya tunjukkan konsisten teramati pada data eksperimen di Bab 4.",
  keyPoints: [
    "Penyebab degradasi: sintering, penyumbatan pori, abrasi, fouling abu.",
    "Persamaan 2.4 (Erans dkk., 2016): a_N = [1/(k(1−a0)) + N]⁻¹ + a_∞.",
    "Penurunan terbesar terjadi pada 5-10 siklus awal, lalu melambat menuju a_∞.",
    "a_∞ (konversi residu) tidak nol — sorben tetap punya reaktivitas sisa meski sudah lama dipakai."
  ],
  questions: [
    {
      difficulty: "Easy",
      question: "Sebutkan tiga mekanisme utama penyebab degradasi sorben CaO pada siklus berulang.",
      examinerIntent: "Mengecek hafalan mekanisme degradasi dasar yang akan terus dirujuk di seluruh Bab 4.",
      suggestedAnswer: "Sintering (penyempitan pori & pertumbuhan butir akibat panas berulang), penyumbatan pori oleh lapisan produk karbonat, dan abrasi/fouling akibat siklus mekanis dan termal berulang.",
      commonMistake: "Hanya menyebut 'sintering' saja sebagai satu-satunya penyebab, padahal literatur menyebut beberapa mekanisme yang saling berkontribusi."
    },
    {
      difficulty: "Medium",
      question: "Apa makna fisis dari parameter a_∞ (konversi residu) pada Persamaan 2.4, dan mengapa nilainya tidak nol?",
      examinerIntent: "Menguji pemahaman konseptual terhadap model matematis, bukan sekadar hafal simbol-simbolnya.",
      suggestedAnswer: "a_∞ adalah nilai konversi yang masih tersisa setelah sorben mengalami sangat banyak siklus — merepresentasikan sebagian kecil permukaan aktif CaO yang tetap dapat bereaksi karbonasi meski struktur fisik sorben sudah sangat terdegradasi. Nilainya tidak nol karena sintering dan penutupan pori tidak pernah benar-benar menutup seluruh permukaan reaktif sorben; pada skala laboratorium biasanya masih ditemukan kapasitas residu sekitar 60 mg CO2/g sorben.",
      commonMistake: "Menjawab bahwa a_∞ berarti sorben 'akan berhenti total bereaksi' — ini salah, justru a_∞ menunjukkan nilai sisa stabil yang tetap di atas nol."
    },
    {
      difficulty: "Hard",
      question: "Model Erans dkk. ini direkomendasikan untuk siklus besar (>20 siklus), namun penelitian Anda hanya menguji 10 siklus. Apakah valid menggunakan model ini sebagai pembanding pola data Anda, dan apa yang harus dikomunikasikan dengan jujur ke penguji terkait hal ini?",
      examinerIntent: "Menguji kejujuran ilmiah terhadap batas validitas penggunaan model literatur — pertanyaan jebakan klasik untuk menguji apakah mahasiswa hanya 'mengutip' tanpa memahami batasannya.",
      suggestedAnswer: "Model ini memang dirancang untuk siklus besar (>20), sehingga pada 10 siklus, data eksperimen saya kemungkinan belum mencapai rezim asimtotik a_∞ secara penuh — saya hanya menggunakan model ini sebagai kerangka KUALITATIF untuk menjelaskan BENTUK pola degradasi (cepat di awal, melambat kemudian), bukan untuk melakukan fitting kuantitatif parameter k, a_0, a_∞ dari 10 titik data yang saya miliki. Saya akan menyampaikan ke penguji bahwa kesesuaian dengan model ini bersifat kualitatif/pola, dan disarankan pengujian >10 siklus pada riset lanjutan untuk validasi kuantitatif penuh terhadap model ini — sebagaimana saya cantumkan di bagian Saran.",
      commonMistake: "Mengklaim telah 'memvalidasi' model Erans dkk. secara kuantitatif dari data 10 siklus — ini berlebihan dan rentan dipatahkan karena model tersebut secara eksplisit ditujukan untuk siklus besar (>20)."
    }
  ],
  selfCheck: SELF_CHECK_DEFAULT
},

/* 14 — Prinsip Fluidisasi */
{
  slideTitle: "Prinsip Fluidisasi",
  section: "Bab II",
  understanding: "Fluidisasi terjadi ketika gaya drag aliran gas ke atas menyamai berat efektif partikel padat, membuat bed padatan berperilaku seperti fluida. Bilangan Archimedes (Ar, Persamaan 2.8) dan korelasi Wen & Yu (Persamaan 2.9) dipakai untuk menghitung kecepatan minimum fluidisasi (Umf) — dasar penentuan laju alir gas operasi reaktor di Bab 3.",
  whyItMatters: "Slide ini adalah jembatan teori-ke-praktik: tanpa memahami Ar dan Umf di sini, empat slide derivasi rumus di Bab 3 (langkah 1-4 menghitung Umf) akan terasa seperti hafalan rumus tanpa makna. Penguji sering menjadikan slide fluidisasi sebagai 'pintu masuk' untuk menguji pemahaman matematis-fisis mahasiswa Teknik Mesin.",
  analogy: "Fluidisasi seperti meniup tumpukan pasir di dasar gelas berisi air dari bawah: jika hembusan terlalu lemah, pasir tetap diam (fixed bed); begitu hembusan cukup kuat, pasir mulai 'melayang' dan bergerak seperti cairan mendidih (fluidized) — itulah kecepatan minimum fluidisasi, Umf.",
  presentationScript: "Reaktor pada penelitian ini dioperasikan sebagai fluidized bed, sehingga penting memahami prinsip fluidisasi. Fluidisasi terjadi ketika gaya drag aliran gas ke atas sebanding dengan berat efektif partikel, titik inilah yang disebut kecepatan minimum fluidisasi, Umf. Untuk menentukan Umf secara teoritis, digunakan bilangan Archimedes pada Persamaan 2.8, yang menyatakan rasio gaya gravitasi terhadap gaya viskos pada partikel tersuspensi, kemudian disubstitusikan ke korelasi empiris Wen dan Yu pada Persamaan 2.9 untuk memperoleh bilangan Reynolds pada kondisi minimum fluidisasi. Kedua persamaan inilah yang akan menjadi basis penetapan laju alir operasi sebesar dua kali Umf pada Bab 3, agar partikel batu kapur benar-benar berada dalam kondisi terfluidisasi optimal selama proses kalsinasi-karbonasi.",
  keyPoints: [
    "Fluidisasi: gaya drag gas ke atas = berat efektif partikel, pada kecepatan minimum fluidisasi (Umf).",
    "Persamaan 2.8: bilangan Archimedes (Ar) — rasio gaya gravitasi terhadap gaya viskos.",
    "Persamaan 2.9: korelasi Wen & Yu — menghubungkan Ar dengan Re_p,mf untuk mencari Umf.",
    "Klasifikasi Geldart (Gambar 2.7) & rezim aliran (Gambar 2.8) menentukan perilaku fluidisasi partikel."
  ],
  questions: [
    {
      difficulty: "Easy",
      question: "Apa yang dimaksud dengan kecepatan minimum fluidisasi (Umf)?",
      examinerIntent: "Mengecek pemahaman definisi dasar konsep fluidisasi.",
      suggestedAnswer: "Umf adalah kecepatan superfisial gas minimum yang dibutuhkan agar gaya drag aliran gas ke atas menyamai berat efektif partikel, sehingga bed padatan mulai berperilaku seperti fluida (terfluidisasi).",
      commonMistake: "Menjawab Umf sebagai 'kecepatan gas paling cepat yang dipakai di reaktor' — padahal Umf adalah titik AWAL/batas minimum terjadinya fluidisasi, bukan kecepatan operasi aktual (yang justru ditetapkan 2xUmf)."
    },
    {
      difficulty: "Medium",
      question: "Mengapa diperlukan dua langkah perhitungan (bilangan Archimedes lalu korelasi Wen & Yu) untuk mendapatkan Umf, bukan menghitung Umf secara langsung?",
      examinerIntent: "Menguji pemahaman alur logis perhitungan, bukan hafalan urutan rumus semata.",
      suggestedAnswer: "Karena Umf tidak memiliki rumus closed-form langsung dari sifat fisik partikel dan gas; bilangan Archimedes (Ar) terlebih dahulu dihitung dari sifat-sifat yang terukur langsung (densitas, diameter partikel, viskositas gas), kemudian Ar ini disubstitusikan ke korelasi empiris Wen & Yu untuk memperoleh bilangan Reynolds pada kondisi minimum fluidisasi (Re_p,mf), yang baru kemudian dipakai untuk menghitung Umf melalui definisi bilangan Reynolds. Ar berfungsi sebagai variabel perantara tak-berdimensi yang menjembatani sifat fisik dengan korelasi empiris.",
      commonMistake: "Menjawab 'karena itu urutan rumus di textbook' tanpa menjelaskan bahwa Ar adalah variabel tak-berdimensi perantara yang dibutuhkan korelasi Wen & Yu."
    },
    {
      difficulty: "Hard",
      question: "Korelasi Wen & Yu bersifat empiris untuk rentang ukuran dan jenis partikel tertentu. Apa risiko menerapkannya langsung pada partikel batu kapur tambang yang bentuknya tidak benar-benar bola sempurna seperti yang diasumsikan dalam perhitungan Anda?",
      examinerIntent: "Menguji kesadaran terhadap asumsi penyederhanaan (idealisasi bentuk partikel) yang mendasari seluruh perhitungan Umf di Bab 3.",
      suggestedAnswer: "Risikonya, partikel batu kapur hasil pengayakan memiliki bentuk tidak beraturan (angular, bukan bola sempurna), sehingga nilai Umf hasil perhitungan teoritis berbasis asumsi bola sempurna bisa berbeda dari Umf aktual di reaktor. Karena itu, penelitian ini tidak hanya mengandalkan perhitungan teoritis, tetapi juga melakukan verifikasi visual langsung (Gambar 3.12) dengan mengamati perilaku bed pada laju alir 1xUmf dan 2xUmf, untuk memastikan kondisi fluidisasi benar-benar tercapai di reaktor riil, bukan hanya berdasar angka di atas kertas.",
      commonMistake: "Menjawab bahwa hasil perhitungan Umf 'pasti akurat 100%' tanpa mengakui keterbatasan asumsi bentuk bola sempurna, dan tanpa menyebut bahwa verifikasi visual dilakukan justru untuk mengonfirmasi keterbatasan ini."
    }
  ],
  selfCheck: SELF_CHECK_DEFAULT
},

/* 15 — Karakterisasi Material (XRD/SEM-EDS) */
{
  slideTitle: "Karakterisasi Material",
  section: "Bab II",
  understanding: "XRD memanfaatkan Hukum Bragg (nλ=2dsinθ) untuk mengidentifikasi fasa kristalin (CaCO3/CaO/Ca(OH)2) dari posisi & intensitas puncak difraksi. SEM melihat morfologi permukaan (pori, sintering, aglomerasi). EDS mengukur komposisi unsur (Ca, O, C) untuk memvalidasi pelepasan/penangkapan CO2 secara kuantitatif.",
  whyItMatters: "Tiga metode ini adalah 'alat bukti' independen yang saling menguatkan temuan data massa di Bab 4 — kalau data massa menunjukkan tren penurunan daya serap, XRD membuktikan secara fasa kristalin, SEM membuktikan secara morfologi, dan EDS membuktikan secara komposisi unsur. Penguji akan menilai apakah Anda paham KENAPA tiga metode dipakai bersamaan, bukan hanya satu saja.",
  analogy: "Anggap XRD seperti memeriksa 'KTP/kartu identitas' fasa kristal sampel (fasa apa yang dominan), SEM seperti melihat 'foto wajah/lanskap permukaan' sampel dari dekat, dan EDS seperti tes 'kandungan gizi/bahan penyusun' sampel — tiga sudut pandang berbeda untuk satu objek yang sama.",
  presentationScript: "Untuk memvalidasi perubahan yang terjadi pada sorben, penelitian ini menggunakan tiga metode karakterisasi. X-Ray Diffraction atau XRD memanfaatkan Hukum Bragg pada Persamaan 2.11 untuk mengidentifikasi fasa kristalin seperti CaCO3, CaO, dan Ca(OH)2 dari posisi serta intensitas puncak difraksi. Scanning Electron Microscopy atau SEM digunakan untuk mengamati morfologi permukaan, seperti pembentukan pori, sintering, dan aglomerasi partikel. Sementara itu, Energy Dispersive Spectroscopy atau EDS mengukur komposisi unsur seperti kalsium, oksigen, dan karbon, untuk memvalidasi secara kuantitatif terjadinya pelepasan maupun penangkapan CO2. Ketiga metode inilah yang akan saling menguatkan satu sama lain dalam menjelaskan hasil data massa pada Bab 4.",
  keyPoints: [
    "Hukum Bragg (Pers. 2.11): nλ = 2d sinθ — dasar identifikasi fasa kristal via XRD.",
    "XRD → identifikasi fasa (CaCO3/CaO/Ca(OH)2) & kristalinitas.",
    "SEM → morfologi permukaan (pori, sintering, aglomerasi).",
    "EDS → komposisi unsur (Ca, O, C) untuk validasi kuantitatif pelepasan/penangkapan CO2."
  ],
  questions: [
    {
      difficulty: "Easy",
      question: "Apa fungsi utama masing-masing dari XRD, SEM, dan EDS dalam penelitian ini?",
      examinerIntent: "Mengecek pemahaman dasar peran tiga metode karakterisasi.",
      suggestedAnswer: "XRD mengidentifikasi fasa kristalin (CaCO3/CaO/Ca(OH)2); SEM mengamati morfologi/struktur permukaan partikel (pori, sintering, aglomerasi); EDS mengukur komposisi unsur kimia (Ca, O, C) pada sampel.",
      commonMistake: "Menyamakan fungsi SEM dan EDS sebagai satu hal yang sama, padahal SEM untuk gambar morfologi sementara EDS untuk komposisi unsur (meski sering dilakukan dalam satu alat bersamaan)."
    },
    {
      difficulty: "Medium",
      question: "Mengapa penelitian ini tidak cukup hanya mengandalkan data perubahan massa untuk membuktikan terjadinya kalsinasi-karbonasi, sehingga perlu ditambah XRD, SEM, dan EDS?",
      examinerIntent: "Menguji pemahaman tentang triangulasi metode dalam validasi ilmiah, bukan sekadar mengikuti prosedur baku.",
      suggestedAnswer: "Karena perubahan massa hanya menunjukkan ADA perubahan, tapi tidak membuktikan SECARA LANGSUNG bahwa perubahan itu disebabkan oleh transformasi fasa CaCO3⇌CaO yang diharapkan — bisa saja disebabkan faktor lain seperti kehilangan partikel halus atau kelembapan. XRD membuktikan secara langsung perubahan struktur kristal, SEM membuktikan perubahan morfologi fisik, dan EDS membuktikan perubahan komposisi unsur — ketiganya bersama-sama memberi bukti yang lebih kuat dan saling memverifikasi dibanding hanya mengandalkan satu jenis data.",
      commonMistake: "Menjawab 'agar penelitian lebih lengkap' secara umum tanpa menjelaskan bahwa data massa sendiri rawan ambigu/multitafsir tanpa dukungan bukti struktural dan komposisi."
    },
    {
      difficulty: "Hard",
      question: "EDS bersifat lokal (mengukur titik kecil pada permukaan sampel) dan semi-kuantitatif. Bagaimana keterbatasan ini memengaruhi keandalan klaim Anda di Bab 4 terkait perubahan komposisi karbon pada sampel Padang?",
      examinerIntent: "Menguji kesadaran terhadap keterbatasan metodologis spesifik EDS — sering ditanyakan sebagai 'jebakan' kritis oleh penguji yang familiar dengan karakterisasi material.",
      suggestedAnswer: "Karena EDS hanya mengambil sampel komposisi pada titik/area kecil yang mungkin tidak merepresentasikan seluruh permukaan sampel secara homogen, dan sifatnya semi-kuantitatif (bukan analisis kimia basah presisi tinggi), hasil EDS pada sampel Padang (misalnya penurunan C dari 19,02% ke 2,46% setelah kalsinasi) saya gunakan sebagai DATA PENDUKUNG yang memperkuat tren dari data massa dan XRD, bukan sebagai satu-satunya dasar kuantitatif penentuan kapasitas serap CO2. Inilah yang secara eksplisit saya sebutkan di pembahasan EDS Bab 4 — bahwa EDS tidak dijadikan dasar tunggal karena karakteristik lokal dan semi-kuantitatifnya.",
      commonMistake: "Menjawab bahwa EDS memberikan angka komposisi yang 'pasti akurat dan representatif' untuk seluruh sampel — ini bertentangan dengan sifat dasar EDS yang bersifat lokal/titik, bukan pengukuran bulk."
    }
  ],
  selfCheck: SELF_CHECK_DEFAULT
},

/* 16 — Diagram Alir Penelitian */
{
  slideTitle: "Diagram Alir Penelitian",
  section: "Bab III",
  understanding: "Penelitian berjalan Januari-Juni: mulai studi literatur & persiapan 6 sampel, karakterisasi awal (XRD/SEM-EDS), penyetelan reaktor fluidized bed, lalu loop inti kalsinasi→karbonasi diulang 10 kali per sampel, diakhiri analisis data dan karakterisasi akhir.",
  whyItMatters: "Slide ini menunjukkan bahwa penelitian punya struktur waktu dan urutan logis yang jelas (bukan sekadar 'coba-coba') — penting untuk menjawab pertanyaan penguji soal manajemen waktu dan urutan kerja eksperimen yang sistematis.",
  analogy: null,
  presentationScript: "Memasuki Bab 3 Metodologi Penelitian, tahapan pelaksanaan penelitian ini dirangkum dalam diagram alir pada Gambar 3.1. Penelitian berjalan dari Januari hingga Juni, dimulai dari studi literatur dan persiapan enam sampel batu kapur, dilanjutkan karakterisasi material sebelum percobaan menggunakan XRD dan SEM-EDS, penyetelan reaktor fluidized bed, kemudian tahap inti berupa pengulangan loop kalsinasi-karbonasi sebanyak sepuluh kali untuk setiap sampel. Setelah seluruh siklus selesai, dilakukan analisis data per sampel dan antar sampel, ditutup dengan karakterisasi material setelah percobaan. Tahapan-tahapan inilah yang akan saya jelaskan lebih detail pada slide-slide berikutnya.",
  keyPoints: [
    "Jadwal: Januari (persiapan & karakterisasi awal) hingga Juni (penyusunan laporan).",
    "Tahap inti: loop kalsinasi → karbonasi, diulang 10 kali per sampel.",
    "6 sampel diuji secara berurutan dengan kemungkinan overlap antar tahap untuk efisiensi waktu.",
    "Diakhiri analisis data & karakterisasi material pasca-percobaan."
  ],
  questions: [
    {
      difficulty: "Easy",
      question: "Sebutkan urutan tahapan utama penelitian ini dari awal hingga akhir.",
      examinerIntent: "Mengecek pemahaman alur kerja penelitian secara kronologis.",
      suggestedAnswer: "Studi literatur & persiapan sampel → karakterisasi awal (XRD/SEM-EDS) → penyetelan reaktor → loop kalsinasi-karbonasi 10 siklus per sampel → analisis data → karakterisasi akhir → penyusunan laporan.",
      commonMistake: "Melompati tahap karakterisasi awal (sebelum siklus) dan langsung menyebut siklus kalsinasi-karbonasi, padahal karakterisasi raw material penting sebagai data pembanding pada Bab 4."
    },
    {
      difficulty: "Medium",
      question: "Mengapa karakterisasi material dilakukan dua kali — sebelum dan setelah rangkaian siklus — bukan hanya sekali di akhir?",
      examinerIntent: "Menguji pemahaman desain eksperimen dengan kontrol pembanding (baseline vs setelah perlakuan).",
      suggestedAnswer: "Karakterisasi sebelum siklus diperlukan untuk mendapatkan data baseline (kondisi awal mineralogi, morfologi, dan komposisi raw material), sehingga perubahan yang ditemukan setelah karakterisasi akhir bisa dibandingkan secara valid dan dipastikan benar-benar disebabkan oleh proses kalsinasi-karbonasi berulang, bukan variasi alami antar sampel yang sudah ada sejak awal.",
      commonMistake: "Menjawab 'agar datanya lebih banyak' tanpa menyebut konsep baseline/pembanding yang menjadi alasan metodologis sebenarnya."
    },
    {
      difficulty: "Hard",
      question: "Diagram alir menyebut adanya 'tumpang tindih (overlapping) tahap tertentu untuk efisiensi waktu'. Apa risiko metodologis dari overlapping ini terhadap validitas perbandingan antar sampel, dan bagaimana Anda memastikan risiko itu tidak memengaruhi hasil?",
      examinerIntent: "Menguji kemampuan berpikir kritis terhadap trade-off antara efisiensi praktis dan kontrol eksperimen yang ketat.",
      suggestedAnswer: "Risiko utamanya adalah variasi kondisi non-terkontrol antar waktu pengujian sampel berbeda (misalnya kalibrasi alat, kondisi lingkungan, atau drift instrumen) jika dua sampel diuji pada periode yang tumpang tindih namun tidak benar-benar bersamaan. Namun, karena parameter operasi (temperatur, waktu tahan, komposisi gas, laju alir, massa sampel) telah distandarkan dan ditetapkan tetap untuk semua sampel (Tabel 4.1), serta flowmeter dan timbangan telah dikalibrasi (dijelaskan di slide kalibrasi), variasi akibat overlapping waktu pengujian diminimalkan. Overlapping di sini lebih merujuk pada tumpang tindih TAHAP PERSIAPAN administratif (misalnya menyiapkan sampel berikutnya saat sampel sebelumnya masih diuji), bukan menjalankan dua reaktor pengujian secara fisik bersamaan dengan kondisi berbeda.",
      commonMistake: "Menjawab seolah overlapping berarti dua sampel diuji bersamaan di reaktor yang sama — ini keliru, karena pengujian kalsinasi-karbonasi tetap dilakukan satu per satu secara berurutan dengan parameter tetap, overlapping hanya pada penjadwalan tahap-tahap administratif."
    }
  ],
  selfCheck: SELF_CHECK_DEFAULT
},

/* 17 — Persiapan Sampel */
{
  slideTitle: "Persiapan Sampel",
  section: "Bab III",
  understanding: "6 sampel batu kapur (Bayah, Cilacap, Citeureup, Narogong, Padang, Tuban) dikumpulkan sebagai raw material, disimpan dalam wadah tertutup untuk mencegah kontaminasi, lalu diayak (sieve test) dengan mesh 120 selama 30 menit untuk mendapatkan partikel <250 µm (rerata 187,5 µm).",
  whyItMatters: "Persiapan sampel yang konsisten adalah dasar validitas seluruh perbandingan antar sumber batu kapur — kalau ukuran partikel atau cara penyimpanan berbeda antar sampel, perbedaan hasil di Bab 4 bisa disebabkan faktor preparasi, bukan karakteristik mineral asli. Penguji sering menguji pemahaman 'kontrol variabel' lewat slide ini.",
  analogy: "Seperti menyaring kopi: ukuran bubuk kopi (partikel batu kapur) yang seragam memastikan ekstraksi (reaksi kalsinasi-karbonasi) berlangsung merata di semua sampel — kalau ukurannya berbeda-beda, hasil seduhan (data) jadi tidak adil untuk dibandingkan.",
  presentationScript: "Material batu kapur penelitian ini diperoleh dari enam lokasi tambang berbeda di Indonesia: Bayah, Cilacap, Citeureup, Narogong, Padang, dan Tuban. Setiap sampel dikumpulkan dalam kondisi raw material, disimpan dalam wadah tertutup untuk mencegah kontaminasi dan perubahan kadar kelembapan. Sebelum digunakan, seluruh sampel diayak menggunakan sieve shaker dengan mesh 120 selama 30 menit untuk memperoleh distribusi partikel di bawah 250 mikrometer, dengan rerata 187,5 mikrometer, sesuai kebutuhan reaksi kalsinasi dan karbonasi. Keseragaman ukuran partikel ini penting agar kondisi bed di reaktor relatif sama untuk seluruh sampel, sehingga perbedaan hasil di Bab 4 dapat dikaitkan dengan karakteristik mineral masing-masing sumber, bukan perbedaan ukuran partikel.",
  keyPoints: [
    "6 sumber: Bayah, Cilacap, Citeureup, Narogong, Padang, Tuban.",
    "Disimpan dalam wadah tertutup — mencegah kontaminasi & perubahan kelembapan.",
    "Sieve test: mesh 120, 30 menit → partikel <250 µm, rerata 187,5 µm.",
    "Verifikasi manual pasca-ayak untuk memastikan tidak ada partikel halus tertahan akibat aglomerasi."
  ],
  questions: [
    {
      difficulty: "Easy",
      question: "Berapa lama proses pengayakan dilakukan dan berapa ukuran mesh yang digunakan?",
      examinerIntent: "Mengecek detail prosedural dasar persiapan sampel.",
      suggestedAnswer: "Pengayakan dilakukan selama 30 menit menggunakan sieve shaker dengan mesh 120, menghasilkan partikel berukuran di bawah 250 mikrometer (rerata 187,5 µm).",
      commonMistake: "Tertukar angka mesh (120) dengan ukuran partikel akhir (187,5 µm/<250 µm) — keduanya adalah angka berbeda yang saling berkaitan tapi bukan nilai yang sama."
    },
    {
      difficulty: "Medium",
      question: "Mengapa sampel disimpan dalam wadah tertutup sebelum pengujian, dan apa yang terjadi pada batu kapur jika dibiarkan terbuka terhadap udara dalam waktu lama?",
      examinerIntent: "Menguji pemahaman tentang reaktivitas CaO/CaCO3 terhadap kelembapan dan CO2 atmosfer, yang relevan juga untuk saran penelitian di Bab 5.",
      suggestedAnswer: "Wadah tertutup mencegah kontaminasi partikel asing dan menjaga kadar kelembapan tetap stabil sebelum pengujian. Jika dibiarkan terbuka, sampel (terutama setelah kalsinasi menjadi CaO) berisiko menyerap uap air dari udara membentuk Ca(OH)2 melalui hidrasi, atau menyerap kembali CO2 atmosfer melalui rekarbonasi parsial — keduanya akan mengganggu akurasi pengukuran massa dan komposisi sampel pada tahap pengujian berikutnya.",
      commonMistake: "Menjawab hanya 'agar tidak kotor/terkontaminasi debu' tanpa menyebut risiko spesifik hidrasi CaO atau rekarbonasi yang relevan secara kimiawi pada penelitian ini."
    },
    {
      difficulty: "Hard",
      question: "Sampel diambil sebagai representasi tunggal dari masing-masing 6 lokasi tambang, tanpa pengulangan sampling pada lokasi yang sama. Apa konsekuensi terhadap generalisasi klaim 'batu kapur Bayah lebih stabil dari Citeureup' jika variasi internal dalam satu lokasi tambang ternyata signifikan?",
      examinerIntent: "Menguji kesadaran terhadap keterbatasan representativitas sampling — pertanyaan yang menantang validitas eksternal kesimpulan perbandingan antar sumber.",
      suggestedAnswer: "Karena hanya satu batch sampel diambil per lokasi tanpa replikasi, klaim perbandingan kestabilan antar sumber (misalnya Bayah vs Citeureup) sesungguhnya merepresentasikan satu titik sampling, bukan rata-rata statistik dari variasi internal tambang tersebut. Jika variasi mineralogi dalam satu lokasi tambang ternyata besar, generalisasi 'batu kapur dari sumber X selalu lebih stabil' menjadi kurang kuat secara statistik. Inilah yang secara jujur saya akui sebagai keterbatasan, dan menjadi dasar saran replikasi sampel pada Bab 5 — agar variasi eksperimen dan ketidakseragaman material dapat dievaluasi lebih baik melalui analisis statistik (rata-rata dan deviasi).",
      commonMistake: "Mengklaim hasil perbandingan antar 6 sumber ini sudah representatif secara statistik untuk seluruh tambang di lokasi tersebut — ini melebihi apa yang bisa dibuktikan dari desain sampling satu-batch-per-lokasi."
    }
  ],
  selfCheck: SELF_CHECK_DEFAULT
},

/* 18 — Konfigurasi Alat Uji (reaktor) */
{
  slideTitle: "Konfigurasi Alat Uji",
  section: "Bab III",
  understanding: "Reaktor MTI OTF-1200X yang awalnya horizontal dimodifikasi menjadi vertikal agar berfungsi sebagai fluidized bed. Tabung reaktor berbahan kuarsa (tahan 1200°C), diameter dalam 44 mm, panjang 600 mm — dipilih karena tahan panas tinggi dan inert secara kimia terhadap gas reaktan.",
  whyItMatters: "Modifikasi orientasi reaktor (horizontal→vertikal) adalah keputusan desain eksperimen yang harus bisa Anda pertanggungjawabkan — penguji bisa menanyakan mengapa reaktor komersial (yang aslinya horizontal) perlu diubah, dan apakah modifikasi ini memengaruhi validitas hasil dibanding pakai reaktor fluidized bed komersial langsung.",
  analogy: "Mengubah reaktor horizontal menjadi vertikal itu seperti mengubah panci datar jadi gelas tinggi: pada posisi horizontal, partikel hanya bisa 'tergeletak' di dasar; pada posisi vertikal dengan gas dari bawah, partikel bisa 'melayang naik' seperti gelembung soda — itulah yang dibutuhkan supaya fluidisasi bisa terjadi.",
  presentationScript: "Reaktor yang digunakan merupakan hasil modifikasi dari reaktor tipe MTI OTF-1200X, yang semula dirancang horizontal, kemudian diadaptasi menjadi konfigurasi vertikal agar dapat dioperasikan sebagai reaktor fluidized bed — sehingga aliran gas reaktan mampu mengangkat dan mengubah perilaku partikel batu kapur menjadi keadaan terfluidisasi. Tabung reaktornya berbahan kuarsa dengan diameter luar 50 milimeter, diameter dalam 44 milimeter, dan panjang 600 milimeter, dipilih karena tahan temperatur tinggi hingga 1200 derajat Celsius serta inert secara kimia terhadap gas reaktan. Konfigurasi fluidized bed ini dipilih karena menawarkan keunggulan peningkatan laju perpindahan panas dan massa dibanding reaktor fixed bed, akibat bertambahnya luas permukaan kontak antara partikel dan aliran gas.",
  keyPoints: [
    "Reaktor MTI OTF-1200X dimodifikasi dari horizontal → vertikal fluidized bed.",
    "Tabung kuarsa: diameter dalam 44 mm, panjang 600 mm, tahan hingga 1200°C.",
    "Kuarsa dipilih karena tahan panas tinggi & inert kimiawi terhadap gas reaktan.",
    "Fluidized bed > fixed bed dalam laju perpindahan panas & massa (luas kontak gas-partikel lebih besar)."
  ],
  questions: [
    {
      difficulty: "Easy",
      question: "Mengapa tabung reaktor dipilih berbahan kuarsa, bukan logam biasa?",
      examinerIntent: "Mengecek pemahaman dasar pemilihan material berdasarkan sifat tahan panas dan inert kimia.",
      suggestedAnswer: "Karena kuarsa memiliki ketahanan termal yang baik (tahan hingga 1200°C) dan bersifat inert terhadap reaksi kimia pada temperatur operasi yang digunakan, sehingga tidak ikut bereaksi atau terkorosi oleh gas CO2/N2 dan sampel batu kapur selama proses.",
      commonMistake: "Menjawab 'karena kuarsa lebih murah' — alasan utamanya justru ketahanan termal dan sifat inert kimia, bukan pertimbangan biaya."
    },
    {
      difficulty: "Medium",
      question: "Apa keuntungan konfigurasi fluidized bed dibandingkan fixed bed untuk reaksi kalsinasi-karbonasi pada penelitian ini?",
      examinerIntent: "Menguji pemahaman alasan teknis pemilihan jenis reaktor, terkait langsung dengan prinsip fluidisasi di Bab 2.",
      suggestedAnswer: "Pada fluidized bed, partikel bergerak dan tersuspensi oleh aliran gas dari bawah, sehingga luas permukaan kontak antara gas reaktan (N2/CO2) dan partikel jauh lebih besar dan merata dibanding fixed bed di mana partikel diam menggumpal. Ini meningkatkan laju perpindahan panas dan massa, membuat reaksi kalsinasi dan karbonasi berlangsung lebih efektif dan seragam di seluruh bed.",
      commonMistake: "Menjawab 'fluidized bed lebih modern/canggih' tanpa menjelaskan mekanisme spesifik (luas kontak gas-partikel, perpindahan panas-massa) yang menjadi alasan teknisnya."
    },
    {
      difficulty: "Hard",
      question: "Reaktor ini adalah hasil modifikasi (horizontal menjadi vertikal), bukan reaktor fluidized bed yang didesain dari awal untuk tujuan tersebut. Apa potensi keterbatasan teknis dari pendekatan modifikasi ini dibanding reaktor fluidized bed yang didesain native, dan bagaimana penelitian ini mengatasinya?",
      examinerIntent: "Menguji kesadaran terhadap keterbatasan instrumen eksperimen yang sering jadi sasaran pertanyaan kritis penguji terhadap validitas alat uji.",
      suggestedAnswer: "Reaktor hasil modifikasi berpotensi memiliki distribusi aliran gas yang kurang optimal dibanding desain native, misalnya terkait keseragaman tekanan di seluruh penampang bed. Penelitian ini mengatasinya dengan menambahkan komponen pendukung seperti quartz frits sebagai distributor aliran gas agar pola fluidisasi terbentuk stabil, serta melakukan VERIFIKASI VISUAL langsung (Gambar 3.12) pada laju 1xUmf dan 2xUmf untuk memastikan fluidisasi benar-benar tercapai secara homogen di reaktor hasil modifikasi ini, bukan hanya mengandalkan asumsi teoritis dari desain reaktor komersial aslinya.",
      commonMistake: "Menjawab bahwa modifikasi reaktor 'tidak ada bedanya' dengan reaktor fluidized bed native — ini mengabaikan bahwa verifikasi visual khusus memang dilakukan justru karena reaktor ini adalah hasil adaptasi, bukan desain asli untuk fluidized bed."
    }
  ],
  selfCheck: SELF_CHECK_DEFAULT
},

/* 19 — Sistem Aliran Gas */
{
  slideTitle: "Sistem Aliran Gas",
  section: "Bab III",
  understanding: "N2 (atmosfer inert, kalsinasi) dan CO2 (gas reaktan, karbonasi) diatur lewat flowmeter Wiebrock (CO2: 0,3-3 Nl/min; N2: 3-15 Nl/min), dikalibrasi dengan kalibrator gelembung sabun (akurasi ±2%) agar laju alir gas presisi. Gas dialirkan via selang HDPE tahan tekanan & temperatur operasi.",
  whyItMatters: "Kalibrasi flowmeter adalah jaminan bahwa angka 'Komposisi gas 16,67% CO2' di Tabel 4.1 benar-benar akurat di lapangan, bukan sekadar nilai yang diset di alat. Tanpa kalibrasi, klaim komposisi gas karbonasi yang presisi tidak punya dasar validitas pengukuran.",
  analogy: "Flowmeter yang tidak dikalibrasi itu seperti speedometer motor yang sudah lama tidak diservis — angkanya mungkin tampak masuk akal, tapi bisa drift (melenceng) dari kecepatan aktual sedikit demi sedikit. Kalibrasi gelembung sabun adalah cara 'mencocokkan' speedometer itu dengan jarak tempuh sebenarnya.",
  presentationScript: "Sistem aliran gas penelitian ini menggunakan dua jenis gas: nitrogen sebagai atmosfer inert pada tahap kalsinasi, dan CO2 sebagai gas reaktan pada tahap karbonasi. Pengaturan laju aliran dilakukan menggunakan flowmeter Wiebrock, dengan rentang pengukuran 0,3 sampai 3 Normal liter per menit untuk CO2 dan 3 sampai 15 Normal liter per menit untuk N2. Agar pembacaan laju aliran ini akurat, flowmeter dikalibrasi menggunakan kalibrator gelembung sabun yang memiliki ketidakpastian hanya kurang lebih 2 persen dari volume yang ditandai, mengikuti Persamaan 3.1, karena flowmeter yang tidak dikalibrasi cenderung mengalami drift akibat keausan dan kontaminasi. Gas kemudian dialirkan melalui selang High Density Polyethylene yang tahan tekanan dan temperatur operasi.",
  keyPoints: [
    "N2 = atmosfer inert (kalsinasi); CO2 = gas reaktan (karbonasi).",
    "Flowmeter Wiebrock: CO2 0,3-3 Nl/min; N2 3-15 Nl/min.",
    "Kalibrasi pakai bubble film calibrator (akurasi ±2%), Persamaan 3.1: Q = 60×(V/t).",
    "Selang HDPE — tahan tekanan & temperatur operasi, inert terhadap gas yang dialirkan."
  ],
  questions: [
    {
      difficulty: "Easy",
      question: "Gas apa yang digunakan pada tahap kalsinasi dan tahap karbonasi, dan apa peran masing-masing?",
      examinerIntent: "Mengecek pemahaman dasar fungsi gas pada dua tahap reaksi.",
      suggestedAnswer: "Pada kalsinasi digunakan N2 sebagai atmosfer inert untuk mencegah oksidasi dan menjaga tekanan parsial CO2 tetap rendah. Pada karbonasi digunakan campuran N2 dan CO2, dengan CO2 berperan sebagai gas reaktan yang ditangkap oleh CaO.",
      commonMistake: "Menjawab CO2 digunakan murni 100% pada karbonasi — padahal komposisinya adalah campuran 83,33% N2 + 16,67% CO2, bukan CO2 murni."
    },
    {
      difficulty: "Medium",
      question: "Mengapa kalibrasi flowmeter penting dilakukan sebelum eksperimen, dan apa dampaknya jika flowmeter mengalami drift tanpa dikalibrasi?",
      examinerIntent: "Menguji pemahaman tentang pentingnya akurasi instrumen terhadap validitas keseluruhan eksperimen.",
      suggestedAnswer: "Kalibrasi memastikan pembacaan laju aliran sesuai kenyataan, karena flowmeter yang tidak dikalibrasi cenderung drift akibat keausan atau kontaminasi seiring waktu. Jika dibiarkan tanpa kalibrasi, kesalahan kecil pada laju aliran gas (misalnya 0,3%) dapat menyebabkan perbedaan besar pada neraca massa dan komposisi gas aktual yang dialirkan, sehingga data konversi dan daya serap CO2 yang dihitung dari massa sampel menjadi tidak akurat.",
      commonMistake: "Menjawab 'agar alat tidak rusak' — kalibrasi sebenarnya bertujuan memastikan AKURASI PEMBACAAN, bukan mencegah kerusakan fisik alat."
    },
    {
      difficulty: "Hard",
      question: "Komposisi karbonasi ditetapkan 16,67% CO2 untuk mendekati kondisi gas buang industri semen. Tetapi dalam kondisi industri riil, gas buang juga mengandung uap air, SOx, dan NOx yang tidak disimulasikan di reaktor laboratorium ini. Bagaimana ketidakhadiran komponen-komponen ini memengaruhi validitas eksternal hasil penelitian Anda terhadap kondisi industri sesungguhnya?",
      examinerIntent: "Menguji kesadaran terhadap simplifikasi kondisi eksperimen dibanding kompleksitas gas buang industri riil — pertanyaan yang menguji pemahaman batasan validitas eksternal.",
      suggestedAnswer: "Karena reaktor laboratorium hanya mensimulasikan komposisi CO2-N2 tanpa SOx, NOx, atau uap air, hasil penelitian ini merepresentasikan kondisi IDEAL penangkapan CO2 murni oleh CaO, belum memperhitungkan reaksi kompetitif seperti sulfatasi (yang menurut literatur Blamey dkk. dapat menghambat reaktivitas sorben) atau efek hidrasi dari uap air gas buang riil. Karena itu, daya serap CO2 yang diukur di penelitian ini berpotensi lebih optimistis dibanding performa aktual di gas buang industri yang sesungguhnya. Ini menjadi salah satu keterbatasan penelitian yang relevan untuk dikaji pada penelitian lanjutan dengan komposisi gas buang yang lebih representatif.",
      commonMistake: "Menjawab bahwa hasil penelitian ini 'pasti berlaku sama' pada kondisi gas buang industri riil — ini mengabaikan efek reaksi kompetitif (sulfatasi) dan kontaminan lain yang tidak disimulasikan."
    }
  ],
  selfCheck: SELF_CHECK_DEFAULT
},

/* 20 — Instrumen & Set-up Alat */
{
  slideTitle: "Instrumen & Set-up Alat",
  section: "Bab III",
  understanding: "Massa sampel diukur dengan timbangan digital presisi 0,001 gram sebelum dan setelah setiap tahap reaksi. Set-up lengkap terdiri dari tabung reaktor kuarsa, tungku pemanas, pengendali temperatur, dan sistem pasok gas N2/CO2 — semuanya terhubung untuk menjamin pengukuran konversi dan daya serap yang presisi.",
  whyItMatters: "Presisi timbangan (0,001 g) adalah jaminan bahwa perbedaan kecil pada Tabel 4.2-4.7 (misalnya selisih 0,001-0,01 g antar siklus akhir) benar-benar terdeteksi secara valid, bukan noise pengukuran. Tanpa instrumen presisi ini, seluruh metode perhitungan konversi berbasis massa (Persamaan 2.3 & 2.3') tidak punya dasar keandalan data.",
  analogy: null,
  presentationScript: "Pengukuran massa material pada setiap tahap penelitian dilakukan menggunakan timbangan digital dengan ketelitian hingga 0,001 gram, sehingga sangat sesuai untuk mendeteksi perubahan massa kecil akibat reaksi kimia selama siklus calcium looping. Sebelum digunakan, timbangan ini dikalibrasi untuk meminimalkan kesalahan pengukuran. Keseluruhan set-up alat uji terdiri dari tabung reaktor kuarsa, tungku pemanas atau split furnace, modul pengendali temperatur, serta rangka penyangga untuk memastikan posisi reaktor stabil selama proses berlangsung, didukung sistem pasok gas N2 dan CO2 yang masing-masing dihubungkan dengan flowmeter. Dengan presisi pengukuran massa sekecil ini, seluruh perhitungan konversi dan daya serap CO2 pada Bab 4 dapat diandalkan keakuratannya.",
  keyPoints: [
    "Timbangan digital: ketelitian 0,001 gram, dikalibrasi sebelum digunakan.",
    "Set-up: tabung reaktor kuarsa + tungku pemanas (split furnace) + temperature controller + rangka penyangga.",
    "Dust bag di bagian atas reaktor menangkap partikel halus agar tidak mengganggu akurasi massa.",
    "Presisi pengukuran massa mendasari keandalan seluruh perhitungan konversi & daya serap CO2."
  ],
  questions: [
    {
      difficulty: "Easy",
      question: "Berapa tingkat ketelitian timbangan digital yang digunakan dalam penelitian ini?",
      examinerIntent: "Mengecek detail spesifikasi instrumen pengukuran utama.",
      suggestedAnswer: "Timbangan digital dengan ketelitian 0,001 gram (3 angka desimal).",
      commonMistake: "Menyebut ketelitian 0,01 gram (2 angka desimal) — tertukar dengan angka yang lebih umum dipakai timbangan biasa, padahal laporan menyebut presisi hingga 0,001 g."
    },
    {
      difficulty: "Medium",
      question: "Mengapa dust bag dipasang di bagian atas reaktor, dan apa yang terjadi pada akurasi data jika dust bag ini tidak digunakan?",
      examinerIntent: "Menguji pemahaman terhadap potensi sumber error pengukuran massa dalam sistem fluidized bed.",
      suggestedAnswer: "Dust bag menangkap partikel halus yang terbawa aliran gas akibat fluidisasi, mencegah partikel tersebut keluar dari sistem reaktor. Jika tidak digunakan, sebagian massa sampel berisiko hilang terbawa aliran gas keluar reaktor, sehingga massa akhir yang ditimbang menjadi lebih rendah dari yang sebenarnya bereaksi — ini akan menyebabkan kesalahan sistematis pada perhitungan konversi dan daya serap CO2 karena dasarnya adalah selisih massa.",
      commonMistake: "Menjawab dust bag hanya untuk 'menjaga kebersihan ruangan/alat' — fungsi utamanya justru menjaga keutuhan massa sampel demi akurasi data, bukan sekadar estetika kebersihan."
    },
    {
      difficulty: "Hard",
      question: "Jika sebagian kecil partikel halus tetap lolos dari dust bag selama fluidisasi (loss minor), bagaimana hal ini secara sistematis bisa memengaruhi interpretasi tren penurunan konversi karbonasi dari siklus ke siklus, dibandingkan jika penurunan itu murni disebabkan degradasi reaktivitas sorben?",
      examinerIntent: "Menguji kemampuan membedakan sumber error sistematis (kehilangan massa fisik) dari fenomena kimiawi sesungguhnya (degradasi reaktivitas) yang ingin diukur.",
      suggestedAnswer: "Jika ada partikel halus yang lolos secara konsisten setiap siklus, massa akhir terukur akan sedikit lebih rendah dari massa aktual yang bereaksi, sehingga konversi yang dihitung dari Persamaan 2.3/2.3' bisa under-estimate atau over-estimate tergantung di tahap mana kehilangan itu terjadi (sebelum atau sesudah penimbangan). Namun, karena pola yang teramati pada penelitian ini konsisten di SELURUH 6 sampel (penurunan tajam di awal, melandai kemudian) dan sejalan dengan bukti independen dari XRD (sisa fasa karbonat/CaO) dan SEM (morfologi makin padat-teraglomerasi), kemungkinan losses partikel halus BUKAN penyebab dominan tren penurunan — karena losses semacam itu biasanya acak/kecil, bukan tren sistematis monoton menurun yang konsisten di semua sampel dan didukung tiga metode independen lainnya.",
      commonMistake: "Mengabaikan kemungkinan loss partikel sama sekali ('pasti tidak ada kehilangan massa') — jawaban yang lebih kuat adalah mengakui potensi error ini namun menjelaskan mengapa ia tidak menjadi penjelasan dominan dibanding bukti independen dari XRD/SEM."
    }
  ],
  selfCheck: SELF_CHECK_DEFAULT
},

/* 21 — Derivasi Umf — Bilangan Archimedes */
{
  slideTitle: "Derivasi Umf — Bilangan Archimedes",
  section: "Bab III",
  understanding: "Langkah 1 dari 4 menghitung Umf: memasukkan diameter partikel (187,5 µm), densitas partikel (2.710 kg/m³), gravitasi (9,81 m/s²), serta densitas & viskositas gas pada 3 kondisi (lingkungan, kalsinasi, karbonasi) ke Persamaan 2.8, menghasilkan Ar = 609,31 (lingkungan); 28,80 (kalsinasi); 52,03 (karbonasi).",
  whyItMatters: "Ar berbeda jauh antar 3 kondisi (609 vs 29 vs 52) karena densitas & viskositas gas berubah drastis seiring temperatur — ini membuktikan kenapa Umf TIDAK BISA dihitung satu kali saja untuk semua kondisi operasi, harus dihitung ulang untuk tiap temperatur. Penguji sering menjebak dengan menanyakan 'kenapa tidak pakai satu nilai Umf saja'.",
  analogy: null,
  presentationScript: "Sebelum pengujian utama, dilakukan konfirmasi fluidisasi pada tiga kondisi temperatur: lingkungan, kalsinasi, dan karbonasi, dengan partikel diasumsikan berbentuk bola sempurna dan gas nitrogen sebagai medium pengfluidisasi. Langkah pertama adalah menghitung bilangan Archimedes menggunakan Persamaan 2.8, dengan parameter tetap diameter partikel 187,5 mikrometer dan densitas partikel 2.710 kilogram per meter kubik, namun densitas dan viskositas gas berbeda di setiap kondisi karena perubahan temperatur. Hasilnya, bilangan Archimedes untuk kondisi lingkungan adalah 609,31, kondisi kalsinasi 28,80, dan kondisi karbonasi 52,03. Perbedaan signifikan inilah yang menjadi alasan mengapa kecepatan minimum fluidisasi harus dihitung secara terpisah untuk setiap kondisi operasi, dan akan saya lanjutkan ke korelasi Wen-Yu pada slide berikutnya.",
  keyPoints: [
    "Persamaan 2.8: Ar = ρg·dp³·(ρp−ρg)·g / μ².",
    "Parameter tetap: dp=187,5 µm, ρp=2.710 kg/m³, g=9,81 m/s².",
    "Ar lingkungan=609,31; Ar kalsinasi=28,80; Ar karbonasi=52,03.",
    "Ar berbeda jauh antar kondisi karena densitas & viskositas gas berubah signifikan dengan temperatur."
  ],
  questions: [
    {
      difficulty: "Easy",
      question: "Apa yang direpresentasikan oleh bilangan Archimedes (Ar) dalam konteks fluidisasi?",
      examinerIntent: "Mengecek pemahaman makna fisis Ar, bukan hanya hafal rumus.",
      suggestedAnswer: "Ar merepresentasikan rasio antara gaya gravitasi dan gaya viskos yang bekerja pada partikel yang tersuspensi dalam aliran gas — semakin besar Ar, semakin dominan pengaruh gravitasi dibanding gaya viskos terhadap perilaku fluidisasi.",
      commonMistake: "Menjawab Ar sebagai 'kecepatan partikel' — Ar adalah bilangan tak berdimensi (rasio gaya), bukan kecepatan."
    },
    {
      difficulty: "Medium",
      question: "Mengapa nilai Ar pada kondisi kalsinasi (28,80) jauh lebih kecil dibanding kondisi lingkungan (609,31), padahal parameter partikel (dp, ρp) sama persis di kedua kondisi?",
      examinerIntent: "Menguji kemampuan menganalisis dampak perubahan sifat gas terhadap parameter tak berdimensi, bukan sekadar membaca tabel.",
      suggestedAnswer: "Karena pada kondisi kalsinasi (950°C), densitas gas N2 turun drastis (dari 1,127 menjadi 0,279 kg/m³) sementara viskositas dinamisnya naik (dari 0,000018 menjadi 0,0000412 N·s/m²) akibat temperatur tinggi. Karena Ar berbanding lurus dengan densitas gas dan berbanding terbalik dengan kuadrat viskositas, penurunan densitas dan kenaikan viskositas gas pada temperatur tinggi membuat nilai Ar jatuh signifikan dibanding kondisi lingkungan yang lebih dingin dan kental.",
      commonMistake: "Menjawab bahwa Ar berubah karena 'partikelnya berubah' — padahal dp dan ρp partikel tetap sama di ketiga kondisi; yang berubah hanya sifat gas (ρg dan μ)."
    },
    {
      difficulty: "Hard",
      question: "Perhitungan Ar ini mengasumsikan partikel berbentuk bola sempurna dan diameter rata-rata tunggal (187,5 µm), padahal hasil sieve test sebenarnya menghasilkan distribusi ukuran partikel (<250 µm), bukan satu ukuran seragam. Bagaimana asumsi penyederhanaan ini memengaruhi keakuratan nilai Ar dan Umf yang dihasilkan?",
      examinerIntent: "Menguji kesadaran terhadap idealisasi matematis vs realita distribusi partikel — pertanyaan analitis tingkat tinggi yang menguji pemahaman bukan sekadar plug-and-chug rumus.",
      suggestedAnswer: "Karena Ar berbanding dengan dp pangkat tiga, sensitivitas hasil terhadap pemilihan diameter representatif sangat tinggi — partikel yang sedikit lebih besar atau lebih kecil dari 187,5 µm akan menghasilkan Ar (dan akhirnya Umf) yang cukup berbeda. Menggunakan satu diameter rata-rata (bukan Sauter mean diameter dari distribusi penuh, atau diameter terkecil/terbesar) adalah penyederhanaan yang mengasumsikan distribusi ukuran partikel cukup sempit dan homogen pasca sieve test mesh 120. Untuk memvalidasi bahwa penyederhanaan ini tidak menyesatkan, penelitian ini menambahkan verifikasi visual langsung (Gambar 3.12) yang mengonfirmasi fluidisasi benar-benar teramati pada laju alir hasil perhitungan, sehingga kesalahan akibat asumsi diameter tunggal tidak signifikan mengubah kesimpulan operasional (bahwa 2xUmf menghasilkan bubbling fluidization yang memadai).",
      commonMistake: "Menjawab bahwa asumsi diameter tunggal 'tidak masalah sama sekali' tanpa mengakui sensitivitas pangkat tiga pada rumus Ar, atau sebaliknya menganggap seluruh perhitungan jadi tidak valid tanpa menyebut peran verifikasi visual sebagai penyeimbang."
    }
  ],
  selfCheck: SELF_CHECK_DEFAULT
},

/* 22 — Derivasi Umf — Korelasi Wen-Yu */
{
  slideTitle: "Derivasi Umf — Korelasi Wen-Yu",
  section: "Bab III",
  understanding: "Langkah 2 dari 4: nilai Ar disubstitusikan ke korelasi empiris Wen & Yu (Persamaan 2.9, berbentuk kuadratik terhadap Re_p,mf), diselesaikan dengan rumus kuadratik (akar positif) menghasilkan Re_p,mf = 0,3673 (lingkungan); 0,01745 (kalsinasi); 0,03152 (karbonasi).",
  whyItMatters: "Ini langkah matematis penghubung antara Ar (sifat fisik) dan Umf (variabel operasional) — penguji bisa menguji apakah Anda paham KENAPA bentuk persamaannya kuadratik dan harus diselesaikan dengan rumus ABC, bukan langsung dibalik secara aljabar biasa.",
  analogy: null,
  presentationScript: "Setelah memperoleh bilangan Archimedes, langkah kedua adalah menyubstitusikannya ke korelasi empiris Wen dan Yu pada Persamaan 2.9 untuk memperoleh bilangan Reynolds pada kondisi minimum fluidisasi, Re p,mf. Karena persamaan ini berbentuk kuadratik terhadap Re p,mf, saya menyusunnya ulang menjadi Persamaan 3.4 dan menyelesaikannya dengan rumus kuadratik, mengambil akar positif karena Re p,mf harus lebih besar dari nol. Hasilnya, Re p,mf untuk kondisi lingkungan adalah 0,3673, kondisi kalsinasi 0,01745, dan kondisi karbonasi 0,03152. Nilai-nilai inilah yang akan saya konversi menjadi kecepatan minimum fluidisasi Umf pada langkah berikutnya.",
  keyPoints: [
    "Persamaan 2.9 (Wen & Yu): Ar = 1650·Re_p,mf + 24,5·Re_p,mf².",
    "Disusun ulang jadi kuadratik (Pers. 3.4), diselesaikan dengan rumus ABC (akar positif).",
    "Hasil: Re_p,mf lingkungan=0,3673; kalsinasi=0,01745; karbonasi=0,03152.",
    "Re_p,mf adalah variabel antara — belum jadi Umf, masih perlu 1 langkah konversi lagi."
  ],
  questions: [
    {
      difficulty: "Easy",
      question: "Mengapa Persamaan Wen & Yu (2.9) perlu disusun ulang menjadi bentuk kuadratik sebelum diselesaikan?",
      examinerIntent: "Mengecek pemahaman struktur matematis persamaan, bukan hanya hafal hasil akhirnya.",
      suggestedAnswer: "Karena Persamaan 2.9 memuat Re_p,mf dalam dua suku — pangkat satu (1650·Re_p,mf) dan pangkat dua (24,5·Re_p,mf²) — sehingga secara matematis berbentuk persamaan kuadratik terhadap Re_p,mf yang tidak bisa dibalik secara aljabar linear biasa; harus disusun ulang menjadi bentuk ax²+bx+c=0 lalu diselesaikan dengan rumus kuadratik.",
      commonMistake: "Menjawab 'agar lebih mudah dihitung' tanpa menyebut alasan matematis bahwa persamaan tersebut secara struktural berbentuk kuadratik terhadap variabel yang dicari."
    },
    {
      difficulty: "Medium",
      question: "Mengapa pada penyelesaian rumus kuadratik tersebut dipilih akar positif, bukan akar negatif?",
      examinerIntent: "Menguji pemahaman pemilihan akar matematis berdasarkan makna fisis variabel.",
      suggestedAnswer: "Karena Re_p,mf adalah bilangan Reynolds yang merepresentasikan rasio gaya inersia terhadap gaya viskos pada kondisi fisik nyata (kecepatan, densitas, viskositas yang semuanya bernilai positif), sehingga secara fisis Re_p,mf harus bernilai lebih besar dari nol. Akar negatif dari rumus kuadratik tidak memiliki makna fisis dan harus dibuang.",
      commonMistake: "Menjawab 'karena akar positif selalu lebih besar nilainya' — ini bukan alasan yang benar; alasannya adalah makna fisis Re_p,mf yang mengharuskannya positif, bukan soal besar-kecilnya angka."
    },
    {
      difficulty: "Hard",
      question: "Korelasi Wen & Yu adalah hasil fitting empiris dari berbagai ukuran dan jenis partikel pada literatur Barat (bukan spesifik untuk batu kapur Indonesia). Apa yang membuat penggunaan korelasi ini tetap dapat dipertanggungjawabkan secara ilmiah dalam konteks penelitian Anda, meski bukan dikembangkan khusus dari data batu kapur lokal?",
      examinerIntent: "Menguji pemahaman tentang generalisasi korelasi empiris rekayasa (engineering correlation) dan batas penerapannya secara wajar.",
      suggestedAnswer: "Korelasi Wen & Yu adalah korelasi umum dalam rekayasa teknik kimia/mesin yang berlaku luas untuk rentang bilangan Reynolds partikel granular tanpa terikat jenis mineral spesifik — variabel yang dipakai (Ar, yang sudah memasukkan densitas dan ukuran partikel aktual batu kapur) sudah merepresentasikan sifat fisik sampel sesungguhnya, sehingga korelasi ini berfungsi sebagai hubungan tak-berdimensi universal, bukan korelasi yang spesifik-mineral. Penggunaannya dipertanggungjawabkan karena nilai Re_p,mf yang dihasilkan kemudian DIVERIFIKASI SECARA VISUAL (Gambar 3.12) terhadap perilaku bed aktual berisi batu kapur asli, bukan hanya diandalkan secara teoritis murni.",
      commonMistake: "Menjawab bahwa korelasi ini 'pasti akurat 100% karena sudah baku/standar' — sebaiknya jawaban menunjukkan kesadaran bahwa validitasnya tetap perlu dicek lewat verifikasi eksperimental, bukan diterima begitu saja sebagai kebenaran mutlak."
    }
  ],
  selfCheck: SELF_CHECK_DEFAULT
},

/* 23 — Derivasi Umf — Umf & Qmf */
{
  slideTitle: "Derivasi Umf — Umf & Qmf",
  section: "Bab III",
  understanding: "Langkah 3 dari 4: definisi bilangan Reynolds (Pers. 2.10) dibalik menjadi Umf = Re_p,mf·μ/(ρg·dp), lalu dikonversi ke laju alir volumetrik Qmf = Umf×A×60.000 (m³/s→L/menit). Hasil: Umf lingkungan=0,03129 m/s (2,85 L/min); kalsinasi=0,01374 m/s (1,25 L/min); karbonasi=0,01604 m/s (1,46 L/min).",
  whyItMatters: "Qmf kalsinasi (1,25 L/min) dan karbonasi (1,46 L/min) adalah angka yang LANGSUNG dipakai sebagai basis penetapan laju alir operasi riil di Tabel 4.1 (via Qop=2xQmf). Slide ini adalah 'jembatan terakhir' dari teori fluidisasi ke angka operasional nyata di reaktor.",
  analogy: null,
  presentationScript: "Langkah ketiga, definisi bilangan Reynolds pada Persamaan 2.10 saya balik untuk mendapatkan kecepatan minimum fluidisasi, Umf, dengan mensubstitusikan Re p,mf hasil langkah sebelumnya bersama viskositas, densitas gas, dan diameter partikel. Hasilnya, Umf untuk kondisi lingkungan 0,03129 meter per sekon, kondisi kalsinasi 0,01374 meter per sekon, dan kondisi karbonasi 0,01604 meter per sekon. Nilai-nilai ini kemudian dikonversi menjadi laju aliran volumetrik Qmf menggunakan luas penampang tabung reaktor sebesar 0,00152 meter persegi, menghasilkan 1,25 liter per menit untuk kalsinasi dan 1,46 liter per menit untuk karbonasi. Rekapitulasi lengkap ditunjukkan pada Tabel 3.6, dan nilai Qmf inilah yang menjadi basis penetapan laju alir operasi sesungguhnya pada langkah terakhir.",
  keyPoints: [
    "Persamaan 3.9: Umf = Re_p,mf·μ / (ρg·dp) — dari definisi bilangan Reynolds yang dibalik.",
    "Umf: lingkungan=0,03129 m/s; kalsinasi=0,01374 m/s; karbonasi=0,01604 m/s.",
    "Qmf = Umf × A(0,00152 m²) × 60.000 → satuan L/menit.",
    "Qmf: kalsinasi=1,25 L/menit; karbonasi=1,46 L/menit (Tabel 3.6)."
  ],
  questions: [
    {
      difficulty: "Easy",
      question: "Apa perbedaan antara Umf dan Qmf?",
      examinerIntent: "Mengecek pemahaman dua satuan/variabel yang sering tertukar mahasiswa.",
      suggestedAnswer: "Umf adalah kecepatan superfisial minimum fluidisasi (satuan m/s), sedangkan Qmf adalah laju aliran VOLUMETRIK minimum fluidisasi (satuan L/menit), yang diperoleh dengan mengalikan Umf dengan luas penampang tabung reaktor dan faktor konversi satuan.",
      commonMistake: "Menganggap Umf dan Qmf adalah angka yang sama hanya beda satuan — padahal Qmf = Umf × Luas penampang × faktor konversi, bukan sekadar konversi satuan langsung dari Umf."
    },
    {
      difficulty: "Medium",
      question: "Mengapa Umf kondisi karbonasi (0,01604 m/s) lebih besar dari Umf kondisi kalsinasi (0,01374 m/s), padahal karbonasi beroperasi di temperatur lebih rendah (650°C vs 950°C)?",
      examinerIntent: "Menguji kemampuan menelusuri hubungan rantai antar persamaan (Ar→Re_p,mf→Umf), bukan hanya membaca tabel hasil akhir.",
      suggestedAnswer: "Karena nilai Ar pada kondisi karbonasi (52,03) lebih besar dari Ar kalsinasi (28,80) akibat kombinasi densitas dan viskositas gas pada 650°C yang berbeda dari 950°C, sehingga Re_p,mf karbonasi (0,03152) juga lebih besar dari kalsinasi (0,01745). Karena Umf berbanding lurus dengan Re_p,mf (pada μ dan ρg serta dp yang relevan di kondisi masing-masing), Umf karbonasi pun menjadi lebih besar — ini menunjukkan bahwa hubungan antara temperatur dan Umf tidak linear sederhana, karena keduanya (densitas dan viskositas gas) berubah dengan arah yang berlawanan terhadap temperatur dan memengaruhi Ar serta Umf secara gabungan, bukan satu sifat gas saja.",
      commonMistake: "Menjawab 'karena suhu lebih rendah pasti Umf lebih besar (atau lebih kecil)' sebagai aturan umum tanpa menelusuri efek gabungan densitas dan viskositas gas yang sebenarnya menentukan nilai Ar dan Re_p,mf di setiap kondisi spesifik."
    },
    {
      difficulty: "Hard",
      question: "Qmf dihitung menggunakan luas penampang tabung A=0,00152 m² yang diasumsikan konstan di sepanjang tabung reaktor. Pada kondisi nyata, apakah asumsi ini tetap valid sepanjang durasi 10 siklus pengujian per sampel, mengingat massa sampel berkurang drastis dari 30 g di siklus 1 menjadi sekitar 12-17 g di siklus 10 (lihat Tabel 4.2-4.7)?",
      examinerIntent: "Menguji pemahaman lanjutan — mengaitkan parameter desain reaktor (luas penampang tetap) dengan perubahan kondisi bed riil akibat penyusutan massa sampel selama 10 siklus, sebuah keterkaitan tidak langsung yang jarang disadari mahasiswa.",
      suggestedAnswer: "Asumsi luas penampang A tetap konstan karena itu murni properti geometris tabung reaktor (diameter dalam 44 mm), bukan tergantung jumlah/massa sampel di dalamnya — sehingga asumsi itu tetap valid secara geometris. Namun, yang berubah seiring siklus adalah TINGGI BED partikel akibat penyusutan massa sampel (dari sekitar 30 g menuju 12-17 g), yang berarti kondisi fluidisasi pada siklus akhir berlangsung dengan bed yang lebih rendah/tipis dibanding siklus awal. Meski Qmf dan Qop (laju alir operasi) tetap sama nilainya di semua siklus (karena dihitung dari sifat partikel-gas, bukan dari massa bed), bed yang lebih tipis berpotensi sedikit memengaruhi homogenitas kontak gas-partikel di siklus-siklus akhir — sebuah nuansa yang tidak dieksplisitkan dalam laporan, namun relevan sebagai catatan kritis terhadap konsistensi kondisi fluidisasi sepanjang 10 siklus.",
      commonMistake: "Menjawab bahwa 'A pasti berubah karena massa sampel berkurang' — ini keliru, karena A adalah luas penampang TABUNG (geometri reaktor), bukan luas penampang bed sampel yang memang berubah karena tinggi bed berkurang."
    }
  ],
  selfCheck: SELF_CHECK_DEFAULT
},

/* 24 — Derivasi Umf — Penetapan Qop */
{
  slideTitle: "Derivasi Umf — Penetapan Qop",
  section: "Bab III",
  understanding: "Langkah 4 dari 4: laju alir operasi ditetapkan Qop = 2×Qmf, menghasilkan 2,50 L/min (kalsinasi) dan 2,92 L/min (karbonasi) — agar bed masuk rezim bubbling fluidization, bukan hanya tepat di ambang minimum fluidisasi. Diverifikasi visual via Gambar 3.12 (1xUmf vs 2xUmf).",
  whyItMatters: "Ini adalah KEPUTUSAN DESAIN paling konkret dari seluruh rangkaian derivasi 4 langkah — penguji ingin tahu apakah Anda paham KENAPA 2x (bukan 1x atau 3x) yang dipilih. Jawabannya: 1xUmf cuma 'pas mulai melayang' (masih ada channeling), sedangkan 2xUmf memberi kontak gas-padatan yang jauh lebih homogen.",
  analogy: "Ini seperti memilih kecepatan kipas angin untuk menerbangkan kertas confetti dari nampan: kalau kecepatan kipas pas-pasan (1x), confetti baru sedikit bergerak dan masih ada jalur udara yang 'bocor' tidak merata (channeling); dinaikkan 2x lipat, confetti benar-benar tercampur merata dan bergerak homogen (bubbling).",
  presentationScript: "Sebagai langkah terakhir, laju alir operasi ditetapkan sebesar dua kali Qmf, mengikuti Persamaan 3.16, agar bed tidak hanya berada pada kondisi minimum fluidisasi, tetapi sudah masuk ke rezim awal bubbling fluidization. Hasilnya, laju alir operasi untuk kalsinasi adalah 2,50 liter per menit dan karbonasi 2,92 liter per menit — meski pada Tabel 4.1 nilai final yang digunakan sedikit disesuaikan menjadi 2,98 dan 3,46 liter per menit dengan penambahan komposisi CO2. Pemilihan ini tidak hanya berdasar perhitungan teoritis, tetapi juga diverifikasi secara visual sebagaimana ditunjukkan pada Gambar 3.12: pada laju 1xUmf, gelembung kecil mulai terbentuk namun pola pergerakan partikel belum merata dan fenomena channeling masih terlihat; sedangkan pada 2xUmf, fluidisasi semakin kentara dengan distribusi partikel yang jauh lebih homogen di seluruh penampang reaktor.",
  keyPoints: [
    "Qop = 2 × Qmf (Persamaan 3.16) — agar bed masuk rezim bubbling fluidization.",
    "Qop hasil perhitungan: 2,50 L/min (kalsinasi), 2,92 L/min (karbonasi).",
    "Verifikasi visual (Gambar 3.12): 1xUmf masih channeling, 2xUmf sudah homogen.",
    "Keputusan desain: 2xUmf dipilih demi kontak gas-padatan yang optimal, bukan asal lebih cepat."
  ],
  questions: [
    {
      difficulty: "Easy",
      question: "Mengapa laju alir operasi ditetapkan 2×Umf, bukan tepat 1×Umf?",
      examinerIntent: "Mengecek pemahaman dasar alasan pemilihan faktor pengali laju alir operasi.",
      suggestedAnswer: "Karena pada 1×Umf, partikel baru berada tepat di ambang minimum fluidisasi dengan pola pergerakan belum merata dan masih terjadi channeling (jalur preferensial aliran gas). Pada 2×Umf, bed sudah masuk rezim bubbling fluidization dengan distribusi gas dan kontak gas-padatan yang lebih homogen.",
      commonMistake: "Menjawab '2xUmf dipilih agar reaksi lebih cepat/lebih banyak gas' tanpa menyebut konsep spesifik channeling vs bubbling fluidization yang menjadi alasan teknis sesungguhnya."
    },
    {
      difficulty: "Medium",
      question: "Apa yang dimaksud dengan fenomena channeling yang disebutkan pada verifikasi visual 1×Umf, dan mengapa ini merugikan proses kalsinasi-karbonasi?",
      examinerIntent: "Menguji pemahaman istilah teknis fluidisasi dan dampaknya terhadap kualitas kontak gas-padatan dalam reaksi.",
      suggestedAnswer: "Channeling adalah terbentuknya jalur preferensial (lubang/terowongan) aliran gas yang melewati sebagian kecil bed tanpa terdistribusi merata ke seluruh penampang, sehingga sebagian besar partikel tidak mendapat kontak optimal dengan gas reaktan. Ini merugikan proses kalsinasi-karbonasi karena reaksi tidak berlangsung merata di seluruh massa sampel — sebagian partikel bereaksi optimal sementara sebagian lain kurang terkena aliran gas, sehingga data konversi yang terukur dari massa total sampel menjadi kurang representatif terhadap kondisi reaksi yang seharusnya seragam.",
      commonMistake: "Menjawab channeling sebagai 'gas yang bocor keluar reaktor' — channeling adalah fenomena internal di dalam bed (jalur preferensial aliran), bukan kebocoran gas ke luar sistem reaktor."
    },
    {
      difficulty: "Hard",
      question: "Nilai Qop hasil perhitungan teoritis (2,50 dan 2,92 L/menit) sedikit berbeda dari nilai final yang dipakai pada Tabel 4.1 (2,98 dan 3,46 L/menit). Bagaimana Anda menjelaskan perbedaan ini ke penguji tanpa terlihat seperti data yang tidak konsisten?",
      examinerIntent: "Menguji kemampuan menjelaskan penyesuaian praktis-teoritis secara transparan — pertanyaan yang menjebak mahasiswa yang tidak benar-benar memahami sumber selisih angka pada laporannya sendiri.",
      suggestedAnswer: "Perbedaan ini bukan inkonsistensi, melainkan penyesuaian praktis: nilai 2,50 dan 2,92 L/menit adalah hasil perhitungan teoritis 2×Qmf murni berdasarkan sifat fisik gas N2 saja. Sedangkan nilai final di Tabel 4.1 (2,98 L/menit kalsinasi dan 3,46 L/menit karbonasi) adalah laju alir OPERASIONAL AKTUAL yang sudah memperhitungkan total campuran gas sesungguhnya digunakan di reaktor — termasuk penambahan komposisi CO2 sebesar 16,67% pada tahap karbonasi yang menambah total laju alir gas dibanding kalsinasi yang 100% N2. Jadi nilai teoritis 2×Qmf menjadi DASAR MINIMUM acuan, sementara nilai operasional final sedikit dibulatkan ke atas dan disesuaikan dengan kebutuhan komposisi gas reaktan riil, sambil tetap memastikan tetap berada di atas ambang 2×Umf agar rezim bubbling fluidization tercapai.",
      commonMistake: "Mengabaikan pertanyaan atau berpura-pura kedua angka itu sama — sebaiknya secara proaktif menjelaskan bahwa nilai teoritis adalah batas minimum acuan, sedangkan nilai operasional final sudah disesuaikan dengan komposisi gas aktual yang dipakai."
    }
  ],
  selfCheck: SELF_CHECK_DEFAULT
},

/* 25 — Parameter Operasi Pengujian */
{
  slideTitle: "Parameter Operasi Pengujian",
  section: "Bab III",
  understanding: "Parameter tetap percobaan: kalsinasi 950°C/10 menit/100% N2/2,98 L/min; karbonasi 650°C/15 menit/83,33% N2+16,67% CO2/3,46 L/min; 10 siklus; massa awal 30 g; partikel 187,5 µm; laju pemanasan 10°C/menit. Komposisi 16,67% CO2 dipilih mendekati gas buang industri semen.",
  whyItMatters: "Ini adalah 'lembar resep' eksperimen — SEMUA angka di Tabel 4.2-4.8 dihasilkan dari kondisi tetap ini. Penguji bisa menanyakan kenapa parameter A dipilih sekian, dan jawabannya harus konsisten dengan teori di Bab 2 (kesetimbangan CaO-CaCO3, fluidisasi) yang sudah dijelaskan sebelumnya.",
  analogy: null,
  presentationScript: "Tabel 4.1 merangkum parameter tetap yang digunakan sepanjang sepuluh siklus uji ulang kalsinasi-karbonasi. Tahap kalsinasi dilakukan pada temperatur 950 derajat Celsius selama 10 menit menggunakan 100 persen N2, sementara tahap karbonasi pada 650 derajat Celsius selama 15 menit menggunakan campuran 83,33 persen N2 dan 16,67 persen CO2. Massa awal sampel ditetapkan 30 gram dengan ukuran partikel 187,5 mikrometer untuk seluruh sampel, agar kondisi bed di reaktor relatif seragam dan perbedaan hasil antar sampel dapat dikaitkan dengan karakteristik batu kapur masing-masing, bukan perbedaan kondisi uji. Komposisi karbonasi 16,67 persen CO2 dipilih karena mendekati kondisi gas buang industri semen, sejalan dengan penelitian calcium looping terdahulu pada batu kapur Indonesia. Dengan parameter tetap inilah seluruh data pada enam tabel hasil pengujian di Bab 4 dihasilkan.",
  keyPoints: [
    "Kalsinasi: 950°C, 10 menit, 100% N2, 2,98 L/menit.",
    "Karbonasi: 650°C, 15 menit, 83,33% N2 + 16,67% CO2, 3,46 L/menit.",
    "10 siklus, massa awal 30 g/sampel, partikel 187,5 µm, laju pemanasan 10°C/menit.",
    "Komposisi 16,67% CO2 dipilih agar mendekati kondisi gas buang industri semen riil."
  ],
  questions: [
    {
      difficulty: "Easy",
      question: "Berapa temperatur dan waktu tahan reaksi untuk tahap kalsinasi dan karbonasi?",
      examinerIntent: "Mengecek hafalan parameter operasi paling sering dirujuk sepanjang Bab 4.",
      suggestedAnswer: "Kalsinasi: 950°C selama 10 menit. Karbonasi: 650°C selama 15 menit.",
      commonMistake: "Tertukar menyebut waktu tahan karbonasi sama dengan kalsinasi (10 menit) — padahal karbonasi diberi waktu tahan lebih lama (15 menit) karena reaksinya melibatkan pergeseran dari kontrol kinetik ke kontrol difusi yang butuh waktu lebih panjang."
    },
    {
      difficulty: "Medium",
      question: "Mengapa komposisi gas karbonasi ditetapkan 16,67% CO2, bukan 100% CO2 atau persentase lain?",
      examinerIntent: "Menguji pemahaman relevansi parameter eksperimen terhadap representasi kondisi industri riil, bukan pilihan sembarangan.",
      suggestedAnswer: "Komposisi 16,67% CO2 (setara campuran 0,58 L/menit CO2 dan 2,88 L/menit N2 dari total 3,46 L/menit) dipilih karena mendekati konsentrasi CO2 yang lazim ditemukan pada gas buang industri semen riil, sehingga hasil eksperimen lebih representatif terhadap kondisi aplikasi nyata dibanding menggunakan CO2 murni yang justru tidak mencerminkan komposisi flue gas sesungguhnya.",
      commonMistake: "Menjawab '16,67% dipilih karena hasil perhitungan Umf' — ini keliru, komposisi gas karbonasi dipilih berdasarkan representasi gas buang industri, bukan dari hasil derivasi fluidisasi (yang menentukan laju ALIR TOTAL, bukan komposisi CO2/N2)."
    },
    {
      difficulty: "Hard",
      question: "Parameter operasi (950°C/650°C, 10/15 menit, dst) ditetapkan SAMA untuk seluruh 6 sampel dan semua 10 siklus, tanpa variasi. Apa konsekuensi metodologis dari pendekatan 'satu set parameter untuk semua' ini terhadap kesimpulan soal perbedaan kestabilan antar sumber batu kapur, dan apakah ada risiko bahwa parameter ini justru menguntungkan sebagian sampel secara tidak sengaja?",
      examinerIntent: "Menguji pemahaman desain eksperimen terkontrol (controlled variable) sebagai syarat validitas perbandingan antar sampel — pertanyaan analitis tingkat tinggi tentang fairness desain eksperimen.",
      suggestedAnswer: "Menetapkan satu set parameter tetap untuk semua sampel justru adalah KEKUATAN metodologis, bukan kelemahan — ini memastikan perbandingan antar sumber batu kapur adalah 'apple-to-apple', sehingga perbedaan hasil (misalnya Bayah lebih stabil dari Citeureup) murni mencerminkan perbedaan karakteristik mineralogi/struktur pori bawaan sampel, bukan karena satu sampel diuntungkan kondisi operasi yang berbeda. Risikonya justru muncul jika parameter ini ternyata SECARA SISTEMATIS lebih optimal untuk satu jenis mineralogi tertentu (misalnya temperatur 950°C mungkin bukan kondisi optimal universal untuk semua jenis batu kapur) — namun karena parameter yang sama diterapkan ke semua sampel, bias ini berlaku merata ke semua sampel dan tidak mengubah urutan relatif kestabilan antar sampel, hanya berpotensi memengaruhi besaran absolut konversi yang dicapai semua sampel secara bersamaan.",
      commonMistake: "Menjawab bahwa parameter tetap untuk semua sampel adalah 'kelemahan karena tidak disesuaikan per sampel' — ini keliru; justru variabel terkontrol (constant parameter) adalah syarat validitas perbandingan ilmiah antar sampel, bukan kelemahan desain."
    }
  ],
  selfCheck: SELF_CHECK_DEFAULT
},

/* 26 — Hasil — Ringkasan Temuan */
{
  slideTitle: "Hasil — Ringkasan Temuan",
  section: "Bab IV",
  understanding: "Ringkasan 4 angka kunci: konversi kalsinasi rata-rata turun 92,02%→38,75%; konversi karbonasi rata-rata turun 51,92%→16,60%; Bayah punya daya serap tertinggi di siklus 10 (0,1358 g/g); Citeureup mengalami penurunan terbesar (−70,23%). Semua 6 sampel pola degradasinya serupa: tajam di awal, melandai kemudian.",
  whyItMatters: "Ini adalah 'headline' Bab 4 — kalau penguji hanya mengingat satu slide dari seluruh hasil penelitian Anda, kemungkinan besar inilah slide-nya. Empat angka di sini akan terus dirujuk ulang di slide-slide grafik berikutnya, jadi WAJIB dihafal presisi.",
  analogy: null,
  presentationScript: "Memasuki Bab 4 Hasil dan Pembahasan, saya akan memulai dengan ringkasan temuan utama sebelum membahas detail per grafik. Secara keseluruhan, rata-rata konversi kalsinasi menurun dari 92,02 persen pada siklus pertama menjadi 38,75 persen pada siklus kesepuluh, sedangkan rata-rata konversi karbonasi menurun lebih tajam dari 51,92 persen menjadi 16,60 persen. Pada siklus ke-10, batu kapur Bayah menunjukkan daya serap CO2 tertinggi sebesar 0,1358 gram CO2 per gram CaCO3, sementara Citeureup mengalami penurunan terbesar sebesar 70,23 persen. Insight kuncinya, seluruh enam sumber batu kapur menunjukkan pola degradasi serupa — penurunan tajam di siklus-siklus awal, kemudian melambat mendekati nilai residual — namun kecepatan dan besaran penurunan berbeda nyata antar sumber, membuktikan karakteristik mineralogi awal berperan penting. Detail dari setiap angka ini akan saya uraikan pada grafik-grafik berikutnya.",
  keyPoints: [
    "Konversi kalsinasi rata-rata: 92,02% (siklus 1) → 38,75% (siklus 10).",
    "Konversi karbonasi rata-rata: 51,92% (siklus 1) → 16,60% (siklus 10).",
    "Bayah = daya serap tertinggi siklus 10 (0,1358 g CO2/g CaCO3); Citeureup = penurunan terbesar (−70,23%).",
    "Pola degradasi serupa di 6 sampel (tajam→melandai), tapi besarannya berbeda nyata antar sumber."
  ],
  questions: [
    {
      difficulty: "Easy",
      question: "Berapa rata-rata konversi karbonasi pada siklus pertama dan siklus ke-10?",
      examinerIntent: "Mengecek hafalan dua angka paling sering dirujuk di seluruh Bab 4.",
      suggestedAnswer: "Rata-rata konversi karbonasi menurun dari 51,92% pada siklus pertama menjadi 16,60% pada siklus ke-10.",
      commonMistake: "Tertukar dengan angka konversi kalsinasi (92,02%→38,75%) — kedua pasangan angka ini mudah tertukar karena sama-sama 'siklus 1 ke siklus 10', padahal nilainya berbeda jauh."
    },
    {
      difficulty: "Medium",
      question: "Mengapa konversi karbonasi turun jauh lebih tajam (secara persentase relatif) dibanding konversi kalsinasi, padahal keduanya bagian dari satu siklus yang sama?",
      examinerIntent: "Menguji pemahaman bahwa karbonasi adalah tahap pembatas (rate-limiting step), sebuah insight yang akan ditekankan lagi di slide grafik konversi.",
      suggestedAnswer: "Karena karbonasi dibatasi oleh pergeseran dari kontrol kinetik cepat ke kontrol difusi lambat akibat penebalan lapisan CaCO3 pada permukaan partikel — penghalang ini jauh lebih sensitif terhadap sintering dan penyempitan pori dibanding tahap kalsinasi yang 'hanya' melepas CO2 dari struktur yang sudah ada. Karena itu, karbonasi menjadi tahap pembatas (rate-limiting step) dalam keseluruhan siklus CaL, sehingga penurunannya secara relatif jauh lebih tajam.",
      commonMistake: "Menjawab 'karena karbonasi memang reaksi yang lebih sulit' secara umum tanpa menyebut mekanisme spesifik kontrol difusi vs kontrol kinetik yang menjadi penjelasan teknisnya."
    },
    {
      difficulty: "Hard",
      question: "Insight kunci pada slide ini menyatakan 'karakteristik mineralogi awal berperan penting' terhadap perbedaan penurunan antar sumber. Tapi penelitian ini TIDAK melakukan analisis komposisi mineral kuantitatif (misalnya XRF) pada raw material — hanya XRD kualitatif. Bagaimana Anda mempertahankan klaim ini secara ilmiah dengan bukti yang benar-benar dimiliki?",
      examinerIntent: "Menguji kejujuran ilmiah terhadap kekuatan bukti yang benar-benar dimiliki vs klaim kausal yang terlalu kuat — pertanyaan favorit penguji untuk menguji overclaiming.",
      suggestedAnswer: "Klaim ini didukung secara TIDAK LANGSUNG melalui korelasi konsisten antar beberapa bukti: (1) pola XRD raw material menunjukkan variasi intensitas puncak minor antar sampel (indikasi fasa pengotor berbeda), (2) data SEM menunjukkan perbedaan derajat sintering/aglomerasi pasca-siklus antar sampel, dan (3) data kuantitatif daya serap (Tabel 4.8) menunjukkan urutan kestabilan yang konsisten (Bayah, Cilacap, Narogong, Tuban lebih stabil dari Padang, Citeureup) di berbagai metode pengukuran independen. Namun saya mengakui penelitian ini TIDAK mengukur komposisi mineral secara kuantitatif (XRF/kuantifikasi Rietveld pada XRD), sehingga klaim 'karakteristik mineralogi berperan penting' bersifat INFERENSI dari korelasi antar bukti, bukan hubungan kausal yang dibuktikan langsung — inilah yang melatari saran karakterisasi lanjutan (BET surface area, distribusi pori) di Bab 5.",
      commonMistake: "Mengklaim bahwa penelitian ini 'sudah membuktikan secara langsung' komposisi mineral menyebabkan perbedaan kestabilan — ini overclaiming karena tidak ada analisis komposisi mineral kuantitatif yang dilakukan, hanya korelasi dari beberapa bukti independen."
    }
  ],
  selfCheck: SELF_CHECK_DEFAULT
},

/* 27 — Perubahan Massa Selama Siklus (Gambar 4.1) */
{
  slideTitle: "Perubahan Massa Selama Siklus",
  section: "Bab IV",
  understanding: "Grafik garis zig-zag: massa turun saat kalsinasi (CO2 lepas), naik saat karbonasi (CO2 ditangkap), berulang 10 kali untuk 6 sampel. Selisih puncak (karbonasi) - lembah (kalsinasi) yang makin menyempit seiring siklus = daya serap CO2 makin berkurang.",
  whyItMatters: "Grafik ini adalah 'data mentah' paling dasar — SEMUA angka konversi dan daya serap di seluruh Bab 4 dihitung dari pola naik-turun massa di grafik ini. Kalau penguji menanyakan 'dari mana asal angka konversi 9,50% di siklus 10 Citeureup', jawabannya berakar dari grafik ini.",
  analogy: "Bayangkan grafik ini seperti detak jantung di EKG, tapi untuk 'napas' sorben: tiap turun adalah sorben 'menghembuskan' CO2 (kalsinasi), tiap naik adalah sorben 'menghirup' CO2 kembali (karbonasi) — dan amplitudo detak itu makin mengecil seiring waktu, tanda sorben makin 'lelah'.",
  presentationScript: "Grafik pada Gambar 4.1 menegaskan pola dasar yang mendasari seluruh perhitungan di Bab 4 ini: setiap siklus terdiri atas penurunan massa saat kalsinasi, ketika CO2 dilepaskan, dan kenaikan massa saat karbonasi, ketika CaO kembali mengikat CO2. Selisih antara titik kalsinasi dan karbonasi berbeda antar sampel — semakin besar selisihnya, semakin tinggi daya serap CO2 sampel tersebut. Seiring bertambahnya jumlah siklus, jarak antara puncak karbonasi dan dasar kalsinasi pada semua kurva semakin menyempit, mencerminkan berkurangnya kemampuan sorben menangkap CO2. Cara membaca grafik inilah yang menjadi kunci memahami seluruh hasil kuantitatif yang akan saya bahas selanjutnya.",
  keyPoints: [
    "Pola zig-zag: turun=kalsinasi (lepas CO2), naik=karbonasi (tangkap CO2).",
    "Selisih puncak-lembah = daya serap CO2 pada siklus tersebut.",
    "Selisih makin menyempit seiring siklus → daya serap makin menurun.",
    "Grafik ini adalah dasar dari SEMUA perhitungan konversi & daya serap di Bab 4."
  ],
  questions: [
    {
      difficulty: "Easy",
      question: "Apa arti penurunan massa dan kenaikan massa pada grafik Gambar 4.1?",
      examinerIntent: "Mengecek pemahaman dasar cara membaca grafik massa gabungan.",
      suggestedAnswer: "Penurunan massa terjadi saat tahap kalsinasi karena CO2 dilepaskan dari CaCO3 menjadi CaO. Kenaikan massa terjadi saat tahap karbonasi karena CaO menangkap kembali CO2 membentuk CaCO3.",
      commonMistake: "Menjawab arahnya terbalik — mengira kenaikan massa terjadi saat kalsinasi, padahal kalsinasi justru MELEPASKAN massa (CO2 keluar), bukan menambah massa."
    },
    {
      difficulty: "Medium",
      question: "Bagaimana grafik ini secara visual menunjukkan terjadinya degradasi sorben tanpa harus melihat tabel angka konversi?",
      examinerIntent: "Menguji kemampuan interpretasi grafik secara visual-intuitif, kemampuan penting saat presentasi langsung di depan penguji yang melihat grafik, bukan tabel.",
      suggestedAnswer: "Degradasi terlihat dari MENYEMPITNYA jarak vertikal antara titik lembah (akhir kalsinasi) dan titik puncak (akhir karbonasi) pada siklus-siklus berikutnya dibanding siklus-siklus awal. Selisih yang lebar di awal grafik menunjukkan banyak CO2 yang berhasil ditangkap; selisih yang menyempit di akhir grafik menunjukkan kapasitas penangkapan CO2 yang semakin berkurang — pola visual ini langsung terlihat tanpa perlu menghitung persentase konversi secara eksplisit.",
      commonMistake: "Menjawab 'karena garis grafiknya menurun terus' secara umum — sebaiknya secara spesifik menyebut SELISIH puncak-lembah yang menyempit, bukan sekadar tren menurun garis secara keseluruhan (karena nilai absolut massa juga ikut menurun karena hilangnya massa kumulatif tiap siklus, bukan hanya soal naik-turunnya)."
    },
    {
      difficulty: "Hard",
      question: "Massa total sampel cenderung terus menurun dari siklus ke siklus (lihat Tabel 4.2: 30 g di awal menjadi sekitar 12-17 g di siklus 10), bukan hanya selisih puncak-lembahnya yang menyempit. Apakah penurunan massa total ini sendiri merupakan bukti degradasi, atau justru konsekuensi matematis biasa dari ketidaksempurnaan konversi yang terakumulasi? Jelaskan bedanya.",
      examinerIntent: "Menguji kemampuan membedakan dua fenomena yang terlihat mirip di grafik tapi punya makna berbeda — pertanyaan analitis yang menguji kedalaman pemahaman, bukan observasi permukaan.",
      suggestedAnswer: "Keduanya saling berkaitan namun berbeda makna. Penurunan massa TOTAL (basis/dasar yang terus mengecil dari 30 g menuju 12-17 g) adalah konsekuensi MATEMATIS dari konversi yang tidak pernah 100% pada tiap siklus — setiap siklus, sebagian massa CO2 yang seharusnya bisa ditangkap kembali memang tidak tertangkap penuh dan 'hilang' secara permanen dari sistem karena CaCO3/CaO yang tidak bereaksi sempurna tetap mengandung sisa struktur yang sudah berubah. Sementara itu, MENYEMPITNYA SELISIH puncak-lembah (daya serap RELATIF per gram CaCO3) adalah bukti LANGSUNG degradasi reaktivitas, karena ini dinormalisasi terhadap massa yang ada saat itu (lihat Persamaan 2.3'/Tabel 4.2 kolom Daya Serap), bukan sekadar penurunan kuantitas absolut. Jadi, penurunan massa total adalah AKIBAT akumulatif, sedangkan penyempitan selisih per-siklus (setelah dinormalisasi) adalah INDIKATOR degradasi reaktivitas yang sesungguhnya diukur di penelitian ini.",
      commonMistake: "Menyamakan kedua fenomena ini sebagai hal yang sama ('massa turun = sorben rusak') tanpa membedakan antara penurunan basis massa akumulatif (matematis) dan penurunan daya serap relatif per siklus (indikator reaktivitas yang sesungguhnya dinormalisasi terhadap basis massa saat itu)."
    }
  ],
  selfCheck: SELF_CHECK_DEFAULT
},

/* 28 — Konversi Kalsinasi-Karbonasi (Gambar 4.2) */
{
  slideTitle: "Konversi Kalsinasi-Karbonasi",
  section: "Bab IV",
  understanding: "Grafik konversi gabungan (kalsinasi & karbonasi) per siklus untuk 6 sampel. Insight kunci: penurunan konversi karbonasi jauh lebih tajam dibanding kalsinasi → karbonasi adalah faktor pembatas (rate-limiting step) keseluruhan siklus CaL.",
  whyItMatters: "Ini grafik yang membuktikan secara visual klaim 'karbonasi adalah tahap pembatas' yang sudah disinggung secara teori di slide Tahap Karbonasi (Bab 2). Penguji suka menguji konsistensi antara klaim teori di Bab 2 dan bukti data di Bab 4 — slide ini adalah titik pertemuannya.",
  analogy: null,
  presentationScript: "Gambar 4.2 menunjukkan perubahan konversi kalsinasi dan karbonasi sepanjang sepuluh siklus untuk seluruh sampel. Insight kuncinya, penurunan konversi karbonasi jauh lebih tajam dibanding kalsinasi, sehingga tahap karbonasi menjadi faktor pembatas, atau rate-limiting step, dalam keseluruhan siklus calcium looping. Kurva-kurva ini juga memperlihatkan variasi antar sampel: beberapa batu kapur mempertahankan konversi karbonasi lebih tinggi pada siklus-siklus berikutnya, menandakan perbedaan kestabilan bahan dan efektivitas regenerasi sorben. Grafik inilah yang secara visual membuktikan klaim teoritis di Bab 2, bahwa karbonasi dibatasi oleh kontrol difusi yang semakin dominan seiring siklus.",
  keyPoints: [
    "Konversi karbonasi turun jauh lebih tajam dibanding konversi kalsinasi.",
    "Insight: karbonasi = faktor pembatas (rate-limiting step) siklus CaL.",
    "Variasi antar sampel mulai terlihat jelas dari bentuk kurva konversi karbonasi.",
    "Grafik ini menjadi bukti visual dari klaim teori kontrol difusi pada Bab 2."
  ],
  questions: [
    {
      difficulty: "Easy",
      question: "Tahap mana yang menjadi faktor pembatas (rate-limiting step) dalam siklus calcium looping berdasarkan Gambar 4.2?",
      examinerIntent: "Mengecek pemahaman insight kunci grafik konversi gabungan.",
      suggestedAnswer: "Tahap karbonasi, karena penurunan konversinya jauh lebih tajam dibanding konversi kalsinasi sepanjang 10 siklus.",
      commonMistake: "Menjawab kalsinasi sebagai faktor pembatas — padahal justru konversi kalsinasi relatif lebih tinggi dan turunnya lebih landai dibanding karbonasi."
    },
    {
      difficulty: "Medium",
      question: "Mengapa fakta bahwa karbonasi adalah rate-limiting step penting bagi desain sistem CaL di skala industri?",
      examinerIntent: "Menguji kemampuan menghubungkan temuan akademis dengan implikasi praktis desain sistem CaL.",
      suggestedAnswer: "Karena karbonasi adalah tahap pembatas, upaya optimasi sistem CaL skala industri (misalnya menambah waktu tahan, mengatur ulang temperatur karbonator, atau strategi reaktivasi sorben seperti hidrasi) seharusnya difokuskan pada tahap karbonator, bukan kalsiner — karena perbaikan pada tahap kalsinasi tidak akan banyak membantu jika hambatan utama tetap ada pada kemampuan CaO menangkap kembali CO2 di karbonator.",
      commonMistake: "Menjawab secara umum 'agar prosesnya lebih efisien' tanpa menyebut secara spesifik bahwa optimasi harus diarahkan ke karbonator karena itulah titik hambatan utamanya."
    },
    {
      difficulty: "Hard",
      question: "Jika karbonasi adalah rate-limiting step karena kontrol difusi, mengapa solusinya bukan sekadar memperpanjang waktu tahan karbonasi (yang sudah 15 menit) hingga konversi maksimum tercapai di setiap siklus? Apa yang membatasi pendekatan ini?",
      examinerIntent: "Menguji pemahaman bahwa kontrol difusi memiliki batas fisik intrinsik (konversi setimbang Xc,f) yang tidak bisa diatasi semata dengan menambah waktu — pertanyaan tingkat tinggi yang menguji nuansa teori karbonasi.",
      suggestedAnswer: "Karena pada rezim kontrol difusi, laju reaksi sudah sangat melambat sehingga menambah waktu tahan tidak akan memberikan kenaikan konversi yang sepadan (diminishing returns) — sorben akan mendekati nilai konversi setimbang (Xc,f) yang dibatasi oleh kondisi termodinamika dan sifat fisik sorben (luas permukaan, porositas) pada siklus tersebut, BUKAN oleh durasi waktu reaksi. Memperpanjang waktu tahan hanya efektif selama reaksi masih dalam rezim kinetik cepat; begitu lapisan CaCO3 sudah menutup permukaan reaktif, menambah waktu hanya menambah durasi proses tanpa menambah CO2 yang tertangkap secara signifikan, sehingga justru tidak efisien secara energi dan waktu produksi pada skala industri.",
      commonMistake: "Menjawab 'tinggal diperpanjang saja waktunya sampai konversi maksimum' tanpa menyadari adanya batas konversi setimbang (Xc,f) yang ditentukan struktur fisik sorben, bukan oleh durasi reaksi semata."
    }
  ],
  selfCheck: SELF_CHECK_DEFAULT
},

/* 29 — Daya Serap CO2 per Siklus (Gambar 4.3) */
{
  slideTitle: "Daya Serap CO2 per Siklus",
  section: "Bab IV",
  understanding: "Grafik kunci penelitian: daya serap CO2 (g CO2/g CaCO3) tiap siklus untuk 6 sampel. Siklus 1: Bayah tertinggi (0,2664), diikuti Tuban (~0,264), Cilacap (~0,252). Siklus 10: Bayah tetap tertinggi (0,1358), Citeureup terendah (0,0643).",
  whyItMatters: "Inilah grafik PALING SERING dirujuk sepanjang sidang — daya serap CO2 adalah ukuran kinerja utama penelitian ini, dan urutan peringkat sampel di sini (Bayah terbaik, Citeureup terburuk) menjadi basis seluruh diskusi perbandingan antar sumber di slide-slide berikutnya.",
  analogy: null,
  presentationScript: "Gambar 4.3 menampilkan grafik yang menjadi indikator kunci penelitian ini, karena menunjukkan banyaknya CO2 yang diserap per satuan massa awal sorben pada setiap siklus. Pada siklus pertama, sampel Bayah menunjukkan daya serap tertinggi sekitar 0,266 gram CO2 per gram CaCO3, diikuti Tuban sekitar 0,264 dan Cilacap sekitar 0,252. Pada siklus kesepuluh, Bayah masih mempertahankan kapasitas terbesar sekitar 0,136, disusul Cilacap, Narogong, dan Tuban — sementara Padang dan Citeureup turun jauh ke sekitar 0,079 dan 0,064. Jika dinyatakan persentase, Citeureup mengalami penurunan paling besar sekitar 70,2 persen, diikuti Padang sekitar 65,3 persen, sedangkan Bayah, Cilacap, dan Narogong turun sekitar 49 persen atau kurang. Perbedaan ini menunjukkan bahwa sorben dengan kapasitas awal tertinggi belum tentu paling stabil — struktur mikro dan kandungan pengotor menentukan seberapa baik sorben menahan sintering.",
  keyPoints: [
    "Siklus 1: Bayah tertinggi (0,2664 g/g); diikuti Tuban (~0,264), Cilacap (~0,252).",
    "Siklus 10: Bayah tetap tertinggi (0,1358 g/g); Citeureup terendah (0,0643 g/g).",
    "Penurunan terbesar (%): Citeureup (−70,2%), Padang (−65,3%).",
    "Insight: kapasitas awal tinggi ≠ paling stabil — struktur mikro & pengotor menentukan ketahanan sintering."
  ],
  questions: [
    {
      difficulty: "Easy",
      question: "Sampel mana yang memiliki daya serap CO2 tertinggi pada siklus pertama dan siklus ke-10?",
      examinerIntent: "Mengecek hafalan angka kunci grafik paling penting di seluruh penelitian.",
      suggestedAnswer: "Bayah memiliki daya serap CO2 tertinggi pada siklus pertama (sekitar 0,266 g/g) maupun siklus ke-10 (sekitar 0,136 g/g) — konsisten unggul di kedua titik pengukuran.",
      commonMistake: "Menyebut sampel berbeda untuk siklus 1 vs siklus 10 — padahal Bayah konsisten tertinggi di KEDUA titik, sebuah fakta penting yang menunjukkan kestabilannya."
    },
    {
      difficulty: "Medium",
      question: "Mengapa Citeureup yang memiliki konversi kalsinasi tertinggi di siklus pertama (98,37%, lihat Tabel 4.2) justru menjadi sampel dengan PENURUNAN daya serap CO2 terbesar di akhir penelitian?",
      examinerIntent: "Menguji kemampuan menjelaskan paradoks 'awal tinggi, akhir rendah' — insight kunci yang sering disalahpahami sebagai kontradiksi data, padahal justru temuan penting.",
      suggestedAnswer: "Ini bukan kontradiksi, melainkan menunjukkan bahwa kapasitas awal yang tinggi tidak berkorelasi dengan KESTABILAN jangka panjang. Konversi kalsinasi tinggi di siklus 1 menunjukkan Citeureup mudah terdekomposisi pada kondisi awal (sebelum mengalami siklus termal berulang), tetapi struktur mikro sampel ini ternyata lebih rentan terhadap sintering dan penyempitan pori dibanding sampel lain, sehingga reaktivitasnya menurun lebih cepat dan lebih drastis pada siklus-siklus berikutnya. Inilah mengapa penelitian ini menekankan bahwa evaluasi sorben CaL TIDAK BISA hanya berdasarkan performa di siklus pertama saja — kestabilan jangka panjang (hingga 10 siklus) sama pentingnya, bahkan lebih relevan untuk aplikasi industri.",
      commonMistake: "Menjawab seolah ini adalah kesalahan data atau anomali yang harus dijelaskan sebagai error — padahal ini justru temuan substantif yang menunjukkan pentingnya evaluasi jangka panjang, bukan hanya kapasitas awal."
    },
    {
      difficulty: "Hard",
      question: "Daya serap CO2 dihitung sebagai g CO2/g CaCO3, dinormalisasi terhadap massa CaCO3. Jika dinormalisasi terhadap massa CaO (bukan CaCO3), apakah urutan peringkat kestabilan antar 6 sampel ini akan berubah? Jelaskan logikanya, bukan sekadar 'mungkin berubah'.",
      examinerIntent: "Menguji pemahaman matematis-konseptual terhadap basis normalisasi yang dipilih — pertanyaan yang menantang apakah mahasiswa memahami ARTI memilih basis normalisasi, bukan hanya menghafal hasil akhirnya.",
      suggestedAnswer: "Secara matematis, normalisasi terhadap basis yang berbeda (CaCO3 vs CaO) hanya mengubah SKALA ABSOLUT nilai daya serap (karena rasio massa molar CaCO3:CaO adalah konstanta tetap, sekitar 100:56), namun TIDAK mengubah URUTAN RELATIF antar sampel, karena faktor pembagi konstanta molar yang sama diterapkan ke semua 6 sampel secara seragam. Artinya, jika Bayah memiliki daya serap tertinggi saat dinormalisasi terhadap CaCO3, ia juga akan tetap tertinggi saat dinormalisasi terhadap CaO — karena pembagian dengan konstanta yang sama tidak mengubah perbandingan relatif antar sampel. Jadi urutan peringkat kestabilan TIDAK akan berubah, hanya angka absolutnya yang berbeda skala.",
      commonMistake: "Menjawab 'iya pasti berubah karena basisnya berbeda' tanpa menyadari bahwa rasio massa molar CaCO3/CaO adalah KONSTANTA TETAP yang berlaku sama untuk semua sampel, sehingga normalisasi ulang hanya mengubah skala, bukan urutan peringkat relatif."
    }
  ],
  selfCheck: SELF_CHECK_DEFAULT
},

/* 30 — Rata-rata Konversi Seluruh Sampel (Gambar 4.4) */
{
  slideTitle: "Rata-rata Konversi Seluruh Sampel",
  section: "Bab IV",
  understanding: "Grafik rata-rata gabungan 6 sampel: konversi kalsinasi mulai ~90-92% (siklus 1), turun tajam ke ~60% (siklus 3), melandai ke ~35% (siklus 10). Konversi karbonasi mulai ~50-55%, turun ke ~30% (siklus 3), ~16-18% (siklus 10). Pola: penurunan paling tajam di siklus awal, melandai di siklus berikutnya.",
  whyItMatters: "Grafik ini adalah validasi langsung terhadap MODEL DEGRADASI ERANS DKK. (2016) yang dijelaskan di Bab 2 — pola 'tajam-lalu-melandai' yang diprediksi model matematis ternyata benar-benar teramati pada data eksperimen rata-rata 6 sampel ini. Ini adalah salah satu cara terkuat untuk menunjukkan penelitian Anda 'berbicara' dengan literatur, bukan berdiri sendiri.",
  analogy: null,
  presentationScript: "Gambar 4.4 menampilkan rata-rata konversi kalsinasi dan karbonasi untuk seluruh sampel batu kapur. Kurva konversi kalsinasi dimulai tinggi, sekitar 90 hingga 92 persen pada siklus pertama, kemudian turun tajam hingga sekitar 60 persen pada siklus ketiga, dan terus berkurang lebih lambat sampai sekitar 35 persen pada siklus kesepuluh. Kurva konversi karbonasi memulai siklus pertama pada sekitar 50 sampai 55 persen, menurun menjadi sekitar 30 persen pada siklus ketiga, dan hanya sekitar 16 sampai 18 persen pada siklus kesepuluh. Pola ini memperlihatkan kecenderungan umum penurunan performa sorben: paling tajam pada siklus awal, kemudian melambat pada siklus-siklus berikutnya — pola yang konsisten dengan model degradasi semi-empiris Erans dan kawan-kawan yang telah saya jelaskan pada Bab 2, mendekati nilai asimtotik a_∞.",
  keyPoints: [
    "Konversi kalsinasi rata-rata: ~90-92% (S1) → ~60% (S3) → ~35% (S10).",
    "Konversi karbonasi rata-rata: ~50-55% (S1) → ~30% (S3) → ~16-18% (S10).",
    "Pola: penurunan paling tajam terjadi pada 3 siklus pertama, lalu melandai konsisten.",
    "Pola ini konsisten dengan model degradasi semi-empiris Erans dkk. (2016) menuju nilai asimtotik a_∞."
  ],
  questions: [
    {
      difficulty: "Easy",
      question: "Pada siklus berapa penurunan konversi paling tajam terjadi, berdasarkan Gambar 4.4?",
      examinerIntent: "Mengecek pemahaman pola temporal degradasi sorben dari grafik rata-rata gabungan.",
      suggestedAnswer: "Penurunan paling tajam terjadi pada 3 siklus pertama (siklus 1 ke siklus 3), setelah itu laju penurunan melambat secara konsisten hingga siklus 10.",
      commonMistake: "Menjawab penurunan paling tajam terjadi di siklus akhir (8-10) — padahal sebaliknya, di siklus akhir penurunan justru paling landai/melambat."
    },
    {
      difficulty: "Medium",
      question: "Bagaimana hasil pada Gambar 4.4 ini memvalidasi (atau tidak memvalidasi) model degradasi semi-empiris Erans dkk. (Persamaan 2.4) yang dibahas di Bab 2?",
      examinerIntent: "Menguji kemampuan menghubungkan hasil eksperimen dengan kerangka teori yang sudah dibangun di awal presentasi — kemampuan sintesis lintas-bab.",
      suggestedAnswer: "Hasil ini SECARA KUALITATIF konsisten dengan bentuk pola yang diprediksi model Erans dkk., yaitu penurunan tajam di awal yang kemudian melandai mendekati nilai konversi residu (a_∞). Namun, seperti telah saya akui sebelumnya, validasi ini bersifat kualitatif/pola bentuk kurva, bukan validasi kuantitatif terhadap parameter k, a_0, dan a_∞ model tersebut, karena model itu sendiri direkomendasikan untuk siklus besar (>20), sementara penelitian ini baru sampai siklus ke-10.",
      commonMistake: "Mengklaim hasil ini 'membuktikan' model Erans dkk. secara penuh dan presisi — sebaiknya dibatasi pada validasi kualitatif pola bentuk kurva, sesuai keterbatasan jumlah siklus yang diuji."
    },
    {
      difficulty: "Hard",
      question: "Grafik ini menampilkan RATA-RATA dari 6 sampel. Apa risiko interpretasi jika hanya melihat rata-rata ini tanpa melihat variasi individual tiap sampel (seperti pada Gambar 4.3), terutama dalam mengevaluasi klaim 'pola degradasi serupa di semua sampel'?",
      examinerIntent: "Menguji kesadaran statistik dasar — bahwa rata-rata bisa menyembunyikan variasi penting (statistical averaging fallacy), pertanyaan analitis yang relevan untuk semua jenis data agregat.",
      suggestedAnswer: "Risikonya, rata-rata bisa menyamarkan perbedaan individual yang signifikan antar sampel — misalnya rata-rata konversi karbonasi 16,60% di siklus 10 bisa jadi adalah gabungan dari Bayah (21,40%) yang jauh di atas rata-rata dan Citeureup (9,50%) yang jauh di bawah rata-rata, sehingga rata-rata tunggal ini TIDAK MEREPRESENTASIKAN performa individual mana pun secara akurat. Karena itu, penelitian ini secara sengaja menyajikan DUA jenis grafik: Gambar 4.4 (rata-rata gabungan) untuk menunjukkan TREN UMUM bentuk kurva degradasi, dan Gambar 4.3 serta Tabel 4.8 (data per sampel) untuk menunjukkan VARIASI INDIVIDUAL antar sumber batu kapur — keduanya saling melengkapi, bukan saling menggantikan, dan kesimpulan soal perbedaan kestabilan antar sumber HARUS diambil dari data individual, bukan dari grafik rata-rata ini saja.",
      commonMistake: "Menggunakan grafik rata-rata ini sebagai SATU-SATUNYA bukti untuk mengklaim 'semua sampel berperilaku identik' — ini salah menafsirkan tujuan grafik rata-rata, yang dimaksudkan untuk menunjukkan tren BENTUK kurva umum, bukan menyamakan besaran nilai antar sampel."
    }
  ],
  selfCheck: SELF_CHECK_DEFAULT
},

/* 31 — Perbandingan Antar Sumber (Radar) */
{
  slideTitle: "Perbandingan Antar Sumber (Radar)",
  section: "Bab IV",
  understanding: "Grafik radar overlay siklus 1 (teal) vs siklus 10 (amber) untuk 6 sumber sekaligus dalam satu tampilan. Bayah mempertahankan poligon paling 'gemuk' di siklus 10 (kestabilan terbaik); Citeureup menyusut paling drastis (paling rentan sintering).",
  whyItMatters: "Radar chart adalah 'ringkasan visual' tercepat untuk membandingkan 6 sampel x 2 siklus sekaligus — kalau penguji minta Anda 'bandingkan semua sampel dalam satu gambar', inilah jawabannya. Penting untuk bisa menjelaskan kenapa bentuk poligon yang menyusut = degradasi, bukan sekadar 'terlihat lebih kecil'.",
  analogy: "Anggap setiap sumber batu kapur sebagai 'bintang' dengan 6 sudut (mewakili 6 sampel) — luas poligon adalah 'kapasitas keseluruhan'. Semakin poligon menyusut dari teal (S1) ke amber (S10), semakin besar 'penyusutan kekuatan' sumber itu, mirip balon yang mengempis setelah dipakai berkali-kali.",
  presentationScript: "Untuk membandingkan keenam sumber batu kapur secara visual sekaligus, saya menyajikan grafik radar pada slide ini, dengan overlay siklus pertama berwarna teal dan siklus kesepuluh berwarna amber. Semakin besar selisih luas antar dua poligon ini, semakin besar degradasi sumber batu kapur tersebut. Insight kuncinya, Bayah mempertahankan poligon paling gemuk pada siklus kesepuluh, menandakan kestabilan siklus terbaik di antara enam sampel. Sebaliknya, Citeureup menyusut paling drastis, menandakan sorben ini paling rentan terhadap sintering di antara keenam sumber. Grafik radar ini menjadi ringkasan visual paling cepat sebelum saya masuk ke data rinci pada Tabel 4.8.",
  keyPoints: [
    "Radar overlay: teal = siklus 1, amber = siklus 10, untuk 6 sumber sekaligus.",
    "Bayah = poligon paling 'gemuk'/bertahan di siklus 10 → kestabilan terbaik.",
    "Citeureup = penyusutan poligon paling drastis → paling rentan sintering.",
    "Selisih luas poligon antar 2 siklus = ukuran visual besarnya degradasi tiap sumber."
  ],
  questions: [
    {
      difficulty: "Easy",
      question: "Apa yang ditunjukkan oleh selisih luas antara poligon siklus 1 dan siklus 10 pada grafik radar ini?",
      examinerIntent: "Mengecek pemahaman dasar cara membaca grafik radar sebagai representasi degradasi.",
      suggestedAnswer: "Selisih luas poligon menunjukkan besarnya degradasi daya serap CO2 sumber batu kapur tersebut — semakin besar selisihnya (semakin menyusut dari teal ke amber), semakin besar penurunan kapasitas serap yang dialami sampel itu.",
      commonMistake: "Menjawab bahwa ukuran poligon menunjukkan 'jumlah sampel yang diuji' atau hal lain yang tidak terkait — radar chart di sini murni memvisualisasikan magnitude daya serap per sumber pada 2 titik siklus."
    },
    {
      difficulty: "Medium",
      question: "Mengapa grafik radar dipilih sebagai visualisasi tambahan, padahal data yang sama (daya serap per sampel) sudah ditampilkan di Gambar 4.3 dan Tabel 4.8?",
      examinerIntent: "Menguji pemahaman tentang nilai tambah visualisasi radar dibanding grafik garis/tabel yang sudah ada — apakah mahasiswa paham bahwa setiap jenis grafik punya kekuatan komunikasi berbeda.",
      suggestedAnswer: "Grafik garis (Gambar 4.3) unggul menunjukkan TREN sepanjang waktu/siklus untuk tiap sampel secara individual, sedangkan tabel (4.8) unggul memberikan angka presisi. Radar chart unggul memberikan PERBANDINGAN SIMULTAN ANTAR 6 SAMPEL pada DUA TITIK WAKTU SAJA (siklus 1 vs 10) dalam satu tampilan visual yang ringkas, memudahkan audiens menangkap 'siapa paling stabil, siapa paling menyusut' secara sekilas tanpa perlu membaca angka detail — sangat efektif untuk ringkasan komparatif cepat, meski kurang menunjukkan detail tren di siklus 2-9.",
      commonMistake: "Menjawab 'agar presentasinya lebih variatif/menarik secara visual' tanpa menjelaskan kekuatan analitis spesifik radar chart untuk perbandingan multi-sampel pada titik waktu tertentu."
    },
    {
      difficulty: "Hard",
      question: "Grafik radar ini hanya menampilkan 2 titik data per sampel (siklus 1 dan siklus 10), mengabaikan 8 siklus di antaranya. Apakah mungkin dua sampel memiliki selisih radar yang terlihat serupa, padahal lintasan penurunannya (di siklus 2-9) sangat berbeda? Berikan contoh dari data Anda.",
      examinerIntent: "Menguji pemahaman keterbatasan radar chart dua-titik dan kemampuan merujuk kembali ke data lengkap (Tabel 4.2-4.7) untuk validasi — pertanyaan yang menguji apakah mahasiswa hanya menghafal insight radar atau benar-benar memahami seluruh dataset.",
      suggestedAnswer: "Ya, sangat mungkin. Misalnya, dari Tabel 4.8, Cilacap (turun 48,21%) dan Narogong (turun 48,48%) memiliki persentase penurunan akhir yang hampir identik, sehingga pada grafik radar dua poligonnya akan terlihat menyusut dengan besaran yang sangat serupa. Namun jika ditelusuri ke Tabel 4.6 dan 4.7, lintasan penurunan keduanya berbeda di siklus tengah — misalnya Cilacap mengalami penurunan konversi yang cukup besar pada siklus 2 ke 3 (79,50%→62,00% kalsinasi), sementara Narogong relatif lebih landai pada rentang siklus yang sama. Ini menunjukkan bahwa radar chart dua-titik ini hanya menangkap PERBANDINGAN AWAL-AKHIR, bukan BENTUK LINTASAN penurunan di siklus pertengahan, sehingga untuk analisis lintasan detail per sampel, Gambar 4.3 (grafik garis 10 titik) tetap menjadi rujukan yang lebih lengkap dibanding radar.",
      commonMistake: "Menjawab bahwa radar chart 'sudah cukup merepresentasikan semua perilaku sampel' — ini mengabaikan keterbatasan mendasar bahwa radar di sini hanya 2 titik data (S1 dan S10), bukan rangkaian lintasan penuh 10 siklus."
    }
  ],
  selfCheck: SELF_CHECK_DEFAULT
},

/* 32 — Penurunan Daya Serap — Grafik */
{
  slideTitle: "Penurunan Daya Serap — Grafik",
  section: "Bab IV",
  understanding: "Dua chart berdampingan: (1) daya serap absolut siklus 1 vs siklus 10 per sampel (bar chart), dan (2) persentase penurunan per sampel. Memberi dua cara membaca data yang sama: nilai mutlak (g/g) dan nilai relatif (%).",
  whyItMatters: "Slide ini melatih Anda membedakan dua jenis klaim yang SERING TERTUKAR: 'tertinggi secara absolut' vs 'paling stabil secara persentase' — keduanya tidak selalu sampel yang sama, dan penguji sering sengaja menguji kemampuan membedakan dua framing data ini.",
  analogy: "Bayangkan dua orang menabung: orang A punya tabungan awal besar tapi separuh uangnya habis (rugi besar secara persentase), orang B tabungan awal kecil tapi nyaris tidak berkurang (rugi kecil secara persentase) — siapa yang 'lebih baik mengelola uang' tergantung apakah Anda menilai dari jumlah akhir (absolut) atau persentase kehilangan (relatif).",
  presentationScript: "Untuk memperjelas pola penurunan daya serap CO2 dari siklus pertama ke siklus kesepuluh, saya menyajikan dua grafik berdampingan. Grafik pertama menampilkan daya serap absolut, membandingkan nilai siklus 1 dan siklus 10 untuk setiap sampel. Grafik kedua menampilkan persentase penurunan, yang menunjukkan seberapa besar setiap sampel kehilangan kapasitasnya secara relatif. Kedua grafik ini penting dilihat bersamaan, karena sampel dengan nilai absolut tertinggi belum tentu memiliki persentase penurunan terendah — seperti akan terlihat jelas pada tabel rekapitulasi di slide berikutnya.",
  keyPoints: [
    "Chart 1: daya serap absolut (g/g) siklus 1 vs siklus 10, per sampel.",
    "Chart 2: persentase penurunan (%) siklus 1→10, per sampel.",
    "Dua framing berbeda: nilai mutlak (absolut) vs nilai relatif (persentase kehilangan).",
    "Sampel dengan nilai absolut tertinggi belum tentu punya persentase penurunan terendah."
  ],
  questions: [
    {
      difficulty: "Easy",
      question: "Apa perbedaan informasi yang diberikan oleh grafik daya serap absolut dibanding grafik persentase penurunan?",
      examinerIntent: "Mengecek pemahaman dasar perbedaan dua jenis visualisasi data yang saling melengkapi.",
      suggestedAnswer: "Grafik daya serap absolut menunjukkan NILAI MUTLAK (gram CO2 per gram CaCO3) pada siklus 1 dan 10 untuk tiap sampel. Grafik persentase penurunan menunjukkan SEBERAPA BESAR (dalam persen) kapasitas itu berkurang relatif terhadap nilai awalnya — dua cara pandang berbeda terhadap data yang sama.",
      commonMistake: "Menganggap kedua grafik menunjukkan informasi yang identik/redundan — padahal keduanya bisa menghasilkan PERINGKAT YANG BERBEDA tergantung framing absolut atau relatif."
    },
    {
      difficulty: "Medium",
      question: "Berikan contoh dari data Anda di mana sampel dengan daya serap absolut lebih tinggi justru memiliki persentase penurunan yang lebih besar dibanding sampel lain.",
      examinerIntent: "Menguji kemampuan mengingat dan membandingkan data lintas-tabel (4.8) secara konkret, bukan jawaban konseptual semata.",
      suggestedAnswer: "Tuban memiliki daya serap absolut siklus 1 yang tinggi (0,263533 g/g, urutan kedua tertinggi setelah Bayah), namun mengalami persentase penurunan sebesar 56,10% — lebih besar dibanding Cilacap yang daya serap awalnya lebih rendah (0,252167 g/g) namun persentase penurunannya hanya 48,21%. Ini menunjukkan kapasitas awal tinggi tidak otomatis berarti lebih stabil secara persentase.",
      commonMistake: "Memberi jawaban konseptual tanpa angka spesifik dari Tabel 4.8, padahal pertanyaan ini secara eksplisit minta CONTOH KONKRET dari data."
    },
    {
      difficulty: "Hard",
      question: "Jika sebuah industri harus memilih satu sumber batu kapur berdasarkan SATU metrik saja — daya serap absolut di siklus 10, ATAU persentase penurunan terendah — yang mana yang seharusnya menjadi prioritas, dan apakah keduanya selalu menunjuk ke sampel yang sama dalam data Anda?",
      examinerIntent: "Menguji kemampuan memberikan rekomendasi praktis berbasis data, sekaligus menyadari kapan dua metrik bisa berkonflik — pertanyaan aplikatif yang menuntut sintesis, bukan sekadar pembacaan tabel.",
      suggestedAnswer: "Untuk aplikasi industri, metrik yang lebih relevan adalah DAYA SERAP ABSOLUT DI SIKLUS AKHIR (siklus 10), karena ini merepresentasikan kapasitas tangkap CO2 RIIL yang masih tersedia setelah penggunaan berulang — yang menentukan langsung berapa banyak CO2 yang bisa ditangkap per kilogram sorben dalam operasi nyata. Persentase penurunan lebih berguna untuk memahami KARAKTERISTIK KESTABILAN material, bukan kapasitas absolut. Dalam data ini, kebetulan kedua metrik MENUNJUK KE SAMPEL YANG SAMA: Bayah unggul di kedua metrik (daya serap absolut siklus 10 tertinggi DAN persentase penurunan termasuk yang terendah, 49,03%) — namun ini tidak selalu terjadi secara umum; bisa saja ada sampel dengan persentase penurunan sangat rendah tapi daya serap absolutnya juga rendah dari awal, sehingga tidak otomatis lebih unggul secara praktis meski 'lebih stabil' secara persentase.",
      commonMistake: "Menjawab bahwa persentase penurunan adalah metrik yang 'paling penting' untuk keputusan industri — untuk aplikasi praktis, kapasitas absolut yang tersisa biasanya lebih relevan secara operasional dibanding persentase kehilangan relatif."
    }
  ],
  selfCheck: SELF_CHECK_DEFAULT
},

/* 33 — Penurunan Daya Serap — Tabel (Tabel 4.8) */
{
  slideTitle: "Penurunan Daya Serap — Tabel",
  section: "Bab IV",
  understanding: "Tabel 4.8 merekap 5 kolom per sampel: daya serap siklus 1, siklus 10, persentase penurunan, dan konversi karbonasi siklus 10. Bayah/Cilacap/Narogong/Tuban turun <49%; Citeureup (−70,23%) dan Padang (−65,27%) turun >65% — rentang variasi yang lebar antar sumber.",
  whyItMatters: "Tabel 4.8 adalah SUMBER DATA TUNGGAL yang paling sering dirujuk balik di seluruh sisa presentasi (mekanisme degradasi, kesimpulan) — kalau Anda hanya bisa menghafal satu tabel angka dari seluruh Bab 4, inilah yang wajib paling dikuasai presisi sampai 2 desimal.",
  analogy: null,
  presentationScript: "Tabel 4.8 ini merangkum seluruh data penurunan daya serap CO2 dari siklus pertama hingga siklus kesepuluh untuk keenam sampel, sekaligus konversi karbonasi akhir sebagai pelengkap. Dengan menyajikan data ini berdampingan, kita bisa langsung membandingkan stabilitas masing-masing sampel: Bayah, Cilacap, Narogong, dan Tuban menahan penurunan di bawah 49 persen, sedangkan Citeureup dan Padang menurun lebih dari 65 persen — rentang variasi yang cukup lebar antar sumber batu kapur. Tabel inilah yang menjadi rujukan utama saya ketika nanti membahas mekanisme penurunan kinerja sorben dan menyusun kesimpulan penelitian.",
  keyPoints: [
    "Bayah: 0,2664→0,1358 g/g (−49,03%); Cilacap: 0,2522→0,1306 g/g (−48,21%).",
    "Narogong: 0,2315→0,1193 g/g (−48,48%); Tuban: 0,2635→0,1157 g/g (−56,10%).",
    "Padang: 0,2278→0,0791 g/g (−65,27%); Citeureup: 0,2161→0,0643 g/g (−70,23%).",
    "Kelompok stabil (<56%): Bayah, Cilacap, Narogong. Kelompok kurang stabil (>56%): Tuban, Padang, Citeureup."
  ],
  questions: [
    {
      difficulty: "Easy",
      question: "Sebutkan persentase penurunan daya serap CO2 untuk sampel Bayah dan Citeureup dari siklus 1 ke siklus 10.",
      examinerIntent: "Mengecek hafalan angka paling penting di seluruh tabel hasil.",
      suggestedAnswer: "Bayah turun 49,03% (dari 0,266367 menjadi 0,135780 g/g); Citeureup turun 70,23% (dari 0,216133 menjadi 0,064343 g/g) — Citeureup mengalami penurunan terbesar di antara 6 sampel.",
      commonMistake: "Membulatkan angka terlalu kasar (misal 'sekitar 50% dan 70%') saat ditanya spesifik — sebaiknya hafal hingga 1-2 desimal karena penguji bisa meminta presisi."
    },
    {
      difficulty: "Medium",
      question: "Mengelompokkan 6 sampel ke dalam dua kategori berdasarkan Tabel 4.8 — mana yang termasuk kelompok 'kestabilan baik' dan mana 'kestabilan kurang baik', serta apa kriteria pembedanya?",
      examinerIntent: "Menguji kemampuan sintesis tabel mentah menjadi pengelompokan bermakna, bukan sekadar membaca baris per baris.",
      suggestedAnswer: "Kelompok kestabilan relatif baik: Bayah (49,03%), Cilacap (48,21%), dan Narogong (48,48%) — penurunan di bawah 50%. Kelompok kurang stabil: Tuban (56,10%), Padang (65,27%), dan Citeureup (70,23%) — penurunan di atas 55%. Kriteria pembedanya adalah persentase penurunan daya serap dari siklus 1 ke siklus 10, dengan ambang kasar di sekitar 50-56%.",
      commonMistake: "Mengelompokkan Tuban ke kelompok 'stabil' bersama Bayah/Cilacap/Narogong — padahal penurunan Tuban (56,10%) sudah signifikan lebih besar dari ketiganya (sekitar 48-49%), sehingga Tuban lebih tepat masuk kelompok menengah/kurang stabil."
    },
    {
      difficulty: "Hard",
      question: "Kolom 'Konversi karbonasi siklus 10' pada Tabel 4.8 menunjukkan Bayah (21,40%) jauh lebih tinggi dari Citeureup (9,50%) — selisih lebih dari 2 kali lipat. Tapi kolom 'persentase penurunan daya serap' keduanya (49,03% vs 70,23%) selisihnya secara proporsional lebih kecil. Mengapa dua metrik ini (konversi akhir vs persentase penurunan) tidak proporsional satu sama lain?",
      examinerIntent: "Menguji kemampuan analisis kuantitatif lintas-kolom tabel — pertanyaan yang menuntut perhitungan/penalaran matematis riil, bukan hafalan semata.",
      suggestedAnswer: "Kedua metrik mengukur hal yang berbeda secara matematis: persentase PENURUNAN dihitung relatif terhadap nilai AWAL masing-masing sampel (siklus 1), sedangkan konversi karbonasi siklus 10 adalah nilai ABSOLUT akhir tanpa referensi ke nilai awal. Karena nilai awal Bayah (0,266367) dan Citeureup (0,216133) sendiri sudah berbeda, perbandingan langsung konversi akhir TIDAK sebanding dengan perbandingan persentase penurunan yang sudah dinormalisasi ke basis masing-masing. Sederhananya: Citeureup memang 'kalah' di kedua metrik, tapi besarnya kekalahan terlihat berbeda karena satu metrik (persentase penurunan) dinormalisasi terhadap titik awal yang berbeda, sedangkan metrik lain (konversi akhir) adalah angka mutlak independen — keduanya memang TIDAK DIRANCANG untuk proporsional satu sama lain karena basis perhitungannya berbeda.",
      commonMistake: "Mencoba mencari hubungan matematis langsung/linier antara dua kolom ini (seperti rumus konversi satu ke yang lain) — keduanya adalah metrik independen dengan basis normalisasi berbeda, bukan dua representasi dari rumus yang sama."
    }
  ],
  selfCheck: SELF_CHECK_DEFAULT
},

/* 34 — Karakterisasi XRD (Bab IV) */
{
  slideTitle: "Karakterisasi XRD",
  section: "Bab IV",
  understanding: "4 pola XRD: (1) raw material 6 sumber — dominan kalsit/CaCO3 (puncak ~29°); (2) siklus 1 — muncul CaO & CaCO3; (3) kalsinasi siklus 10 — masih ada sisa fasa karbonat (konversi tak sempurna); (4) karbonasi siklus 10 — masih ada sisa CaO/Ca(OH)2. Label: C=Kalsit, L=Lime/CaO, P/H=Portlandite/Ca(OH)2, Q=Quarz, A=Aragonit, K=Kaolinit.",
  whyItMatters: "XRD adalah BUKTI STRUKTURAL yang memvalidasi temuan data massa secara independen — kalau data massa bilang 'konversi tidak pernah 100%', XRD MENUNJUKKAN SECARA LANGSUNG sisa puncak CaCO3/CaO yang tidak hilang sempurna. Ini bukti paling kuat untuk menjawab pertanyaan 'bagaimana Anda tahu reaksinya benar-benar terjadi, bukan cuma dari berat saja?'",
  analogy: "XRD seperti 'cap sidik jari' kristal: tiap fasa (CaCO3, CaO, Ca(OH)2) punya pola sidik jari sendiri di sudut difraksi tertentu. Kalau sidik jari CaCO3 masih muncul setelah kalsinasi, itu artinya 'orangnya belum benar-benar pergi' — sebagian CaCO3 masih bertahan, belum semua terdekomposisi.",
  presentationScript: "Karakterisasi XRD pada penelitian ini mencakup empat kondisi. Pertama, pola XRD batu kapur mentah dari keenam sumber menunjukkan puncak utama kuat pada sudut sekitar 29 derajat, karakteristik fasa kalsit atau CaCO3, mengonfirmasi seluruh sampel didominasi fasa karbonat sejak awal. Kedua, setelah kalsinasi dan karbonasi siklus pertama, muncul puncak-puncak CaO dan kembali muncul CaCO3, membuktikan reaksi utama calcium looping telah berlangsung. Namun, pada kalsinasi siklus kesepuluh, pola difraksi masih menunjukkan sisa puncak fasa karbonat, mengindikasikan konversi yang tidak sempurna. Demikian pula pada karbonasi siklus kesepuluh, masih terdeteksi sisa fasa CaO maupun Ca(OH)2. Temuan XRD inilah yang secara struktural mendukung data penurunan konversi dan daya serap yang sudah saya tunjukkan sebelumnya berdasarkan perubahan massa.",
  keyPoints: [
    "Raw material: dominan kalsit/CaCO3 (puncak kuat ~29°) di seluruh 6 sumber.",
    "Siklus 1: muncul puncak CaO (kalsinasi) & CaCO3 kembali terbentuk (karbonasi).",
    "Siklus 10: masih ada SISA fasa karbonat setelah kalsinasi, dan sisa CaO/Ca(OH)2 setelah karbonasi.",
    "Label fasa: C=Kalsit, L=Lime(CaO), P/H=Portlandite/Hydrated lime(Ca(OH)2), Q=Quartz, A=Aragonit, K=Kaolinit."
  ],
  questions: [
    {
      difficulty: "Easy",
      question: "Fasa apa yang mendominasi pola XRD batu kapur mentah sebelum kalsinasi-karbonasi?",
      examinerIntent: "Mengecek pemahaman dasar interpretasi XRD raw material.",
      suggestedAnswer: "Fasa kalsit (CaCO3), ditunjukkan oleh puncak utama yang kuat pada sudut difraksi sekitar 29 derajat di keenam sampel.",
      commonMistake: "Menjawab CaO sebagai fasa dominan raw material — padahal CaO baru terbentuk SETELAH proses kalsinasi; raw material secara alami didominasi CaCO3."
    },
    {
      difficulty: "Medium",
      question: "Apa makna ditemukannya sisa puncak fasa karbonat pada pola XRD kalsinasi siklus ke-10, dan bagaimana ini berhubungan dengan data konversi kalsinasi pada Tabel 4.2-4.7?",
      examinerIntent: "Menguji kemampuan menghubungkan bukti struktural (XRD) dengan bukti kuantitatif (data massa/konversi) sebagai dua metode yang saling menguatkan.",
      suggestedAnswer: "Sisa puncak fasa karbonat pada XRD kalsinasi siklus 10 menunjukkan secara struktural bahwa SEBAGIAN CaCO3 belum terdekomposisi sempurna menjadi CaO, konsisten dengan data konversi kalsinasi pada Tabel 4.2-4.7 yang menunjukkan konversi kalsinasi siklus 10 hanya berkisar 31-44% (jauh dari 100%) untuk seluruh sampel. Kedua jenis data ini saling menguatkan: data massa menunjukkan SEBERAPA BANYAK secara kuantitatif, XRD menunjukkan BUKTI STRUKTURAL bahwa memang masih ada fasa karbonat yang tersisa.",
      commonMistake: "Menjelaskan XRD dan data konversi sebagai dua hal yang terpisah/tidak terkait, padahal keduanya seharusnya dibahas sebagai bukti yang SALING MENGUATKAN temuan yang sama (konversi tidak sempurna)."
    },
    {
      difficulty: "Hard",
      question: "XRD bersifat kualitatif/semi-kuantitatif untuk identifikasi fasa berdasarkan intensitas puncak relatif, BUKAN pengukuran persentase fasa yang presisi (kecuali dilakukan analisis Rietveld kuantitatif). Bagaimana keterbatasan ini memengaruhi klaim Anda soal 'sisa fasa karbonat' pada siklus 10 — bisakah Anda menyebutkan dengan pasti berapa persen CaCO3 yang masih tersisa hanya dari XRD?",
      examinerIntent: "Menguji kejujuran ilmiah terhadap batas resolusi kuantitatif metode XRD yang digunakan — pertanyaan jebakan yang sering dipakai penguji untuk menguji overclaiming terhadap data kualitatif.",
      suggestedAnswer: "Tidak, saya tidak bisa menyebutkan persentase pasti CaCO3 yang tersisa hanya dari XRD pada penelitian ini, karena analisis yang dilakukan adalah identifikasi fasa KUALITATIF berdasarkan KEBERADAAN dan intensitas RELATIF puncak difraksi, bukan analisis kuantitatif Rietveld yang memerlukan pemodelan pola difraksi penuh dan kalibrasi standar internal. XRD di sini berfungsi untuk MENGONFIRMASI ADA/TIDAKNYA suatu fasa dan memberikan indikasi KUALITATIF tentang seberapa dominan suatu fasa dibanding fasa lain (dari tinggi-rendahnya intensitas puncak), bukan untuk menghitung angka persentase massa fasa secara presisi. Angka PERSENTASE KONVERSI yang presisi (31-44% pada kalsinasi siklus 10) justru saya peroleh dari PERHITUNGAN BERBASIS MASSA (Persamaan 2.3), sementara XRD berperan sebagai BUKTI STRUKTURAL PENDUKUNG yang kualitatif, bukan sumber angka kuantitatif itu sendiri.",
      commonMistake: "Mengklaim bisa menyebutkan persentase CaCO3 tersisa secara presisi langsung dari intensitas puncak XRD — ini melebihi kemampuan metode XRD kualitatif/semi-kuantitatif yang digunakan, kecuali dilakukan analisis Rietveld penuh yang tidak disebutkan dilakukan dalam penelitian ini."
    }
  ],
  selfCheck: SELF_CHECK_DEFAULT
},

/* 35 — Analisis Mikroskopis SEM */
{
  slideTitle: "Analisis Mikroskopis SEM",
  section: "Bab IV",
  understanding: "5 foto morfologi (Tabel 4.9): Raw → Kalsinasi S1 → Karbonasi S1 → Kalsinasi S10 → Karbonasi S10. Tren: siklus awal permukaan terbuka & berpori; siklus 10 permukaan kasar, padat, dan teraglomerasi — indikasi sintering yang mengurangi luas permukaan aktif & menghambat difusi CO2.",
  whyItMatters: "SEM adalah BUKTI VISUAL LANGSUNG dari mekanisme 'sintering' yang selama ini hanya disebut secara teori sejak Bab 2 — kalau penguji skeptis terhadap klaim sintering, foto SEM inilah yang Anda tunjukkan sebagai bukti mata-kepala, bukan sekadar inferensi dari angka.",
  analogy: "Permukaan CaO di siklus awal seperti spons baru yang masih lembut berpori; setelah dipanaskan-dinginkan 10 kali, permukaannya berubah seperti spons yang sudah mengeras dan menggumpal — pori-porinya menutup, jadi air (CO2) makin sulit menembus ke bagian dalam.",
  presentationScript: "Analisis SEM dilakukan untuk mengamati perubahan morfologi permukaan batu kapur, dirangkum pada Tabel 4.9 dengan lima kondisi: raw material, kalsinasi siklus 1, karbonasi siklus 1, kalsinasi siklus 10, dan karbonasi siklus 10. Pada kondisi mentah, permukaan tampak tidak seragam dengan butiran halus yang beragregasi. Setelah kalsinasi siklus pertama, permukaan menjadi lebih kasar dan berpori, mengindikasikan struktur CaO yang reaktif dengan permukaan terbuka. Namun, pada kalsinasi siklus kesepuluh, perubahan morfologi menjadi jauh lebih jelas: permukaan tampak lebih kasar, padat, dan menunjukkan aglomerasi butir yang lebih besar, mengindikasikan terjadinya sintering akibat paparan temperatur tinggi berulang. Insight kuncinya, siklus awal menunjukkan permukaan terbuka dan berpori, sedangkan siklus kesepuluh menunjukkan permukaan kasar, padat, dan teraglomerasi — bukti visual langsung dari sintering yang mengurangi luas permukaan aktif dan menghambat difusi CO2, yang menjadi penjelasan utama mekanisme penurunan kinerja sorben.",
  keyPoints: [
    "5 kondisi diamati: Raw, Kalsinasi S1, Karbonasi S1, Kalsinasi S10, Karbonasi S10.",
    "Siklus awal: permukaan terbuka, berpori, butiran relatif halus.",
    "Siklus 10: permukaan kasar, padat, teraglomerasi (bukti visual sintering).",
    "SEM = bukti visual langsung yang menguatkan klaim sintering yang dijelaskan teoretis di Bab 2."
  ],
  questions: [
    {
      difficulty: "Easy",
      question: "Apa perbedaan morfologi permukaan yang teramati antara kalsinasi siklus 1 dan kalsinasi siklus 10?",
      examinerIntent: "Mengecek pemahaman dasar perbandingan visual SEM antar siklus awal dan akhir.",
      suggestedAnswer: "Pada kalsinasi siklus 1, permukaan tampak lebih kasar dan berpori dengan struktur CaO yang masih terbuka/reaktif. Pada kalsinasi siklus 10, permukaan tampak lebih padat, kasar, dan menunjukkan aglomerasi butir yang lebih besar, dengan struktur pori yang tidak sejelas siklus pertama.",
      commonMistake: "Menjawab keduanya 'terlihat sama saja' — padahal perbedaan morfologi yang jelas (pori terbuka vs padat-teraglomerasi) adalah inti temuan SEM yang penting."
    },
    {
      difficulty: "Medium",
      question: "Bagaimana perubahan morfologi yang teramati pada SEM (siklus 10) menjelaskan secara mekanistik mengapa konversi karbonasi menurun drastis pada siklus akhir?",
      examinerIntent: "Menguji kemampuan menghubungkan bukti visual SEM dengan mekanisme reaksi (kontrol difusi) yang sudah dijelaskan di Bab 2.",
      suggestedAnswer: "Morfologi yang lebih padat dan teraglomerasi pada siklus 10 menunjukkan berkurangnya luas permukaan aktif dan menyempitnya jalur pori akibat sintering. Karena karbonasi bergantung pada difusi CO2 menembus lapisan produk untuk mencapai inti CaO yang belum bereaksi, struktur yang lebih padat ini secara langsung MEMPERPANJANG dan MEMPERSEMPIT jalur difusi tersebut, sehingga CO2 semakin sulit mencapai bagian dalam partikel — inilah mekanisme fisik di balik penurunan konversi karbonasi dari sekitar 50% (siklus 1) menjadi hanya 9-21% (siklus 10).",
      commonMistake: "Menjawab 'karena partikelnya rusak' secara umum tanpa menjelaskan mekanisme spesifik: penyempitan jalur difusi CO2 akibat hilangnya struktur pori terbuka."
    },
    {
      difficulty: "Hard",
      question: "Tabel 4.9 hanya menampilkan SATU foto SEM representatif per kondisi (5 foto total), bukan dari keenam sumber batu kapur secara terpisah. Apakah generalisasi 'siklus 10 selalu lebih padat-teraglomerasi dari siklus 1' berlaku sama untuk Bayah (sampel paling stabil) dan Citeureup (sampel paling tidak stabil), atau mungkin keduanya menunjukkan derajat sintering yang berbeda secara visual?",
      examinerIntent: "Menguji kesadaran terhadap keterbatasan jumlah sampel SEM yang ditampilkan, dan kemampuan menghubungkan hipotesis logis (Bayah seharusnya menunjukkan sintering lebih ringan secara visual) meski tidak secara eksplisit ditampilkan terpisah per sumber.",
      suggestedAnswer: "Laporan ini menampilkan foto SEM representatif (kemungkinan dari satu sampel, berdasarkan pola 5 foto pada Tabel 4.9), BUKAN perbandingan SEM keenam sumber secara terpisah pada tiap kondisi — ini adalah keterbatasan yang harus saya akui secara jujur. Secara logis, berdasarkan data kuantitatif (Bayah turun hanya 49,03% vs Citeureup turun 70,23%), saya BERHIPOTESIS bahwa derajat sintering visual pada SEM Bayah seharusnya LEBIH RINGAN (pori lebih terjaga, aglomerasi lebih sedikit) dibanding Citeureup pada siklus 10 — namun ini adalah INFERENSI LOGIS dari data kuantitatif, bukan sesuatu yang secara eksplisit dibuktikan lewat perbandingan foto SEM bersisian keenam sampel dalam penelitian ini. Karena itu, perbandingan SEM antar SEMUA sumber pada TITIK SIKLUS yang sama menjadi salah satu saran penelitian lanjutan yang relevan di Bab 5.",
      commonMistake: "Mengklaim bahwa foto SEM yang ditampilkan 'mewakili semua 6 sumber secara setara' atau mengklaim sudah ada perbandingan visual eksplisit antar sumber — padahal Tabel 4.9 hanya menampilkan satu rangkaian foto representatif, bukan perbandingan 6 sumber x 5 kondisi."
    }
  ],
  selfCheck: SELF_CHECK_DEFAULT
},

/* 36 — Analisis EDS */
{
  slideTitle: "Analisis EDS",
  section: "Bab IV",
  understanding: "EDS pada sampel Padang: setelah kalsinasi, C turun drastis (19,02%→2,46%), membuktikan pelepasan CO2. Setelah karbonasi, C naik kembali tapi terus menurun dari siklus 1→5→10 (13,14%→12,69%→9,55%), menegaskan degradasi kapasitas serap dari sudut pandang komposisi unsur.",
  whyItMatters: "EDS adalah bukti KUANTITATIF KOMPOSISI UNSUR yang melengkapi XRD (kualitatif fasa) dan SEM (visual morfologi) — tiga bukti independen yang semuanya menunjuk arah kesimpulan yang sama (degradasi kapasitas), inilah triangulasi metode yang membuat kesimpulan penelitian Anda kuat secara metodologis.",
  analogy: "EDS seperti menghitung 'kandungan gula' dalam minuman sebelum dan sesudah ditambah air: berkurangnya kadar karbon setelah kalsinasi seperti gula yang larut dan menghilang; bertambahnya lagi setelah karbonasi seperti gula ditambahkan kembali — tapi jumlah gula yang bisa ditambahkan kembali ini makin sedikit setiap kali diulang.",
  presentationScript: "Analisis EDS difokuskan pada sampel Padang untuk melihat perubahan kandungan Ca, O, dan C selama proses kalsinasi dan karbonasi. Setelah kalsinasi, kandungan karbon menurun drastis dari 19,02 menjadi 2,46 mol persen, menunjukkan pelepasan CO2 dari CaCO3 — dengan nilai delta C sebesar minus 83,81 mol persen setelah dinormalisasi terhadap kalsium. Pada tahap karbonasi, kandungan karbon kembali naik, namun nilai kenaikan ini terus menurun seiring siklus: dari 13,14 mol persen pada siklus pertama, menjadi 12,69 pada siklus kelima, dan hanya 9,55 mol persen pada siklus kesepuluh. Tren ini konsisten dengan penurunan daya serap CO2 yang sudah saya tunjukkan dari data massa, sehingga EDS menjadi data pendukung kuantitatif yang memperkuat hasil XRD, SEM, dan perhitungan daya serap berbasis massa.",
  keyPoints: [
    "Kalsinasi Padang: C turun 19,02%→2,46% (ΔC = −83,81% relatif terhadap Ca) → bukti pelepasan CO2.",
    "Karbonasi Padang: C siklus 1/5/10 = 13,14% / 12,69% / 9,55% → kapasitas serap terus menurun.",
    "EDS dinormalisasi terhadap Ca (bukan selisih langsung %C) karena Ca dianggap unsur acuan tetap.",
    "EDS = data pendukung kuantitatif yang memperkuat hasil XRD, SEM, dan perhitungan daya serap massa."
  ],
  questions: [
    {
      difficulty: "Easy",
      question: "Bagaimana kandungan karbon (C) berubah pada sampel Padang setelah proses kalsinasi?",
      examinerIntent: "Mengecek hafalan angka EDS kalsinasi paling dasar.",
      suggestedAnswer: "Kandungan karbon menurun drastis dari 19,02 mol% (raw) menjadi 2,46 mol% setelah kalsinasi, menunjukkan pelepasan CO2 dari CaCO3 menjadi CaO.",
      commonMistake: "Menjawab kandungan karbon NAIK setelah kalsinasi — padahal kalsinasi melepas CO2 sehingga karbon justru turun drastis, kebalikan dari yang terjadi saat karbonasi."
    },
    {
      difficulty: "Medium",
      question: "Mengapa perubahan kandungan karbon pada EDS dihitung sebagai ΔC yang dinormalisasi terhadap Ca, bukan selisih langsung mol% C akhir dikurangi mol% C awal?",
      examinerIntent: "Menguji pemahaman metodologi normalisasi data EDS, sebuah detail teknis yang sering dilewatkan mahasiswa saat membaca laporannya sendiri.",
      suggestedAnswer: "Karena EDS mengukur komposisi RELATIF (mol% dari total unsur terdeteksi pada titik tersebut), bukan massa absolut. Jika hanya dihitung selisih mol% C langsung, perubahan itu bisa bias akibat perubahan proporsi unsur LAIN (misalnya O yang juga ikut berubah saat CO2 lepas/terikat). Dengan menormalisasi terhadap Ca — yang diasumsikan sebagai unsur acuan dengan jumlah ATOM tetap selama reaksi (karena Ca tidak ikut lepas sebagai gas) — perubahan rasio C/Ca menjadi representasi yang lebih valid untuk perubahan kandungan karbon SESUNGGUHNYA relatif terhadap jumlah kalsium dalam sampel, bukan sekadar pergeseran proporsi akibat unsur lain.",
      commonMistake: "Menjawab bahwa normalisasi ini 'hanya formalitas perhitungan' tanpa menjelaskan alasan ilmiah bahwa Ca dipilih sebagai unsur acuan karena jumlah atomnya tidak berubah selama reaksi kalsinasi-karbonasi."
    },
    {
      difficulty: "Hard",
      question: "EDS hanya dilakukan pada SATU sampel (Padang), bukan keenam sumber batu kapur. Mengapa Padang yang dipilih, dan apa risiko menggeneralisasi mekanisme degradasi dari EDS satu sampel ini ke kelima sampel lainnya yang tidak dianalisis EDS?",
      examinerIntent: "Menguji kesadaran terhadap keterbatasan generalisasi dari sampel tunggal — pertanyaan kritis yang menantang validitas eksternal temuan EDS terhadap kesimpulan keseluruhan penelitian.",
      suggestedAnswer: "Laporan tidak menyebutkan kriteria eksplisit pemilihan Padang sebagai satu-satunya sampel EDS — kemungkinan karena keterbatasan waktu/biaya karakterisasi, mengingat EDS dilakukan bersamaan dengan SEM yang juga butuh waktu dan akses alat. Risikonya, MEKANISME degradasi yang dikonfirmasi EDS (pelepasan C saat kalsinasi, penurunan ΔC progresif saat karbonasi) hanya terbukti secara KUANTITATIF UNSUR untuk Padang — saya TIDAK bisa mengklaim bahwa Bayah atau Citeureup mengalami POLA PERSENTASE PERUBAHAN KARBON YANG SAMA PERSIS, karena variasi komposisi mineral antar sumber (yang menjadi tema utama penelitian ini) berarti pola EDS-nya berpotensi berbeda pula. EDS pada Padang berfungsi sebagai BUKTI KASUS (case evidence) bahwa mekanisme pelepasan-penangkapan CO2 secara unsur memang terjadi dan konsisten dengan tren data massa, BUKAN sebagai representasi kuantitatif keenam sampel — inilah mengapa Bab 5 menyarankan EDS dilakukan pada lebih dari satu sumber batu kapur untuk perbandingan yang lebih menyeluruh.",
      commonMistake: "Mengklaim bahwa hasil EDS Padang 'pasti merepresentasikan' mekanisme yang identik secara kuantitatif untuk kelima sampel lain — generalisasi ini terlalu kuat untuk data dari satu sampel saja."
    }
  ],
  selfCheck: SELF_CHECK_DEFAULT
},

/* 37 — Mekanisme Penurunan Kinerja */
{
  slideTitle: "Mekanisme Penurunan Kinerja",
  section: "Bab IV",
  understanding: "4 mekanisme penurunan kinerja sorben: (1) sintering (pertumbuhan butir & penyempitan pori akibat panas 950°C berulang), (2) lapisan produk CaCO3 setebal 20-50 nm yang menghambat difusi CO2, (3) aglomerasi partikel kecil-berpori menjadi gumpalan besar, (4) hambatan difusi — reaksi bergeser dari kontrol kinetik cepat ke kontrol difusi lambat.",
  whyItMatters: "Slide ini adalah SINTESIS dari SEMUA bukti sebelumnya (data massa, XRD, SEM, EDS) menjadi SATU cerita mekanistik yang koheren — ini biasanya jadi 'slide pamungkas' sebelum kesimpulan, dan penguji sering menjadikannya titik untuk menguji apakah Anda bisa merangkai keempat bukti ini jadi satu narasi yang logis, bukan empat fakta lepas.",
  analogy: "Bayangkan empat mekanisme ini seperti empat alasan kenapa saringan kopi makin sulit dipakai setelah dicuci-pakai berulang: (1) lubang saringan menyempit (sintering), (2) ada kerak menumpuk di permukaan (lapisan produk), (3) serat saringan saling menggumpal (aglomerasi), dan (4) air makin sulit menembus saringan (hambatan difusi) — empat hal berbeda yang semuanya berujung pada satu akibat: saringan makin tidak efektif.",
  presentationScript: "Sebagai sintesis dari seluruh data yang telah saya paparkan, penurunan kinerja sorben dapat dijelaskan melalui empat mekanisme yang saling terkait. Pertama, sintering — pemanasan berulang pada 950 derajat Celsius menyebabkan pertumbuhan butir dan penyempitan pori, sebagaimana terlihat jelas pada hasil SEM. Kedua, lapisan produk CaCO3 yang menebal hingga 20 sampai 50 nanometer menghambat difusi CO2 ke inti partikel. Ketiga, aglomerasi, di mana partikel kecil dan berpori bergabung menjadi gumpalan besar, mengurangi luas permukaan aktif. Keempat, hambatan difusi, yang membuat reaksi bergeser dari kontrol kinetik cepat menjadi kontrol difusi lambat seiring siklus — sejalan dengan yang dibuktikan XRD dan EDS. Faktor karakteristik material juga berperan: Bayah, Cilacap, dan Narogong menunjukkan kestabilan lebih baik, diduga terkait kandungan CaCO3, fasa minor, dan struktur pori awal yang menghambat sintering dibandingkan Padang dan Citeureup. Dengan keempat mekanisme inilah saya akan menutup pembahasan Bab 4 sebelum masuk ke kesimpulan.",
  keyPoints: [
    "Sintering: pertumbuhan butir & penyempitan pori akibat pemanasan berulang 950°C.",
    "Lapisan produk CaCO3 (20-50 nm) menghambat difusi CO2 ke inti partikel.",
    "Aglomerasi: partikel kecil-berpori bergabung jadi gumpalan besar, luas permukaan aktif berkurang.",
    "Hambatan difusi: reaksi bergeser dari kontrol kinetik cepat → kontrol difusi lambat."
  ],
  questions: [
    {
      difficulty: "Easy",
      question: "Sebutkan empat mekanisme utama penurunan kinerja sorben yang dirangkum pada slide ini.",
      examinerIntent: "Mengecek hafalan empat mekanisme inti yang menjadi sintesis seluruh Bab 4.",
      suggestedAnswer: "Sintering (pertumbuhan butir & penyempitan pori), pembentukan lapisan produk CaCO3 yang menghambat difusi, aglomerasi partikel, dan hambatan difusi CO2 akibat pergeseran dari kontrol kinetik ke kontrol difusi.",
      commonMistake: "Hanya menyebut 'sintering' sebagai satu-satunya mekanisme — padahal slide ini secara eksplisit merangkum EMPAT mekanisme yang saling terkait, bukan hanya satu sebab tunggal."
    },
    {
      difficulty: "Medium",
      question: "Bagaimana keempat mekanisme ini saling berkaitan satu sama lain, bukan berdiri sebagai empat sebab yang terpisah?",
      examinerIntent: "Menguji kemampuan melihat hubungan KAUSAL antar mekanisme, bukan hanya menghafal sebagai daftar terpisah.",
      suggestedAnswer: "Sintering adalah PEMICU AWAL yang menyebabkan penyempitan pori dan pertumbuhan butir; penyempitan pori ini kemudian memicu AGLOMERASI partikel kecil menjadi gumpalan besar yang mengurangi luas permukaan aktif. Saat karbonasi berlangsung, permukaan yang sudah berkurang ini lebih cepat tertutup oleh LAPISAN PRODUK CaCO3, yang pada gilirannya MEMPERBESAR HAMBATAN DIFUSI CO2 menuju inti partikel yang belum bereaksi. Jadi urutannya berantai: sintering → aglomerasi/penyempitan pori → penutupan permukaan oleh lapisan produk → hambatan difusi yang makin besar — bukan empat sebab independen, melainkan satu rantai mekanisme yang saling memperkuat setiap siklus.",
      commonMistake: "Menjelaskan keempat mekanisme sebagai daftar paralel yang tidak saling terkait, padahal sebenarnya membentuk RANTAI SEBAB-AKIBAT yang berurutan dan saling memperkuat."
    },
    {
      difficulty: "Hard",
      question: "Slide ini menyebut lapisan produk CaCO3 menebal '20-50 nanometer' sebagai angka spesifik. Apakah angka ini diukur langsung dari data SEM/karakterisasi penelitian ini, atau dikutip dari literatur? Apa konsekuensinya terhadap cara Anda menyajikan angka ini di depan penguji?",
      examinerIntent: "Menguji kejujuran ilmiah dalam membedakan TEMUAN ORISINAL vs KUTIPAN LITERATUR — pertanyaan jebakan klasik untuk menguji apakah mahasiswa benar-benar tahu asal setiap angka di slidenya sendiri.",
      suggestedAnswer: "Angka ketebalan lapisan produk 20-50 nanometer ini adalah NILAI REFERENSI UMUM dari literatur mekanisme karbonasi CaO (terkait konsep product layer diffusion pada studi-studi calcium looping sebelumnya), BUKAN hasil pengukuran langsung dari SEM penelitian ini — karena SEM yang dilakukan adalah pencitraan morfologi permukaan pada perbesaran tertentu (Tabel 4.9), bukan pengukuran ketebalan lapisan nano pada penampang melintang partikel (cross-section) yang membutuhkan teknik preparasi dan resolusi berbeda. Saat menyajikan angka ini ke penguji, saya akan secara EKSPLISIT menyebutnya sebagai 'mengacu pada literatur' untuk menjelaskan ORDE BESARAN mekanisme yang terjadi, bukan mengklaimnya sebagai hasil pengukuran langsung dari sampel penelitian saya sendiri.",
      commonMistake: "Menyajikan angka 20-50 nm ini seolah-olah adalah hasil pengukuran LANGSUNG dari SEM penelitian sendiri — ini akan terlihat sebagai kesalahan fatal jika penguji menanyakan 'di mana data pengukuran ketebalan lapisan tersebut' dan mahasiswa tidak bisa menunjukkannya karena memang tidak diukur langsung."
    }
  ],
  selfCheck: SELF_CHECK_DEFAULT
},

/* 38 — Kesimpulan */
{
  slideTitle: "Kesimpulan",
  section: "Bab V",
  understanding: "7 poin kesimpulan: (1) konversi kalsinasi/karbonasi turun signifikan (92,02%→38,75% / 51,92%→16,60%); (2) kestabilan berbeda antar sampel (Bayah/Cilacap/Narogong/Tuban lebih stabil dari Padang/Citeureup); (3) penurunan terbesar di siklus awal; (4) XRD konfirmasi reaksi fasa tak sempurna di siklus 10; (5) SEM tunjukkan sintering morfologis; (6) EDS Padang dukung pelepasan-penangkapan CO2; (7) efektivitas CaL ditentukan kapasitas awal DAN kestabilan material.",
  whyItMatters: "Kesimpulan WAJIB terlihat sebagai jawaban LANGSUNG terhadap 3 tujuan penelitian (slide 6) dan 3 identifikasi masalah (slide 5) — penguji akan mencocokkan satu-satu. Kalau ada tujuan yang tidak 'terjawab' jelas di kesimpulan, itu jadi celah kritik utama di sidang.",
  analogy: null,
  presentationScript: "Berdasarkan keseluruhan penelitian, dapat disimpulkan tujuh poin utama. Pertama, seluruh sampel dapat menjalani reaksi kalsinasi-karbonasi, namun efektivitas penyerapan CO2 menurun signifikan seiring siklus: rata-rata konversi kalsinasi dari 92,02 persen menjadi 38,75 persen, dan konversi karbonasi dari 51,92 persen menjadi 16,60 persen. Kedua, tingkat kestabilan berbeda antar sampel — Bayah, Cilacap, Narogong, dan Tuban relatif lebih stabil dibanding Padang dan Citeureup. Ketiga, penurunan kinerja paling besar terjadi pada siklus-siklus awal, kemudian melambat, mendekati pola model degradasi semi-empiris Erans dan kawan-kawan. Keempat, XRD mengonfirmasi reaksi fasa CaCO3 dan CaO berlangsung namun tidak sempurna pada siklus kesepuluh. Kelima, SEM menunjukkan perubahan morfologi dari berpori-terbuka menjadi kasar-padat-teraglomerasi akibat sintering. Keenam, EDS pada sampel Padang mendukung terjadinya pelepasan dan penangkapan CO2 dengan kapasitas yang terus menurun. Dan ketujuh, secara keseluruhan, efektivitas calcium looping ditentukan tidak hanya oleh kapasitas serap awal, tetapi juga kestabilan material terhadap siklus termal berulang. Dengan demikian, ketiga tujuan penelitian yang saya sampaikan di awal telah tercapai.",
  keyPoints: [
    "Konversi kalsinasi 92,02%→38,75%; konversi karbonasi 51,92%→16,60% (siklus 1→10).",
    "Kestabilan terbaik: Bayah, Cilacap, Narogong, Tuban. Kurang stabil: Padang, Citeureup.",
    "Penurunan kinerja terbesar di siklus awal, melambat di siklus berikutnya (konsisten model Erans dkk.).",
    "XRD, SEM, EDS semua mengonfirmasi mekanisme degradasi yang sama dari sudut pandang berbeda."
  ],
  questions: [
    {
      difficulty: "Easy",
      question: "Sebutkan dua kelompok sampel berdasarkan tingkat kestabilan siklusnya menurut kesimpulan penelitian.",
      examinerIntent: "Mengecek hafalan pengelompokan akhir hasil penelitian yang menjadi inti kesimpulan komparatif.",
      suggestedAnswer: "Kelompok relatif lebih stabil: Bayah, Cilacap, Narogong, dan Tuban. Kelompok kurang stabil/penurunan lebih besar: Padang dan Citeureup.",
      commonMistake: "Memasukkan Tuban ke kelompok 'sangat stabil' setara Bayah — sebenarnya penurunan Tuban (56,10%) cukup berbeda dari Bayah/Cilacap/Narogong (~48-49%), meski sama-sama dikategorikan 'relatif lebih stabil' dibanding Padang/Citeureup yang turun >65%."
    },
    {
      difficulty: "Medium",
      question: "Bagaimana ketujuh poin kesimpulan ini secara langsung menjawab tiga tujuan penelitian yang disampaikan di Bab 1?",
      examinerIntent: "Menguji kemampuan menelusuri kembali konsistensi logis antara tujuan (Bab 1) dan kesimpulan (Bab 5) — pengecekan struktural yang sangat sering dilakukan penguji.",
      suggestedAnswer: "Tujuan 1 (analisis efektivitas) terjawab oleh poin 1, 4, 5, 6 (data kuantitatif konversi, bukti XRD/SEM/EDS). Tujuan 2 (evaluasi pengaruh karakteristik batu kapur) terjawab oleh poin 2 dan 7 (perbedaan kestabilan antar sampel dan peran karakteristik material). Tujuan 3 (gambaran awal batas keterulangan efektif) terjawab oleh poin 3 (pola penurunan tajam-lalu-melandai yang memberi indikasi arah menuju nilai residu, meski belum definitif sebagai 'batas pasti').",
      commonMistake: "Menjawab secara umum 'semua tujuan tercapai' tanpa memetakan secara spesifik poin kesimpulan mana yang menjawab tujuan mana — penguji menghargai pemetaan eksplisit, bukan klaim umum."
    },
    {
      difficulty: "Hard",
      question: "Poin kesimpulan ketujuh menyatakan 'efektivitas CaL ditentukan tidak hanya oleh kapasitas serap awal, tetapi juga kestabilan material'. Apakah klaim ini sepenuhnya BARU (kontribusi orisinal penelitian Anda), atau sebenarnya sudah tersirat dalam literatur yang Anda kutip di Bab 2 (misalnya Blamey dkk. atau Erans dkk.)? Jelaskan dengan jujur kontribusi spesifik apa yang penelitian Anda tambahkan di atas literatur yang sudah ada.",
      examinerIntent: "Menguji kemampuan membedakan TEMUAN BARU dari KONFIRMASI literatur yang sudah ada — pertanyaan paling kritis untuk menilai kontribusi ilmiah sesungguhnya dari sebuah tugas sarjana, sering ditanyakan penguji senior.",
      suggestedAnswer: "Secara KONSEPTUAL, gagasan bahwa degradasi sorben dipengaruhi karakteristik material (bukan hanya jumlah siklus) memang SUDAH tersirat di literatur (Blamey dkk. 2011 menyebut sintering bergantung jenis batu kapur; Erans dkk. 2016 menyebut model degradasi bersifat semi-empiris dan tidak universal antar jenis batu kapur). KONTRIBUSI SPESIFIK penelitian saya adalah MEMBUKTIKAN SECARA EMPIRIS klaim konseptual ini dengan DATA KUANTITATIF KOMPARATIF dari ENAM SUMBER BATU KAPUR INDONESIA SECARA BERSAMAAN hingga 10 siklus — sesuatu yang menurut gap penelitian saya di Bab 1, studi terdahulu umumnya hanya menggunakan 1-2 sumber dan ≤5 siklus. Jadi kontribusinya bukan menemukan KONSEP BARU, melainkan memberikan BUKTI EMPIRIS KOMPARATIF YANG LEBIH LUAS DAN LEBIH PANJANG SIKLUSNYA untuk konteks spesifik batu kapur Indonesia, yang sebelumnya belum terpetakan secara jelas.",
      commonMistake: "Mengklaim bahwa temuan ini adalah 'penemuan konsep yang sama sekali baru di dunia' — ini overclaiming; jawaban yang jujur dan kuat adalah mengakui akar konseptualnya dari literatur, lalu menjelaskan kontribusi EMPIRIS-KOMPARATIF spesifik yang ditambahkan penelitian ini."
    }
  ],
  selfCheck: SELF_CHECK_DEFAULT
},

/* 39 — Saran */
{
  slideTitle: "Saran",
  section: "Bab V",
  understanding: "7 saran penelitian lanjutan: (1) uji >10 siklus untuk amati kapasitas residu; (2) replikasi sampel untuk analisis statistik; (3) karakterisasi lanjutan (BET, porositas, ukuran kristalit); (4) XRD/SEM/EDS di lebih banyak titik siklus & sumber; (5) kontrol penyimpanan sampel (cegah hidrasi/rekarbonasi); (6) variasi parameter operasi; (7) kajian skala industri.",
  whyItMatters: "Saran yang baik menunjukkan Anda paham betul KETERBATASAN penelitian sendiri — ini sering jadi pertanyaan terakhir penguji ('apa kelemahan penelitian Anda?') dan slide ini adalah jawaban siap pakai, asal Anda bisa menjelaskan KENAPA tiap saran itu relevan, bukan sekadar daftar template umum.",
  analogy: null,
  presentationScript: "Untuk menutup presentasi, saya ingin menyampaikan beberapa saran bagi penelitian selanjutnya berdasarkan keterbatasan yang ditemukan. Pertama, pengujian dengan jumlah siklus lebih dari sepuluh agar kecenderungan kapasitas residu sorben dapat diamati lebih jelas. Kedua, replikasi sampel pada setiap sumber agar hasil dapat dianalisis secara statistik. Ketiga, karakterisasi tambahan seperti BET surface area, porositas, dan ukuran kristalit untuk kuantifikasi sintering secara lebih presisi. Keempat, pengujian XRD, SEM, dan EDS pada lebih banyak titik siklus dan lebih dari satu sumber batu kapur. Kelima, kontrol penyimpanan sampel yang lebih baik untuk mengurangi risiko hidrasi atau rekarbonasi. Keenam, variasi parameter operasi seperti temperatur dan waktu tahan untuk menentukan kondisi optimum. Dan ketujuh, kajian awal terhadap penerapan skala industri, termasuk integrasi dengan produksi semen dan potensi sorben bekas sebagai bahan baku klinker. Dengan saran-saran inilah saya mengakhiri pembahasan dan membuka sesi tanya jawab.",
  keyPoints: [
    "Uji >10 siklus untuk amati kapasitas residu (a_∞) secara lebih definitif.",
    "Replikasi sampel per sumber → analisis statistik (rata-rata & deviasi).",
    "Karakterisasi lanjutan: BET surface area, porositas, distribusi ukuran pori, ukuran kristalit.",
    "Kajian skala industri: integrasi proses semen, kebutuhan energi, sorben bekas sebagai bahan baku klinker."
  ],
  questions: [
    {
      difficulty: "Easy",
      question: "Sebutkan tiga dari tujuh saran penelitian lanjutan yang Anda usulkan.",
      examinerIntent: "Mengecek hafalan dasar daftar saran penelitian.",
      suggestedAnswer: "Contoh tiga saran: (1) pengujian lebih dari 10 siklus untuk mengamati kapasitas residu; (2) replikasi sampel untuk analisis statistik; (3) karakterisasi tambahan seperti BET surface area dan distribusi ukuran pori.",
      commonMistake: "Menyebut saran yang sebenarnya bukan bagian dari tujuh poin di laporan (mengarang saran baru secara spontan) — sebaiknya tetap merujuk pada tujuh saran spesifik yang sudah disusun di Bab 5."
    },
    {
      difficulty: "Medium",
      question: "Mengapa replikasi sampel (saran kedua) penting, padahal penelitian ini sudah menggunakan 6 sumber batu kapur berbeda — bukankah itu sudah merupakan bentuk variasi data yang banyak?",
      examinerIntent: "Menguji pemahaman perbedaan antara VARIASI ANTAR-SUMBER (6 lokasi berbeda) dengan REPLIKASI dalam SATU sumber yang sama — dua konsep statistik yang berbeda.",
      suggestedAnswer: "Enam sumber batu kapur memberikan variasi ANTAR-LOKASI (cross-sample variation), tetapi untuk setiap sumber, pengujian hanya dilakukan SATU KALI (satu batch sampel, satu rangkaian 10 siklus) tanpa pengulangan. Replikasi yang dimaksud adalah mengulang pengujian PADA SUMBER YANG SAMA beberapa kali untuk mengetahui VARIASI INTERNAL/galat eksperimen pada sumber itu sendiri (within-sample variation) — sehingga klaim perbandingan antar sumber (misalnya Bayah lebih stabil dari Citeureup) bisa didukung dengan ukuran statistik seperti rata-rata dan deviasi standar, bukan hanya satu titik data tunggal per sumber yang rawan terhadap variasi kebetulan/galat eksperimen acak.",
      commonMistake: "Menjawab bahwa 6 sumber yang berbeda 'sudah cukup' sebagai bentuk replikasi — ini keliru karena 6 sumber adalah variasi ANTAR kelompok, bukan pengulangan WITHIN kelompok yang dibutuhkan untuk menghitung deviasi/galat statistik per sumber."
    },
    {
      difficulty: "Hard",
      question: "Saran keenam menyebut variasi parameter operasi (temperatur, waktu tahan, ukuran partikel, laju alir) untuk penelitian lanjutan. Jika Anda harus memilih HANYA SATU dari keempat parameter ini untuk divariasikan terlebih dahulu pada penelitian lanjutan, mana yang akan Anda pilih dan mengapa itu memberikan informasi paling berharga dibanding ketiga lainnya, berdasarkan apa yang sudah ditemukan di penelitian ini?",
      examinerIntent: "Menguji kemampuan memprioritaskan arah penelitian lanjutan berdasarkan TEMUAN SENDIRI, bukan sekadar menyebut daftar saran generik — pertanyaan yang menuntut sintesis dan penalaran strategis.",
      suggestedAnswer: "Saya akan memilih WAKTU TAHAN reaksi karbonasi untuk divariasikan terlebih dahulu, karena temuan penelitian ini menunjukkan bahwa karbonasi adalah rate-limiting step yang dibatasi oleh kontrol difusi (Gambar 4.2) — menambah waktu tahan dapat menguji secara langsung apakah konversi pada siklus-siklus akhir (yang sudah dalam rezim kontrol difusi) bisa ditingkatkan dengan memberi waktu lebih lama bagi CO2 menembus lapisan produk, ATAU apakah memang sudah mendekati nilai konversi setimbang sehingga menambah waktu tidak banyak membantu. Ini memberikan informasi paling langsung untuk memvalidasi atau menyanggah penjelasan mekanistik (kontrol difusi) yang sudah saya ajukan di Bab 4, dibanding variasi temperatur/ukuran partikel/laju alir yang lebih bersifat eksploratif tanpa hipotesis spesifik dari temuan penelitian ini.",
      commonMistake: "Memilih salah satu parameter secara acak tanpa mengaitkannya secara eksplisit ke TEMUAN SPESIFIK penelitian ini (karbonasi sebagai rate-limiting step akibat kontrol difusi) — jawaban yang kuat harus menunjukkan alasan strategis berbasis hasil sendiri, bukan preferensi acak."
    }
  ],
  selfCheck: SELF_CHECK_DEFAULT
},

/* 40 — Terima Kasih (closing) */
{
  slideTitle: "Terima Kasih",
  section: "Penutup",
  understanding: "Slide penutup sidang — menandai transisi dari presentasi formal ke sesi tanya jawab. Tidak ada konten baru, tapi adalah momen Anda 'mengambil napas' sebelum menghadapi pertanyaan penguji secara langsung.",
  whyItMatters: "Cara Anda menutup presentasi (tenang, percaya diri, kontak mata) memengaruhi kesan penguji sebelum masuk sesi tanya jawab yang menentukan. Jangan terburu-buru lanjut bicara — beri jeda singkat, ucapkan terima kasih dengan jelas, dan siap secara mental untuk pertanyaan.",
  analogy: null,
  presentationScript: "Demikian presentasi Tugas Sarjana saya mengenai Studi Efektivitas Keterulangan Siklus Calcium Looping terhadap Penyerapan CO2 pada Berbagai Sumber Batu Kapur di Indonesia. Saya mengucapkan terima kasih atas perhatian dan waktu yang telah diberikan, dan saya siap menerima pertanyaan, masukan, maupun diskusi lebih lanjut dari Bapak/Ibu dosen penguji.",
  keyPoints: [
    "Tutup dengan tenang — beri jeda sebelum sesi tanya jawab dimulai.",
    "Ucapkan terima kasih secara jelas kepada penguji & pembimbing.",
    "Siapkan mental untuk transisi ke sesi tanya jawab yang lebih interaktif.",
    "Jaga kontak mata dan postur percaya diri — ini bagian dari penilaian non-verbal sidang."
  ],
  questions: [
    {
      difficulty: "Easy",
      question: "Apa yang sebaiknya dilakukan tepat setelah slide penutup ini ditampilkan?",
      examinerIntent: "Mengecek kesiapan praktis menghadapi transisi ke sesi tanya jawab.",
      suggestedAnswer: "Berhenti sejenak, ucapkan terima kasih dengan jelas, lalu menunggu dengan tenang sambil menjaga kontak mata kepada penguji untuk memulai sesi tanya jawab.",
      commonMistake: "Langsung bicara cepat atau gugup tanpa jeda — sebaiknya beri ruang diam sejenak agar transisi terasa tenang dan terkontrol."
    },
    {
      difficulty: "Medium",
      question: "Jika penguji langsung mengajukan pertanyaan yang Anda tidak yakin jawabannya tepat setelah slide ini, apa strategi terbaik merespons tanpa terlihat panik?",
      examinerIntent: "Menguji kesiapan strategi komunikasi saat menghadapi pertanyaan sulit di awal sesi tanya jawab.",
      suggestedAnswer: "Strategi terbaik adalah tetap tenang, meminta klarifikasi singkat jika pertanyaan kurang jelas, lalu menjawab berdasarkan apa yang benar-benar diketahui dan dibuktikan oleh data penelitian sendiri — termasuk berani mengatakan 'itu di luar lingkup penelitian saya, namun berdasarkan pemahaman saya...' jika memang relevan, daripada mengarang jawaban yang tidak berdasar data.",
      commonMistake: "Mencoba menjawab dengan asal menebak atau berbicara berlebihan untuk menutupi ketidakpastian — penguji biasanya lebih menghargai kejujuran 'saya belum menguji itu secara spesifik' dibanding jawaban yang dipaksakan dan tidak konsisten dengan data."
    },
    {
      difficulty: "Hard",
      question: "Setelah memaparkan seluruh penelitian, jika penguji bertanya 'Apa SATU hal yang akan Anda lakukan berbeda jika mengulang penelitian ini dari awal?' — bagaimana Anda menjawab pertanyaan reflektif ini secara meyakinkan tanpa terdengar seperti mengkritik penelitian sendiri secara berlebihan?",
      examinerIntent: "Menguji kemampuan refleksi kritis yang seimbang — pertanyaan penutup klasik yang menilai kedewasaan ilmiah mahasiswa, bukan mencari kelemahan untuk menjatuhkan nilai.",
      suggestedAnswer: "Saya akan menjawab dengan menyebut SATU keterbatasan paling signifikan yang sudah saya identifikasi sendiri — misalnya, replikasi sampel pada tiap sumber batu kapur — sambil menjelaskan ALASAN mengapa itu akan memberikan nilai tambah terbesar: dengan replikasi, klaim perbandingan kestabilan antar 6 sumber (yang menjadi salah satu tujuan utama penelitian) dapat didukung analisis statistik formal (rata-rata dan deviasi), bukan hanya satu titik data per sumber. Saya akan membingkainya sebagai PRIORITAS PERBAIKAN METODOLOGIS yang disadari sejak awal namun dibatasi oleh waktu dan resource Tugas Sarjana (lihat jadwal penelitian Januari-Juni), bukan sebagai 'kesalahan' — menunjukkan bahwa saya memahami trade-off antara idealitas metodologis dan keterbatasan praktis penelitian skala sarjana.",
      commonMistake: "Menjawab 'tidak ada yang akan saya ubah, penelitian saya sudah sempurna' — jawaban ini terlihat tidak reflektif dan kurang dewasa secara ilmiah; sebaliknya, menyebutkan TERLALU BANYAK kelemahan sekaligus tanpa fokus juga membuat penelitian terlihat lemah secara keseluruhan — kuncinya adalah memilih SATU poin reflektif yang spesifik dan membingkainya secara konstruktif."
    }
  ],
  selfCheck: SELF_CHECK_DEFAULT
},

];

window.STUDY_DATA = STUDY_DATA;
