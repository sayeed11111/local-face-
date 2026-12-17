import blogHero from './images/blog-hero.jpg'
import blogCitrus from './images/blog-citrus.jpg'
import blogTrio from './images/blog-trio.jpg'
import blogOud from './images/blog-oud.jpg'
import blogLayering from './images/blog-layering.jpg'
import blogVanilla from './images/blog-vanilla.jpg'
import blogExtrait from './images/blog-extrait.jpg'

/**
 * Shared image catalog for route-synced image modals across all 10 Local Face editorial posts.
 */
export const BLOG_IMAGES = {
  hero: {
    id: 'hero',
    src: blogHero,
    alt: 'Three faceted crystal luxury perfume bottles on a dark wooden surface',
    tag: 'Signature Collectors Edition',
    caption: 'Faceted Crystal Trio — Signature Collectors Edition',
    description:
      'Three hand-cut crystal flacons showcasing warm amber, honeyed gold, and deep ruby-oud blends. Crafted to anchor a luxury fragrance wardrobe with timeless elegance and rich longevity.',
    details: [
      { label: 'Fragrance Family', value: 'Warm Amber & Spiced Oud' },
      { label: 'Key Notes', value: 'Saffron, Golden Amber, Velvet Rose' },
      { label: 'Collection Role', value: 'Evening & Statement Pieces' },
    ],
  },
  citrus: {
    id: 'citrus',
    src: blogCitrus,
    alt: 'Amber glass perfume bottle surrounded by blood oranges and white blossoms on dark rocks',
    tag: 'Olfactory Notes',
    caption: 'Blood Orange & White Blossom — Olfactory Notes',
    description:
      'A vibrant interplay between sun-ripened Sicilian blood orange and luminous white citrus blossoms, grounded on dark volcanic stone and resinous wood for a bold signature trail.',
    details: [
      { label: 'Fragrance Family', value: 'Citrus Floral & Woody' },
      { label: 'Key Notes', value: 'Blood Orange, Neroli Blossom, Dark Cedar' },
      { label: 'Collection Role', value: 'Signature Daily Scent' },
    ],
  },
  trio: {
    id: 'trio',
    src: blogTrio,
    alt: 'Three artistic floral-accented golden perfume bottles on a warm cream background',
    tag: 'Artisanal Flacons',
    caption: 'Artisanal Flacons — Displaying Your Symphony of Scents',
    description:
      'Niche artisanal bottles adorned with vibrant botanical glasswork, pairing sculptural presentation with layered floral-amber compositions meant to be displayed like fine art.',
    details: [
      { label: 'Fragrance Family', value: 'Artisanal Niche Floral' },
      { label: 'Key Notes', value: 'Iris, Wild Orchid, Golden Musk' },
      { label: 'Collection Role', value: 'Niche & Display Highlights' },
    ],
  },
  oud: {
    id: 'oud',
    src: blogOud,
    alt: 'Smoked-glass oud perfume bottle with sculpted gold cap on black slate beside saffron and agarwood',
    tag: 'Royal Agarwood',
    caption: 'Smoked Oud & Crimson Saffron — Reserve Flacon',
    description:
      'Aged Assam agarwood distilled slowly and paired with hand-harvested red saffron threads, resting in dark smoked crystal crowned with hammered brass.',
    details: [
      { label: 'Fragrance Family', value: 'Resinous Oriental & Oud' },
      { label: 'Key Notes', value: 'Smoked Oud, Red Saffron, Black Incense' },
      { label: 'Collection Role', value: 'Nocturnal & Formal Wear' },
    ],
  },
  layering: {
    id: 'layering',
    src: blogLayering,
    alt: 'Two minimalist smoked-black glass perfume bottles with brushed gold caps on dark obsidian stone',
    tag: 'Bespoke Layering',
    caption: 'Obsidian Duo — Architectural Layering Pair',
    description:
      'Complementary compositions engineered to be worn together: a mineral woody base beneath a luminous spiced floral veil that evolves over eight hours on skin.',
    details: [
      { label: 'Fragrance Family', value: 'Woody Musk & Amber Floral' },
      { label: 'Key Notes', value: 'Cashmeran, White Cedar, Pink Pepper' },
      { label: 'Collection Role', value: 'Custom Scent Architecture' },
    ],
  },
  vanilla: {
    id: 'vanilla',
    src: blogVanilla,
    alt: 'Cognac-amber rectangular perfume bottle on dark espresso leather beside vanilla pods and star anise',
    tag: 'Spiced Gourmand',
    caption: 'Madagascar Vanilla & Dark Suede — Autumn Reserve',
    description:
      'Roasted Madagascar vanilla bean steeped with crushed star anise and supple dark suede, creating an enveloping warmth tailored for crisp autumn and winter nights.',
    details: [
      { label: 'Fragrance Family', value: 'Warm Spiced Gourmand' },
      { label: 'Key Notes', value: 'Bourbon Vanilla, Star Anise, Dark Suede' },
      { label: 'Collection Role', value: 'Cold-Weather Comfort' },
    ],
  },
  extrait: {
    id: 'extrait',
    src: blogExtrait,
    alt: 'Faceted crystal extrait de parfum flacon with ornate gold collar beside raw amber resin crystals',
    tag: 'Extrait de Parfum',
    caption: 'Pure Amber Resin Extrait — 32% Oil Concentration',
    description:
      'High-concentration extrait macerated in small oak-rested batches with fossilized Baltic amber, golden labdanum, and balsamic benzoin for extraordinary skin tenacity.',
    details: [
      { label: 'Fragrance Family', value: 'Pure Amber & Balsam' },
      { label: 'Key Notes', value: 'Labdanum, Raw Amber, Smoked Benzoin' },
      { label: 'Collection Role', value: 'High-Tenacity Extrait' },
    ],
  },
}

/**
 * 10 curated luxury fragrance articles for the Local Face editorial blog.
 * Post 1 preserves the original layout and copy; Posts 2–10 offer distinct layouts and perfume themes.
 */
export const BLOG_POSTS = [
  {
    id: '1',
    layout: 'classic',
    date: 'January 5, 2023',
    category: 'Perfume Collections',
    readTime: '6 min read',
    author: 'Laura Smith',
    title: 'The Art of Curating a Luxury Perfume Collection:',
    titleAccent: 'A Symphony of Scents and Stories',
    heroImageId: 'hero',
    intro:
      'Welcome, fragrance aficionados, to an exquisite journey into the captivating world of luxury perfume collections. A symphony of scents awaits as we delve into the art of curating a fragrance collection that reflects your essence, evokes cherished memories, and embraces the finest olfactory masterpieces. Just as a maestro conducts an orchestra, we invite you to become the conductor of your very own perfume symphony.',
    openingSection: {
      title: 'The Perfume Collection: A Personal Overture',
      body: "A perfume collection is more than an assortment of fragrances; it is a reflection of your personality, your life's chapters, and the emotions that define you. As you embark on this aromatic voyage, consider what scents resonate with your soul, whisking you away to cherished moments and uncharted dreams. Each fragrance in your collection will tell a unique story, narrated by the notes that gracefully dance upon your skin.",
    },
    leftImageId: 'citrus',
    citrusPairSections: [
      {
        title: 'The Overture: Discovering Your Signature Scent',
        body: 'The journey to curating a luxury perfume collection begins with finding your signature scent—the one that feels like an olfactory extension of your being. Take time to explore different fragrance families, from opulent florals to mysterious orientals, to discover the notes that harmonize perfectly with your skin chemistry. This will be the foundation upon which you build your enchanting symphony of scents.',
      },
      {
        title: 'Commemorating Milestones',
        body: "Just as the notes of a melody create beautiful harmonies, certain fragrances can encapsulate significant moments in your life. Whether it's a celebration of love, a momentous achievement, or a cherished memory with a loved one, select perfumes that become olfactory milestones. With each spritz, you'll be transported back in time, reliving the emotions that weave your life's narrative.",
      },
    ],
    middleSections: [
      {
        title: 'Exploring the Fragrance Palette',
        body: "As you continue composing your collection, it's essential to explore a diverse fragrance palette. Include scents that embody contrasting moods and evoke emotions ranging from serenity to exuberance. From the freshness of citrusy top notes to the warm embrace of rich base notes, each perfume adds a unique hue to your olfactory canvas.",
      },
      {
        title: 'Embracing Niche Gems',
        body: 'Just as a symphony benefits from unique instruments, your collection can be enriched by the discovery of niche perfumes and artisanal creations. Venture beyond the mainstream, and explore the creations of master perfumers who pour their heart and soul into crafting distinctive scents. These hidden gems add an air of exclusivity to your olfactory repertoire.',
      },
    ],
    trioPairSections: [
      {
        title: 'Perfume as an Art Form',
        body: 'Perfume is not merely a product; it is an art form that captivates the senses and transcends time. Take a moment to appreciate the artistry behind each perfume, the skill of the perfumer in blending notes, and the emotions they convey through fragrance. Embrace the poetry in each bottle, and your collection will become an ode to the beauty of scent.',
      },
      {
        title: 'Displaying Your Symphony of Scents',
        body: 'The grand finale of your perfume symphony lies in the elegant presentation of your collection. A tastefully curated display showcases the artistry of perfume bottles, transforming your collection into an aesthetic marvel. Whether nestled on a vintage vanity or arranged in a custom-made perfume cabinet, your fragrant ensemble becomes an exquisite visual and olfactory experience.',
      },
    ],
    rightImageId: 'trio',
    closing:
      "Dear perfume connoisseurs, may this guide inspire you to embark on a journey of curating a luxury perfume collection that harmonizes with your soul. As you add each new fragrance to your symphony, you'll find that your collection becomes more than an assemblage of scents—it becomes a masterpiece of memories, emotions, and the art of perfumery.",
    signOff: 'Happy curating!',
  },
  {
    id: '2',
    layout: 'spotlight',
    date: 'February 14, 2023',
    category: 'Oriental & Oud',
    readTime: '7 min read',
    author: 'Marcus Vance',
    title: 'Midnight Oud and Saffron:',
    titleAccent: 'Understanding the Soul of Smoky Resin Perfumes',
    heroImageId: 'oud',
    secondaryImageId: 'extrait',
    intro:
      'Few raw materials in haute parfumerie command as much reverence as agarwood—known across the world as oud. Born when tropical Aquilaria trees produce a dark, aromatic resin to heal themselves, oud carries centuries of ritual, mystery, and unmistakable presence.',
    pullQuote:
      'True oud never announces itself all at once; it smolders slowly, revealing leather, warm spice, and sacred smoke hour after hour.',
    notePyramid: [
      { tier: 'Top Notes', notes: 'Kashmiri Saffron, Black Cardamom, Bergamot Peel' },
      { tier: 'Heart Notes', notes: 'Aged Assam Oud, Damask Rose, Myrrh Tears' },
      { tier: 'Base Notes', notes: 'Smoked Labdanum, Atlas Cedar, Dark Musk' },
    ],
    sections: [
      {
        title: 'Why Saffron Awakens Agarwood',
        body: 'Saffron brings a luminous, almost metallic-leather sharpness that lifts dense agarwood off the skin. Instead of feeling heavy or opaque, the opening shimmers like embers against slate, inviting the wearer closer before the smoky heart unfurls.',
      },
      {
        title: 'Wearing Resins with Restraint',
        body: 'Rich resinous perfumes thrive on warmth and space. A single mist behind the collar or on the inner wrist allows body heat to diffuse the balsamic trail gradually without overwhelming an intimate evening setting.',
      },
      {
        title: 'Building Depth with Ambergris & Balsams',
        body: 'Master perfumers soften oud’s rugged edges using sweet benzoin, tonka bean, or salted ambergris. This contrast between dry wood smoke and golden resin is what transforms a raw ingredient into wearable nocturnal luxury.',
      },
    ],
    closing:
      'Whether it marks your first foray into Middle Eastern perfumery or anchors an existing dark-wood shelf, a well-balanced oud and saffron composition remains an unforgettable signature for crisp evenings.',
    signOff: 'Until the next ember fades,',
  },
  {
    id: '3',
    layout: 'split-hero',
    date: 'March 22, 2023',
    category: 'Layering Rituals',
    readTime: '5 min read',
    author: 'Elena Rostova',
    title: 'The Quiet Alchemy of Scent Layering:',
    titleAccent: 'Pairing Woods, Florals, and Musks',
    heroImageId: 'layering',
    secondaryImageId: 'trio',
    intro:
      'Layering is not about spraying two loud fragrances at random—it is architectural composition on skin. By pairing a structured, long-wearing base with a translucent upper veil, you create a personal accord that exists nowhere else.',
    layeringRecipes: [
      {
        step: '01',
        name: 'Anchor with Dry Woods',
        detail: 'Start with a clean cedar, sandalwood, or vetiver base on pulse points to create longevity and structure.',
      },
      {
        step: '02',
        name: 'Lift with Bright Citrus or Floral',
        detail: 'Wait sixty seconds, then mist neroli, blood orange, or airy iris across the collarbone for radiance.',
      },
      {
        step: '03',
        name: 'Soften with Skin Musk',
        detail: 'Finish with a drop of ambroxan or cashmeran to fuse both compositions into a seamless aura.',
      },
    ],
    sections: [
      {
        title: 'Heaviest Notes Go First',
        body: 'Always apply denser resins, vanilla, or woods closest to the skin before misting volatile citrus or delicate white florals above them. Giving the base a minute to settle prevents alcohol from muddying the top notes.',
      },
      {
        title: 'Respect Negative Space',
        body: 'The most memorable layered combinations rely on contrast rather than volume. Pair one linear minimalist scent with one multifaceted floral so neither competes for the same aromatic frequency.',
      },
    ],
    closing:
      'With only three or four thoughtfully chosen bottles, scent layering unlocks dozens of bespoke moods tailored to weather, attire, and hour of day.',
    signOff: 'Craft your own signature,',
  },
  {
    id: '4',
    layout: 'gallery-focus',
    date: 'May 8, 2023',
    category: 'Seasonal Wardrobes',
    readTime: '6 min read',
    author: 'Julian Mercer',
    title: 'Sunlit Bergamot and Sea Salt:',
    titleAccent: 'Crafting an Effortless Warm-Weather Signature',
    heroImageId: 'citrus',
    secondaryImageId: 'layering',
    intro:
      'High temperatures amplify every molecule on skin, turning winter powerhouses overpowering in seconds. Warm-weather luxury demands clarity: cold-pressed Calabrian bergamot, crisp neroli petals, and mineral woods that breathe effortlessly in sunlight.',
    highlights: [
      { label: 'Ideal Climate', value: '22°C – 35°C Sunlit Days' },
      { label: 'Core Accord', value: 'Blood Orange, Neroli & Mineral Salt' },
      { label: 'Wear Pattern', value: 'Crisp Morning Refresh & Linen Mist' },
    ],
    sections: [
      {
        title: 'Why Citrus Fades—and How Niche Houses Fix It',
        body: 'Traditional citrus oils evaporate quickly because their molecules are light. Modern perfumers anchor blood orange and bergamot onto white cedar, ambroxan, and petitgrain twigs so the freshness lingers well into late afternoon.',
      },
      {
        title: 'Volcanic Stone Meets White Blossom',
        body: 'Adding a mineral or salted-stone facet gives floral citrus an unexpected edge. Instead of smelling overly sweet, orange blossom turns crisp, coastal, and quietly tailored.',
      },
      {
        title: 'Refreshing Through the Day',
        body: 'Carry a 10ml travel atomizer during summer months. A light reapplication before sunset revives the sparkling top notes while mingling gracefully with the woody dry-down already on your skin.',
      },
    ],
    closing:
      'A radiant citrus-woody fragrance proves that lightness and sophistication are never opposites—in warm air, clarity is the ultimate luxury.',
    signOff: 'Stay luminous,',
  },
  {
    id: '5',
    layout: 'noir-editorial',
    date: 'June 19, 2023',
    category: 'Floral Noir',
    readTime: '6 min read',
    author: 'Camille Laurent',
    title: 'Velvet Rose After Dusk:',
    titleAccent: 'How Dark Florals Redefine Evening Elegance',
    heroImageId: 'hero',
    secondaryImageId: 'oud',
    intro:
      'Forget powdery daytime bouquets. In the hands of contemporary perfumers, rose steps out of sunlit gardens into midnight velvet—steeped in black pepper, roasted patchouli, and smoky incense.',
    pullQuote:
      'When rose is stripped of sugar and draped in dark woods, it becomes one of the sharpest, most genderless statements in perfumery.',
    sections: [
      {
        title: 'The Architecture of a Dark Rose',
        body: 'Turkish and Damask rose absolutes naturally carry honeyed spice and wine-like depth. When paired with clove bud, blackcurrant leaf, and dark cocoa, the petal feels thick, shadowed, and tactile.',
      },
      {
        title: 'Patchouli as Shadow and Frame',
        body: 'Heart of patchouli removes the earthy camphor of raw leaves while preserving rich dark chocolate warmth. Beneath rose, it acts like a velvet curtain behind a spotlight.',
      },
      {
        title: 'Dressing the Occasion',
        body: 'Dark florals belong beside tailored black wool, silk eveningwear, and candlelit rooms. Their projection stays magnetic within arm’s reach—intimate yet impossible to ignore.',
      },
    ],
    closing:
      'If you have ever dismissed floral fragrances as too delicate, seek out a spiced noir rose—it may become the boldest bottle on your shelf.',
    signOff: 'In velvet and ember,',
  },
  {
    id: '6',
    layout: 'conc-guide',
    date: 'August 3, 2023',
    category: 'Perfumery Craft',
    readTime: '8 min read',
    author: 'Henrik Lindqvist',
    title: 'Eau de Parfum to Extrait:',
    titleAccent: 'Decoding Concentration, Sillage, and Longevity',
    heroImageId: 'extrait',
    secondaryImageId: 'vanilla',
    intro:
      'Stepping up to a fragrance counter, collectors often assume higher perfume oil concentration simply means a louder scent. In reality, concentration transforms texture, pacing, and how closely a perfume hugs the skin.',
    concentrations: [
      {
        grade: 'Eau de Toilette',
        oil: '8% – 12% Aromatic Oils',
        trait: 'Brisk, airy projection with radiant citrus or herbal opening; wears 3–5 hours.',
      },
      {
        grade: 'Eau de Parfum',
        oil: '15% – 20% Aromatic Oils',
        trait: 'Balanced heart and base evolution for all-day versatility; wears 6–8 hours.',
      },
      {
        grade: 'Extrait de Parfum',
        oil: '25% – 35% Aromatic Oils',
        trait: 'Dense, velvety skin aura with minimal alcohol flash and 10+ hours of depth.',
      },
    ],
    sections: [
      {
        title: 'Why Extrait Feels Closer, Not Louder',
        body: 'Because extraits contain less evaporating alcohol, they do not blast across a room in the first five minutes. Instead, raw resins, iris butter, and amber melt slowly into your natural skin oils.',
      },
      {
        title: 'Choosing the Right Strength for Your Wardrobe',
        body: 'Keep an Eau de Toilette or crisp Eau de Parfum for bright daytime movement, and reserve Extrait de Parfum for moments when you want slow-burning intimacy from dusk past midnight.',
      },
    ],
    closing:
      'Understanding concentration lets you choose fragrances with precision—matching not just the notes you love, but the exact tempo of your day.',
    signOff: 'Precision in every drop,',
  },
  {
    id: '7',
    layout: 'warm-gourmand',
    date: 'September 27, 2023',
    category: 'Autumn & Winter',
    readTime: '6 min read',
    author: 'Sienna Thorne',
    title: 'Smoked Vanilla and Suede:',
    titleAccent: 'Why Cozy Gourmands Dominate Autumn Evenings',
    heroImageId: 'vanilla',
    secondaryImageId: 'extrait',
    intro:
      'As autumn air turns sharp, our olfactory cravings shift toward tactile warmth. Modern luxury gourmands move far beyond sugary patisserie, tempering real vanilla bean pods with toasted spices, roasted woods, and supple dark leather.',
    pullQuote:
      'Grown-up vanilla tastes nothing like frosting—it smells like charred oak barrels, dark spice, and the lining of a vintage suede jacket.',
    sections: [
      {
        title: 'The Complexity of Real Vanilla Caviar',
        body: 'Natural Bourbon vanilla tincture holds hundreds of aromatic compounds—some boozy and rum-like, others smoky, phenolic, and subtly woody. Paired with star anise or cardamom, it gains instant architectural poise.',
      },
      {
        title: 'Leather and Woods Keep Sweetness Grounded',
        body: 'By threading birch-tar suede, guaiac wood, or roasted coffee bean through vanilla, perfumers create tension. The sweet warmth comforts while the smoky leather adds sharp tailoring.',
      },
      {
        title: 'Scenting Wool and Cashmere',
        body: 'Cold-weather gourmands cling beautifully to natural fibers. A light mist on the inside of a scarf leaves a gentle, comforting trace that greets you every time you step outdoors.',
      },
    ],
    closing:
      'Rich, spiced, and endlessly inviting, smoked vanilla and suede turn chilly evenings into an indulgence you can wear.',
    signOff: 'Warmly yours,',
  },
  {
    id: '8',
    layout: 'botanical-grid',
    date: 'November 11, 2023',
    category: 'Woody & Botanical',
    readTime: '6 min read',
    author: 'David Sterling',
    title: 'Rooted in Vetiver:',
    titleAccent: 'The Crisp Architecture of Green and Earthy Fragrances',
    heroImageId: 'trio',
    secondaryImageId: 'citrus',
    intro:
      'Unlike sweet woods or heady florals, vetiver comes from deep, tangled grass roots harvested in Haiti and Java. Its scent captures cool rain on soil, snapped green stems, and dry citrus rind—making it the backbone of effortless sophistication.',
    botanicals: [
      {
        name: 'Haitian Vetiver',
        origin: 'Clean, bright & lightly smoky',
        note: 'Ideal for daytime tailoring with grapefruit peel and crisp cedar.',
      },
      {
        name: 'Javanese Vetiver',
        origin: 'Dark, earthy & peat-rich',
        note: 'Brings raw root depth when paired with black pepper and oakmoss.',
      },
      {
        name: 'Atlas Cedar & Cypress',
        origin: 'Dry, resinous & architectural',
        note: 'Extends vetiver’s cool green clarity into a grounded woody trail.',
      },
    ],
    sections: [
      {
        title: 'Green Without Being Grassy',
        body: 'Masterful green compositions avoid smelling like crushed lawn clippings by balancing galbanum or fig leaf with dry iris root and white pepper. The effect feels architectural, calm, and impeccably clean.',
      },
      {
        title: 'The Year-Round Chameleon',
        body: 'Vetiver adapts remarkably to humidity and temperature. In spring it sparkles with bitter citrus; in November rain, its smoky root facets step forward like damp forest floor.',
      },
    ],
    closing:
      'Every balanced perfume library needs at least one unapologetically green, root-driven bottle—a quiet reset for the senses.',
    signOff: 'Stay grounded,',
  },
  {
    id: '9',
    layout: 'collector-archive',
    date: 'January 18, 2024',
    category: 'Collector Care',
    readTime: '5 min read',
    author: 'Nadia Al-Mansoor',
    title: 'Preserving Liquid Poetry:',
    titleAccent: 'Light, Temperature, and Storing Rare Vintage Bottles',
    heroImageId: 'layering',
    secondaryImageId: 'hero',
    intro:
      'A cherished bottle of extrait or discontinued vintage perfume is living chemistry. While fine fragrances can mature gracefully over decades, harsh light, steam, and temperature swings quietly erode delicate top notes.',
    careRules: [
      {
        rule: '01 · Darkness First',
        detail: 'UV rays break down fragile citrus esters and floral molecules. Keep flacons in closed drawers, walnut cabinets, or original boxes.',
      },
      {
        rule: '02 · Cool & Constant',
        detail: 'Aim for a steady 15°C–20°C away from radiators, sunny windowsills, and steamy bathroom shelves.',
      },
      {
        rule: '03 · Upright & Sealed',
        detail: 'Always store bottles upright with caps firmly seated to minimize oxygen exposure inside the neck.',
      },
      {
        rule: '04 · Decant Wisely',
        detail: 'For rare splash bottles, decant small 5ml travel portions so the main vessel stays undisturbed.',
      },
    ],
    sections: [
      {
        title: 'Recognizing Healthy Maceration vs. Oxidation',
        body: 'Natural vanilla and amber juices naturally deepen toward cognac over time—often becoming smoother and richer. True spoilage, by contrast, announces itself through sharp vinegar-like top notes or flat, metallic sharpness.',
      },
      {
        title: 'Designing a Collector Sanctuary',
        body: 'Dedicated darkened shelving turns preservation into ritual. Opening a cool walnut cabinet to select your morning scent protects both the art inside the glass and the memories tied to each flacon.',
      },
    ],
    closing:
      'Treat your bottles with museum-grade quietness, and your favorite compositions will reward you for years—even decades—to come.',
    signOff: 'Preserve the craft,',
  },
  {
    id: '10',
    layout: 'artisan-finale',
    date: 'March 4, 2024',
    category: 'Artisan Houses',
    readTime: '7 min read',
    author: 'Laura Smith',
    title: 'From Grasse Petals to Crystal Flacons:',
    titleAccent: 'Inside Small-Batch Artisanal Perfumery',
    heroImageId: 'trio',
    secondaryImageId: 'oud',
    intro:
      'Behind every extraordinary niche bottle lies an unhurried human story: dawn-picked jasmine in Grasse, months of cold maceration in dark vats, and hand-finished crystal flacons numbered in small editions.',
    pullQuote:
      'Mass-market scents chase instant consensus; artisanal perfumery dares to leave edges, texture, and soul inside the bottle.',
    sections: [
      {
        title: 'Harvesting at First Light',
        body: 'Delicate blossoms like night-blooming jasmine and May rose reach peak aromatic oil before the sun climbs. Harvesters gather petals by hand at dawn so the extractions capture honeyed vibrancy rather than heat-wilted flatness.',
      },
      {
        title: 'The Patience of Maceration',
        body: 'Once raw naturals and fine aroma molecules are blended, small houses rest the concentrate for weeks or months before bottling. This quiet pause allows sharp notes to marry into a seamless whole.',
      },
      {
        title: 'Flacons Worth Keeping Forever',
        body: 'From hand-painted botanical glasswork to heavy faceted crystal, artisanal presentation honors the liquid within. As you close this ten-part journal, remember that the finest collection is never the largest—it is the one chosen with intention.',
      },
    ],
    closing:
      'Thank you for exploring our ten-chapter journal into luxury perfumery. Whether you return to Chapter One or discover a new signature note tomorrow, let every fragrance mark your story.',
    signOff: 'With timeless elegance,',
  },
]

export const getBlogPostById = (id) => {
  if (!id) return BLOG_POSTS[0]
  return BLOG_POSTS.find((post) => post.id === String(id)) || BLOG_POSTS[0]
}
