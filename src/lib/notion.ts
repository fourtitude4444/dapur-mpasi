import { Client } from '@notionhq/client';

// =========================================================================
// INTERFACES & TIPE DATA BLOG DAPUR MPASI
// =========================================================================
export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  status: 'Published' | 'Draft';
  date: string;
  tags: string[];
  excerpt: string;
  coverImage: string;
  author: string;
  readingTime: string;
  contentBlocks?: any[];
}

export interface NotionRichText {
  plain_text: string;
  href: string | null;
  annotations: {
    bold: boolean;
    italic: boolean;
    strikethrough: boolean;
    underline: boolean;
    code: boolean;
    color: string;
  };
}

import { loadEnv } from 'vite';

// Muat environment variables dari file .env secara otomatis
const env = loadEnv(process.env.NODE_ENV || 'development', process.cwd(), '');
const notionToken = env.NOTION_TOKEN || import.meta.env.NOTION_TOKEN || process.env.NOTION_TOKEN;
const databaseId = env.NOTION_DATABASE_ID || import.meta.env.NOTION_DATABASE_ID || process.env.NOTION_DATABASE_ID;

export const notion = new Client({
  auth: notionToken,
});

/**
 * Fungsi helper untuk membersihkan slug agar URL SEO Friendly:
 * Lowercase, tanpa karakter aneh, spasi menjadi tanda hubung '-'.
 */
export function slugify(text: string): string {
  if (!text) return '';
  return text
    .toString()
    .toLowerCase()
    .trim()
    .normalize('NFD') // Hapus aksen jika ada
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9 -]/g, '') // Hapus karakter non-alphanumeric
    .replace(/\s+/g, '-') // Ganti spasi dengan -
    .replace(/-+/g, '-'); // Hapus tanda strip berlebih
}

/**
 * Estimasi waktu membaca berdasarkan jumlah kata
 */
export function calculateReadingTime(text: string): string {
  const wordsPerMinute = 180;
  const wordCount = text.trim().split(/\s+/).length;
  const minutes = Math.ceil(wordCount / wordsPerMinute);
  return `${minutes || 2} menit baca`;
}

// =========================================================================
// MOCK DATA MPASI (FALLBACK BERKUALITAS TINGGI JIKA NOTION BELUM DIKONFIGURASI)
// Memastikan website langsung tampil memukau & 100% fungsional di awal!
// =========================================================================
export const MOCK_BLOG_POSTS: BlogPost[] = [
  {
    id: 'mpasi-1',
    slug: 'panduan-mpasi-6-bulan-pertama-menu-jadwal-tekstur',
    title: 'Panduan MPASI 6 Bulan Pertama: Menu Lengkap, Jadwal & Tekstur yang Benar',
    status: 'Published',
    date: '2026-10-10',
    tags: ['MPASI 6 Bulan', 'Tips MPASI', 'Nutrisi Bayi'],
    excerpt: 'Panduan super lengkap menyiapkan MPASI 6 bulan pertama bayi: aturan tekstur puree lembut, jadwal pemberian makan, dan menu 4 bintang bergizi seimbang.',
    coverImage: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1200&q=80',
    author: 'Tim Ahli Gizi Dapur MPASI',
    readingTime: '4 menit baca',
    contentBlocks: [
      {
        type: 'callout',
        icon: '👶',
        text: 'Pemberian MPASI (Makanan Pendamping ASI) dimulai tepat saat si kecil genap berusia 6 bulan (180 hari). Mulailah secara bertahap dengan penuh kasih sayang dan tanpa paksaan.',
      },
      {
        type: 'heading_2',
        text: 'Tanda Bayi Sudah Siap Memulai MPASI',
      },
      {
        type: 'paragraph',
        text: 'Sebelum menyuapkan sendok pertama ke mulut si kecil, pastikan Bunda dan Ayah mengamati kesiapan fisik dan psikologisnya:',
      },
      {
        type: 'bulleted_list_item',
        text: 'Leher sudah tegak dan mampu menahan kepala sendiri secara stabil saat didudukkan.',
      },
      {
        type: 'bulleted_list_item',
        text: 'Refleks menjulurkan lidah (extrusion reflex) sudah mulai berkurang atau hilang.',
      },
      {
        type: 'bulleted_list_item',
        text: 'Membuka mulut saat sendok didekatkan dan menunjukkan ketertarikan tinggi saat melihat orang dewasa makan.',
      },
      {
        type: 'heading_2',
        text: 'Tekstur MPASI Usia 6 Bulan: Puree Saring Halus',
      },
      {
        type: 'paragraph',
        text: 'Untuk bayi usia 6 bulan, tekstur makanan harus lembut (puree) dan disaring. Pastikan kekentalannya pas: saat sendok dimiringkan, makanan jatuh perlahan dan tidak encer seperti air sup.',
      },
      {
        type: 'quote',
        text: 'Pedoman IDAI (Ikatan Dokter Anak Indonesia) menegaskan: Jangan berikan MPASI yang terlalu encer karena densitas nutrisi dan kalorinya akan menurun drastis.',
      },
      {
        type: 'heading_2',
        text: 'Komposisi Menu 4 Bintang yang Sehat',
      },
      {
        type: 'paragraph',
        text: 'Menu MPASI harus mengandung makronutrien lengkap di setiap sajian:',
      },
      {
        type: 'numbered_list_item',
        text: 'Karbohidrat: Beras putih, beras merah, kentang, ubi, atau jagung manis.',
      },
      {
        type: 'numbered_list_item',
        text: 'Protein Hewani (Prioritas Utama): Hati ayam, daging sapi cincang, telur ayam, ikan kembung, salmon.',
      },
      {
        type: 'numbered_list_item',
        text: 'Protein Nabati: Tempe, tahu, atau kacang merah yang dihaluskan.',
      },
      {
        type: 'numbered_list_item',
        text: 'Lemak Tambahan: Minyak kelapa, butter tanpa garam (unsalted butter), minyak zaitun, atau santan segar.',
      },
    ],
  },
  {
    id: 'mpasi-2',
    slug: 'menu-puree-hati-ayam-brokoli-cegah-stunting-anemia',
    title: 'Menu Puree Hati Ayam & Brokoli: Rahasia Cegah Stunting & Anemia pada Bayi',
    status: 'Published',
    date: '2026-10-12',
    tags: ['Resep MPASI', 'MPASI 6 Bulan', 'Nutrisi Bayi'],
    excerpt: 'Resep puree hati ayam gurih alami kaya zat besi heme dan vitamin A tinggi. Menu wajib untuk mencegah stunting dan mencukupi kebutuhan zat besi harian bayi.',
    coverImage: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=80',
    author: 'dr. Alika Pratiwi, Sp.A',
    readingTime: '3 menit baca',
    contentBlocks: [
      {
        type: 'callout',
        icon: '💡',
        text: 'Tahukah Bunda? Pada usia 6 bulan, cadangan zat besi bawaan lahir bayi sudah habis. Hati ayam adalah salah satu sumber zat besi Heme terbaik yang paling cepat diserap tubuh bayi!',
      },
      {
        type: 'heading_2',
        text: 'Bahan-Bahan yang Dibutuhkan',
      },
      {
        type: 'bulleted_list_item',
        text: '30 gram beras putih organik (cuci bersih).',
      },
      {
        type: 'bulleted_list_item',
        text: '40 gram hati ayam kampung segar (cuci bersih dengan jeruk nipis).',
      },
      {
        type: 'bulleted_list_item',
        text: '1 kuntum kecil brokoli hijau, rebus sebentar.',
      },
      {
        type: 'bulleted_list_item',
        text: '1 siung bawang merah & 1 siung bawang putih (aromatik).',
      },
      {
        type: 'bulleted_list_item',
        text: '1 sendok teh unsalted butter / minyak kelapa (lemak tambahan).',
      },
      {
        type: 'bulleted_list_item',
        text: '200 ml air kaldu ayam asli.',
      },
      {
        type: 'heading_2',
        text: 'Langkah Pembuatan yang Higienis',
      },
      {
        type: 'numbered_list_item',
        text: 'Tumis bawang merah dan bawang putih dengan sedikit butter hingga harum.',
      },
      {
        type: 'numbered_list_item',
        text: 'Masukkan hati ayam kampung cincang, masak hingga berubah warna dan matang sempurna.',
      },
      {
        type: 'numbered_list_item',
        text: 'Tambahkan beras dan air kaldu ayam, masak dengan api kecil hingga menjadi bubur lembek.',
      },
      {
        type: 'numbered_list_item',
        text: 'Masukkan brokoli 5 menit sebelum api dimatikan agar nutrisinya tetap terjaga.',
      },
      {
        type: 'numbered_list_item',
        text: 'Haluskan dengan blender atau saring kawat manual. Sajikan selagi hangat!',
      },
    ],
  },
  {
    id: 'mpasi-3',
    slug: 'resep-bubur-ikan-kembung-kuah-kuning-kaya-omega3',
    title: 'Resep Bubur Ikan Kembung Kuah Kuning: Gurih Alami Kaya Omega-3 untuk Otak Cerdas',
    status: 'Published',
    date: '2026-10-14',
    tags: ['Resep MPASI', 'MPASI 9 Bulan', 'Nutrisi Bayi'],
    excerpt: 'Ikan kembung lokal ternyata memiliki kandungan Omega-3 dan DHA lebih tinggi dari salmon! Simak resep bubur ikan kembung kuah kuning yang bebas amis dan lahap.',
    coverImage: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=80',
    author: 'Chef Bunda Rania',
    readingTime: '4 menit baca',
    contentBlocks: [
      {
        type: 'callout',
        icon: '🐟',
        text: 'Ikan kembung adalah superfood lokal murah meriah! Kandungan asam lemak Omega-3 dan DHA-nya terbukti 1.5 kali lipat lebih tinggi dibandingkan ikan salmon impor.',
      },
      {
        type: 'heading_2',
        text: 'Kiat Menghilangkan Bau Amis pada Ikan',
      },
      {
        type: 'paragraph',
        text: 'Banyak Bunda khawatir si kecil menolak ikan karena amis. Kuncinya ada pada bumbu aromatik alami seperti daun salam, serai, daun jeruk, dan sedikit kunyit segar.',
      },
      {
        type: 'heading_2',
        text: 'Tekstur untuk Usia 9 Bulan: Cincang Halus',
      },
      {
        type: 'paragraph',
        text: 'Pada usia 9-11 bulan, jangan saring bubur lagi! Cukup cincang daging ikan dan lumatkan bubur dengan punggung garpu untuk melatih kemampuan oromotor bayi mengunyah.',
      },
    ],
  },
  {
    id: 'mpasi-4',
    slug: 'jadwal-mpasi-9-bulan-transisi-tekstur-tanpa-gtm',
    title: 'Jadwal MPASI 9 Bulan: Transisi Tekstur Cincang Kasar Tanpa Drama GTM',
    status: 'Published',
    date: '2026-10-15',
    tags: ['MPASI 9 Bulan', 'Tips MPASI', 'Menu Harian'],
    excerpt: 'Bayi mulai mogok makan saat naik tekstur? Ikuti panduan transisi tekstur 9 bulan dan jadwal makan teratur agar si kecil bebas Gerakan Tutup Mulut (GTM).',
    coverImage: 'https://images.unsplash.com/photo-1505253758473-96b3015f240a?auto=format&fit=crop&w=1200&q=80',
    author: 'Tim Ahli Gizi Dapur MPASI',
    readingTime: '3 menit baca',
    contentBlocks: [
      {
        type: 'callout',
        icon: '⏰',
        text: 'Kunci keberhasilan jadwal makan adalah Feeding Rules: Makanan utama maksimal 30 menit, jangan paksa makan saat menangis, dan beri jeda 2 jam sebelum waktu makan berikutnya.',
      },
      {
        type: 'heading_2',
        text: 'Contoh Jadwal Makan Ideal 9 Bulan',
      },
      {
        type: 'bulleted_list_item',
        text: '06.00 WIB: Bangun tidur & ASI/Susu formula.',
      },
      {
        type: 'bulleted_list_item',
        text: '08.00 WIB: Sarapan MPASI Menu Lengkap (Tekstur Cincang Kasar).',
      },
      {
        type: 'bulleted_list_item',
        text: '10.00 WIB: Snack Sehat / Buah potong lembut (Finger Food).',
      },
      {
        type: 'bulleted_list_item',
        text: '12.30 WIB: Makan Siang MPASI Menu Lengkap.',
      },
      {
        type: 'bulleted_list_item',
        text: '14.00 WIB: Tidur siang & ASI secukupnya.',
      },
      {
        type: 'bulleted_list_item',
        text: '16.00 WIB: Snack sore (pancake oat pisang / yogurt bayi).',
      },
      {
        type: 'bulleted_list_item',
        text: '18.30 WIB: Makan Malam MPASI Menu Lengkap bersama keluarga.',
      },
    ],
  },
  {
    id: 'mpasi-5',
    slug: 'cemilan-sehat-bayi-8-bulan-pancake-pisang-oat',
    title: 'Cemilan Sehat Bayi 8+ Bulan: Pancake Pisang Oat Lembut Tanpa Gula & Garam',
    status: 'Published',
    date: '2026-10-15',
    tags: ['Resep MPASI', 'Tips MPASI', 'Menu Harian'],
    excerpt: 'Cemilan finger food praktis hanya dengan 3 bahan alami. Melatih koordinasi motorik tangan ke mulut si kecil dengan rasa manis pisang ambon alami.',
    coverImage: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=1200&q=80',
    author: 'Chef Bunda Rania',
    readingTime: '2 menit baca',
    contentBlocks: [
      {
        type: 'callout',
        icon: '🥞',
        text: 'Cemilan ini sangat cocok dijadikan finger food untuk melatih kemandirian bayi saat makan (Baby-Led Weaning friendly) dan sangat aman untuk pencernaannya.',
      },
      {
        type: 'heading_2',
        text: 'Hanya Butuh 3 Bahan!',
      },
      {
        type: 'bulleted_list_item',
        text: '1 buah pisang ambon matang berukuran sedang.',
      },
      {
        type: 'bulleted_list_item',
        text: '1 butir telur ayam utuh.',
      },
      {
        type: 'bulleted_list_item',
        text: '3 sendok makan rolled oat atau tepung gandum oat halus.',
      },
      {
        type: 'paragraph',
        text: 'Lumatkan pisang, kocok bersama telur dan oat hingga merata. Panggang di wajan anti lengket dengan api kecil selama 2 menit per sisi. Teksturnya super empuk dan wangi!',
      },
    ],
  },
];

// =========================================================================
// FUNGSI PENGAMBILAN DATA (NOTION CMS API DENGAN ERROR HANDLING LENGKAP)
// =========================================================================

/**
 * Helper untuk mengambil properti Notion secara case-insensitive
 * (Mendukung baik 'Title', 'title', 'TITLE', 'Slug', 'slug', dst)
 */
function getProp(props: any, name: string): any {
  if (!props) return undefined;
  const target = name.toLowerCase();
  const key = Object.keys(props).find((k) => k.toLowerCase() === target);
  return key ? props[key] : undefined;
}

// Cache in-memory untuk efisiensi request dan mempercepat build Astro
let cachedPosts: BlogPost[] | null = null;
let lastCacheTime = 0;
const CACHE_DURATION_MS = 30 * 1000; // 30 detik

/**
 * Mengambil semua artikel yang berstatus 'Published' dari Notion Database
 */
export async function getBlogPosts(): Promise<BlogPost[]> {
  // Gunakan cache jika masih valid
  if (cachedPosts && Date.now() - lastCacheTime < CACHE_DURATION_MS) {
    return cachedPosts;
  }

  // Jika token atau database ID belum diatur, gunakan mock data berkualitas tinggi
  if (!notionToken || !databaseId) {
    console.info('ℹ️ [DAPUR MPASI] NOTION_TOKEN atau NOTION_DATABASE_ID belum diatur di .env. Menggunakan database lokal preview.');
    cachedPosts = MOCK_BLOG_POSTS;
    lastCacheTime = Date.now();
    return MOCK_BLOG_POSTS;
  }

  try {
    const response = await notion.databases.query({
      database_id: databaseId,
    });

    if (!response.results || response.results.length === 0) {
      console.warn('⚠️ [DAPUR MPASI] Database Notion masih kosong. Menampilkan resep contoh.');
      cachedPosts = MOCK_BLOG_POSTS;
      lastCacheTime = Date.now();
      return MOCK_BLOG_POSTS;
    }

    const posts: BlogPost[] = response.results.map((page: any) => {
      const props = page.properties;

      // Ambil Judul (Title / title)
      const titleProp = getProp(props, 'title');
      const titleObj = titleProp?.title || [];
      const title = titleObj.map((t: any) => t.plain_text).join('') || 'Menu MPASI Sehat';

      // Ambil Slug (Slug / slug)
      const slugProp = getProp(props, 'slug');
      const slugText = slugProp?.rich_text?.map((t: any) => t.plain_text).join('');
      const slug = slugify(slugText || title);

      // Ambil Tanggal (Date / date)
      const dateProp = getProp(props, 'date');
      const date = dateProp?.date?.start || new Date().toISOString().split('T')[0];

      // Ambil Tags (Tags / tags)
      const tagsProp = getProp(props, 'tags');
      const tags = (tagsProp?.multi_select || []).map((tag: any) => tag.name);

      // Ambil Excerpt (Excerpt / excerpt)
      const excerptProp = getProp(props, 'excerpt');
      const excerpt =
        excerptProp?.rich_text?.map((t: any) => t.plain_text).join('') ||
        'Menu MPASI sehat bergizi seimbang untuk tumbuh kembang buah hati tercinta.';

      // Ambil Status (Status / status)
      const statusProp = getProp(props, 'status');
      const statusName = statusProp?.select?.name || 'Published';

      // Ambil Cover Image
      const coverProp = getProp(props, 'cover');
      let coverImage =
        'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1200&q=80';
      if (coverProp?.files?.length > 0) {
        const fileObj = coverProp.files[0];
        coverImage = fileObj.file?.url || fileObj.external?.url || coverImage;
      } else if (page.cover) {
        coverImage = page.cover.file?.url || page.cover.external?.url || coverImage;
      }

      return {
        id: page.id,
        slug,
        title,
        status: (statusName as 'Published') || 'Published',
        date,
        tags: tags.length > 0 ? tags : ['Menu MPASI'],
        excerpt,
        coverImage,
        author: 'Tim Ahli Gizi Dapur MPASI',
        readingTime: '3 menit baca',
      };
    });

    // Filter yang berstatus Published (case-insensitive) jika ada kolom status
    const publishedPosts = posts.filter(
      (p) => !p.status || p.status.toLowerCase() === 'published'
    );

    const finalPosts = publishedPosts.length > 0 ? publishedPosts : posts;
    cachedPosts = finalPosts;
    lastCacheTime = Date.now();
    return finalPosts;
  } catch (error) {
    console.error('❌ [DAPUR MPASI] Error saat mengambil data dari Notion API:', error);
    // Fallback ke mock posts agar website tidak crash jika koneksi ke Notion terputus
    cachedPosts = MOCK_BLOG_POSTS;
    lastCacheTime = Date.now();
    return MOCK_BLOG_POSTS;
  }
}

/**
 * Mengambil satu artikel lengkap beserta seluruh Notion Blocks berdasarkan slug
 */
export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  const allPosts = await getBlogPosts();
  const post = allPosts.find((p) => p.slug === slug);

  if (!post) {
    return null;
  }

  // Jika menggunakan mock data, ambil contentBlocks dari mock
  const mockMatch = MOCK_BLOG_POSTS.find((p) => p.slug === slug);
  if (!notionToken || !databaseId || mockMatch?.id === post.id) {
    return mockMatch || post;
  }

  // Jika koneksi Notion aktif, fetch block children
  try {
    const blocksResponse = await notion.blocks.children.list({
      block_id: post.id,
      page_size: 100,
    });

    const parsedBlocks = blocksResponse.results.map((block: any) => {
      const type = block.type;
      const data = block[type];

      let text = '';
      if (data?.rich_text) {
        text = data.rich_text.map((rt: any) => rt.plain_text).join('');
      }

      if (type === 'image') {
        const imgUrl = data.file?.url || data.external?.url;
        const caption = data.caption?.map((c: any) => c.plain_text).join('') || post.title;
        return {
          type: 'image',
          url: imgUrl,
          caption,
        };
      }

      if (type === 'callout') {
        return {
          type: 'callout',
          icon: data.icon?.emoji || '🥣',
          text,
        };
      }

      return {
        type,
        text,
      };
    });

    return {
      ...post,
      contentBlocks: parsedBlocks,
      readingTime: calculateReadingTime(
        parsedBlocks.map((b) => b.text || '').join(' ') || post.excerpt
      ),
    };
  } catch (error) {
    console.error(`❌ [DAPUR MPASI] Error fetching block content untuk slug ${slug}:`, error);
    return post;
  }
}

/**
 * Mengambil 3 artikel terkait berdasarkan kesamaan tags (Internal Linking SEO)
 */
export async function getRelatedPosts(
  currentSlug: string,
  tags: string[],
  limit: number = 3
): Promise<BlogPost[]> {
  const allPosts = await getBlogPosts();
  const filtered = allPosts
    .filter((p) => p.slug !== currentSlug)
    .map((p) => {
      const commonTags = p.tags.filter((t) => tags.includes(t));
      return { post: p, score: commonTags.length };
    })
    .sort((a, b) => b.score - a.score)
    .map((item) => item.post);

  return filtered.slice(0, limit);
}
