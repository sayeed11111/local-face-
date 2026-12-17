/* Figma: "Local Face | Perfume store web UI" — Blogs collection + Blog page */

export const CATEGORIES = [
  "All Categories",
  "Perfume Guides",
  "Perfume Collections",
  "Fragrance Notes",
  "Perfume History",
  "Fragrance Services",
];

export const SORTS = [
  { id: "new", label: "Newest" },
  { id: "old", label: "Oldest" },
  { id: "az", label: "Title A–Z" },
  { id: "short", label: "Quick reads" },
];

const img = (n) => `${import.meta.env.BASE_URL}images/${n}`;

export const INTRO = [
  "Welcome to Local Face's Perfumery Blog Collection! Here, we invite you to immerse yourself in the captivating world of fragrances, where each blog post is a sensory journey that unveils the magic and allure of perfumes. Our team of fragrance enthusiasts, industry experts, and perfumers have curated an array of captivating articles to enrich your understanding and appreciation for these olfactory delights.",
  "At Local Face, we believe that perfumery is an extraordinary fusion of art, science, and emotion. Our passion for exquisite fragrances has inspired us to curate a treasure trove of blog posts, each designed to ignite your senses and deepen your appreciation for these olfactory wonders.",
];

/*
  body: [{ h?: sarlavha, p: [paragraflar], img?: rasm, side?: "left" | "right" }]
  2-maqola matni va rasmlari — Figma'dagi "Blog page" freymidan aynan olingan.
*/
export const POSTS = [
  {
    id: 1,
    title: "Finding Your Signature Scent: A Guide to Perfume Personalities",
    excerpt:
      "Embark on a journey of self-discovery as we delve into the concept of perfume personalities. From bold and adventurous to elegant and timeless, there's a fragrance that perfectly complements your essence. Let us help you find your signature scent, a fragrant expression of your unique style.",
    image: img("blog-1.jpg"),
    category: "Perfume Guides",
    date: "2023-03-14",
    author: "Kiara Smith",
    body: [
      {
        p: [
          "A fragrance is the most intimate accessory you will ever wear. It cannot be seen, yet it lingers in a room long after you have left, and it is often the first thing people remember about you. Finding the scent that truly mirrors who you are is less about following trends and more about listening to your own instincts.",
        ],
      },
      {
        h: "The Four Perfume Personalities",
        p: [
          "The Romantic is drawn to soft florals — rose, peony and jasmine wrapped in powdery musk. The Adventurer lights up with fresh citrus, aquatic accords and aromatic herbs. The Sophisticate prefers woods, leather and iris: quiet, polished and confident. The Free Spirit loves gourmand and oriental blends — vanilla, amber, spices and resins that feel warm and unconventional.",
          "Most of us are a blend of two personalities. Notice which descriptions make you smile: that reaction is your nose telling you where to start.",
        ],
      },
      {
        h: "Let Your Skin Decide",
        p: [
          "Skin chemistry changes everything. The same perfume can turn sweeter, sharper or softer depending on the warmth and natural oils of your skin. Always test on your wrist, walk away, and return after thirty minutes — the heart notes reveal the true character of a fragrance.",
        ],
      },
      {
        h: "Wear It With Intention",
        p: [
          "Your signature scent should feel like a second skin, not a costume. Try a fragrance for a full day before committing, notice the compliments and, more importantly, how it makes you feel. When a scent makes you stand a little taller, you have found it.",
        ],
      },
    ],
  },
  {
    id: 2,
    title: "The Art of Curating a Luxury Perfume Collection: A Symphony of Scents and Stories",
    excerpt:
      "A luxury perfume collection is not just an assortment of fragrances; it is a reflection of one's taste, personality, and experiences. Each bottle holds a unique olfactory journey, crafted with the finest ingredients and artistic mastery.",
    image: img("blog-2.jpg"),
    hero: img("post-hero.jpg"),
    category: "Perfume Collections",
    date: "2023-01-05",
    author: "Kiara Smith",
    body: [
      {
        p: [
          "Welcome, fragrance aficionados, to an exquisite journey into the captivating world of luxury perfume collections. A symphony of scents awaits as we delve into the art of curating a fragrance collection that reflects your essence, evokes cherished memories, and embraces the finest olfactory masterpieces. Just as a maestro conducts an orchestra, we invite you to become the conductor of your very own perfume symphony.",
        ],
      },
      {
        h: "The Perfume Collection: A Personal Overture",
        p: [
          "A perfume collection is more than an assortment of fragrances; it is a reflection of your personality, your life's chapters, and the emotions that define you. As you embark on this aromatic voyage, consider what scents resonate with your soul, whisking you away to cherished moments and uncharted dreams. Each fragrance in your collection will tell a unique story, narrated by the notes that gracefully dance upon your skin.",
        ],
      },
      {
        img: img("post-overture.jpg"),
        side: "left",
        groups: [
          {
            h: "The Overture: Discovering Your Signature Scent",
            p: [
              "The journey to curating a luxury perfume collection begins with finding your signature scent—the one that feels like an olfactory extension of your being. Take time to explore different fragrance families, from opulent florals to mysterious orientals, to discover the notes that harmonize perfectly with your skin chemistry. This will be the foundation upon which you build your enchanting symphony of scents.",
            ],
          },
          {
            h: "Commemorating Milestones",
            p: [
              "Just as the notes of a melody create beautiful harmonies, certain fragrances can encapsulate significant moments in your life. Whether it's a celebration of love, a momentous achievement, or a cherished memory with a loved one, select perfumes that become olfactory milestones. With each spritz, you'll be transported back in time, reliving the emotions that weave your life's narrative.",
            ],
          },
        ],
      },
      {
        h: "Exploring the Fragrance Palette",
        p: [
          "As you continue composing your collection, it's essential to explore a diverse fragrance palette. Include scents that embody contrasting moods and evoke emotions ranging from serenity to exuberance. From the freshness of citrusy top notes to the warm embrace of rich base notes, each perfume adds a unique hue to your olfactory canvas.",
        ],
      },
      {
        h: "Embracing Niche Gems",
        p: [
          "Just as a symphony benefits from unique instruments, your collection can be enriched by the discovery of niche perfumes and artisanal creations. Venture beyond the mainstream, and explore the creations of master perfumers who pour their heart and soul into crafting distinctive scents. These hidden gems add an air of exclusivity to your olfactory repertoire.",
        ],
      },
      {
        img: img("post-art.jpg"),
        side: "right",
        groups: [
          {
            h: "Perfume as an Art Form",
            p: [
              "Perfume is not merely a product; it is an art form that captivates the senses and transcends time. Take a moment to appreciate the artistry behind each perfume, the skill of the perfumer in blending notes, and the emotions they convey through fragrance. Embrace the poetry in each bottle, and your collection will become an ode to the beauty of scent.",
            ],
          },
          {
            h: "Displaying Your Symphony of Scents",
            p: [
              "The grand finale of your perfume symphony lies in the elegant presentation of your collection. A tastefully curated display showcases the artistry of perfume bottles, transforming your collection into an aesthetic marvel. Whether nestled on a vintage vanity or arranged in a custom-made perfume cabinet, your fragrant ensemble becomes an exquisite visual and olfactory experience.",
            ],
          },
        ],
      },
      {
        p: [
          "Dear perfume connoisseurs, may this guide inspire you to embark on a journey of curating a luxury perfume collection that harmonizes with your soul. As you add each new fragrance to your symphony, you'll find that your collection becomes more than an assemblage of scents—it becomes a masterpiece of memories, emotions, and the art of perfumery.",
        ],
      },
    ],
    signoff: "Happy curating!",
  },
  {
    id: 3,
    title: "Decoding Fragrance Notes: Unraveling the Symphony of Scents",
    excerpt:
      "Ever wondered how perfumers compose their masterpieces? Unravel the mystery behind fragrance notes – top, middle, and base – and learn how each layer contributes to the overall olfactory experience of a perfume. Get ready to appreciate your favorite scents on a whole new level!",
    image: img("blog-3.jpg"),
    category: "Fragrance Notes",
    date: "2023-02-18",
    author: "Daniel Reyes",
    body: [
      {
        p: [
          "Every perfume is built like a piece of music. Its notes are arranged in three layers that unfold one after another, which is why a fragrance smells different at the first spritz, an hour later and at the end of the day.",
        ],
      },
      {
        h: "Top Notes: The First Impression",
        p: [
          "Bright, light and fleeting, top notes greet you in the first fifteen minutes. Bergamot, lemon, pink pepper and fresh herbs are classic openers — they sparkle, catch your attention and then gracefully step aside.",
        ],
      },
      {
        h: "Middle Notes: The Heart of the Fragrance",
        p: [
          "Once the opening fades, the heart appears. Florals such as rose, jasmine and orange blossom, or spices like cinnamon and cardamom, define the true personality of the perfume and last for several hours.",
        ],
      },
      {
        h: "Base Notes: The Lasting Memory",
        p: [
          "Woods, musk, amber, vanilla and resins are heavy molecules that evaporate slowly. They anchor the composition and remain on the skin long into the evening — the trail people remember after you have gone.",
          "Next time you test a perfume, give it time. Smell it at the start, after an hour and at night: you will discover three stories in one bottle.",
        ],
      },
    ],
  },
  {
    id: 4,
    title: "The Soothing Symphony of Lavender Perfumes: Unlocking the Secrets of a Fragrant Elixir",
    excerpt:
      "Lavender, with its enchanting aroma and rich history, has been cherished for centuries as a symbol of relaxation, healing, and timeless beauty. In the world of perfumery, lavender plays a key role in creating captivating fragrances loved by many.",
    image: img("blog-4.jpg"),
    category: "Fragrance Notes",
    date: "2022-12-02",
    author: "Amelia Clarke",
    body: [
      {
        p: [
          "From the sun-drenched fields of Provence to the bathing rituals of ancient Rome, lavender has always been associated with calm and cleanliness. Its name comes from the Latin lavare — \"to wash\".",
        ],
      },
      {
        h: "Why Lavender Calms Us",
        p: [
          "Lavender oil is rich in linalool, a natural compound known for its relaxing effect. That is why it appears in evening fragrances, pillow mists and spa rituals — one breath and the shoulders drop.",
        ],
      },
      {
        h: "Lavender in Modern Perfumery",
        p: [
          "Perfumers love lavender for its versatility. Paired with vanilla it becomes soft and cozy; with cedar and vetiver it turns crisp and masculine; with bergamot it feels like a fresh morning breeze. It is the backbone of the classic fougère family.",
        ],
      },
      {
        h: "Wearing Lavender",
        p: [
          "Apply a lavender fragrance in the evening or on slow weekends. Spray on pulse points and let it warm on the skin — its herbal brightness will gradually melt into a soothing, powdery glow.",
        ],
      },
    ],
  },
  {
    id: 5,
    title: "A Journey Through Time: Unearthing Perfumery's Rich History",
    excerpt:
      "In our blog collection, we invite you to embark on a journey through time, where we explore the fascinating history of perfumery. From ancient civilizations to modern-day masterpieces, we unravel the tales of how scents have adorned humanity throughout the ages.",
    image: img("blog-5.jpg"),
    category: "Perfume History",
    date: "2022-11-10",
    author: "Daniel Reyes",
    body: [
      {
        p: [
          "The word perfume comes from the Latin per fumum — \"through smoke\". The earliest fragrances were not sprayed but burned, rising from temple altars as offerings to the gods.",
        ],
      },
      {
        h: "Ancient Egypt and Mesopotamia",
        p: [
          "Egyptians blended myrrh, frankincense and fragrant oils for rituals and daily life, while Mesopotamian records describe Tapputi, one of the first known perfumers, distilling flowers and resins more than three thousand years ago.",
        ],
      },
      {
        h: "The Golden Age of Distillation",
        p: [
          "In the tenth and eleventh centuries, Persian scholar Ibn Sina refined steam distillation to capture rose water. Along the Silk Road, saffron, musk, oud and amber travelled between East and West, shaping tastes for centuries.",
        ],
      },
      {
        h: "From Grasse to Today",
        p: [
          "Renaissance Europe turned perfume into fashion, and the town of Grasse became the world's fragrance capital. The discovery of synthetic molecules in the nineteenth century opened the door to modern perfumery — yet the finest creations still celebrate the natural treasures that started it all.",
        ],
      },
    ],
  },
  {
    id: 6,
    title: "The Timeless Elegance of Rose Perfumes: Unveiling the Queen of Flowers in Fragrance",
    excerpt:
      "Rose, often referred to as the \"Queen of Flowers,\" has held a special place in human culture and history for centuries. Beyond its captivating beauty, this iconic bloom has also inspired perfumers to create some of the most timeless and exquisite fragrances in the world.",
    image: img("blog-6.jpg"),
    category: "Fragrance Notes",
    date: "2022-10-21",
    author: "Amelia Clarke",
    body: [
      {
        p: [
          "Few ingredients are as beloved — or as versatile — as the rose. It appears in a remarkable share of the world's perfumes, for women and men alike.",
        ],
      },
      {
        h: "Damask and Centifolia",
        p: [
          "Two roses dominate perfumery. Damask rose, harvested in Bulgaria and Turkey, is rich, honeyed and slightly spicy. Rose centifolia from Grasse is lighter, greener and more delicate. Tons of petals are needed to produce a single kilogram of precious rose oil.",
        ],
      },
      {
        h: "Modern Interpretations",
        p: [
          "Today's perfumers pair rose with unexpected partners: rose and oud for depth, rose and lychee for a juicy sparkle, rose and tea for a clean, contemporary feel. The queen of flowers adapts to every era.",
        ],
      },
      {
        h: "Choosing Your Rose",
        p: [
          "If you love classic elegance, look for a soap-and-powder rose. For evenings, choose a dark rose with woods and resins. And for everyday freshness, a dewy rose with citrus is always a graceful choice.",
        ],
      },
    ],
  },
  {
    id: 7,
    title: "Custom Fragrance Creation: Crafting a Scent That Is Uniquely Yours",
    excerpt:
      "Imagine a perfume that exists nowhere else in the world. Step into the perfumer's studio and discover how a bespoke fragrance is composed — from your memories and favorite notes to the final, personal bottle.",
    image: img("blog-7.jpg"),
    category: "Fragrance Services",
    date: "2022-09-30",
    author: "Kiara Smith",
    body: [
      {
        p: [
          "A bespoke fragrance begins with a conversation. Your perfumer will ask about places you love, memories you treasure and scents that make you feel at home.",
        ],
      },
      {
        h: "From Memory to Formula",
        p: [
          "Those stories are translated into notes: a childhood garden becomes green leaves and fig, a favourite café becomes coffee and cardamom. Several drafts are blended, tested on your skin and refined until the balance feels just right.",
        ],
      },
      {
        h: "Your Personal Signature",
        p: [
          "The final formula is recorded under your name, so you can reorder it anytime. A custom fragrance is more than a perfume — it is an olfactory portrait of you.",
        ],
      },
    ],
  },
  {
    id: 8,
    title: "Scented Gift Selection: Choosing the Perfect Fragrance for Someone Special",
    excerpt:
      "A perfume is one of the most personal gifts you can give. Learn how to read someone's style, choose the right fragrance family and present your scented gift in a way they will never forget.",
    image: img("blog-8.jpg"),
    category: "Perfume Guides",
    date: "2022-09-12",
    author: "Amelia Clarke",
    body: [
      {
        p: [
          "Choosing a fragrance for someone else can feel daunting, but a few observations make it surprisingly easy.",
        ],
      },
      {
        h: "Read Their Style",
        p: [
          "Look at their wardrobe, their favourite places and the candles in their home. Fresh and sporty people often love citrus and aquatic notes; romantics adore florals; those with a classic style appreciate woods and leather.",
        ],
      },
      {
        h: "Play It Safe, Then Surprise",
        p: [
          "When in doubt, choose a smaller bottle or a discovery set. Add a handwritten note about why you chose the scent — the story behind a gift makes it truly unforgettable.",
        ],
      },
    ],
  },
  {
    id: 9,
    title: "Fragrance Events and Workshops: Inside the Perfumer's Atelier",
    excerpt:
      "Rows of tiny bottles, paper blotters and the scent of a hundred raw materials — join us behind the scenes of a perfume workshop and learn how to compose your very first accord.",
    image: img("blog-9.jpg"),
    category: "Fragrance Services",
    date: "2022-08-26",
    author: "Daniel Reyes",
    body: [
      {
        p: [
          "Our workshops welcome curious noses of every level. No experience is needed — only the desire to explore.",
        ],
      },
      {
        h: "Training Your Nose",
        p: [
          "We begin by smelling single raw materials: bergamot, rose, vetiver, vanilla. Participants learn to describe each one and discover which notes they naturally gravitate towards.",
        ],
      },
      {
        h: "Your First Accord",
        p: [
          "Using pipettes and blotters, each guest composes a simple accord of top, heart and base notes. At the end of the session, you take home a small bottle of your own creation — and a new way of experiencing scent.",
        ],
      },
    ],
  },
];

export const fmtDate = (iso, locale = "en-US") =>
  new Date(`${iso}T00:00:00`).toLocaleDateString(locale, {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

export const readMinutes = (post) => {
  if (post.minutes) return post.minutes;
  const text = [
    post.excerpt,
    ...post.body.flatMap((b) => [
      ...(b.p || []),
      ...(b.groups || []).flatMap((g) => [g.h, ...g.p]),
    ]),
  ].join(" ");
  return Math.max(2, Math.round(text.split(/\s+/).length / 200));
};
