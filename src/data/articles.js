// Blog articles from the Figma. Title and text live in i18n.js -> articles[id].
import lavender from '../assets/articles/lavender.webp'
import curating from '../assets/articles/curating.webp'
import rose from '../assets/articles/rose.webp'
import signature from '../assets/articles/signature.webp'
import notes from '../assets/articles/notes.webp'
import history from '../assets/articles/history.webp'

// Order on the Home page "Latest Articles" slider (first three = Figma Home page).
export const articles = [
  { id: 'lavender', post: 4, image: lavender },
  { id: 'curating', post: 2, image: curating },
  { id: 'rose', post: 6, image: rose },
  { id: 'signature', post: 1, image: signature },
  { id: 'notes', post: 3, image: notes },
  { id: 'history', post: 5, image: history },
]
