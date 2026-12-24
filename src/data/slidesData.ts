export type SlideSection =
  | 'Pembuka'
  | 'Landasan'
  | 'Struktur Anggaran'
  | 'Komponen BOS SD'
  | 'Larangan Pasal 60'
  | 'Praktik & Penutup';

export interface VisualGuide {
  tujuan: string;
  tataLetak: string;
  arahanVisual: string;
  elemenKunci: string;
  catatanFasilitator: string;
  sumberDokumen: string;
}

export interface SlideMeta {
  id: string;
  number: number;
  section: SlideSection;
  shortTitle: string;
  title: string;
  subtitle?: string;
  theme: 'dark' | 'light' | 'alert';
  visualGuide: VisualGuide;
}

export interface SnpItem {
  number: string;
  name: string;
  shortName: string;
  definition: string;
  bosComponents: string;
  color: string;
}

export const REGULATION_INFO = {
  title: 'Permendikdasmen RI Nomor 8 Tahun 2025',
  about: 'Petunjuk Teknis Pengelolaan Dana Bantuan Operasional Satuan Pendidikan (BOSP)',
  enacted: 'Ditetapkan 9 Mei 2025 · Diundangkan 14 Mei 2025',
  gazette: 'Berita Negara RI Tahun 2025 Nomor 325',
  replaces: 'Mencabut Permendikbudristek No. 63 Tahun 2022 & No. 63 Tahun 2023',
  snpBasis: 'PP Nomor 57 Tahun 2021 jo. PP Nomor 4 Tahun 2022 · UU Sisdiknas Nomor 20 Tahun 2003',
  signature: 'The Teacher does not Tell Stories | Insight Digital | by : Sujargo, M.Pd',
};

export const SNP_LIST: SnpItem[] = [
  {
    number: '01',
    name: 'Standar Kompetensi Lulusan (SKL)',
    shortName: 'SKL',
    definition: 'Kriteria minimal kesatuan sikap, keterampilan, dan pengetahuan capaian peserta didik pada akhir jenjang SD.',
    bosComponents: 'b (Buku karakter & pengayaan) · c.1.g (Karakter) · c.2 (Ekskul & lomba)',
    color: '#102A43',
  },
  {
    number: '02',
    name: 'Standar Isi',
    shortName: 'Isi',
    definition: 'Kriteria minimal ruang lingkup materi dan tingkat kompetensi untuk mencapai kompetensi lulusan.',
    bosComponents: 'b.1 & b.3 (Buku teks utama rasio 1:1 & pendamping) · c.1.e (Konten belajar)',
    color: '#92400E',
  },
  {
    number: '03',
    name: 'Standar Proses',
    shortName: 'Proses',
    definition: 'Kriteria minimal pelaksanaan pembelajaran interaktif, inspiratif, menyenangkan, menantang, & memotivasi.',
    bosComponents: 'c.1 (Remedial, media TIK, PBL, lit-num) · g.2 (PJJ) · i (Multimedia TIK)',
    color: '#14532D',
  },
  {
    number: '04',
    name: 'Standar Penilaian Pendidikan',
    shortName: 'Penilaian',
    definition: 'Kriteria minimal mekanisme, prosedur, dan instrumen penilaian hasil belajar peserta didik.',
    bosComponents: 'd (UH, UTS, UAS, UKK, ANBK, tes kemampuan akademik, refleksi)',
    color: '#0F766E',
  },
  {
    number: '05',
    name: 'Standar Pendidik & Tenaga Kependidikan',
    shortName: 'PTK',
    definition: 'Kriteria minimal kualifikasi akademik dan kompetensi pendidik serta tenaga kependidikan.',
    bosComponents: 'f (Profesi GTK, Deep Learning, Koding & KA, Kombel, PBJ) · l (Honor Pasal 39)',
    color: '#3730A3',
  },
  {
    number: '06',
    name: 'Standar Sarana dan Prasarana',
    shortName: 'Sarpras',
    definition: 'Kriteria minimal fasilitas pembelajaran yang aman, nyaman, sehat, aksesibel, dan mendukung mutu belajar.',
    bosComponents: 'h (Pemeliharaan ringan ≤20%, sanitasi, ABK) · g.1 (Genset/surya) · i (TIK)',
    color: '#1E3A8A',
  },
  {
    number: '07',
    name: 'Standar Pengelolaan',
    shortName: 'Pengelolaan',
    definition: 'Kriteria minimal perencanaan, pelaksanaan, dan pengawasan kegiatan satuan pendidikan.',
    bosComponents: 'a (PPDB, MPLS, pendataan ulang) · e (RKAS, tata tertib, evaluasi, ijazah)',
    color: '#475569',
  },
  {
    number: '08',
    name: 'Standar Pembiayaan',
    shortName: 'Pembiayaan',
    definition: 'Kriteria minimal komponen dan besaran biaya investasi serta operasional satuan pendidikan.',
    bosComponents: 'Seluruh pos a–i & l · g.3 (Daya & jasa) · Plafon Pasal 38 & rambu Pasal 60',
    color: '#9A3412',
  },
];

export const SLIDES_META: SlideMeta[] = [
  {
    id: 'cover',
    number: 1,
    section: 'Pembuka',
    shortTitle: 'Sampul Utama',
    title: 'WORKSHOP PENYUSUNAN ARKAS 2027',
    subtitle: 'Rincian Komponen Dana BOS Reguler, Pemetaan 8 SNP & Larangan Penggunaan Dana BOSP Jenjang SD',
    theme: 'dark',
    visualGuide: {
      tujuan: 'Membangun wibawa, fokus, dan kesan profesional sejak detik pertama peserta memasuki ruang workshop.',
      tataLetak: 'Komposisi editorial asimetris 65% tipografi utama di kiri dan 35% diagram arsitektur geometris anggaran di kanan.',
      arahanVisual: 'Latar Deep Lapis (#102A43) dengan aksen garis emas tembaga tipis (#D97706) dan teks putih krem (#FBF9F5). Hindari foto stok klise.',
      elemenKunci: 'Judul serif besar, rujukan Permendikdasmen No. 8 Tahun 2025, PP 57/2021 jo. PP 4/2022 (8 SNP), dan garis pemisah identitas penyusun.',
      catatanFasilitator: 'Awali dengan salam hangat dan pertanyaan pemantik singkat (Mindful): "Satu hal apa yang paling menantang saat menyusun ARKAS tahun lalu?"',
      sumberDokumen: 'Permendikdasmen No. 8/2025 · PP 57/2021 jo. PP 4/2022',
    },
  },
  {
    id: 'agenda',
    number: 2,
    section: 'Pembuka',
    shortTitle: 'Agenda & Alur Workshop',
    title: 'Peta Alur Workshop Berbasis Pembelajaran Mendalam',
    subtitle: 'Empat sesi terstruktur untuk memastikan RKAS 2027 selaras dengan 8 SNP, akurat, akuntabel, dan berdampak pada murid.',
    theme: 'light',
    visualGuide: {
      tujuan: 'Menyampaikan ekspektasi hasil dan alur waktu workshop secara ringkas dan menggembirakan.',
      tataLetak: 'Peta perjalanan horizontal 4 tahap dengan garis penghubung tipis dan 3 pilar Pembelajaran Mendalam di bagian bawah.',
      arahanVisual: 'Gunakan penomoran editorial 01–04 dengan tipografi serif, warna latar kertas arsip (#FBF9F5), dan hierarki spasi yang lega.',
      elemenKunci: 'Timeline 4 sesi (Regulasi, Struktur & 8 SNP, Bedah Komponen & Pasal 60, Simulasi & Checklist ARKAS 2027).',
      catatanFasilitator: 'Tekankan bahwa workshop ini bukan sekadar "mendengarkan aturan", melainkan praktik langsung (Meaningful & Joyful) memetakan anggaran ke 8 SNP.',
      sumberDokumen: 'Rancangan Fasilitasi Workshop ARKAS 2027',
    },
  },
  {
    id: 'payung-hukum',
    number: 3,
    section: 'Landasan',
    shortTitle: 'Payung Hukum & Tim BOS',
    title: 'Landasan Hukum, 5 Prinsip BOSP & Tim BOS Sekolah',
    subtitle: 'Permendikdasmen 8/2025 berpijak pada UU Sisdiknas 20/2003 dan selaras dengan 8 SNP (PP 57/2021 jo. PP 4/2022).',
    theme: 'light',
    visualGuide: {
      tujuan: 'Menyelaraskan pemahaman seluruh pemangku kepentingan sekolah tentang hierarki regulasi (UU, PP 8 SNP, Permendikdasmen) dan struktur Tim BOS SD.',
      tataLetak: 'Split 2 kolom seimbang: kiri berisi hierarki regulasi & 5 prinsip (Pasal 2); kanan berisi bagan organisasi Tim BOS SD (Pasal 59).',
      arahanVisual: 'Gunakan diagram node sederhana untuk susunan Tim BOS Sekolah (Penanggung Jawab, Bendahara, Guru, Komite, Orang Tua/Wali).',
      elemenKunci: 'Kaitan UU Sisdiknas 20/2003 → PP 57/2021 jo. PP 4/2022 (8 SNP) → Permendikdasmen 8/2025, serta syarat unsur orang tua non-Komite.',
      catatanFasilitator: 'Ajak Kepala Sekolah & Bendahara mengecek kembali SK Tim BOS Sekolah: apakah unsur orang tua di luar Komite sudah tercantum?',
      sumberDokumen: 'Pasal 2 (hal. 6), Pasal 59 (hal. 23), Pasal 68 (hal. 27), PP 57/2021 jo. PP 4/2022',
    },
  },
  {
    id: 'arah-kebijakan',
    number: 4,
    section: 'Landasan',
    shortTitle: 'Profil Lulusan & Deep Learning',
    title: 'Menghubungkan ARKAS SD dengan Pembelajaran Mendalam',
    subtitle: 'Juknis 2025 secara eksplisit membiayai Pembelajaran Mendalam, 7 Kebiasaan Anak Indonesia Hebat, serta Koding & KA.',
    theme: 'light',
    visualGuide: {
      tujuan: 'Menjembatani bahasa regulasi keuangan dengan tujuan pendidikan sejati: karakter dan HOTS murid SD.',
      tataLetak: 'Bagian atas menampilkan 3 program prioritas Kementerian; bagian bawah grid 8 Dimensi Profil Lulusan.',
      arahanVisual: 'Gunakan kisi 4×2 yang bersih dengan garis rambut (hairline) tanpa kartu berlebih agar 8 dimensi mudah dipindai dari kursi belakang.',
      elemenKunci: 'Sorotan istilah resmi dalam Lampiran I (hal. 33–35): buku panduan pendidik pembelajaran mendalam, penguatan karakter, literasi-numerasi, koding & KA.',
      catatanFasilitator: 'Tanyakan: "Dari 8 Dimensi Profil Lulusan ini, dimensi mana yang tahun lalu belum tergambar nyata di mata anggaran sekolah Bapak/Ibu?"',
      sumberDokumen: 'Lampiran I Bagian A.2 huruf b, c, f (hal. 33–35) & Kerangka Pembelajaran Mendalam',
    },
  },
  {
    id: 'struktur-anggaran',
    number: 5,
    section: 'Struktur Anggaran',
    shortTitle: 'Struktur & Plafon BOS SD',
    title: 'Struktur & Batas Proporsi Anggaran BOS Reguler SD',
    subtitle: 'Tiga komponen memiliki pagar persentase resmi dalam Pasal 38; sisanya fleksibel sesuai kebutuhan riil dan Rapor Pendidikan.',
    theme: 'light',
    visualGuide: {
      tujuan: 'Menjadi acuan visual utama (cheat sheet) proporsi pagu Dana BOS Reguler SD sebelum masuk ke pemetaan 8 SNP dan rincian kegiatan.',
      tataLetak: 'Infografis donut 2 mode (SD Negeri vs SD Swasta) di kiri, tabel rangkuman syarat di kanan.',
      arahanVisual: 'Kontras warna tegas namun elegan: Emas/Bronze (≥10% Perpustakaan), Deep Lapis (≤20% Sarpras), Crimson (≤20%/40% Honor), Hijau Hutan (Sisa Fleksibel).',
      elemenKunci: 'Bandingkan langsung SD Negeri (Honor maks 20%) vs SD Swasta/Masyarakat (Honor maks 40%) dan catatan redaksional Pasal 38 ayat (4).',
      catatanFasilitator: 'Tekankan kalimat kunci: "Minimal 10% untuk buku itu WAJIB; sedangkan 20% Sarpras dan 20%/40% Honor adalah BATAS ATAS, bukan kewajiban dihabiskan!"',
      sumberDokumen: 'Pasal 38–39 (hal. 15–16) & Lampiran I Bagian A.2 (hal. 33–37)',
    },
  },
  {
    id: 'pemetaan-snp',
    number: 6,
    section: 'Struktur Anggaran',
    shortTitle: '8 SNP & Komponen BOSP',
    title: '8 Standar Nasional Pendidikan (SNP) pada Dana BOSP',
    subtitle: 'Kriteria minimal sistem pendidikan NKRI (PP 57/2021 jo. PP 4/2022 · UU Sisdiknas 20/2003) sebagai pengikat komponen ARKAS SD.',
    theme: 'light',
    visualGuide: {
      tujuan: 'Memberi peserta peta jembatan resmi antara 8 SNP (bahasa Rapor Pendidikan & ARKAS) dengan 10 komponen belanja BOS Reguler SD.',
      tataLetak: 'Pita dasar hukum SNP di bagian atas, diikuti matriks 4×2 yang bersih untuk kedelapan standar lengkap dengan definisi ringkas dan kode komponen BOSP.',
      arahanVisual: 'Gunakan nomor indeks 01–08 berkode warna yang konsisten dengan komponen di simulator anggaran agar memori visual peserta terhubung kuat.',
      elemenKunci: 'Rujukan eksplisit UU Sisdiknas No. 20 Tahun 2003, PP No. 57 Tahun 2021, dan perubahan PP No. 4 Tahun 2022.',
      catatanFasilitator: 'Ajak peserta membuka kode kegiatan di ARKAS: setiap pilihan kegiatan selalu dimulai dari kode SNP. Jelaskan mengapa Standar Pembiayaan memayungi seluruh komponen.',
      sumberDokumen: 'PP 57/2021 jo. PP 4/2022 · UU 20/2003 · Lampiran I Permendikdasmen 8/2025',
    },
  },
  {
    id: 'komponen-a',
    number: 7,
    section: 'Komponen BOS SD',
    shortTitle: 'a. PPDB',
    title: 'Komponen a: Penerimaan Peserta Didik Baru (PPDB)',
    subtitle: 'SNP terkait: Standar Pengelolaan & Standar Pembiayaan — seluruh rangkaian dari persiapan hingga pasca penerimaan.',
    theme: 'light',
    visualGuide: {
      tujuan: 'Memetakan 5 pos sah PPDB tingkat SD dan kaitannya dengan Standar Pengelolaan agar tidak melanggar larangan sewa aplikasi daring.',
      tataLetak: 'Diagram alur proses 3 fase (Pra-PPDB → Pelaksanaan → Pasca-PPDB) di atas, diikuti rincian 5 poin resmi Pasal/Lampiran.',
      arahanVisual: 'Gunakan pita panah halus (line flow) untuk kronologi waktu anggaran PPDB beserta penanda teks SNP.',
      elemenKunci: 'Kaitan Standar Pengelolaan (PP 57/2021 jo. PP 4/2022) & catatan silang Pasal 60 huruf (e) tentang larangan menyewa aplikasi PPDB daring.',
      catatanFasilitator: 'Klarifikasi perbedaan antara biaya layanan resmi/publikasi PPDB dengan larangan menyewa aplikasi pihak ketiga.',
      sumberDokumen: 'Lampiran I A.2 huruf a (hal. 33) · SNP: Pengelolaan · Pasal 60 huruf e',
    },
  },
  {
    id: 'komponen-b',
    number: 8,
    section: 'Komponen BOS SD',
    shortTitle: 'b. Perpustakaan (≥10%)',
    title: 'Komponen b: Pengembangan Perpustakaan (Wajib Min. 10%)',
    subtitle: 'SNP terkait: Standar Isi, SKL & Standar Pembiayaan — buku teks utama, nonteks pengayaan/referensi, dan buku pendamping resmi.',
    theme: 'light',
    visualGuide: {
      tujuan: 'Memastikan sekolah memenuhi rasio buku 1:1 dan standar verifikasi buku Kemendikdasmen sekaligus memperkuat Standar Isi & SKL.',
      tataLetak: '3 kolom sejajar: Buku Teks Utama (wajib rasio 1:1), Buku Nonteks (Pengayaan, Ensiklopedia, Referensi), dan Buku Pendamping + Pita Wajib ≥10%.',
      arahanVisual: 'Sertakan ilustrasi SVG rasio buku 1 murid : 1 buku serta kotak pengingat URL resmi https://buku.kemdikbud.go.id/.',
      elemenKunci: '7 topik buku pengayaan/ensiklopedia, 5 jenis buku referensi (termasuk Buku Panduan Pendidik Pembelajaran Mendalam).',
      catatanFasilitator: 'Ingatkan peserta bahwa setiap buku wajib tercantum di buku.kemdikbud.go.id dan mendukung cakupan materi Standar Isi serta karakter SKL.',
      sumberDokumen: 'Lampiran I A.2 huruf b (hal. 33–34) · SNP: Isi & SKL · Pasal 38 ayat (2)',
    },
  },
  {
    id: 'komponen-c',
    number: 9,
    section: 'Komponen BOS SD',
    shortTitle: 'c. Pembelajaran & Ekskul',
    title: 'Komponen c: Pembelajaran & Ekstrakurikuler',
    subtitle: 'SNP terkait: Standar Proses, Standar Isi & SKL — jantung peningkatan mutu kelas, literasi-numerasi, karakter, dan bakat murid.',
    theme: 'light',
    visualGuide: {
      tujuan: 'Menjabarkan seluruh 9 item pembelajaran dan 3 kategori ekstrakurikuler yang menggerakkan Standar Proses dan SKL di SD.',
      tataLetak: 'Dua kolom asimetris (60% Kegiatan Pembelajaran · 40% Kegiatan Ekstrakurikuler & Lomba Dalam Negeri).',
      arahanVisual: 'Pisahkan sub-klaster menggunakan garis rambut dan tipografi rapi tanpa tumpukan kotak warna-warni.',
      elemenKunci: 'Pramuka, Hizbul Wathan, olahraga, seni, keagamaan/kerohanian, sains, pencegahan kekerasan, dan kebhinekaan.',
      catatanFasilitator: 'Ajak guru berdiskusi: "Kegiatan proyek atau lomba dalam negeri apa yang paling bermakna bagi murid kita semester depan?"',
      sumberDokumen: 'Lampiran I A.2 huruf c (hal. 34) · SNP: Proses, Isi & SKL',
    },
  },
  {
    id: 'komponen-de',
    number: 10,
    section: 'Komponen BOS SD',
    shortTitle: 'd & e. Asesmen & Administrasi',
    title: 'Komponen d & e: Asesmen Pembelajaran & Administrasi',
    subtitle: 'SNP terkait: Standar Penilaian Pendidikan (d) & Standar Pengelolaan (e) dalam tata kelola mutu sekolah dasar.',
    theme: 'light',
    visualGuide: {
      tujuan: 'Menyajikan dua komponen secara berpasangan sehingga peserta melihat langsung perbedaan Standar Penilaian dan Standar Pengelolaan.',
      tataLetak: '2 kolom setara dipisahkan garis vertikal tipis: Kiri Komponen d (5 butir Asesmen), Kanan Komponen e (4 butir Administrasi).',
      arahanVisual: 'Gunakan header huruf besar ("d" dan "e") dalam serif disertai teks label SNP yang tegas.',
      elemenKunci: 'Pencetakan ijazah & pengesahan fotokopi ijazah, refleksi pembelajaran, serta dukungan Asesmen Nasional dan tes kemampuan akademik.',
      catatanFasilitator: 'Tekankan agar biaya penggandaan ATK rutin dicatat proporsional dan tidak disamarkan untuk kebutuhan pribadi.',
      sumberDokumen: 'Lampiran I A.2 huruf d & e (hal. 35) · SNP: Penilaian & Pengelolaan',
    },
  },
  {
    id: 'komponen-f',
    number: 11,
    section: 'Komponen BOS SD',
    shortTitle: 'f. Pengembangan Profesi GTK',
    title: 'Komponen f: Pengembangan Profesi Pendidik & Tendik',
    subtitle: 'SNP terkait: Standar Pendidik & Tenaga Kependidikan (PTK) — Pembelajaran Mendalam, STEAM, 7 Kebiasaan, Koding & KA.',
    theme: 'light',
    visualGuide: {
      tujuan: 'Mendorong sekolah mengalokasikan anggaran bermakna untuk pemenuhan Standar PTK melalui komunitas belajar dan pelatihan resmi.',
      tataLetak: 'Susunan 2×4 kisi bernomor bersih (f.1–f.8) dengan pita fokus tematik Kementerian di bagian atas.',
      arahanVisual: 'Sorot butir f.2 (Pembelajaran Mendalam), f.3 (Koding & KA), dan f.6 (Pengadaan Barang/Jasa) dengan tipografi tegas.',
      elemenKunci: 'Perhatikan rambu silang Pasal 60 huruf (l): dilarang membiayai pelatihan BOS yang diselenggarakan pihak lain selain Dinas/Kementerian.',
      catatanFasilitator: 'Tanyakan: "Berapa kali komunitas belajar sekolah dijadwalkan aktif tahun 2027 dan pelatihan apa yang paling dibutuhkan guru?"',
      sumberDokumen: 'Lampiran I A.2 huruf f (hal. 35) · SNP: PTK · Pasal 60 huruf l',
    },
  },
  {
    id: 'komponen-g',
    number: 12,
    section: 'Komponen BOS SD',
    shortTitle: 'g. Langganan Daya & Jasa',
    title: 'Komponen g: Pembiayaan Langganan Daya dan Jasa',
    subtitle: 'SNP terkait: Standar Pembiayaan, Standar Sarpras (g.1) & Standar Proses PJJ (g.2) guna menjamin keberlanjutan layanan.',
    theme: 'light',
    visualGuide: {
      tujuan: 'Memetakan 3 kategori langganan utilitas sekolah secara jelas termasuk kondisi khusus sekolah tanpa listrik stabil.',
      tataLetak: '3 kolom visual editorial dengan ikon garis sederhana SVG (Energi Alternatif, Konektivitas PJJ, Utilitas Rutin).',
      arahanVisual: 'Gunakan latar hangat pembeda halus pada tiap zona agar perbedaan syarat "belum ada listrik/tidak stabil" langsung terbaca.',
      elemenKunci: 'Panel surya/genset (termasuk perawatan), pulsa/paket data & layanan daring PJJ, serta pasang baru/tambah daya/rutin.',
      catatanFasilitator: 'Pastikan tagihan rutin listrik, air, telepon, dan internet menggunakan bukti resmi atas nama satuan pendidikan.',
      sumberDokumen: 'Lampiran I A.2 huruf g (hal. 35–36) · SNP: Pembiayaan, Sarpras & Proses',
    },
  },
  {
    id: 'komponen-h',
    number: 13,
    section: 'Komponen BOS SD',
    shortTitle: 'h. Pemeliharaan Sarpras (≤20%)',
    title: 'Komponen h: Pemeliharaan Sarana & Prasarana (Maks. 20%)',
    subtitle: 'SNP terkait: Standar Sarpras & Standar Pembiayaan — khusus kerusakan RINGAN non-struktural, sanitasi, meubelair, & ABK.',
    theme: 'light',
    visualGuide: {
      tujuan: 'Memvisualisasikan secara konkret bagian gedung sekolah mana saja yang BOLEH diperbaiki BOS untuk menjaga Standar Sarpras.',
      tataLetak: 'Kiri: Ilustrasi skematik SVG potongan gedung SD; Kanan: Daftar lengkap 10 cakupan resmi.',
      arahanVisual: 'Gunakan garis label arsitektural (blueprint style) pada diagram sekolah agar peserta mudah mengingat 6 elemen non-struktural.',
      elemenKunci: 'Batas maksimal 20% alokasi + penegasan aksesibilitas bagi Peserta Didik berkebutuhan khusus dan larangan kerusakan sedang/berat (Pasal 60 huruf i).',
      catatanFasilitator: 'Uji cepat (Joyful): sebutkan 3 kasus perbaikan (cat ruang kelas, ganti plafon bocor, tambah 1 ruang kelas baru) dan minta peserta menjawab BOLEH atau DILARANG.',
      sumberDokumen: 'Lampiran I A.2 huruf h (hal. 36) · SNP: Sarpras · Pasal 38(3) & 60(i–j)',
    },
  },
  {
    id: 'komponen-i',
    number: 14,
    section: 'Komponen BOS SD',
    shortTitle: 'i. Alat Multimedia TIK',
    title: 'Komponen i: Penyediaan Alat Multimedia Pembelajaran',
    subtitle: 'SNP terkait: Standar Sarpras & Standar Proses — perangkat keras & lunak TIK untuk kelas interaktif SD.',
    theme: 'light',
    visualGuide: {
      tujuan: 'Menyajikan 6 kelompok perangkat TIK resmi guna mendukung pemenuhan Standar Sarpras & Proses berbasis teknologi.',
      tataLetak: 'Grid visual 3×2 rapi dengan penomoran i.1–i.6 dan ikon perangkat TIK bergaya garis monoline seragam.',
      arahanVisual: 'Jaga konsistensi ukuran ikon dan spasi; tambahkan pembeda pos (i) pengadaan baru vs (h.6) pemeliharaan.',
      elemenKunci: 'PC/All-in-One, Printer/Scanner, Laptop, LCD Proyektor, Perangkat Praktik Pembelajaran 3 Dimensi, Alat Multimedia lainnya.',
      catatanFasilitator: 'Ingatkan perbedaan komponen (i) "pembelian perangkat baru untuk pembelajaran" vs komponen (h.6) "pemeliharaan/perbaikan perangkat".',
      sumberDokumen: 'Lampiran I A.2 huruf i (hal. 36–37) · SNP: Sarpras & Proses',
    },
  },
  {
    id: 'pengecualian-jk',
    number: 15,
    section: 'Komponen BOS SD',
    shortTitle: 'j & k. Pengecualian SD',
    title: 'Komponen j & k: Khusus SMK/SMALB — Tidak Berlaku untuk SD',
    subtitle: 'Cermati batas jenjang pada halaman 37–38 Juknis agar tidak salah memetakan kode kegiatan dalam ARKAS Sekolah Dasar.',
    theme: 'light',
    visualGuide: {
      tujuan: 'Mencegah kesalahan fatal input ARKAS saat guru/bendahara membaca daftar komponen BOS Reguler secara utuh tanpa filter jenjang.',
      tataLetak: 'Tabel perbandingan tegas 2 kolom: Berlaku untuk SD (a–i + l) vs Dikecualikan untuk SD / Khusus SMK & SMALB (j & k).',
      arahanVisual: 'Tandai kolom j & k dengan aksen terakota redup + ikon tanda larang & label teks eksplisit "KHUSUS SMK & SMALB".',
      elemenKunci: 'Ringkas isi (j) Uji Kompetensi, Sertifikasi, PKL, Magang, Teaching Factory, LSP-P1 & (k) BKK, Tracer Study.',
      catatanFasilitator: 'Ini alasan pentingnya membaca Juknis secara berkesadaran (Mindful): tidak semua huruf dalam daftar BOS Reguler terbuka untuk jenjang SD.',
      sumberDokumen: 'Lampiran I A.2 huruf j (hal. 37) dan huruf k (hal. 38)',
    },
  },
  {
    id: 'pasal-60-a',
    number: 16,
    section: 'Larangan Pasal 60',
    shortTitle: 'Pasal 60: Larangan a–h',
    title: 'Larangan Penggunaan Dana BOSP — Bagian 1 (a–h)',
    subtitle: 'Pasal 60 ayat (1) huruf a–h (Halaman 23): Risiko pengelolaan kas, aplikasi berbayar, prioritas, iuran, dan belanja pribadi.',
    theme: 'alert',
    visualGuide: {
      tujuan: 'Menanamkan kesadaran kepatuhan tinggi terkait zona merah Standar Pembiayaan & pengelolaan Dana BOSP di tingkat SD.',
      tataLetak: '4 klaster tematik (2×2): Kas & Rekening (a–c), Aplikasi & Software (d–e), Prioritas & Iuran (f–g), Belanja Pribadi (h).',
      arahanVisual: 'Latar kertas pucat dengan aksen Crimson (#9A3412) + label teks tegas pada tiap item (jangan hanya mengandalkan warna).',
      elemenKunci: 'Soroti titik rawan SD: larangan membeli software pelaporan BOS (d), larangan sewa aplikasi pendataan/PPDB daring (e), dan iuran (g).',
      catatanFasilitator: 'Tanyakan kasus nyata: "Mengapa sekolah dilarang mentransfer sementara dana BOS ke rekening bendahara untuk memudahkan belanja?" Hubungkan ke huruf (a).',
      sumberDokumen: 'Pasal 60 ayat (1) huruf a–h (hal. 23)',
    },
  },
  {
    id: 'pasal-60-b',
    number: 17,
    section: 'Larangan Pasal 60',
    shortTitle: 'Pasal 60: Larangan i–o & Sanksi',
    title: 'Larangan Penggunaan Dana BOSP — Bagian 2 (i–o) & Sanksi',
    subtitle: 'Pasal 60 ayat (1) huruf i–o & ayat (2) (Halaman 23–24): Konstruksi berat, investasi, pelatihan non-resmi, konflik kepentingan.',
    theme: 'alert',
    visualGuide: {
      tujuan: 'Menutup materi larangan dengan pemahaman utuh mengenai batas kewenangan fisik, duplikasi anggaran, dan konsekuensi sanksi hukum.',
      tataLetak: 'Kiri 68%: Daftar terstruktur huruf i–o; Kanan 32%: Kotak penegasan Pasal 60 ayat (2) tentang Sanksi.',
      arahanVisual: 'Tipografi kontras tinggi, jarak baris lega, dan garis bingkai tunggal pada blok Pasal 60 ayat (2) sebagai titik jangkar visual.',
      elemenKunci: 'Kerusakan sedang/berat (i), gedung/ruang baru (j), pelatihan BOS non-Dinas/Kementerian (l), duplikasi dana (m), distributor/pengecer (o).',
      catatanFasilitator: 'Ajak peserta membaca bersama bunyi huruf (l) dan (o) — dua titik rawan yang sering tidak disadari di lapangan.',
      sumberDokumen: 'Pasal 60 ayat (1) huruf i–o & ayat (2) (hal. 23–24)',
    },
  },
  {
    id: 'simulasi-anggaran',
    number: 18,
    section: 'Praktik & Penutup',
    shortTitle: 'Simulasi Anggaran ARKAS',
    title: 'Simulasi Interaktif Struktur Anggaran ARKAS SD 2027',
    subtitle: 'Uji proporsi anggaran sekolah terhadap batas Pasal 38 (Buku ≥10%, Sarpras ≤20%, Honor ≤20%/40%) beserta pemetaan 8 SNP.',
    theme: 'light',
    visualGuide: {
      tujuan: 'Memberikan pengalaman praktik langsung (Meaningful & Joyful) menghitung dan memvalidasi pagu BOS Reguler SD berbasis 8 SNP.',
      tataLetak: 'Dashboard interaktif 2 panel: Kiri kontrol input siswa/satuan biaya & slider komponen berlabel SNP; Kanan grafik donut & validasi real-time.',
      arahanVisual: 'Angka wajib menggunakan tabular-nums (`IBM Plex Mono`) agar kolom rupiah rata kanan secara presisi. Label kepatuhan menyertakan teks + ikon.',
      elemenKunci: 'Toggle SD Negeri / Swasta, label SNP tiap pos belanja, preset cepat sekolah, peringatan otomatis jika melanggar pagu.',
      catatanFasilitator: 'Minta setiap tim sekolah memasukkan jumlah siswa Dapodik per 31 Agustus (Pasal 22 ayat 3) lalu uji komposisi anggaran idealnya bersama-sama.',
      sumberDokumen: 'Pasal 22 (hal. 11), Pasal 38–39 (hal. 15–16), PP 57/2021 jo. PP 4/2022',
    },
  },
  {
    id: 'checklist-penutup',
    number: 19,
    section: 'Praktik & Penutup',
    shortTitle: 'Checklist & Penutup',
    title: 'Checklist Pra-Pengesahan ARKAS 2027 & Siklus Pelaporan',
    subtitle: 'Pastikan setiap dokumen RKAS selaras dengan 8 SNP dan lolos verifikasi internal sebelum disahkan dalam aplikasi ARKAS.',
    theme: 'dark',
    visualGuide: {
      tujuan: 'Menutup workshop dengan alat kerja konkret yang dapat langsung dibawa pulang serta penegasan tenggat pelaporan.',
      tataLetak: 'Kiri: Daftar periksa interaktif (tersimpan otomatis di peramban); Kanan: Ringkasan siklus Lampiran II & tanggal batas pelaporan Pasal 50 & 53.',
      arahanVisual: 'Kembali ke tema Deep Lapis untuk mengikat kesatuan visual dengan Slide 1 (Cover) dan menutup dengan tanda identitas resmi.',
      elemenKunci: 'Verifikasi keselarasan 8 SNP, tenggat 31 Juli (Tahap I), 31 Januari (Tahap II/Tahunan), konsekuensi pengurangan 2%–4% (Pasal 53).',
      catatanFasilitator: 'Ajak peserta mengisi 3 refleksi singkat: Apa yang sudah tepat? Apa yang perlu direvisi dari RKAS tahun lalu? Apa aksi minggu ini?',
      sumberDokumen: 'Pasal 50–54 (hal. 20–21), Lampiran II (hal. 43–44), PP 57/2021 jo. PP 4/2022',
    },
  },
];

export interface BudgetComponentInfo {
  code: string;
  label: string;
  shortLabel: string;
  snp: string;
  rule: string;
  defaultPctNegeri: number;
  defaultPctSwasta: number;
  color: string;
  minPct?: number;
  maxPct?: number;
  swastaMaxPct?: number;
}

export const BUDGET_COMPONENTS_SD: BudgetComponentInfo[] = [
  {
    code: 'a',
    label: 'Penerimaan Peserta Didik Baru',
    shortLabel: 'PPDB',
    snp: 'SNP Pengelolaan',
    rule: 'Fleksibel',
    defaultPctNegeri: 3,
    defaultPctSwasta: 3,
    color: '#475569',
  },
  {
    code: 'b',
    label: 'Pengembangan Perpustakaan (Buku)',
    shortLabel: 'Perpustakaan',
    snp: 'SNP Isi & SKL',
    rule: 'Wajib min. 10%',
    defaultPctNegeri: 15,
    defaultPctSwasta: 12,
    color: '#92400E',
    minPct: 10,
  },
  {
    code: 'c',
    label: 'Kegiatan Pembelajaran & Ekstrakurikuler',
    shortLabel: 'Pembelajaran & Ekskul',
    snp: 'SNP Proses & SKL',
    rule: 'Fleksibel',
    defaultPctNegeri: 20,
    defaultPctSwasta: 15,
    color: '#14532D',
  },
  {
    code: 'd',
    label: 'Asesmen & Evaluasi Pembelajaran',
    shortLabel: 'Asesmen',
    snp: 'SNP Penilaian',
    rule: 'Fleksibel',
    defaultPctNegeri: 7,
    defaultPctSwasta: 5,
    color: '#0F766E',
  },
  {
    code: 'e',
    label: 'Administrasi Kegiatan Sekolah',
    shortLabel: 'Administrasi',
    snp: 'SNP Pengelolaan',
    rule: 'Fleksibel',
    defaultPctNegeri: 8,
    defaultPctSwasta: 6,
    color: '#64748B',
  },
  {
    code: 'f',
    label: 'Pengembangan Profesi GTK',
    shortLabel: 'Profesi GTK',
    snp: 'SNP PTK',
    rule: 'Fleksibel',
    defaultPctNegeri: 6,
    defaultPctSwasta: 5,
    color: '#3730A3',
  },
  {
    code: 'g',
    label: 'Langganan Daya & Jasa',
    shortLabel: 'Daya & Jasa',
    snp: 'SNP Pembiayaan',
    rule: 'Fleksibel',
    defaultPctNegeri: 8,
    defaultPctSwasta: 6,
    color: '#0369A1',
  },
  {
    code: 'h',
    label: 'Pemeliharaan Sarana & Prasarana',
    shortLabel: 'Sarpras (Ringan)',
    snp: 'SNP Sarpras',
    rule: 'Maks. 20%',
    defaultPctNegeri: 12,
    defaultPctSwasta: 10,
    color: '#102A43',
    maxPct: 20,
  },
  {
    code: 'i',
    label: 'Alat Multimedia Pembelajaran (TIK)',
    shortLabel: 'Multimedia TIK',
    snp: 'SNP Sarpras & Proses',
    rule: 'Fleksibel',
    defaultPctNegeri: 6,
    defaultPctSwasta: 5,
    color: '#6D28D9',
  },
  {
    code: 'l',
    label: 'Pembayaran Honor (Non-ASN)',
    shortLabel: 'Honor Guru/Tendik',
    snp: 'SNP PTK & Pembiayaan',
    rule: 'Negeri maks. 20% · Swasta maks. 40%',
    defaultPctNegeri: 15,
    defaultPctSwasta: 33,
    color: '#9A3412',
    maxPct: 20,
    swastaMaxPct: 40,
  },
];

export const PASAL_60_ITEMS = [
  {
    letter: 'a',
    cluster: 'Keuangan & Rekening',
    short: 'Transfer ke rekening pribadi',
    text: 'Melakukan transfer Dana BOSP ke rekening pribadi atau lainnya untuk kepentingan selain penggunaan dana.',
  },
  {
    letter: 'b',
    cluster: 'Keuangan & Rekening',
    short: 'Membungakan dana untuk pribadi',
    text: 'Membungakan Dana BOSP untuk kepentingan pribadi.',
  },
  {
    letter: 'c',
    cluster: 'Keuangan & Rekening',
    short: 'Meminjamkan ke pihak lain',
    text: 'Meminjamkan Dana BOSP kepada pihak lain.',
  },
  {
    letter: 'd',
    cluster: 'Aplikasi & Perangkat Lunak',
    short: 'Beli software pelaporan BOS',
    text: 'Membeli perangkat lunak untuk pelaporan keuangan Dana BOSP atau perangkat lunak lainnya yang sejenis.',
  },
  {
    letter: 'e',
    cluster: 'Aplikasi & Perangkat Lunak',
    short: 'Sewa aplikasi pendataan / PPDB',
    text: 'Menyewa aplikasi pendataan atau aplikasi penerimaan Peserta Didik baru dalam jaringan.',
  },
  {
    letter: 'f',
    cluster: 'Prioritas & Mekanisme Iuran',
    short: 'Kegiatan non-prioritas sekolah',
    text: 'Membiayai kegiatan yang tidak menjadi prioritas Satuan Pendidikan.',
  },
  {
    letter: 'g',
    cluster: 'Prioritas & Mekanisme Iuran',
    short: 'Kegiatan dengan mekanisme iuran',
    text: 'Membiayai kegiatan dengan mekanisme iuran.',
  },
  {
    letter: 'h',
    cluster: 'Kebutuhan Pribadi',
    short: 'Kebutuhan pribadi GTK/murid',
    text: 'Membiayai kebutuhan pribadi pendidik, tenaga kependidikan, dan/atau peserta didik.',
  },
  {
    letter: 'i',
    cluster: 'Fisik & Konstruksi',
    short: 'Kerusakan sedang & berat',
    text: 'Memelihara prasarana Satuan Pendidikan dengan kategori kerusakan sedang dan berat.',
  },
  {
    letter: 'j',
    cluster: 'Fisik & Konstruksi',
    short: 'Bangun gedung / ruangan baru',
    text: 'Membangun gedung atau ruangan baru.',
  },
  {
    letter: 'k',
    cluster: 'Investasi & Pelatihan',
    short: 'Membeli instrumen investasi',
    text: 'Membeli instrumen investasi.',
  },
  {
    letter: 'l',
    cluster: 'Investasi & Pelatihan',
    short: 'Pelatihan BOS non-Dinas/Kemendikdasmen',
    text: 'Membiayai kegiatan untuk mengikuti pelatihan, sosialisasi, dan pendampingan terkait program Dana BOSP yang diselenggarakan oleh pihak lain selain Dinas dan/atau Kementerian.',
  },
  {
    letter: 'm',
    cluster: 'Duplikasi & Konflik Kepentingan',
    short: 'Duplikasi sumber dana penuh',
    text: 'Membiayai kegiatan yang telah dibiayai secara penuh oleh Pemerintah Pusat, Pemerintah Daerah, atau sumber lain yang sah.',
  },
  {
    letter: 'n',
    cluster: 'Duplikasi & Konflik Kepentingan',
    short: 'Kepentingan pribadi / kelompok',
    text: 'Menggunakan Dana BOSP untuk kepentingan pribadi atau kelompok tertentu.',
  },
  {
    letter: 'o',
    cluster: 'Duplikasi & Konflik Kepentingan',
    short: 'Menjadi distributor / pengecer',
    text: 'Menjadi distributor atau pengecer bahan pembelajaran, buku, alat permainan edukatif, dan/atau peralatan lainnya kepada Satuan Pendidikan dan/atau Peserta Didik.',
  },
];

export const DEFAULT_CHECKLIST = [
  { id: 'dapodik', label: 'Data siswa ber-NISN & sarpras di Dapodik telah mutakhir (cut-off 31 Agustus)', checked: false },
  { id: 'snp-align', label: 'Setiap kode kegiatan RKAS telah dipetakan selaras ke 8 SNP (PP 57/2021 jo. PP 4/2022)', checked: false },
  { id: 'tim-bos', label: 'SK Tim BOS SD mencakup unsur Guru, Komite, & Orang Tua non-Komite (Pasal 59)', checked: false },
  { id: 'buku-10', label: 'Komponen Pengembangan Perpustakaan (buku) minimal 10% dari total pagu', checked: false },
  { id: 'sibuk', label: 'Seluruh buku teks/nonteks/pendamping terdaftar di buku.kemdikbud.go.id', checked: false },
  { id: 'sarpras-20', label: 'Pemeliharaan Sarpras ≤ 20% dan hanya untuk kerusakan ringan non-struktural', checked: false },
  { id: 'honor-cap', label: 'Pembayaran honor sesuai batas (Negeri ≤ 20% / Swasta ≤ 40%) & syarat Pasal 39', checked: false },
  { id: 'no-smk', label: 'Tidak ada kode kegiatan huruf j & k (khusus SMK/SMALB) pada ARKAS SD', checked: false },
  { id: 'pasal-60', label: 'Seluruh rincian belanja bebas dari 15 larangan Pasal 60 ayat (1) huruf a–o', checked: false },
  { id: 'rapat', label: 'RKAS disusun bersama warga satuan pendidikan & Komite Sekolah (Lampiran II)', checked: false },
];
