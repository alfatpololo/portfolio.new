import type { Milestone } from "./projects";

export type Locale = "en" | "id";

export interface ProjectTranslation {
  tag?: string;
  description: string;
  problem: string;
  solution: string;
  result: string;
  notes: string;
  milestones: Milestone[];
}

// Bahasa Indonesia copy for the work detail pages, keyed by project slug.
// English stays in data/projects.ts as the source of truth.
// Tone: formal dan profesional.
export const projectTranslations: Record<string, ProjectTranslation> = {
  "product-carousel": {
    tag: "Web Builder · SaaS E-Commerce",
    description:
      "Editor product carousel dua mode yang memungkinkan merchant memadukan SKU pilihan manual, Smart Rules, dan countdown promo tanpa harus keluar dari kanvas live.",
    problem:
      "Sebagian besar storefront builder memaksa merchant memilih secara kaku. Kurasi manual memberikan kendali editorial yang ketat, tetapi menjadi repetitif ketika promo mencakup puluhan SKU atau stok berubah. Otomasi berbasis aturan menghemat waktu, tetapi terasa tidak transparan — berisiko menampilkan produk unggulan yang stoknya habis atau produk yang tidak relevan. Memaksakan filter, aturan, dan timer promo ke sidebar yang sempit hanya membuat kanvas menjadi sesak.",
    solution:
      "Alih-alih memisahkan pemilihan manual dan otomasi ke blok terpisah, saya menyatukan keduanya dalam modal Manage Products yang dikendalikan melalui tab tersegmentasi. Merchant dapat memilih SKU prioritas secara manual dengan filter kategori dan indikator stok inline, atau beralih ke Smart Rules untuk mengotomatiskan tampilan berdasarkan kriteria katalog. Pemindahan konfigurasi mendalam ke modal memberikan ruang yang lebih lega pada sidebar untuk pengaturan layout dan jam countdown.",
    result:
      "Dirilis live di Storeberry pada 2026, memberikan merchant non-teknis satu alur yang konsisten untuk meluncurkan kampanye berbatas waktu tanpa berpindah antara builder dan halaman inventaris. Di luar carousel itu sendiri, pola modal bertab dan indikator stok inline menjadi acuan dasar untuk menjaga kontrol editor kompleks lainnya tetap mudah dibaca.",
    notes:
      "Desain end-to-end solo (2026) untuk web builder Storeberry. Layar demo memakai data katalog placeholder dari Abcde Limited Store. Tautan produk mengarah ke platform Storeberry yang live.",
    milestones: [
      {
        id: "context",
        title: "Konteks",
        body: "Product Carousel merupakan salah satu blok pertama yang disentuh merchant saat meluncurkan kampanye — flash sale akhir pekan, produk baru, atau baris best-seller. Dalam revamp web builder Storeberry, blok ini menjadi studi kasus untuk membuat logika merchandising yang kompleks tetap mudah dipahami oleh pemilik toko tanpa latar belakang teknis.",
        images: [
          {
            src: "/product-carousel/1.webp",
            label: "Setup Komponen & Countdown",
            caption:
              "Tampilan konfigurasi utama di builder, tempat merchant mengatur opsi layout carousel dan countdown promo tanpa menelusuri menu bertingkat.",
          },
        ],
      },
      {
        id: "problem",
        title: "Masalah",
        body: "Merchant terus dihadapkan pada trade-off antara kendali dan kecepatan. Memilih produk secara manual memberikan kepastian atas apa yang tampil di homepage, tetapi harus diperbarui setiap kali stok habis. Otomasi mengurangi perawatan, namun tanpa petunjuk stok live, membiarkan kampanye berjalan otomatis terasa berisiko — dan menjejalkan filter, aturan, serta timer ke sidebar sempit membuat ruang kerja berantakan.",
        images: [
          {
            src: "/product-carousel/2.webp",
            label: "Pemilihan Manual di Manage Products",
            caption:
              "Dengan memisahkan pemilihan SKU manual ke modal khusus berisi filter kategori dan indikator stok live, merchant dapat melihat produk yang tidak tersedia sebelum mempublikasikan promo.",
          },
        ],
      },
      {
        id: "design-decision",
        title: "Trade-off Desain",
        body: "Saya mempertimbangkan toggle SKU cepat inline di sidebar versus memisahkan logika produk ke dalam modal. Toggle inline terlihat lebih cepat di atas kertas, tetapi tidak lagi memadai begitu filter kategori, badge inventaris, dan Smart Rules masuk. Memindahkan merchandising ke modal menukar satu klik tambahan dengan ruang yang lebih lega — kanvas storefront live tetap terlihat untuk memutuskan layout dan waktu tayang.",
        images: [],
      },
      {
        id: "final-design",
        title: "Solusi",
        body: "Alur akhirnya memasangkan pengaturan sidebar yang ringan (termasuk jam countdown promo) dengan modal Manage Products yang dibagi melalui tab tersegmentasi: Manual Selection dan Smart Rules. Merchant dapat berpindah antara memilih item unggulan secara manual dan mengatur kriteria otomatis dalam bingkai yang sama, dengan kondisi stok tetap terlihat tepat di titik keputusan.",
        images: [
          {
            src: "/product-carousel/3.webp",
            label: "Mode Otomasi Smart Rules",
            caption:
              "Tab kedua di Manage Products memungkinkan merchant beralih ke otomasi berbasis aturan untuk koleksi berputar — memakai layout modal yang sama sehingga konteks tidak hilang.",
          },
        ],
      },
      {
        id: "outcome",
        title: "Hasil",
        body: "Dirilis live di Storeberry pada 2026, menyatukan alur merchandising yang terfragmentasi menjadi satu pola editor yang dapat diulang. Alih-alih menciptakan UI konfigurasi baru untuk setiap blok storefront, modal bertab dan label inventaris inline menjadi referensi bersama di seluruh builder.",
        images: [
          {
            src: "/product-carousel/4.webp",
            label: "Tampilan Akhir Carousel Terintegrasi",
            caption:
              "Carousel yang telah dikonfigurasi dipratinjau kembali di dalam builder, memastikan SKU terpilih, hierarki visual, dan waktu kampanye sebelum tayang.",
          },
        ],
      },
      {
        id: "reflection",
        title: "Refleksi",
        body: "Membuat tools kompleks terasa tenang bermuara pada penempatan: pengaturan yang sering diubah tetap ringan di sidebar, sedangkan keputusan berisiko tinggi seperti stok dan aturan otomasi mendapat ruang khusus. Ke depan, saya akan merapikan transisi kasus tepi saat berpindah antara pilihan manual dan Smart Rules, serta menguji keterbacaan aturan pada katalog nyata yang lebih besar.",
        images: [],
      },
    ],
  },
  "image-title-grid": {
    tag: "Web Builder · SaaS E-Commerce",
    description:
      "Blok grid gambar dan judul yang disederhanakan dan responsif, dibuat untuk membantu merchant Hong Kong non-teknis membangun storefront rapi tanpa kerumitan ala Shopify.",
    problem:
      "Saat melakukan benchmarking ke theme customizer Shopify, celahnya jelas: Shopify menawarkan fleksibilitas tinggi bagi power user, tetapi mengubur pilihan sehari-hari di bawah panel bersarang dan jargon teknis. Bagi audiens inti Storeberry — pemilik usaha kecil dan menengah di Hong Kong tanpa tim web — membangun grid kategori sederhana berubah menjadi coba-coba, menyebabkan wrapping mobile yang janggal, styling tombol yang tidak konsisten, dan peluncuran storefront yang lebih lambat.",
    solution:
      "Saya memangkas editor menjadi kontrol berbahasa sederhana yang dikelompokkan di tab Content, Style, dan General. Saat blok ditambahkan, tampil bingkai kosong yang bersih disertai dropzone upload langsung dan daftar item yang dapat diurutkan ulang. Row Behavior menggantikan tebakan layout dengan pilihan jelas Single Row vs. Multiple Rows plus jumlah kolom per breakpoint (Mobile, Small Tablet, Tablet, Desktop). Konfigurasi CTA tetap fokus pada hal esensial, dan tabel token variabel terpisah memberikan frontend developer spesifikasi yang tidak ambigu untuk spacing, radius, rasio, dan tipografi.",
    result:
      "Dirilis live di Storeberry pada 2026, memungkinkan merchant non-teknis mempublikasikan grid kategori sekelas editorial yang menyesuaikan diri dengan rapi di desktop (6 kolom × 1 baris), tablet (3 kolom × 2 baris), dan mobile (2 kolom × 3 baris). Tim engineering mendapat tabel pemetaan token langsung, menjaga spacing, tipografi, dan perilaku komponen tetap selaras antara Figma dan production.",
    notes:
      "Desain end-to-end solo (2026) untuk web builder Storeberry. Seluruh 23 layar sumber dipetakan langsung ke narasi desain — dari konteks builder dan alur upload terpandu hingga row behavior, styling CTA, pratinjau responsif, dan handoff token ke developer.",
    milestones: [
      {
        id: "context",
        title: "Konteks",
        body: "Storeberry melayani pemilik usaha kecil dan menengah di Hong Kong yang ingin memiliki storefront kredibel tanpa menyewa agensi. Image & Title Grid adalah salah satu blok pertama yang dipakai merchant untuk menata kategori dan cerita brand — di sini terlihat di dalam kanvas builder live dengan tombol CTA yang siap dikonfigurasi.",
        images: [
          {
            src: "/image-title-grid/Button config 1.webp",
            label: "Kanvas Builder & Kontrol CTA di Tab Content",
            caption:
              "Grid 'Our Mission' di editor Storeberry menampilkan enam kartu kategori dan tombol View All bersanding dengan kontrol tab Content yang sederhana: toggle Enable Button, Button Alignment 3 arah, Label, URL, dan Open as new tab.",
          },
        ],
      },
      {
        id: "problem",
        title: "Masalah",
        body: "Benchmarking ke Shopify menunjukkan betapa cepatnya grid kategori sederhana terasa menakutkan ketika setiap aturan layout dipamerkan seperti alat developer. Merchant non-teknis kesulitan membayangkan bagaimana satu baris horizontal harus mengalir ulang di tablet dan mobile tanpa merusak proporsi, sehingga pembaruan homepage rutin berubah menjadi menebak-nebak.",
        images: [
          {
            src: "/image-title-grid/Image Gallery - Variants Size.webp",
            label: "Tantangan Reflow Multi-Viewport",
            caption:
              "Satu blok harus tetap seimbang di tiga lebar layar yang sangat berbeda: 6 kolom × 1 baris di desktop, 3 kolom × 2 baris di tablet, dan 2 kolom × 3 baris di mobile — tanpa memaksa merchant menulis aturan layout.",
          },
        ],
      },
      {
        id: "design-decision",
        title: "Benchmarking & Alur Upload Terpandu",
        body: "Alih-alih menampilkan semua kontrol sekaligus, saya memetakan perjalanan pertama yang tepat dari menaruh blok kosong di kanvas hingga mengisinya dengan gambar. Setiap frame memandu pemilik non-teknis melewati satu langkah jelas demi satu langkah — menghilangkan keraguan khas kanvas kosong yang umum di builder yang lebih padat.",
        images: [
          {
            src: "/image-title-grid/Image upload proccess 1.webp",
            label: "Langkah Upload 1 — State Blok Kosong",
            caption:
              "Frame awal tepat setelah blok ditambahkan: kanvas placeholder yang bersih dengan akordeon Content yang terlipat (Text, Image, Layout Behavior, Items per row, Button, Alignment), sehingga sidebar tidak membanjiri pengguna baru.",
          },
          {
            src: "/image-title-grid/Image upload proccess 2.webp",
            label: "Langkah Upload 2 — Dropzone Media",
            caption:
              "Membuka akordeon Image menampilkan item aktif ('Selected Item: Living Room'), dropzone putus-putus 'Upload your image', tombol Add / Manage Media, dan aksi Remove Item yang jelas.",
          },
          {
            src: "/image-title-grid/Image upload proccess 3.webp",
            label: "Langkah Upload 3 — Progres Upload",
            caption:
              "Kelanjutan terpandu untuk menambahkan dan memetakan item media di panel Image tanpa meninggalkan kanvas homepage.",
          },
          {
            src: "/image-title-grid/Image upload proccess 4.webp",
            label: "Langkah Upload 4 — Progres Upload",
            caption:
              "State pengisian media di tengah alur, menjaga merchant tetap terorientasi antara kontrol item di sidebar dan pratinjau kanvas live.",
          },
          {
            src: "/image-title-grid/Image upload proccess 5.webp",
            label: "Langkah Upload 5 — Progres Upload",
            caption:
              "Langkah setup media berikutnya yang menunjukkan bagaimana item grid tambahan tetap teratur di akordeon ringkas yang sama.",
          },
          {
            src: "/image-title-grid/Image upload proccess 6.webp",
            label: "Langkah Upload 6 — Urutan Upload Selesai",
            caption:
              "Langkah penutup alur upload sebelum merchant lanjut mengatur layout baris dan jumlah kolom responsif.",
          },
        ],
      },
      {
        id: "final-design",
        title: "Solusi — Row Behavior, Styling Minimal & Anatomi Sistem",
        body: "Setelah media terpasang, merchant hanya mengambil keputusan yang penting: Single Row versus Multiple Rows, jumlah item per breakpoint, gaya state tombol, dan apakah blok disimpan sebagai Shared Component yang dapat dipakai ulang. Setiap kontrol tetap singkat, visual, dan konsisten dengan arsitektur builder Storeberry.",
        images: [
          {
            src: "/image-title-grid/Row Behavior 1.webp",
            label: "Row Behavior 1 — State Layout",
            caption:
              "Frame pertama urutan Row Behavior yang menunjukkan bagaimana merchant beralih dan melihat pratinjau wrapping grid langsung dari sidebar builder.",
          },
          {
            src: "/image-title-grid/Row Behavior 2.webp",
            label: "Row Behavior 2 — State Layout",
            caption:
              "Langkah 2 yang menunjukkan konfigurasi baris responsif beraksi tanpa memunculkan istilah CSS grid yang rumit.",
          },
          {
            src: "/image-title-grid/Row Behavior 3.webp",
            label: "Row Behavior 3 — State Layout",
            caption:
              "Langkah 3 yang memperlihatkan umpan balik visual langsung saat aturan baris dan penempatan item diperbarui di kanvas.",
          },
          {
            src: "/image-title-grid/Row Behavior 4.webp",
            label: "Row Behavior 4 — State Layout",
            caption:
              "Langkah 4 dalam alur row behavior yang membandingkan bagaimana kartu sejajar dan menyebar di lebar yang tersedia.",
          },
          {
            src: "/image-title-grid/Row Behavior 5.webp",
            label: "Row Behavior 5 — State Layout",
            caption:
              "Langkah 5 yang menangkap transisi perilaku layout penting antara logika tampilan satu baris dan banyak baris.",
          },
          {
            src: "/image-title-grid/Row Behavior 6.webp",
            label: "Row Behavior 6 — State Layout",
            caption:
              "Langkah 6 yang memverifikasi jarak antar kartu dan keseimbangan kolom yang konsisten sesuai pengaturan baris pilihan merchant.",
          },
          {
            src: "/image-title-grid/Row Behavior 7.webp",
            label: "Row Behavior 7 — State Layout",
            caption:
              "Langkah 7 yang melanjutkan matriks row behavior agar merchant tidak pernah menemui overflow atau clipping tak terduga.",
          },
          {
            src: "/image-title-grid/Row Behavior 8.webp",
            label: "Row Behavior 8 — State Layout",
            caption:
              "Langkah 8 yang menyoroti penyesuaian baris yang rapi di sidebar dengan hasil pratinjau yang sama persis.",
          },
          {
            src: "/image-title-grid/Row Behavior 9.webp",
            label: "Row Behavior 9 — State Layout",
            caption:
              "State akhir urutan Row Behavior yang memastikan perilaku wrapping konsisten sebelum masuk ke styling.",
          },
          {
            src: "/image-title-grid/Button config 2.webp",
            label: "Tab Style & State Tombol",
            caption:
              "Kontrol Style yang fokus untuk radius sudut gambar, background, tipografi judul, spacing, dan tampilan CTA di state Enabled, Hover, dan Active — plus checkbox sederhana 'Display as Full Width in Mobile'.",
          },
          {
            src: "/image-title-grid/component setting.webp",
            label: "Anatomi Komponen Lengkap (Site Library & 3 Tab)",
            caption:
              "Ikhtisar spesifikasi lengkap yang menggabungkan pemilih Site Components (System vs. Shared) dengan ketiga panel: Content (daftar drag-and-drop, toggle Row Behavior, dan input breakpoint tepat untuk Mobile, Small Tablet, Tablet, Desktop), Style (padding spacing dan Advance Setting), serta General (Component Name dan Save as shared component).",
          },
        ],
      },
      {
        id: "outcome",
        title: "Hasil — Storefront Responsif Live",
        body: "Dirilis live di Storeberry pada 2026. Grid yang selesai menyatu alami di dalam layout storefront nyata, otomatis menyesuaikan jumlah kolom dan ritme di desktop, tablet, dan mobile sehingga merchant Hong Kong mendapat homepage sekelas editorial tanpa menyentuh kode.",
        images: [
          {
            src: "/image-title-grid/Homepage Desktop.webp",
            label: "Hasil Storefront — Desktop",
            caption:
              "Pratinjau homepage desktop lengkap yang menempatkan grid 'Our Mission' dalam konteks sebagai satu baris rapi 6 kolom di antara produk unggulan dan bagian highlight editorial.",
          },
          {
            src: "/image-title-grid/Homepage Tablet.webp",
            label: "Hasil Storefront — Tablet",
            caption:
              "Pratinjau viewport tablet yang menunjukkan grid mengalir rapi menjadi 3 kolom × 2 baris sambil menjaga foto tetap terbaca dan seimbang.",
          },
          {
            src: "/image-title-grid/Homepage Mobile.webp",
            label: "Hasil Storefront — Mobile",
            caption:
              "Pratinjau storefront mobile yang menampilkan layout 2 kolom × 3 baris yang ramah jari, sehingga label kategori dan gambar tetap tajam di layar kecil.",
          },
        ],
      },
      {
        id: "reflection",
        title: "Refleksi — UI Sederhana, Spesifikasi Ketat di Baliknya",
        body: "Menyederhanakan UI merchant bukan berarti melonggarkan ketelitian engineering. Benchmarking ke Shopify mengajarkan apa yang perlu disembunyikan dari pemilik toko; menerjemahkan setiap aturan visual ke tabel token yang ketat memastikan frontend developer menerima spesifikasi tepat dan tidak ambigu sehingga produk live sesuai dengan design system.",
        images: [
          {
            src: "/image-title-grid/Editor UI.webp",
            label: "Tabel Pemetaan Token Variabel Developer",
            caption:
              "Handoff engineering yang memetakan properti Container, Title, Gallery Item, dan Button langsung ke design token (seperti bg.surface, space.6, radius.sm, ratio.gallery.card, dan font.sans Inter) agar Figma dan kode tetap sinkron.",
          },
        ],
      },
    ],
  },
  "fonts-picker": {
    tag: "Web Builder · Design System",
    description:
      "Pemilih font visual yang sadar bahasa dan memungkinkan merchant melihat pratinjau typeface, membandingkan ketebalan, serta memverifikasi dukungan bahasa CJK sebelum menerapkan perubahan.",
    problem:
      "Di panel Site style Storeberry, tipografi bukan pilihan global tunggal — merchant menetapkan font secara terpisah untuk Traditional Chinese (HK), English (HK), dan Japanese pada Heading, Content, serta Link. Mengandalkan nama font di dropdown biasa memaksa pemilik toko non-teknis mencoba-coba: memilih font tanpa melihat bentuknya, menyimpan untuk memeriksa pratinjau, lalu terlambat menyadari bahwa font tersebut tidak mendukung glyph Tionghoa atau tidak sesuai dengan nada brand mereka.",
    solution:
      "Saya memperkenalkan drawer Select Font Family khusus yang dikelompokkan menjadi System Fonts dan Google Fonts dengan kartu specimen langsung dan filter pencarian instan. Saat typeface dipilih, Fonts Config terbuka dengan pratinjau 'Aa Bb Cc 123' yang lebih besar, tag dukungan EN / ZH / ZH - TW yang jelas, dan aksi Apply Font yang eksplisit. Setelah menyadari bahwa menumpuk konfigurasi di bawah daftar mempersempit jumlah font yang terlihat di layar laptop berukuran kecil, saya memindahkan Fonts Config ke panel berdampingan dan mengubah dropdown Weight menjadi toggle langsung Regular / Medium / Bold.",
    result:
      "Dirilis live di dalam editor style Online Store Storeberry pada 2026. Merchant kini dapat mencari, membandingkan secara visual, memverifikasi kompatibilitas multibahasa, dan menetapkan ketebalan font dalam satu alur tanpa kehilangan posisi di panel Site settings — menghilangkan tebak-tebakan saat menyiapkan storefront Hong Kong dan APAC.",
    notes:
      "Desain end-to-end solo (2026) untuk editor Style Online Store Storeberry (lingkungan demo: Storeberry Flower Uat). Ketiga layar desain dipetakan langsung ke evolusi alur — dari penemuan visual hingga draf konfigurasi bertumpuk dan pemilih akhir berdampingan.",
    milestones: [
      {
        id: "context",
        title: "Konteks",
        body: "Merchant Storeberry melayani pembeli multibahasa, sehingga panel Online Store > Style > Site memisahkan font family Heading dan Content untuk Hong Kong Traditional Chinese, Hong Kong English, dan Japanese. Tipografi yang tepat menentukan nada seluruh storefront bersama warna utama, border, dan link.",
        images: [
          {
            src: "/fonts-picker/font picker 1.svg",
            label: "Browser Font Visual (System vs. Google Fonts)",
            caption:
              "Dibuka tepat di samping panel Site style, drawer Select Font Family menggantikan daftar dropdown tanpa pratinjau dengan pencarian langsung dan kartu pratinjau 'Aa The quick brown fox' yang dipisahkan ke System Fonts (Arial, Times New Roman, Georgia, Verdana) dan Google Fonts (Inter, Roboto, Poppins, Plus Jakarta Sans).",
          },
        ],
      },
      {
        id: "problem",
        title: "Masalah",
        body: "Dropdown font standar menyembunyikan dua hal yang benar-benar dibutuhkan merchant sebelum menekan Save: bentuk typeface dan skrip yang didukungnya. Bagi toko Hong Kong dan regional yang memakai teks Inggris dan Tionghoa di halaman yang sama, memilih font yang tidak kompatibel menyebabkan fallback styling yang janggal serta pengeditan berulang.",
        images: [],
      },
      {
        id: "design-decision",
        title: "Iterasi — Kemacetan Drawer Bertumpuk",
        body: "Draf konfigurasi pertama saya menempatkan panel Fonts Config secara vertikal di bawah daftar font agar pengguna dapat menyesuaikan weight dan memeriksa cakupan bahasa dalam satu kolom. Meski berfungsi, tampilan ini mempersempit ruang browser — daftar font yang dapat digulir terpotong menjadi kurang dari tiga kartu yang terlihat dan pilihan weight tersembunyi di dropdown lain.",
        images: [
          {
            src: "/fonts-picker/font picker 2.svg",
            label: "Draf 1 — Fonts Config Bertumpuk Vertikal",
            caption:
              "Memilih Arial menampilkan Fonts Config di bawahnya dengan specimen 'Aa Bb Cc 123', dropdown Weight (Bold), pill Language Support (EN, ZH, ZH - TW), dan tombol Apply Font — jelas, tetapi mengurangi ruang penjelajahan daftar.",
          },
        ],
      },
      {
        id: "final-design",
        title: "Solusi — Drawer Dua Panel & Kontrol Instan",
        body: "Untuk memberi merchant ruang yang lega tanpa menutupi seluruh pratinjau storefront, saya memisahkan Select Font Family dan Fonts Config menjadi panel berdampingan. Pengguna dapat memfilter font secara langsung (misalnya mencari 'M' untuk Montserrat dan Merriweather) sambil mengganti Regular, Medium, atau Bold dengan satu klik dan memeriksa cakupan EN, ZH, serta ZH - TW sebelum menerapkan.",
        images: [
          {
            src: "/fonts-picker/font picker 3.svg",
            label: "Final — Pencarian Berdampingan & Weight Tersegmentasi",
            caption:
              "Mengetik 'M' memfilter System dan Google Fonts secara instan, sementara Fonts Config di sisi kanan menampilkan Montserrat dengan kontrol tersegmentasi Regular / Medium / Bold sekali klik, pratinjau Aa Bb Cc 123, dan badge dukungan multibahasa sebelum menekan Apply Font.",
          },
        ],
      },
      {
        id: "outcome",
        title: "Hasil",
        body: "Dirilis live di dalam kustomisasi style Online Store Storeberry pada 2026. Merchant memperoleh alur yang tenang dan mandiri untuk menjelajah, memfilter, memverifikasi kompatibilitas bahasa, dan menerapkan weight tanpa bolak-balik antara dropdown dan pemuatan ulang storefront.",
        images: [],
      },
      {
        id: "reflection",
        title: "Refleksi",
        body: "Membandingkan draf bertumpuk dengan layout berdampingan menegaskan seberapa besar hierarki ruang memengaruhi kepercayaan pada tools editor. Yang lebih penting untuk e-commerce APAC adalah memperlakukan Language Support sebagai tag metadata kelas satu — agar masalah tipografi terselesaikan sebelum sampai ke pelanggan.",
        images: [],
      },
    ],
  },
  "store-availability": {
    tag: "Web Builder · SaaS E-Commerce",
    description:
      "Accordion ketersediaan stok per cabang yang dapat dilipat pada halaman produk omnichannel Storeberry, agar pembeli dapat memeriksa stok cabang terdekat sebelum membeli.",
    problem:
      "Pada storefront omnichannel, pembeli sering membuka halaman produk untuk memutuskan apakah akan membeli online atau berkunjung ke cabang. Halaman produk biasa menyembunyikan stok per cabang, sehingga pelanggan menelepon toko atau datang dan mendapati unit terakhir sudah habis. Bahkan ketika data stok tersedia, angka mentah dan label yang ambigu memunculkan lebih banyak pertanyaan — terutama saat stok cabang nol atau tinggal sedikit.",
    solution:
      "Saya merancang Store Availability sebagai accordion yang dapat dilipat di bawah pemilih Color dan Size, menampilkan nama setiap cabang di kiri dan status di kanan. Desain ini menetapkan tiga state — In Stock dengan jumlah tersedia, Low Stock dengan sisa stok kecil, dan Out of Stock tanpa jumlah — disertai contoh payload JSON dan tabel field agar tim engineering dan konten tetap selaras. Jumlah dihilangkan pada badge Out of Stock (stockCount: 0), dan anatomi komponen, header terlipat, serta pemetaan token didokumentasikan untuk handoff.",
    result:
      "Dirilis live di Storeberry pada 2026 sebagai bagian dari halaman detail produk omnichannel. Pembeli dapat membuka accordion dan melihat cabang mana yang memiliki produk, sementara tim engineering menerima contoh payload dan aturan state yang mencakup edge case stok nol dan stok menipis tanpa tebak-tebakan.",
    notes:
      "Desain end-to-end solo (2026) untuk halaman detail produk Online Store Storeberry. Layar memakai data katalog demo (Camp Fire Family SolarSafe Tee). Nama cabang pada frame PDP adalah toko placeholder; contoh JSON mencakup rentang in-stock, low-stock, dan out-of-stock.",
    milestones: [
      {
        id: "context",
        title: "Konteks",
        body: "Halaman detail produk Storeberry menumpuk Promotion Information, Product Information, pemilih Color dan Size, serta Product Specifications dalam satu kolom. Bagi merchant yang menjual daring sekaligus melalui cabang di Hong Kong, pembeli membutuhkan ketersediaan per cabang di dekat titik keputusan. Store Availability memperluas tumpukan itu dengan satu accordion yang menampilkan stok per toko.",
        images: [
          {
            src: "/store-availability/STORE AVAILABILITY.svg",
            label: "Store Availability — Ikhtisar Fitur",
            caption:
              "Papan ikhtisar yang mengumpulkan varian accordion, tiga kartu status, penempatan PDP, contoh JSON, serta spesifikasi field dan token dalam satu tampilan.",
          },
          {
            src: "/store-availability/PDP - With Collapsed Accordion 01.svg",
            label: "PDP — Store Availability Terbuka",
            caption:
              "Pada halaman produk live, Store Availability berada di bawah pemilih Color (White, Camouflage) dan Size (XS, S, MD) serta menampilkan Broadway Flagship (15 tersedia), Soho Boutique (8 tersedia), dan Brooklyn Warehouse (24 tersedia), masing-masing bertanda In Stock.",
          },
        ],
      },
      {
        id: "problem",
        title: "Masalah",
        body: "Sebelum fitur ini, stok cabang berada di luar storefront. Pembeli harus menelepon cabang atau mengambil risiko saat berkunjung, dan merchant tidak memiliki cara terstruktur untuk menjawab apakah barang tersedia di toko saat itu juga. Accordion yang terlipat adalah state default di halaman, sehingga komponen harus meyakinkan pembeli untuk membukanya: header harus terbaca jelas dan daftar yang terbuka harus mudah dipindai dalam sekali lihat.",
        images: [
          {
            src: "/store-availability/PDP - With Collapsed Accordion 02.svg",
            label: "PDP — Store Availability Terlipat (State Default)",
            caption:
              "Frame default menampilkan accordion tertutup di antara pemilih varian dan Product Specifications, sehingga halaman produk tetap ringkas hingga pembeli meminta detail cabang.",
          },
        ],
      },
      {
        id: "design-decision",
        title: "Keputusan Desain — State, Hierarki & Edge Case",
        body: "Saya memperlakukan ketersediaan cabang sebagai tiga state, bukan satu angka. In Stock memasangkan status dengan jumlah tersedia, Low Stock menampilkan sisa stok kecil, dan Out of Stock hanya menampilkan status. Varian accordion terlipat dan terbuka memakai satu kerangka yang sama di Store Availability, Promotion Information, dan Product Information, sehingga halaman menjaga satu pola accordion.",
        images: [
          {
            src: "/store-availability/Property 1=collasped accordion.svg",
            label: "Accordion — Header Terlipat",
            caption:
              "Baris header tertutup dengan chevron memberikan satu area sentuh yang konsisten dan menandai state default komponen.",
          },
          {
            src: "/store-availability/Property 1=store-availability-accordion.svg",
            label: "Accordion — Store Availability Terbuka",
            caption:
              "State terbuka menampilkan nama cabang di kiri dan status stok beserta jumlah di kanan, dengan tiga cabang tersusun dalam satu kolom.",
          },
          {
            src: "/store-availability/Variant 1_ In Stock.svg",
            label: "Kartu State — In Stock",
            caption:
              "Kartu In Stock memasangkan label status positif dengan jumlah unit tersedia untuk cabang yang stoknya sehat.",
          },
          {
            src: "/store-availability/Variant 2_ Low Stock.svg",
            label: "Kartu State — Low Stock",
            caption:
              "Kartu Low Stock menampilkan sisa stok kecil agar pembeli melihat ketersediaan terbatas di cabang tersebut.",
          },
          {
            src: "/store-availability/Variant 3_ Out of Stock.svg",
            label: "Kartu State — Out of Stock",
            caption:
              "Kartu Out of Stock hanya menampilkan status; jumlah nol tidak ditampilkan pada badge.",
          },
          {
            src: "/store-availability/Property 1=base-accordion.svg",
            label: "Accordion — Baris Dasar Terbuka",
            caption:
              "Baris accordion terbuka bersama yang menjadi dasar bagi konten promosi dan informasi produk di halaman yang sama.",
          },
        ],
      },
      {
        id: "final-design",
        title: "Desain Akhir — Payload, Spesifikasi Field & Pemetaan Token",
        body: "Handoff memasangkan UI dengan kontrak data. Contoh JSON mencakup in_stock, low_stock, dan out_of_stock menggunakan storeName, stockStatus, dan stockCount; spesifikasi field mendokumentasikan kapan jumlah ditampilkan dan menegaskan bahwa stockCount: 0 dihilangkan dari badge. Pemetaan token accordion menyelaraskan editor UI dengan design system, dan kerangka yang sama ditampilkan dengan konten promosi serta spesifikasi agar satu komponen melayani beberapa section.",
        images: [
          {
            src: "/store-availability/Data Structure JSON 01.svg",
            label: "Payload JSON — Out of Stock",
            caption:
              "Contoh payload untuk cabang dengan status out_of_stock dan stockCount 0 (Brooklyn Warehouse, Camp Fire Family SolarSafe Tee).",
          },
          {
            src: "/store-availability/Data Structure JSON 02.svg",
            label: "Payload JSON — Low Stock",
            caption:
              "Contoh payload untuk cabang dengan status low_stock dan stockCount rendah (Soho Boutique, stockCount 3).",
          },
          {
            src: "/store-availability/Data Structure JSON 03.svg",
            label: "Payload JSON — In Stock",
            caption:
              "Contoh payload untuk cabang dengan status in_stock dan stockCount yang memadai (Broadway Flagship, stockCount 15).",
          },
          {
            src: "/store-availability/Description Field.svg",
            label: "Spesifikasi Field — storeName, stockStatus & stockCount",
            caption:
              "Tabel field untuk payload: storeName (nama tampilan yang ditampilkan di UI), stockStatus (varian badge: in_stock, low_stock, out_of_stock), dan stockCount (jumlah inventaris tepat; dihilangkan dari badge bila 0).",
          },
          {
            src: "/store-availability/Property 1=spec-accordion.svg",
            label: "Kerangka Accordion — Konten Spesifikasi Produk",
            caption:
              "Kerangka accordion yang sama diisi baris spesifikasi produk (nama produk, bahan, rating), menunjukkan penggunaan ulang di luar data stok.",
          },
          {
            src: "/store-availability/Property 1=promotion-accordion.svg",
            label: "Kerangka Accordion — Konten Promosi & Syarat",
            caption:
              "Accordion terbuka dengan sisa waktu, durasi promosi, varian terpilih, dan tautan promosi terkait, mendokumentasikan perilaku konten kaya di dalam kerangka.",
          },
          {
            src: "/store-availability/Editor UI.svg",
            label: "Editor UI — Pemetaan Design Token Accordion",
            caption:
              "Tabel token untuk accordion: Background Expanded bg.surface, Background Collapsed bg.primary.soft, Border Expanded border.default, Border Collapsed border.primary.soft, Border Radius radius.md (8px); warna Title, font Inter, ukuran 16px, weight 600; latar Store Item, divider, serta padding space.3 (12px) dan space.5 (20px).",
          },
        ],
      },
      {
        id: "outcome",
        title: "Hasil — Integrasi Penuh di PDP",
        body: "Dirilis live di Storeberry pada 2026. Frame PDP lengkap memperlihatkan fitur dalam konteks: accordion terbuka tepat di bawah Color dan Size, menjaga konsistensi gaya state dengan accordion saudara (Promotion Information, Product Information, Product Specifications), dan menampilkan baris cabang yang rapi pada lebar desktop.",
        images: [
          {
            src: "/store-availability/PDP - With Collapsed Accordion 03.svg",
            label: "PDP — Daftar Terbuka dengan Free Gift & Spesifikasi",
            caption:
              "Daftar Store Availability yang terbuka ditampilkan bersama baris Free Gift dan Product Specifications di bawahnya.",
          },
          {
            src: "/store-availability/PDP - With Collapsed Accordion 04.svg",
            label: "PDP — Accordion Terbuka dalam Konteks Halaman",
            caption:
              "Frame accordion terbuka dengan pemilih Color dan Size di atas serta Product Specifications di bawah.",
          },
          {
            src: "/store-availability/PDP - With Collapsed Accordion 05.svg",
            label: "PDP — Pemeriksaan Jarak Baris Cabang",
            caption:
              "State accordion terbuka yang memeriksa jarak antar baris cabang dan status In Stock yang rata kanan pada lebar desktop.",
          },
          {
            src: "/store-availability/PDP - With Collapsed Accordion 06.svg",
            label: "PDP — Frame Terbuka Terakhir",
            caption:
              "Frame terbuka terakhir yang memastikan accordion berada rapi di dalam tumpukan halaman produk lengkap.",
          },
        ],
      },
      {
        id: "reflection",
        title: "Refleksi",
        body: "Menempatkan stok cabang di samping pemilih varian membuatnya menjadi bagian dari keputusan membeli, bukan catatan kaki. Pelajaran terjelas adalah menuliskan aturan edge case: menegaskan bahwa stockCount: 0 dihilangkan dari badge dan memberikan pemetaan token yang tepat mencegah ketidakcocokan kecil yang kemudian menjadi bug. Ke depan, saya akan menguji perilaku tiga cabang atau lebih saat toko memiliki sepuluh lokasi atau lebih, serta menetapkan pemotongan teks dan copy empty state untuk toko yang tidak menyediakan stok di cabang.",
        images: [],
      },
    ],
  },
  "navbar-row-settings": {
    tag: "Web Builder · SaaS E-Commerce",
    description:
      "Kontrol berbasis baris untuk menu header Storeberry, agar merchant dapat menyusun navigasi multi-baris, perataan, dan divider tanpa menyentuh theme file.",
    problem:
      "Menu header pada awalnya hanya satu baris, yang cukup untuk katalog kecil. Merchant dengan departemen dan halaman kampanye lebih banyak membutuhkan navigasi multi-baris, tetapi section Menu tetap terlipat di panel Configuration dan kanvas menggambar semua tab item dalam satu baris yang terlipat. Dengan satu baris dipilih dan dua belas tab item, pratinjau tetap melompat ke baris kedua tanpa kendali atas perataan atau pemisah, sehingga pratinjau tidak sesuai dengan keinginan merchant.",
    solution:
      "Saya menambahkan panel gaya Menu di bawah Header pada Configuration dengan tab Content yang membuat struktur baris eksplisit: Number of rows sebagai kontrol tersegmentasi, Items per row, Alignment (Left, Center, Right), dan toggle Show Divider. Kanvas diperbarui saat setiap nilai berubah, dan opsi baris bertambah menjadi empat untuk menu yang lebih padat. Tab Style memuat kontrol visual — Background, Border (dengan warna dan ukuran Divider), List Item, Thumbnails, Banner & Card Display, Advance Setting — serta aksi Revert Default Setting yang selalu terlihat di bagian bawah.",
    result:
      "Dirilis live di web builder Storeberry pada 2026. Merchant dapat menyusun navigasi header multi-baris, menambah atau menghapus garis divider, dan mengubah gaya header dari satu panel sementara kanvas ikut berubah. Aksi reset yang menempel memberi jalan aman kembali ke default tanpa menelusuri banyak section.",
    notes:
      "Desain end-to-end solo (2026) untuk web builder Storeberry. Kanvas demo memakai tab item placeholder (Abcde Limited Store). Rangkaian layar mencakup tab Content frame 01–04 dan tab Style frame 05–07.",
    milestones: [
      {
        id: "context",
        title: "Konteks",
        body: "Di web builder Storeberry, header berada di panel Configuration pada Site Components. Header dan Menu tampil sebagai section terlipat, dan kanvas menampilkan header storefront sebagaimana akan dirender. Setiap perubahan menu dimulai dari panel ini, sehingga kontrol baris harus mengikuti pola inspector ringkas yang dipakai komponen lain.",
        images: [
          {
            src: "/navbar-row-settings/Content config 01.svg",
            label: "Panel Configuration — Entri Header & Menu",
            caption:
              "Panel Configuration menampilkan Header dan Menu sebagai section terlipat sementara kanvas editor menampilkan pratinjau header kosong — titik awal sebelum struktur menu ditetapkan.",
          },
        ],
      },
      {
        id: "problem",
        title: "Masalah — Menu Melebihi Satu Baris",
        body: "Dengan satu baris dipilih dan Items per row diatur ke 6, dua belas tab item tetap melompat ke baris kedua di kanvas. Merchant tidak memiliki kendali untuk menyatakan struktur baris yang diinginkan, dan iterasi pertama hanya menyediakan tiga opsi baris sehingga menu yang lebih padat tidak memiliki target layout yang jelas.",
        images: [
          {
            src: "/navbar-row-settings/Content config 02.svg",
            label: "Kontrol Content Awal — Tiga Opsi Baris",
            caption:
              "Iterasi pertama membatasi Number of rows pada 1–3, dengan Items per row 6 dan Alignment Left; dua belas tab item tetap terbelah ke baris kedua di kanvas.",
          },
        ],
      },
      {
        id: "design-decision",
        title: "Keputusan Desain — Baris, Perataan & Divider",
        body: "Saya menjadikan struktur baris sebagai pilihan langsung, bukan hasil yang muncul dengan sendirinya. Number of rows menjadi kontrol tersegmentasi yang diperluas menjadi empat opsi, dipasangkan dengan Items per row dan kontrol Alignment tiga arah. Show Divider menjadi satu toggle yang menggambar garis antarbaris dan di bawah daftar, sehingga merchant dapat memisahkan navigasi multi-baris tanpa mengubah border item satu per satu.",
        images: [
          {
            src: "/navbar-row-settings/Content config 03.svg",
            label: "Menu Layout — Empat Opsi Baris",
            caption:
              "Number of rows diperluas menjadi 1–4 untuk menu yang lebih panjang, dengan kanvas tetap menampilkan pratinjau langsung saat nilai berubah.",
          },
          {
            src: "/navbar-row-settings/Content config 04.svg",
            label: "Show Divider Diaktifkan",
            caption:
              "Mengaktifkan Show Divider menggambar pemisah antarbaris dan menutup daftar dengan garis bawah pada pratinjau.",
          },
        ],
      },
      {
        id: "final-design",
        title: "Desain Akhir — Tab Style & Kontrol Divider",
        body: "Keputusan struktur berada di Content, keputusan visual berada di Style. Tab Style mengelompokkan Background, Border, List Item, Thumbnails, Banner & Card Display, dan Advance Setting, dengan Divider Color dan Divider size berada di dalam Border. Tombol Revert Default Setting menempel di bagian bawah agar merchant dapat membatalkan perubahan gaya tanpa menggulir kembali.",
        images: [
          {
            src: "/navbar-row-settings/Style Config 05.svg",
            label: "Entri Tab Style — Panel Menu Terlipat",
            caption:
              "Membuka section Menu di panel Configuration sementara pratinjau menu dua baris tetap terlihat di kanvas.",
          },
          {
            src: "/navbar-row-settings/Style Config 06.svg",
            label: "Tab Style — Kontrol Tampilan & Layout",
            caption:
              "Tab Style menampilkan Background, Border, List Item, Thumbnails, Banner & Card Display, dan Advance Setting, dengan aksi Revert Default Setting yang menempel di bawah.",
          },
          {
            src: "/navbar-row-settings/Style Config 07.svg",
            label: "Tab Style — Pengaturan Border & Divider Terbuka",
            caption:
              "Membuka Border menampilkan Divider Color (Neutral-light) dan Divider size (sm) sementara section Style lainnya tetap di tempatnya.",
          },
        ],
      },
      {
        id: "outcome",
        title: "Hasil",
        body: "Dirilis live di Storeberry pada 2026. Merchant dapat membangun menu header multi-baris, meratakan item ke kiri, tengah, atau kanan, menambah divider, dan mengubah gaya header dari satu panel sementara kanvas mencerminkan setiap perubahan. Pola pemisahan tab Content dan Style sama dengan blok builder lain, sehingga pengaturan header terasa familier di samping komponen produk dan galeri.",
        images: [],
      },
      {
        id: "reflection",
        title: "Refleksi",
        body: "Kontrol baris terlihat sederhana di layar, tetapi sebagian besar pekerjaannya adalah menentukan apa yang terjadi ketika jumlah item, jumlah baris, dan perataan tidak selaras — misalnya dua belas item dalam satu baris dengan enam per baris. Ke depan, saya akan menambahkan aturan overflow yang eksplisit dan empty state untuk menu dengan item lebih sedikit dari kapasitas satu baris, serta menguji aksi reset yang menempel pada halaman panjang yang panelnya melewati beberapa section.",
        images: [],
      },
    ],
  },
  "template-library": {
    tag: "Web Builder · SaaS E-Commerce",
    description:
      "Alur pemilihan template dan style terpandu yang membawa merchant Storeberry dari pilihan template pertama hingga storefront yang disesuaikan, tanpa memaksa desain ulang penuh di setiap langkah.",
    problem:
      "Memilih template dan memilih style adalah dua keputusan berbeda, dan merchant sering keliru mencampurkannya. Mengganti tampilan dapat tanpa sengaja mengubah layout; mengganti template dapat terasa seperti kehilangan pekerjaan sebelumnya. Saat setiap jalur masuk memakai picker dan pratinjau sendiri, pengguna harus menebak apa yang berubah dan apa yang tetap. Alur ini juga harus menjelaskan dirinya sendiri bagi pemilik toko baru yang belum pernah membuka editor.",
    solution:
      "Saya menyatukan alur di sekitar dua lapis terpisah: pemilih template (Choose a Template) dan grid style (Choose a Style). Picker dan grid style yang sama melayani Quick Journey, Change Theme, dan Change Style, dengan pilihan aktif tetap terlihat dan label aksi yang sesuai dengan jalurnya. Layar Style Preview membandingkan Desktop dan Mobile berdampingan serta menyatakan dengan jelas bahwa layout template tetap dan hanya gaya visual yang berubah. Dialog kecil 'Use this setup?' mengulang pilihan TEMPLATE dan STYLE, layar loading menyiapkan desain toko, lalu editor terbuka dengan pratinjau langsung. Di dalam editor, Style & Configuration menjaga Theme Library tetap dapat dijangkau untuk perubahan berikutnya.",
    result:
      "Dirilis live di Storeberry pada 2026. Merchant dapat beralih dari pilihan template pertama ke storefront yang disesuaikan dengan pratinjau yang jelas sebelum mengonfirmasi, dan dapat kembali ke template atau style melalui Theme Library tanpa mengulang seluruh persiapan. Karena teks pratinjau menyatakan apa yang berubah, alurnya lebih mudah dijelaskan dan lebih mudah dipercaya.",
    notes:
      "Desain end-to-end solo (2026) untuk onboarding template dan style Storeberry. Storefront demo memakai data katalog placeholder (Abcde Limited Store) dengan gambar pakaian dan aksesori. Ke-23 layar mencakup tiga alur dari sistem yang sama: Change Style, Change Theme, dan jalur Quick Journey yang tidak memilih style atau theme lain.",
    milestones: [
      {
        id: "context",
        title: "Konteks — Tiga Jalur Masuk, Satu Picker",
        body: "Merchant bertemu template di tiga tempat: Quick Journey saat pertama kali, Change Theme di dalam editor, dan Change Style ketika hanya tampilan yang perlu diubah. Ketiganya dimulai dari langkah Choose a Template yang sama, sehingga langkah tersebut harus menampilkan katalog dengan jelas, menandai pilihan aktif, dan membawa label aksi yang tepat untuk setiap jalur.",
        images: [
          {
            src: "/template-library/Quick Journey - No choosing another Style or Theme/1. Let’s build your store.svg",
            label: "Quick Journey — Let’s Build Your Store",
            caption:
              "Onboarding pertama untuk toko Storeberry baru, titik awal sebelum template atau style dipilih.",
          },
          {
            src: "/template-library/Quick Journey - No choosing another Style or Theme/2. Choose a Template.svg",
            label: "Choose a Template — Picker Template",
            caption:
              "Picker template dengan tab kategori (All, SaaS, Fashion, Product, Portfolio, Business), pencarian, dan kartu pratinjau tiap layout; template aktif ditandai dengan centang.",
          },
          {
            src: "/template-library/Change style flow/theme library.svg",
            label: "Picker Template — Alur Change Style",
            caption:
              "Modal Choose a Template yang sama, dibuka dari editor: Commerce Style dipilih dan aksi utamanya berbunyi Apply Theme.",
          },
          {
            src: "/template-library/Change Theme Flow/theme library.svg",
            label: "Picker Template — Alur Change Theme",
            caption:
              "Picker template yang dibuka dari jalur Change Theme dengan Minimal Catalog dipilih, menunjukkan bahwa picker membawa pilihan aktif ke dalam alur.",
          },
        ],
      },
      {
        id: "problem",
        title: "Masalah — Kebingungan Template vs. Style",
        body: "Template mengatur layout dan style mengatur tampilan visual, tetapi kedua picker tampak seperti grid kartu biasa. Tanpa pilihan aktif yang ditandai dan label aksi yang jelas, merchant tidak dapat mengetahui apakah mereka akan mengubah layout atau hanya warna dan tipografi. Grid style yang sama juga harus bekerja baik saat merchant datang dari onboarding, pergantian theme, maupun penggantian style cepat.",
        images: [
          {
            src: "/template-library/Change style flow/4. Choose a Style.svg",
            label: "Choose a Style — Alur Change Style",
            caption:
              "Grid style dibuka setelah pemilihan template, dengan Luxury Neutral ditandai Selected agar tampilan aktif tetap terlihat.",
          },
          {
            src: "/template-library/Change Theme Flow/4. Choose a Style.svg",
            label: "Choose a Style — Alur Change Theme",
            caption:
              "Grid style yang sama dengan Modern Minimal dipilih, memastikan setiap alur menampilkan preset yang sedang dipakai.",
          },
          {
            src: "/template-library/Quick Journey - No choosing another Style or Theme/4. Choose a Style.svg",
            label: "Choose a Style — Quick Journey",
            caption:
              "Pada Quick Journey, langkah style langsung memilih style rekomendasi tanpa meminta merchant mengganti template atau theme.",
          },
        ],
      },
      {
        id: "design-decision",
        title: "Keputusan Desain — Pratinjau, Konfirmasi, lalu Muat",
        body: "Saya memecah komitmen menjadi tiga langkah ringan. Style Preview menampilkan Desktop dan Mobile berdampingan serta menyatakan bahwa layout template tetap sementara gaya visual berubah. Dialog konfirmasi kecil mengulang baris TEMPLATE dan STYLE serta mengingatkan bahwa pengaturan dapat diubah di editor. Layar loading kemudian menyiapkan desain toko sebelum editor terbuka.",
        images: [
          {
            src: "/template-library/Change style flow/6. Apply Setup Confirmation.svg",
            label: "Style Preview — Desktop & Mobile",
            caption:
              "Langkah pratinjau yang memasangkan template dengan style baru: toggle Desktop dan Mobile, teks 'Same template layout. New visual style.', serta aksi Back / Use This Setup.",
          },
          {
            src: "/template-library/Change Theme Flow/6. Apply Setup Confirmation.svg",
            label: "Style Preview — Alur Change Theme",
            caption:
              "Langkah pratinjau yang dipakai ulang di alur Change Theme, menampilkan style terpilih pada storefront sebelum merchant mengonfirmasi.",
          },
          {
            src: "/template-library/Quick Journey - No choosing another Style or Theme/6. Apply Setup Confirmation.svg",
            label: "Style Preview — Quick Journey",
            caption:
              "Pratinjau pertama yang menampilkan style rekomendasi pada storefront sebelum merchant mengonfirmasi.",
          },
          {
            src: "/template-library/Change style flow/8. Editor Loaded — Clean State.svg",
            label: "Konfirmasi — Use This Setup? (Change Style)",
            caption:
              "Dialog konfirmasi merangkum pilihan sebagai baris TEMPLATE dan STYLE, dengan catatan bahwa pengaturan dapat diubah di editor kapan saja.",
          },
          {
            src: "/template-library/Change Theme Flow/8. Editor Loaded — Clean State.svg",
            label: "Konfirmasi — Use This Setup? (Change Theme)",
            caption:
              "Dialog konfirmasi yang sama pada alur Change Theme, menjaga redaksi dan aksi tetap konsisten.",
          },
          {
            src: "/template-library/Quick Journey - No choosing another Style or Theme/8. Editor Loaded — Clean State.svg",
            label: "Konfirmasi — Use This Setup? (Quick Journey)",
            caption:
              "Langkah konfirmasi untuk alur pertama, mengulang template dan style terpilih sebelum dimuat.",
          },
          {
            src: "/template-library/Change style flow/9. Editor Loaded — Style Configuration Open.svg",
            label: "Loading — Preparing Your Store Design (Change Style)",
            caption:
              "Layar transisi dengan indikator progres yang memberi tahu merchant bahwa desain toko sedang disiapkan.",
          },
          {
            src: "/template-library/Change Theme Flow/9. Editor Loaded — Style Configuration Open.svg",
            label: "Loading — Preparing Your Store Design (Change Theme)",
            caption:
              "State loading yang dipakai ulang setelah konfirmasi Change Theme, menutup waktu tunggu saat layout baru diterapkan.",
          },
          {
            src: "/template-library/Quick Journey - No choosing another Style or Theme/9. Editor Loaded — Style Configuration Open.svg",
            label: "Loading — Preparing Your Store Design (Quick Journey)",
            caption:
              "State loading pertama yang mengantar ke editor untuk pengaturan rekomendasi.",
          },
        ],
      },
      {
        id: "final-design",
        title: "Desain Akhir — State Editor Setelah Dimuat",
        body: "Setiap alur berakhir di kerangka web builder yang sama: Site Components di kiri, pratinjau storefront langsung di tengah, dan Component Edit Panel di kanan. Frame berbeda menurut apa yang berubah — style baru mempertahankan layout template, sedangkan theme baru merender storefront berbeda — sehingga pratinjau memiliki peran sebelum-sesudah yang jelas.",
        images: [
          {
            src: "/template-library/Quick Journey - No choosing another Style or Theme/Ready to Customize.svg",
            label: "Editor Dimuat — Hasil Quick Journey",
            caption:
              "Storefront terbuka di web builder dengan Site Components, Component Edit Panel, dan pratinjau langsung dari template serta style rekomendasi.",
          },
          {
            src: "/template-library/Change style flow/Ready to Customize.svg",
            label: "Editor Dimuat — Hasil Change Style (Tombol Filled)",
            caption:
              "Editor setelah style baru diterapkan: layout tetap sama sementara tombol hero berubah menjadi gaya filled.",
          },
          {
            src: "/template-library/Change style flow/Ready to Customize-1.svg",
            label: "Editor Dimuat — Hasil Change Style (Tombol Outlined)",
            caption:
              "State kedua dari editor yang sama, dengan tombol hero ditampilkan dalam varian outlined.",
          },
          {
            src: "/template-library/Change Theme Flow/Ready to Customize.svg",
            label: "Editor Dimuat — Change Theme (State Awal)",
            caption:
              "Tampilan editor dengan pratinjau storefront apparel awal serta Site Components / Component Edit Panel terbuka.",
          },
          {
            src: "/template-library/Change Theme Flow/Ready to Customize-1.svg",
            label: "Editor Dimuat — Change Theme (Layout Baru)",
            caption:
              "Setelah pergantian theme, pratinjau merender layout baru dengan hero full-bleed, 'Industrial design meets fashion', dan tombol Add to cart.",
          },
        ],
      },
      {
        id: "outcome",
        title: "Hasil — Theme Library sebagai Jalur Kembali",
        body: "Setelah alur selesai, Style & Configuration di editor mengelompokkan System Styling (Global) dan Theme Styling (Fundamental, Component), dengan Theme Library disorot sebagai jalan kembali ke picker template. Merchant dapat kembali ke library setelah peluncuran tanpa memulai dari awal.",
        images: [
          {
            src: "/template-library/Change style flow/11. Loaded Theme.svg",
            label: "Style & Configuration — Entri Theme Library (Change Style)",
            caption:
              "Panel Style & Configuration editor dengan Theme Library disorot, memberi merchant titik masuk kembali yang konsisten setelah pergantian style.",
          },
          {
            src: "/template-library/Change Theme Flow/11. Loaded Theme.svg",
            label: "Style & Configuration — Entri Theme Library (Change Theme)",
            caption:
              "Style & Configuration dengan Theme Library disorot pada alur Change Theme, sehingga jalur kembali yang sama bekerja setelah pergantian template penuh.",
          },
        ],
      },
      {
        id: "reflection",
        title: "Refleksi",
        body: "Template dan style mudah tertukar ketika keduanya ditampilkan sebagai grid kartu, sehingga alur ini bekerja karena menyebut perbedaannya secara eksplisit pada tahap pratinjau. Ke depan, saya akan menguji picker dengan katalog template yang lebih besar dan kata kunci pencarian nyata, serta menambahkan peringatan yang lebih jelas ketika pergantian template berpotensi memengaruhi konten yang sudah diedit merchant. Saya juga akan memeriksa perilaku ketiga alur pada layar laptop kecil yang pratinjaunya perlu digulir.",
        images: [],
      },
    ],
  },
  "slider-header": {
    tag: "Web Builder · SaaS E-Commerce",
    description:
      "Editor header slider yang memungkinkan merchant mengatur slide, autoplay, konten overlay, tombol, navigasi, dan animasi masuk untuk desktop, tablet, dan mobile dari satu layar Banner Slider.",
    problem:
      "Header slider jarang diatur sekali lalu ditinggalkan. Merchant menguji kecepatan autoplay, kontras overlay, label tombol, urutan slide, dan cara slide masuk saat halaman dimuat — dan setiap perubahan memengaruhi hal pertama yang dilihat pembeli. Pengaturan juga saling bergantung: opsi overlay hanya relevan saat Media Overlay aktif, tombol hanya relevan saat Enable button aktif, dan kontrol navigasi berdampingan dengan pilihan layout yang berubah per breakpoint. Tanpa pengelompokan yang jelas dan pratinjau yang terlihat, merchant harus menyimpan dan memuat ulang storefront untuk menilai kontras atau jarak.",
    solution:
      "Layar Banner Slider menempatkan semua keputusan di satu halaman, berurutan dari lapisan gambar ke lapisan konten: Slider Format (Boxed, Full Width, Full Screen) dan Image Animation di bagian atas, lalu Slides dengan batas slide yang jelas dan pegangan urut, kemudian Text, Section Link, Appearance (Media Overlay, Overlay Color, Overlay Style Solid atau Gradient, Gradient Direction), Button, Layout (Direction, Alignment, Position, Gap, Padding, Width, Height), Typography & Button Style, serta Animation Target. Opsi navigasi muncul sebagai dropdown langsung untuk Icons, Icon Background, dan Pagination. Font Title dan Body membuka Fonts Picker Storeberry dengan System dan Google Fonts, dan blok yang sama dapat diatur dari panel Content serta Style Slider Header di builder, tempat animasi dapat menyasar Entire Components, Image + Content, Image Component, atau Content Only dengan pengaturan per elemen.",
    result:
      "Dirilis live di admin dan web builder Storeberry pada 2026. Merchant dapat membangun dan menyetel header slider untuk Desktop, Tablet, dan Mobile dari satu layar, dengan batas slide dan kontrol layout yang sesuai dengan storefront live. Panel Slider Header di builder melengkapinya dengan thumbnail slide, perilaku slider, pengeditan konten overlay, dan target animasi yang terperinci.",
    notes:
      "Desain end-to-end solo (2026) untuk banner slider Online Store Storeberry dan blok Slider Header web builder. Frame admin memakai data demo Storeberry Flower (Uat) dengan slide placeholder SCG Shooter Combat Gear; frame builder memakai Abcde Limited Store dengan gambar hero outdoor. Frame 1–13 mengikuti state layar Banner Slider, dan file Content Panel serta Style Panel menampilkan sidebar builder.",
    milestones: [
      {
        id: "context",
        title: "Konteks — Banner Slider & Blok Builder",
        body: "Slider diatur di dua tempat: layar Banner Slider admin di bawah Online Store, dan blok Slider Header di dalam web builder. Kedua permukaan berbagi model mental yang sama — slide lebih dulu, lalu konten di atasnya, lalu waktu dan gerakan — sehingga merchant menemukan istilah yang sama dan Fonts Picker yang sama di keduanya.",
        images: [
          {
            src: "/slider-header/1.svg",
            label: "Banner Slider — Konfigurasi Default",
            caption:
              "Layar Banner Slider pada Desktop (All sizes): Slider Format diatur ke Full Width, Auto Scroll aktif dengan durasi 5 detik, transisi Fade, dua dari enam slide, Title 'Shop Now', Body 'Here !!', serta Media Overlay dan Button tidak aktif.",
          },
          {
            src: "/slider-header/Content Panel.svg",
            label: "Builder — Panel Content Slider Header",
            caption:
              "Panel Content web builder untuk blok Slider Header: pratinjau hero 'Explore the Outdoors', daftar slide dengan Add Slide dan Manage Media, kontrol perilaku slider, toggle konten overlay, field Title/Body/Button, dan urutan konten.",
          },
        ],
      },
      {
        id: "problem",
        title: "Masalah — Pengaturan Terkait, Kontrol Terpisah",
        body: "Sebagian besar pengaturan slider hanya bermakna dalam konteks. Kontras overlay bergantung pada gambar di belakangnya, gaya tombol bergantung pada apakah tombol aktif, dan panah navigasi bersaing dengan teks overlay untuk merebut perhatian. Saat kontrol-kontrol itu tersebar di beberapa panel atau tersembunyi sampai toggle dinyalakan, merchant kehilangan gambaran tentang apa yang sedang aktif. Gerakan menambah lapisan lain: slide dapat beranimasi sebagai satu kesatuan, atau gambar dan konten bergerak dengan timing berbeda.",
        images: [],
      },
      {
        id: "design-decision",
        title: "Keputusan Desain — Urutan Lapisan & Pengungkapan Bertahap",
        body: "Saya mengurutkan layar dari lapisan gambar keluar. Slider Format dan Image Animation berada di atas daftar Slides, sehingga bingkai dan timing ditetapkan sebelum merchant mengedit konten. Grup Appearance dan Button menyatukan kontrol yang saling bergantung, dan grup Navigation muncul sebagai dropdown langsung untuk Icons, Icon Background, dan Pagination. Tipografi memakai ulang Fonts Picker bersama agar pilihan font konsisten di seluruh Storeberry.",
        images: [
          {
            src: "/slider-header/2.svg",
            label: "Appearance & Buttons — Overlay dan Tombol Aktif",
            caption:
              "Media Overlay diaktifkan dengan overlay solid rgba(0,0,0,0.5) dan Enable button diaktifkan dengan Button 1 Text 'Shop Now'; padding Layout beralih ke Left dan Right.",
          },
          {
            src: "/slider-header/3.svg",
            label: "Layout — Position Ditambahkan di Bawah Alignment",
            caption:
              "Kontrol Position berada di bawah Alignment sehingga blok konten dapat diposisikan sementara padding dan gap tetap eksplisit.",
          },
          {
            src: "/slider-header/4.svg",
            label: "Direction — Layout Horizontal",
            caption:
              "Direction diatur ke Horizontal, dengan baris Button Style tampil sebagai Button Type bernilai Solid.",
          },
          {
            src: "/slider-header/5.svg",
            label: "Overlay — Gradient dengan Direction Up",
            caption:
              "Overlay Style beralih dari Solid ke Gradient dan Gradient Direction diatur ke Up, menunjukkan bahwa kontrol overlay menyesuaikan gaya yang dipilih.",
          },
          {
            src: "/slider-header/6.svg",
            label: "Buttons — Menambahkan Ajakan Kedua",
            caption:
              "Dua tombol dikonfigurasi pada layout horizontal dengan overlay gradient: Button 1 'Shop Now' dan Button 2 'Call Us', dengan aksi Add Button dan Remove Button di bawahnya.",
          },
          {
            src: "/slider-header/7.svg",
            label: "Navigasi — Icons, Icon Background & Pagination",
            caption:
              "Saat Media Overlay dan Button tidak aktif, grup Navigation muncul: Icons Arrows, Icon Background Circle, dan Pagination Dots, dan Body berubah menjadi text area multi-baris.",
          },
          {
            src: "/slider-header/8.svg",
            label: "Navigasi — Dropdown Icons",
            caption:
              "Dropdown Icons menampilkan Arrows, Chevrons, Large Arrows, Large Chevrons, dan None, sehingga merchant dapat mematikan panah navigasi tanpa meninggalkan baris.",
          },
          {
            src: "/slider-header/9.svg",
            label: "Navigasi — Dropdown Icon Background",
            caption:
              "Icon Background menyediakan None, Circle, dan Square untuk disesuaikan dengan gaya tombol dan overlay.",
          },
          {
            src: "/slider-header/10.svg",
            label: "Navigasi — Dropdown Pagination",
            caption:
              "Pagination menyediakan None, Pagination, dan Counter, mencakup indikator titik dan penghitung slide.",
          },
          {
            src: "/slider-header/11.svg",
            label: "Default Navigasi dengan Field Body Ringkas",
            caption:
              "Default navigasi (Arrows, Circle, Dots) setelah pengujian overlay dan tombol, dengan field Body tampil sebagai input satu baris.",
          },
          {
            src: "/slider-header/12.svg",
            label: "Tipografi — Fonts Picker untuk Title",
            caption:
              "Membuka dropdown font Title menampilkan System Fonts (Arial, Times New Roman, Georgia, Verdana) dan Google Fonts (Inter, Roboto, Poppins) dengan kartu specimen 'Aa The quick brown fox'.",
          },
          {
            src: "/slider-header/13.svg",
            label: "Tipografi — Font Config dengan Weight & Language Support",
            caption:
              "Popover Fonts Config mengulang specimen 'Aa Bb Cc 123', dropdown Weight, badge Language Support (EN, ZH, ZH - TW), dan Apply Font, sejalan dengan pola Fonts Picker pada pengaturan Style.",
          },
        ],
      },
      {
        id: "final-design",
        title: "Desain Akhir — Target Animasi di Builder",
        body: "Di dalam panel Style Slider Header pada builder, section Animation menetapkan transisi sekali lalu menentukan apa yang bergerak. Merchant memilih target Animate — Entire Components, Image + Content, Image Component, atau Content Only — lalu menyetel Effect, Duration, Direction, dan Start Delay sesuai desain slide.",
        images: [
          {
            src: "/slider-header/Style Panel 2.svg",
            label: "Panel Style Builder — Animate Image + Content",
            caption:
              "Tab Style Slider Header dengan Animate diatur ke Image + Content, Transition effect Fade, Direction From right, Duration 600ms, dan Start Delay 0ms.",
          },
          {
            src: "/slider-header/Style Panel 3.svg",
            label: "Panel Style Builder — Animate Image Component",
            caption:
              "Animate diatur ke Image Component menerapkan transisi hanya pada lapisan gambar, sementara teks overlay tetap diam.",
          },
        ],
      },
      {
        id: "outcome",
        title: "Hasil — Kontrol Penuh dengan Pratinjau Langsung",
        body: "Dirilis live di admin dan web builder Storeberry pada 2026. Layar Banner Slider mencakup slide, timing, overlay, tombol, navigasi, layout, tipografi, dan animasi per breakpoint, sementara panel Content dan Style Slider Header di builder menangani blok yang sama di samping pratinjau hero langsung.",
        images: [
          {
            src: "/slider-header/Style Panel.svg",
            label: "Panel Style Builder — Animate Entire Components",
            caption:
              "Animate diatur ke Entire Components menggerakkan gambar dan konten bersama dengan Fade, From right, durasi 600ms, dan start delay 0ms.",
          },
          {
            src: "/slider-header/Style Panel 4.svg",
            label: "Panel Style Builder — Content Only & Pratinjau Hero",
            caption:
              "Animate diatur ke Content Only menampilkan pengaturan terpisah untuk TITLE, BODY, dan BUTTON (Effect, Duration, Direction, Delay) di samping pratinjau storefront langsung dengan hero 'Explore the Outdoors' dan tombol SHOP NOW.",
          },
        ],
      },
      {
        id: "reflection",
        title: "Refleksi",
        body: "Bagian tersulit bukan menambah kontrol, melainkan menunjukkan kontrol mana yang relevan pada saat tertentu: opsi overlay hanya bermakna saat Media Overlay aktif, dan animasi per elemen hanya bermakna saat Content Only dipilih. Pelajaran kedua adalah konsistensi — memakai ulang Fonts Picker yang sama di Banner Slider dan bagian Typography builder membuat merchant tidak perlu mempelajari dua alur font. Ke depan, saya akan memvalidasi tab Tablet dan Mobile dengan panjang copy yang realistis serta menguji bagaimana lebih dari dua tombol terlipat di format Boxed dan Full Screen.",
        images: [],
      },
    ],
  },
  "food-app": {
    tag: "Pengajaran UI/UX · Design System",
    description:
      "Studi kasus pengajaran Food App untuk pembelajar dengan literasi desain rendah: dasar user flow dan state lebih dahulu, lalu design system bersama, sebelum masuk ke seluruh layar aplikasi.",
    problem:
      "Pembelajar dengan literasi desain rendah cenderung menilai desain dari seberapa selesai tampilan sebuah layar. Mereka memilih font dan warna sebelum bisa menjelaskan untuk apa layar tersebut, state apa yang dibutuhkan, atau apa yang terjadi saat kata sandi tidak cocok. Memulai dari alur akun Food App — login, register, lupa kata sandi, cek kotak masuk, OTP, kata sandi baru beserta state error, dan reset berhasil — memberi mereka alur kecil yang familier, dengan tugas yang jelas di setiap layar dan langkah berikutnya yang terlihat.",
    solution:
      "Saya membagi pengajaran menjadi tiga lapisan. Pertama, user flow dan state: setiap layar akun dijelaskan melalui tujuan, input, state error dan sukses, serta layar yang dituju berikutnya. Kedua, blok dasar design system: board Typography menetapkan Poppins dalam 12 tingkat dengan empat ketebalan; board Colors menetapkan ramp Primary, Gray, Warning, Danger, dan Success dari 50 hingga 950; Icons mengelompokkan ikon bold, outline, dan sosial; Button Components menampilkan matriks tombol; Other Components mencakup input field, search bar, switch, checkbox, radio button, OTP input, header page, navbar, keyboard, dan status bar. Ketiga, layar Food App menerapkan komponen tersebut di alur penemuan, daftar restoran, detail hidangan, keranjang, checkout, bottom sheet alamat, pembayaran, dan voucher, payment success, pelacakan pesanan, serta profil.",
    result:
      "Rangkaian akhir mencakup seluruh perjalanan Food App — splash dan onboarding, autentikasi dan pemulihan kata sandi, home dan discover, kategori dan favorit, daftar restoran dan detail hidangan, keranjang, checkout dengan bottom sheet, payment success, daftar dan pelacakan pesanan, serta edit profil. Bagi pembelajar, urutan ini menunjukkan bagaimana aturan tipografi, warna, ikon, dan komponen yang sama terbawa di seluruh layar. Layar memakai gambar makanan placeholder dan copy contoh sebagai bahan ajar, sehingga fokus tetap pada struktur dan konsistensi, bukan konten akhir.",
    notes:
      "Studi kasus pengajaran untuk pembelajar dengan literasi desain rendah. Seluruh 32 berkas di public/Food app disertakan: lima board design system dan 27 layar aplikasi mobile (frame 393 × 852). Layar memakai gambar makanan placeholder dan data contoh (Josephin, Warung Mak Beng, voucher weekendsale25, tanggal pesanan tahun 2024) sebagai konten latihan. Nama program, jumlah peserta, tanggal, dan capaian pembelajar tidak terdokumentasi di berkas.",
    milestones: [
      {
        id: "context",
        title: "Konteks — Food App sebagai Bahan Ajar",
        body: "Saya mengajar pembelajar yang baru mengenal desain, jadi Food App harus terasa familier sebelum menjadi latihan desain. Berkas pertama di folder adalah layar pembuka: splashscreen, tempat identitas merek dan state memuat ditetapkan, serta dua halaman onboarding yang memperkenalkan aplikasi dan fokus makanan Indonesia. Ini memberi pembelajar pelajaran pertama — sebuah layar punya tujuan dan langkah berikutnya — tanpa polesan visual yang menutupi maksudnya.",
        images: [
          {
            src: "/Food app/Splashscreen.svg",
            label: "Splashscreen — Identitas & State Memuat",
            caption:
              "Frame pertama: wordmark Food App dan satu progress bar. Pembelajar memakainya untuk melihat bagaimana state memuat ditangani sebelum aplikasi atau konten siap.",
          },
          {
            src: "/Food app/Onboarding 1.svg",
            label: "Onboarding 1 — Selamat Datang di Food App",
            caption:
              "Halaman onboarding pertama dengan foto mangkuk makanan, teks 'Bring the taste of Indonesian food right to your doorstep!', indikator tiga titik, dan tombol Next. Halaman ini menyampaikan nilai aplikasi dalam satu kalimat dan satu aksi.",
          },
          {
            src: "/Food app/Onboarding 2.svg",
            label: "Onboarding 2 — Jelajahi Keistimewaan Kuliner Indonesia",
            caption:
              "Halaman onboarding kedua yang memperkenalkan 'Explore Indonesian Specialties' dan teks 'Discover a variety of delicious and authentic dishes that will pamper your tongue', ditutup tombol 'Let's get started!' untuk masuk ke aplikasi.",
          },
        ],
      },
      {
        id: "problem",
        title: "Masalah — Pembelajar Ingin Layar Final Sebelum Memahami Flow & State",
        body: "Hambatan utama bukan selera visual, melainkan kebiasaan langsung melompat ke layar final. Pemula sering belum bisa menjelaskan untuk apa sebuah layar, apa yang terjadi saat input salah, atau ke mana pengguna pergi setelahnya. Saya memakai alur akun sebagai contoh kerja pertama karena semua orang pernah login. Setiap layar kecil, langkahnya tersambung satu arah, dan state error maupun sukses tampil jelas.",
        images: [
          {
            src: "/Food app/Login.svg",
            label: "Login — Pintu Masuk Utama",
            caption:
              "Layar Login Account dengan field email dan kata sandi, tombol utama Login, opsi masuk dengan Google, Apple, dan Facebook, serta tautan ke Register. Layar ini menunjukkan bagaimana satu layar memuat aksi utama, opsi sekunder, dan tautan silang.",
          },
          {
            src: "/Food app/Register.svg",
            label: "Register — Membuat Akun",
            caption:
              "Layar Register Account dengan field email dan kata sandi, daftar masuk sosial yang sama, dan catatan syarat di bagian bawah. Pembelajar membandingkannya dengan Login untuk melihat apa yang tetap sama dan apa yang berubah.",
          },
          {
            src: "/Food app/Forgot Password.svg",
            label: "Lupa Kata Sandi — State Input Email",
            caption:
              "Layar Forgot your password? dengan satu field email dalam state fokus dan tombol Send Email di bagian bawah. Contoh layar yang menghapus semua hal yang tidak diperlukan untuk satu tugas.",
          },
          {
            src: "/Food app/Link Forgot Password.svg",
            label: "Cek Kotak Masuk — Kejelasan Langkah Berikutnya",
            caption:
              "Layar konfirmasi kotak masuk dengan alamat email tersamar, tombol Re-send Email dan Call Center. Pembelajar melihat bagaimana state selesai menjelaskan apa yang terjadi berikutnya, bukan membiarkan pengguna di jalan buntu.",
          },
          {
            src: "/Food app/OTP Verification.svg",
            label: "Verifikasi OTP — Input Kode & Timer",
            caption:
              "Layar Verification dengan enam kotak OTP, hitung mundur 00:59, aksi Verify dan Resend OTP, serta keyboard angka. Layar ini menunjukkan bagaimana field, timer, dan aksi cadangan tetap berada dalam satu tampilan.",
          },
          {
            src: "/Food app/New Password.svg",
            label: "Kata Sandi Baru — State Error dalam Konteks",
            caption:
              "Layar Create new password dengan pesan error inline, 'The password confirmation doesn't match!', di bawah field konfirmasi. Ini state yang paling sering dilewati pembelajar: layar menjelaskan kesalahan dan menjaga pengguna tetap di jalur yang sama.",
          },
          {
            src: "/Food app/Reset Password Success.svg",
            label: "Reset Berhasil — Konfirmasi Selesai",
            caption:
              "Layar sukses dengan ilustrasi jempol, konfirmasi singkat, dan satu tombol Go to Login. Alur ditutup dengan satu rute yang jelas kembali ke awal.",
          },
        ],
      },
      {
        id: "design-decision",
        title: "Keputusan Desain — Mengajarkan Konsistensi Lewat Dasar Design System",
        body: "Sebelum pembelajar membuka satu layar aplikasi pun, mereka menyusun komponen yang membuat layar saling sepakat. Lima board di tahap ini bergerak dari pilihan paling dasar ke yang paling kompleks: tipografi, warna, ikon, tombol, lalu komponen form dan navigasi lainnya. Setiap board menyebut aturannya — skala tipografi 12 tingkat, ramp warna dengan langkah bernomor dan nilai hex, lebar dan gaya tombol, varian input dan error — sehingga pembelajar dapat menunjuk aturan, bukan menebak arti 'konsisten'. Tema utamanya adalah penggunaan ulang: matriks tombol dan state input yang sama kembali muncul di setiap layar berikutnya.",
        images: [
          {
            src: "/Food app/1. Typography.svg",
            label: "Tipografi — Skala Huruf Poppins",
            caption:
              "Board Typography dengan Poppins, memuat Display xl, Display lg, h1–h5, Body text 1–4, dan Micro. Setiap tingkat mencantumkan font size, line height, dan tracking, ditampilkan dalam Regular, Medium, Semi-Bold, dan Bold.",
          },
          {
            src: "/Food app/2. Colors.svg",
            label: "Warna — Lima Ramp, 11 Langkah",
            caption:
              "Board warna dengan ramp Primary, Gray, Warning, Danger, dan Success dari 50 hingga 950; setiap swatch diberi label langkah dan nilai hex. Pembelajar memilih peran dan langkah, bukan menciptakan warna baru di tiap layar.",
          },
          {
            src: "/Food app/3. Icons.svg",
            label: "Ikon — Bold, Outline & Sosial",
            caption:
              "Board ikon yang terbagi menjadi Bold Icons, Outline Icons, dan Social Media Icons (Google, Facebook, Apple). Ikon dikelompokkan berdasarkan penggunaan agar pembelajar tahu gaya mana yang cocok untuk navigasi, aksi, dan tombol masuk.",
          },
          {
            src: "/Food app/4. Button Components.svg",
            label: "Button Components — Matriks Varian & Tombol Sosial",
            caption:
              "Matriks tombol dengan beberapa lebar dan gaya filled, outlined, serta icon-only dalam warna utama, ditambah daftar Social Media Buttons (Register with Email, Google, Apple, Facebook). Pembelajar melihat bahwa tombol adalah kumpulan varian, bukan satu gambar.",
          },
          {
            src: "/Food app/5. Other Components.svg",
            label: "Other Components — Input, Navigasi & Keyboard",
            caption:
              "Komponen lain dalam satu board: Input Field dan Search Bar dengan state default, fokus, terisi, dan error; Switch, Checkbox, Radio Button, Navbar dengan state aktif, Header Page, Keyboard, Status Bar & Home Indicator, serta OTP Input Field.",
          },
        ],
      },
      {
        id: "final-design",
        title: "Desain Akhir — Menerapkan Sistem ke Layar Food App",
        body: "Setelah dasar selesai, langkah berikutnya mengubah aturan menjadi layar nyata. Alur penemuan menjadi bahan ajar yang baik karena polanya berulang: search bar, kartu makanan berisi gambar, nama, rating, harga, dan diskon, chip kategori, serta navbar bawah yang menandai tab aktif. Pembelajar melihat kembali board Typography, Colors, Icons, dan Other Components dalam konteks, lalu dapat melacak setiap kartu makanan kembali ke sistem, bukan menganggapnya gambar sekali pakai.",
        images: [
          {
            src: "/Food app/Home.svg",
            label: "Home — Hero, Search & Rekomendasi",
            caption:
              "Layar Home dengan hero 'Grab Our Exclusive Food Discounts Now!', search bar, chip kategori Rice, Snacks, Drinks, dan More, baris kartu makanan Recommended For You dan Near You, serta navbar bawah dengan tab Home aktif.",
          },
          {
            src: "/Food app/Discover.svg",
            label: "Discover — Search, Top Rated & Restoran",
            caption:
              "Layar Discover dengan field pencarian, banner 'Order your favorite food!' berisi informasi diskon, kartu Top Rated Food, dan baris Restaurants, memakai pola kartu dan navbar yang sama dengan Home.",
          },
          {
            src: "/Food app/Categories.svg",
            label: "Categories — Daftar Rice",
            caption:
              "Daftar kategori Rice: grid dua kolom berisi kartu makanan dengan gambar placeholder, nama, restoran, rating, harga, dan harga diskon. Pembelajar melihat bagaimana satu varian kartu diulang untuk membangun satu layar penuh.",
          },
          {
            src: "/Food app/Favorite.svg",
            label: "Favorite — Grid Makanan Tersimpan",
            caption:
              "Layar Favorite dengan search bar dan grid kartu makanan yang sama, diterapkan pada hidangan tersimpan. Ini menunjukkan bahwa layar baru dapat disusun dari komponen yang sudah ada, bukan tata letak baru.",
          },
          {
            src: "/Food app/List Restaurants.svg",
            label: "Restaurants — Near You & All Restaurants",
            caption:
              "Daftar Restaurants dengan search bar, kartu Near You mendatar berisi jarak dan rating, serta daftar All Restaurants dengan lokasi, rating, dan jarak. Bagian ini mengajarkan perbedaan antara menjelajah berdasarkan hidangan dan berdasarkan tempat.",
          },
          {
            src: "/Food app/Detail Restaurants.svg",
            label: "Detail Restoran — Menu Warung Mak Beng",
            caption:
              "Layar detail restoran Warung Mak Beng dengan area hero, chip kategori (All Menu, Rice, Drinks, Snacks, Bundle), baris menu dengan tombol Add, dan aksi Buy Now. Layar ini menunjukkan bagaimana menu memungkinkan pengguna menambah item tanpa meninggalkan halaman restoran.",
          },
          {
            src: "/Food app/Detail Food.svg",
            label: "Detail Makanan — Nasi Rames",
            caption:
              "Layar detail Nasi Rames dengan foto makanan, rating, harga, deskripsi, stepper jumlah, dan tombol Buy Now. Pembelajar melacak bagaimana kontrol jumlah dari Other Components menjadi titik keputusan yang berfungsi.",
          },
        ],
      },
      {
        id: "outcome",
        title: "Hasil — Perjalanan Pesanan Lengkap & Output Akhir Pengajaran",
        body: "Kelompok terakhir menampilkan layar tempat keputusan membawa konsekuensi: pemilihan di keranjang, checkout, bottom sheet untuk alamat, pembayaran, dan voucher, payment success, pelacakan pesanan, serta area profil. Layar-layar ini membuktikan bahwa aturan sebelumnya bertahan — tombol, state input, kartu, dan navbar yang sama muncul di kondisi yang lebih menuntut, dengan harga, linimasa status, dan pilihan. Bagi pembelajar, rangkaian ini menutup lingkaran antara design system dan alur produk yang berjalan, sekaligus menjadi referensi realistis tentang banyaknya state yang dibawa satu fitur.",
        images: [
          {
            src: "/Food app/List Cart.svg",
            label: "My Cart — Pemilihan Item & Jumlah",
            caption:
              "Layar My Cart dengan checkbox, stepper jumlah, harga item, nilai Total, dan tombol Checkout. Layar ini menunjukkan bagaimana pilihan, harga, dan aksi utama berada di satu tempat.",
          },
          {
            src: "/Food app/Detail Checkout.svg",
            label: "Checkout — Alamat, Offer, Pembayaran & Ringkasan",
            caption:
              "Layar Checkout dengan kartu alamat pengiriman, daftar item, field catatan, baris Use Offer dan Payment Method, serta ringkasan harga yang berakhir di $11.25 dengan tombol Checkout. Pilihan voucher, alamat, dan pembayaran tampil sebagai baris yang dapat dibuka ke bottom sheet.",
          },
          {
            src: "/Food app/Bottomsheet Change Address 1.svg",
            label: "Bottom Sheet — Pilih Alamat Pengiriman",
            caption:
              "Bottom sheet Select Delivery Address di atas layar Checkout yang diredupkan: alamat saat ini ditandai, alamat lain mengikuti dengan tombol Edit Address, lalu Add Delivery Address dan Confirm Delivery Address menutup sheet. Mengajarkan keputusan berlapis yang tetap memperlihatkan halaman di bawahnya.",
          },
          {
            src: "/Food app/Bottomsheet Payment Method 3.svg",
            label: "Bottom Sheet — Pilih Metode Pembayaran",
            caption:
              "Bottom sheet Select Payment Method dengan opsi CASH, BANK TRANSFER, dan DEBIT CARD, metode terpilih ditandai centang, serta aksi Add Payment Method dan Confirm Payment Method.",
          },
          {
            src: "/Food app/Bottomsheet Voucher 2.svg",
            label: "Bottom Sheet — Use Offer",
            caption:
              "Bottom sheet Use Offer dengan field pencarian voucher, daftar penawaran weekendsale25 (diskon 25% hingga $4, berlaku sampai 26 Agustus 2024), dan tombol Apply Offer. Pembelajar melihat bagaimana item daftar yang berulang dipasangkan dengan satu aksi yang jelas.",
          },
          {
            src: "/Food app/Payment Success.svg",
            label: "Payment Success — Konfirmasi Pesanan",
            caption:
              "Layar Payment Success dengan ilustrasi centang dan pesan bahwa pesanan berhasil dibuat dan akan segera disiapkan. State selesai yang sederhana tanpa elemen berlebih.",
          },
          {
            src: "/Food app/Food Order.svg",
            label: "Food Order — Riwayat Pesanan & Badge Status",
            caption:
              "Daftar pesanan dengan filter Date dan Status, bagian Today, badge status (Order is being delivered, Completed), jumlah item, harga, dan tautan Detail, ditambah navbar bawah dengan tab Food Order aktif.",
          },
          {
            src: "/Food app/Detail Food Order.svg",
            label: "Detail Food Order — Peta, Linimasa & Rincian",
            caption:
              "Layar detail pesanan dengan peta rute, linimasa status empat langkah (diterima dan diproses, sedang dikemas, diantar, diterima), tanggal, invoice, metode pembayaran, driver, alamat pengiriman, item, dan total. Layar dengan informasi terpadat dalam rangkaian ini, dibangun dari sistem tipografi dan spacing yang sama.",
          },
          {
            src: "/Food app/Profile.svg",
            label: "Profile — Menu Akun",
            caption:
              "Layar Profile dengan nama dan email pengguna, menu Notifications, Edit Profile, Payment, Settings, Help Center, Privacy Policy, dan Logout, serta navbar bawah dengan tab Profile aktif.",
          },
          {
            src: "/Food app/Edit Profile.svg",
            label: "Edit Profile — State Form",
            caption:
              "Layar Edit Profile dengan avatar, field Full Name, Email, dan Phone Number, serta tombol Save Changes dan Cancel. Menunjukkan bagaimana komponen input dan varian tombol bergabung menjadi form standar.",
          },
        ],
      },
      {
        id: "reflection",
        title: "Refleksi",
        body: "Mengajarkan desain kepada pembelajar dengan literasi desain rendah sebagian besar adalah soal urutan. Food App berhasil sebagai studi kasus karena setiap lapisan bisa diperkenalkan sendiri-sendiri — flow dulu, lalu komponen sistem, lalu layar — dan setiap lapisan baru memakai kembali sesuatu yang sudah dipelajari. Menyederhanakan pelajaran bukan berarti menurunkan standar: layar tetap memuat state error, bingkai gambar placeholder, bottom sheet, dan detail pesanan yang padat. Yang akan saya perbaiki berikutnya adalah menampilkan berkas kerja di balik board ini (komponen, variant, dan auto layout di Figma) bersama hasil ekspornya, agar pembelajar melihat bagaimana sistem disusun, bukan hanya hasilnya. Saya juga akan menambah latihan yang meminta pembelajar memperluas aplikasi dengan layar baru hanya dari komponen yang sudah ada, untuk menguji apakah aturannya cukup jelas untuk diterapkan tanpa bantuan.",
        images: [],
      },
    ],
  },
};

export function getProjectTranslation(
  slug: string,
  locale: Locale
): ProjectTranslation | undefined {
  if (locale === "en") return undefined;
  return projectTranslations[slug];
}
