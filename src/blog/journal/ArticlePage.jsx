// Article page at /blog/:id. Written by a teammate; texts are English like the rest of the blog articles.
import { useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { BLOG_IMAGES, BLOG_POSTS } from './posts.js'
import { PostBody, PostHeroHeader } from './PostLayouts.jsx'
import NotFound from '../../pages/NotFound.jsx'
import { useBlogText } from '../texts.js'

const SOCIAL_LINKS = [
  {
    name: 'Twitter',
    bgClass: 'bg-[#1DA1F2] hover:bg-[#1a91da]',
    buildHref: (title, url) => `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
    icon: (
      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-white" aria-hidden="true">
        <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 0 0 1.88-2.37 8.59 8.59 0 0 1-2.72 1.04 4.28 4.28 0 0 0-7.29 3.9A12.14 12.14 0 0 1 3.04 4.8a4.28 4.28 0 0 0 1.32 5.71 4.24 4.24 0 0 1-1.94-.54v.05a4.28 4.28 0 0 0 3.43 4.2 4.3 4.3 0 0 1-1.93.07 4.29 4.29 0 0 0 4 2.97A8.58 8.58 0 0 1 2 19.07a12.1 12.1 0 0 0 6.56 1.92c7.88 0 12.19-6.53 12.19-12.19 0-.19 0-.37-.01-.56A8.72 8.72 0 0 0 22.46 6Z" />
      </svg>
    ),
  },
  {
    name: 'Facebook',
    bgClass: 'bg-[#3B5998] hover:bg-[#324b81]',
    buildHref: (title, url) => `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
    icon: (
      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-white" aria-hidden="true">
        <path d="M13.5 22v-8.2h2.75l.41-3.2H13.5V8.55c0-.93.26-1.56 1.59-1.56h1.7V4.13c-.3-.04-1.31-.13-2.49-.13-2.46 0-4.15 1.5-4.15 4.26v2.34H7.37v3.2h2.78V22h3.35Z" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    bgClass: 'bg-[#0077B5] hover:bg-[#006399]',
    buildHref: (title, url) => `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    icon: (
      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-white" aria-hidden="true">
        <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92ZM20.44 13.02c0-3.04-1.62-4.76-4.08-4.76-1.88 0-2.72 1.04-3.19 1.77V8.5H9.8c.04.99 0 11 0 11h3.37v-6.14c0-.33.02-.66.12-.89.26-.66.86-1.34 1.86-1.34 1.31 0 1.84 1 1.84 2.47V19.5h3.45v-6.48Z" />
      </svg>
    ),
  },
]

function ArticlePage({ post }) {
  const { imgId } = useParams()
  const navigate = useNavigate()
  const text = useBlogText()

  const currentIndex = BLOG_POSTS.indexOf(post)
  const previousPost = BLOG_POSTS[(currentIndex - 1 + BLOG_POSTS.length) % BLOG_POSTS.length]
  const nextPost = BLOG_POSTS[(currentIndex + 1) % BLOG_POSTS.length]

  const selectedImage = imgId ? BLOG_IMAGES[imgId] : null
  const basePath = `/blog/${post.id}`

  const handlePreviousClick = () => navigate(`/blog/${previousPost.id}`)
  const handleNextClick = () => navigate(`/blog/${nextPost.id}`)
  const handleSelectImage = (targetImgId) => navigate(`${basePath}/image/${targetImgId}`)
  const handleCloseModal = () => navigate(basePath, { replace: true })

  useEffect(() => {
    const before = document.title
    document.title = `${post.title} ${post.titleAccent} — Local Face`
    return () => { document.title = before }
  }, [post.title, post.titleAccent])

  useEffect(() => {
    if (!selectedImage) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        navigate(basePath, { replace: true })
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedImage, basePath, navigate])

  const shareTitle = `${post.title} ${post.titleAccent}`

  return (
    <article className="bg-black text-white min-h-screen w-full antialiased selection:bg-white/20">
      <nav aria-label="Breadcrumb" className="wrap flex gap-2.5 py-3 text-base">
        <Link to="/" className="hover:text-accent">{text.home}</Link>
        <span>/</span>
        <Link to="/blog" className="hover:text-accent">{text.blog}</Link>
        <span>/</span>
        <span className="truncate">{post.category}</span>
      </nav>

      <PostHeroHeader
        post={post}
        totalPosts={BLOG_POSTS.length}
        postIndex={currentIndex}
        imgId={imgId}
        onSelectImage={handleSelectImage}
      />

      <div className="max-w-[1260px] mx-auto px-6 sm:px-10 lg:px-14 pt-10 md:pt-14 pb-12 md:pb-16">
        <PostBody post={post} imgId={imgId} onSelectImage={handleSelectImage} />

        {/* Subtle Chapter Pagination Strip (01–10) */}
        <nav
          aria-label="Journal chapters"
          className="mt-12 md:mt-14 pt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-2"
        >
          {BLOG_POSTS.map((item, idx) => {
            const isActive = item.id === post.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(`/blog/${item.id}`)}
                aria-current={isActive ? 'page' : undefined}
                aria-label={`Chapter ${idx + 1}: ${item.category}`}
                title={`${String(idx + 1).padStart(2, '0')} · ${item.category}`}
                className={`px-2.5 py-1 text-[12px] tracking-[0.12em] border transition-colors cursor-pointer ${
                  isActive
                    ? 'border-[#d4a36a] text-[#d4a36a] bg-[#d4a36a]/10'
                    : 'border-white/10 text-[#8A8A8A] hover:text-white hover:border-white/30'
                }`}
              >
                {String(idx + 1).padStart(2, '0')}
              </button>
            )
          })}
        </nav>

        {/* Post Navigation & Social Share Bar */}
        <div className="mt-8 md:mt-10 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={handlePreviousClick}
            className="group inline-flex items-center gap-2.5 text-left text-[13px] md:text-[15px] text-[#A3A3A3] hover:text-white transition-colors cursor-pointer"
          >
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4 stroke-current fill-none shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5"
              strokeWidth="1.6"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 18l-6-6 6-6" />
            </svg>
            <span>
              <span className="block">{text.prevPost}</span>
              <span className="hidden sm:block text-[11px] text-[#737373] group-hover:text-[#d4a36a] transition-colors">
                {String(BLOG_POSTS.indexOf(previousPost) + 1).padStart(2, '0')} · {previousPost.category}
              </span>
            </span>
          </button>

          <div className="flex flex-col items-center">
            <span className="text-[13px] md:text-[15px] text-[#E0E0E0] font-light mb-2.5">
              {text.share}
            </span>
            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.name}
                  href={item.buildHref(shareTitle, window.location.href)}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Share on ${item.name}`}
                  className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors ${item.bgClass}`}
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={handleNextClick}
            className="group inline-flex items-center gap-2.5 text-right text-[13px] md:text-[15px] text-[#A3A3A3] hover:text-white transition-colors cursor-pointer"
          >
            <span>
              <span className="block">{text.nextPost}</span>
              <span className="hidden sm:block text-[11px] text-[#737373] group-hover:text-[#d4a36a] transition-colors">
                {String(BLOG_POSTS.indexOf(nextPost) + 1).padStart(2, '0')} · {nextPost.category}
              </span>
            </span>
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4 stroke-current fill-none shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
              strokeWidth="1.6"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>

      {/* Route-Synced Image Preview Modal via useParams */}
      {selectedImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedImage.caption}
          onClick={handleCloseModal}
          className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 overflow-y-auto"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative max-w-3xl w-full bg-[#0b0b0b]/95 border border-white/15 shadow-[0_24px_80px_rgba(0,0,0,0.9)] p-4 sm:p-6"
          >
            <button
              type="button"
              onClick={handleCloseModal}
              aria-label={text.close}
              className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-black/75 text-white/80 hover:text-white hover:bg-black flex items-center justify-center transition cursor-pointer"
            >
              ×
            </button>
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="w-full max-h-[55vh] object-contain mx-auto"
            />
            <div className="mt-5 pt-4 border-t border-white/10">
              <p className="text-[11px] sm:text-[12px] uppercase tracking-[0.16em] text-[#d4a36a]">
                {selectedImage.tag}
              </p>
              <h3 className="mt-1.5 text-[18px] sm:text-[21px] font-normal text-white">
                {selectedImage.caption}
              </h3>
              <p className="mt-2.5 text-[13px] sm:text-[15px] leading-[1.65] text-[#D4D4D4] font-light">
                {selectedImage.description}
              </p>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-white/10">
                {selectedImage.details.map((item) => (
                  <div key={item.label} className="bg-white/[0.03] border border-white/10 px-3 py-2.5">
                    <p className="text-[11px] uppercase tracking-wider text-[#9A9A9A]">
                      {item.label}
                    </p>
                    <p className="mt-1 text-[13px] text-white font-light">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </article>
  )
}

export default function Article() {
  const { id } = useParams()
  const post = BLOG_POSTS.find((item) => item.id === id)
  return post ? <ArticlePage key={post.id} post={post} /> : <NotFound />
}
