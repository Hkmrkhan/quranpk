export interface ArticleData {
  slug: string;
  title: string;
  readTime: string;
  publishDate: string;
  author: string;
  category: string;
  summary: string;
  contentHtml: string;
}

export const articlesList: ArticleData[] = [
  {
    slug: "how-to-read-quran-with-tajweed",
    title: "How to Read Quran with Tajweed: A Step-by-Step Beginner's Guide",
    readTime: "6 Min Read",
    publishDate: "2026-07-29",
    author: "Hafiz Huzaifa Khan",
    category: "Tajweed Guide",
    summary:
      "Mastering Tajweed helps every Muslim recite the Holy Quran clearly and accurately. Learn basic rules, Makharij, and practical steps to build consistency.",
    contentHtml: `
      <h2>What is Tajweed and Why is it Essential?</h2>
      <p>The word <strong>Tajweed</strong> comes from the Arabic root meaning "to improve" or "to make better". In Quranic recitation, Tajweed refers to the rules governing the correct pronunciation of Arabic letters and vowels when reciting the Holy Quran.</p>
      <p>Allah Almighty says in Surah Al-Muzzammil (73:4): <em>"And recite the Quran with measured recitation (Tarteel)."</em> Learning Tajweed protects the meaning of the words and helps prevent mistakes caused by mispronouncing letters.</p>

      <h2>Key Pillars of Learning Tajweed</h2>
      <ol>
        <li><strong>Makharij Al-Huruf (Points of Articulation):</strong> Understanding where each Arabic letter originates in the throat, tongue, lips, or nasal cavity.</li>
        <li><strong>Sifat Al-Huruf (Letter Characteristics):</strong> Recognising qualities such as heavy vs light letters (Tafkheem &amp; Tarqeeq) and echoing letters (Qalqala).</li>
        <li><strong>Rules of Noon Sakinah and Tanween:</strong> Learning Izhar (Clarity), Idgham (Merging), Iqlab (Conversion), and Ikhfa (Concealment).</li>
        <li><strong>Rules of Madd (Elongation):</strong> Knowing when to lengthen vowel sounds accurately (2, 4, 5, or 6 counts depending on the rule).</li>
      </ol>

      <h2>3 Practical Steps to Improve Your Tajweed</h2>
      <p>1. <strong>Start with Noorani Qaida:</strong> Build a solid foundation in individual letters, joined letters, and short vowels.</p>
      <p>2. <strong>Listen to Clear, Measured Recitation:</strong> Regularly listening to measured (Murattal) recitation helps train your ear for rhythm and elongation.</p>
      <p>3. <strong>Practice 1-on-1 with Live Feedback:</strong> Reading aloud with a dedicated teacher who corrects your pronunciation in real time is the most effective way to break habits and build confidence.</p>
    `,
  },
  {
    slug: "benefits-of-surah-yaseen",
    title: "Reflections on Surah Yaseen: Themes, Meaning & Scholarly Notes",
    readTime: "5 Min Read",
    publishDate: "2026-07-29",
    author: "Hafiz Huzaifa Khan",
    category: "Quranic Insights",
    summary:
      "Explore the central themes of Surah Yaseen (Chapter 36) — Monotheism, Prophethood, and Resurrection — along with a transparent note on Hadith grading.",
    contentHtml: `
      <h2>Core Themes of Surah Yaseen (Chapter 36)</h2>
      <p>Surah Yaseen is the 36th chapter of the Holy Quran, revealed in Makkah with 83 verses. It strongly focuses on the foundational pillars of Islamic belief: Tawheed (the Oneness of Allah), the truth of Prophethood, gratitude for Allah's signs in creation, and the certainty of Resurrection.</p>

      <h2>Key Lessons for Daily Reflection</h2>
      <ul>
        <li><strong>Signs in Creation:</strong> Verses 36:33–40 invite readers to reflect on reviving earth, day and night, and the precise orbits of the sun and moon.</li>
        <li><strong>Sincerity &amp; Mercy:</strong> The parable of the believing man (36:20–27) highlights courage, compassion, and sincerity when inviting others to truth.</li>
        <li><strong>Reminder of Accountability:</strong> Surah Yaseen encourages believers to stay mindful of the Hereafter and live with gratitude and integrity.</li>
      </ul>

      <h2>Note on Hadith References</h2>
      <p>The narration describing Surah Yaseen as "the heart of the Quran" appears in Jami&rsquo; at-Tirmidhi (Hadith 2887). Readers should note that classical and contemporary Hadith scholars (including Imam at-Tirmidhi himself, who noted weakness in its chain) have discussed its authenticity, with many grading that specific narration as weak (<em>da&rsquo;if</em>). Still, reciting and reflecting upon any chapter of the Quran brings reward, as affirmed in authentic narrations regarding the virtue of Quran recitation (e.g. Jami&rsquo; at-Tirmidhi 2910).</p>
    `,
  },
  {
    slug: "benefits-of-surah-al-mulk",
    title: "Surah Al-Mulk: The 30-Verse Chapter Recited Before Sleep",
    readTime: "5 Min Read",
    publishDate: "2026-07-29",
    author: "Hafiz Huzaifa Khan",
    category: "Daily Practices",
    summary:
      "Learn about the virtues and themes of Surah Al-Mulk (Chapter 67), with verified Hadith references regarding nightly recitation.",
    contentHtml: `
      <h2>The Intercession of Surah Al-Mulk</h2>
      <p>It is narrated in Jami&rsquo; at-Tirmidhi (Hadith 2891; graded <em>hasan</em> by at-Tirmidhi) and Sunan Abu Dawud (Hadith 1400) that the Prophet (peace be upon him) said: <em>"There is a Surah in the Quran of thirty verses that interceded for a man until he was forgiven. It is Surah Tabarak alladhi bi-yadihi al-mulk (Surah Al-Mulk)."</em></p>

      <h2>Making It a Nightly Habit</h2>
      <p>Surah Al-Mulk (Chapter 67) consists of 30 concise verses that remind believers of Allah's sovereignty over life, death, and the seamless perfection of the heavens. Reciting it before sleep each night — even starting by listening or reading a few verses with meaning — is a rewarding way to end the day with reflection.</p>
    `,
  },
];

export function getArticleBySlug(slug: string): ArticleData | undefined {
  return articlesList.find((a) => a.slug === slug.toLowerCase());
}
