// Journal articles as cards of the /blog list. They open as their own page, /blog/:id.
// Chapter 1 is left out of the list: it is the same text as article 2 in ../posts.js.
import { BLOG_IMAGES, BLOG_POSTS } from './posts.js'

const category = {
  'Oriental & Oud': 'Fragrance Notes',
  'Layering Rituals': 'Perfume Guides',
  'Seasonal Wardrobes': 'Perfume Guides',
  'Floral Noir': 'Fragrance Notes',
  'Perfumery Craft': 'Perfume Guides',
  'Autumn & Winter': 'Fragrance Notes',
  'Woody & Botanical': 'Fragrance Notes',
  'Collector Care': 'Perfume Collections',
  'Artisan Houses': 'Perfume Collections',
}

const isoDate = (text) => {
  const d = new Date(text)
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('-')
}

export const JOURNAL_CARDS = BLOG_POSTS.slice(1).map((post) => ({
  id: 100 + Number(post.id),
  to: `/blog/${post.id}`,
  title: `${post.title} ${post.titleAccent}`,
  excerpt: post.intro,
  image: BLOG_IMAGES[post.heroImageId].src,
  category: category[post.category],
  date: isoDate(post.date),
  minutes: parseInt(post.readTime, 10),
}))
