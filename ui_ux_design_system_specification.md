


\

# UI/UX Design System Specification: Playful Geometric Minimalism

## 1. Visual Identity & Vibe
* **Style:** Playful Geometric Minimalism (terinspirasi dari Bauhaus modern & estetika Figma/SaaS).
* **Key Traits:** Kontras tinggi, ruang putih (*whitespace*) yang lega, bentuk geometris tegas, aksen warna cerah, dan elemen interaktif bergaya *tactile* (kapsul/pill, 3D emoji, kurva *bezier*).

## 2. Color Palette
* **Background (Base):**
  * Pure White: `#FFFFFF`
  * Soft Off-White: `#F7F8FA` / `#F3F4F6`
* **Text & Neutrals:**
  * Primary Dark (Teks/Tombol): `#111827` / `#18181B`
  * Secondary Gray (Body/Caption): `#6B7280`
  * Border/Divider: `#E5E7EB`
* **Primary Accents (Solid):**
  * Emerald Green: `#4ADE80` / `#34C759`
  * Vibrant Orange: `#FF6B35` / `#FF7849`
  * Electric Blue: `#3B82F6` / `#4F46E5`
  * Soft Purple: `#A855F7` / `#8B5CF6`
  * Sunny Yellow: `#FACC15`
* **Gradients (Mesh/Accent):**
  * Ungu ke Biru: `linear-gradient(135deg, #A855F7, #3B82F6)`
  * Oranye ke Merah Muda: `linear-gradient(135deg, #FF7849, #F43F5E)`

## 3. Typography
* **Font Family:** Geometric Sans-Serif (`Plus Jakarta Sans`, `Mont`, atau `Poppins`).
* **Hierarchy (Typescale 1.50 - Perfect Fifth):**
  * **Display / Hero H1:** `56px–72px`, ExtraBold/Bold (`700–800`), line-height `1.1`, tracking `-0.03em`.
  * **Section H2:** `36px–48px`, Bold (`700`), line-height `1.2`.
  * **Card Title H3:** `20px–24px`, SemiBold (`600`), line-height `1.3`.
  * **Body Text:** `16px`, Regular (`400`), line-height `1.5`, warna `#6B7280`.
  * **Micro/Badge:** `12px–14px`, Medium/SemiBold (`500–600`).

## 4. Layout & Grid Structure
* **Navbar:** Tinggi `72px–80px`, *sticky/clean*. Logo di kiri, menu tengah minimal (maks. 4–5 item), tombol CTA *outlined* atau *pill* di kanan.
* **Hero Section:**
  * **Split Layout (50/50 atau 45/55):** Kiri berisi H1 besar, subjudul singkat, dan CTA utama (+ logo klien monokrom di bawah). Kanan berisi kolase geometris/UI *mockup*.
  * **Center Typographic (Alternatif):** Teks raksasa di tengah yang menyisipkan elemen visual (slider, toggle, ikon panah, atau emoji 3D) di sela-sela kata.
* **Spacing:** Padding kontainer `max-w-7xl mx-auto px-6`, jarak antar section `py-20` hingga `py-28`.

## 5. UI Components
* **Buttons:**
  * *Primary:* `rounded-full` (pill) atau `rounded-xl`, background `#111827`, teks putih, padding `14px 28px`.
  * *Secondary/Ghost:* Background transparan, teks `#111827`, border `#E5E7EB` (opsional).
* **Cards & Inputs:**
  * Background putih, `rounded-2xl`, border tipis `1px solid #E5E7EB` atau *soft shadow* (`0 10px 30px -10px rgba(0,0,0,0.08)`).
* **Interactive Elements (Tactile):**
  * Toggle switch dengan *track* warna hijau/gradien.
  * Dropdown & search bar berbentuk kapsul (`rounded-full`) dengan ikon panah atau tombol cari bulat biru di sisi kanan.
  * Badge notifikasi kecil bulat (mis. warna kuning `#FACC15` dengan angka hitam).

## 6. Graphic Assets & Decoration
* **Geometric Shapes:** Susunan *grid* rapat berisi setengah lingkaran, seperempat lingkaran, segitiga siku-siku, lingkaran solid, dan bentuk kapsul (*pill*) dengan warna kontras.
* **Vector/Figma Motifs:** Garis putus-putus (*dashed*) melengkung sebagai konektor, titik *anchor* kurva *bezier* (lingkaran biru bertepi putih), dan ikon kursor panah hitam.
* **Sparkles & Icons:** Ikon bintang empat sudut (*sparkle*) warna hijau/biru/kuning sebagai pemanis ruang kosong, serta ikon 3D/emoji ekspresif untuk kesan ramah.
* **Photography:** Foto potret manusia yang di-*crop* ke dalam bentuk geometris (lingkaran atau bentuk *leaf/arch*) dengan latar belakang warna solid cerah.

## 7. AI Execution Prompt Guidelines
1. Gunakan Tailwind CSS untuk styling cepat dengan fokus pada `rounded-full`, `rounded-3xl`, dan `font-sans`.
2. Pastikan kontras teks `#111827` terhadap latar putih/abu-abu muda tetap dominan agar keterbacaan tinggi meskipun banyak warna aksen.
3. Susun elemen dekoratif geometris secara *absolute* atau menggunakan *CSS Grid* 2x3 / 3x3 di sisi kanan hero section agar tidak mengganggu hierarki teks utama.