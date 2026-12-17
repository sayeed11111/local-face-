import { BLOG_IMAGES } from './posts.js'

/** Renders a heading and body paragraph block with consistent editorial typography. */
export function ArticleSection({ title, body }) {
  return (
    <section>
      <h2 className="text-[18px] sm:text-[20px] md:text-[22px] font-normal text-white tracking-[-0.01em] mb-3">
        {title}
      </h2>
      <p className="text-[14px] sm:text-[15px] md:text-[16px] leading-[1.7] text-[#E0E0E0] font-light">
        {body}
      </p>
    </section>
  )
}

/** Renders an interactive blog image with subtle ambient shadow, smooth hover zoom, and URL param navigation. */
export function BlogImage({ image, imgClassName, isSelected, onSelect }) {
  if (!image) return null

  return (
    <button
      type="button"
      onClick={() => onSelect(image.id)}
      aria-label={`View ${image.caption}`}
      className={`group relative block w-full overflow-hidden cursor-pointer text-left transition-all duration-500 ease-out shadow-[0_14px_38px_rgba(255,255,255,0.06)] hover:shadow-[0_20px_50px_rgba(218,165,92,0.22)] focus:outline-none ${
        isSelected ? 'ring-1 ring-[#d4a36a]/70 shadow-[0_20px_55px_rgba(218,165,92,0.28)]' : ''
      }`}
    >
      <img
        src={image.src}
        alt={image.alt}
        className={`${imgClassName} transition-transform duration-500 ease-out group-hover:scale-[1.03] group-hover:brightness-105`}
      />
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </button>
  )
}

/** Editorial pull quote framed in subtle warm gold and hairlines. */
function PullQuote({ quote }) {
  return (
    <blockquote className="border-l-2 border-[#d4a36a]/70 pl-5 py-2 text-[16px] sm:text-[18px] leading-[1.65] text-white/90 font-light italic">
      “{quote}”
    </blockquote>
  )
}

/** Renders the closing paragraph and author sign-off shared across article layouts. */
function ArticleClosing({ closing, signOff, author }) {
  return (
    <div className="mt-10 md:mt-14">
      <p className="text-[14px] sm:text-[15px] md:text-[16px] leading-[1.7] text-[#E0E0E0] font-light">
        {closing}
      </p>
      <div className="mt-7 md:mt-9 text-[14px] sm:text-[15px] md:text-[16px] leading-[1.6] text-[#E0E0E0] font-light">
        <p>{signOff}</p>
        <p className="text-white">{author}</p>
      </div>
    </div>
  )
}

/** Classic layout preserving the original Local Face flagship article structure. */
function ClassicBody({ post, imgId, onSelectImage }) {
  return (
    <>
      <p className="text-[14px] sm:text-[15px] md:text-[16px] leading-[1.7] text-[#E0E0E0] font-light">
        {post.intro}
      </p>

      <div className="mt-9 md:mt-11">
        <ArticleSection title={post.openingSection.title} body={post.openingSection.body} />
      </div>

      <div className="mt-10 md:mt-14 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 lg:gap-16 items-center">
        <div className="md:col-span-5">
          <BlogImage
            image={BLOG_IMAGES[post.leftImageId]}
            isSelected={imgId === post.leftImageId}
            onSelect={onSelectImage}
            imgClassName="w-full aspect-square object-cover block"
          />
        </div>
        <div className="md:col-span-7 space-y-8 md:space-y-10">
          {post.citrusPairSections.map((section) => (
            <ArticleSection key={section.title} title={section.title} body={section.body} />
          ))}
        </div>
      </div>

      <div className="mt-10 md:mt-14 space-y-9 md:space-y-11">
        {post.middleSections.map((section) => (
          <ArticleSection key={section.title} title={section.title} body={section.body} />
        ))}
      </div>

      <div className="mt-10 md:mt-14 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 lg:gap-16 items-center">
        <div className="md:col-span-6 space-y-8 md:space-y-10">
          {post.trioPairSections.map((section) => (
            <ArticleSection key={section.title} title={section.title} body={section.body} />
          ))}
        </div>
        <div className="md:col-span-6">
          <BlogImage
            image={BLOG_IMAGES[post.rightImageId]}
            isSelected={imgId === post.rightImageId}
            onSelect={onSelectImage}
            imgClassName="w-full aspect-[4/3] object-cover block"
          />
        </div>
      </div>

      <ArticleClosing closing={post.closing} signOff={post.signOff} author={post.author} />
    </>
  )
}

/** Layout for Posts 2, 5, 7, 10 featuring pull-quotes, note pyramids, and varied split grids. */
function EditorialVariantBody({ post, imgId, onSelectImage }) {
  const secondaryImage = BLOG_IMAGES[post.secondaryImageId]

  return (
    <>
      {/* Intro + optional PullQuote */}
      {post.pullQuote ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <p className="lg:col-span-7 text-[14px] sm:text-[15px] md:text-[16px] leading-[1.75] text-[#E0E0E0] font-light">
            {post.intro}
          </p>
          <div className="lg:col-span-5 bg-white/[0.02] border border-white/10 p-5 sm:p-6">
            <PullQuote quote={post.pullQuote} />
          </div>
        </div>
      ) : (
        <p className="text-[14px] sm:text-[15px] md:text-[16px] leading-[1.75] text-[#E0E0E0] font-light max-w-3xl">
          {post.intro}
        </p>
      )}

      {/* Optional 3-column structural grid (Note Pyramid / Layering / Highlights / Concentrations / Botanicals) */}
      {post.notePyramid && (
        <div className="mt-10 md:mt-14 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {post.notePyramid.map((item) => (
            <div key={item.tier} className="border border-white/10 bg-white/[0.02] p-5">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#d4a36a]">{item.tier}</p>
              <p className="mt-2 text-[14px] sm:text-[15px] leading-[1.6] text-white font-light">
                {item.notes}
              </p>
            </div>
          ))}
        </div>
      )}

      {post.layeringRecipes && (
        <div className="mt-10 md:mt-14 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {post.layeringRecipes.map((recipe) => (
            <div key={recipe.step} className="border border-white/10 bg-white/[0.02] p-5 sm:p-6">
              <span className="text-[12px] tracking-[0.2em] text-[#d4a36a]">{recipe.step}</span>
              <h3 className="mt-2 text-[17px] font-normal text-white">{recipe.name}</h3>
              <p className="mt-2 text-[13px] sm:text-[14px] leading-[1.65] text-[#D4D4D4] font-light">
                {recipe.detail}
              </p>
            </div>
          ))}
        </div>
      )}

      {post.highlights && (
        <div className="mt-10 md:mt-14 grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-white/10 py-6">
          {post.highlights.map((item) => (
            <div key={item.label}>
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#9A9A9A]">{item.label}</p>
              <p className="mt-1.5 text-[15px] text-[#d4a36a] font-light">{item.value}</p>
            </div>
          ))}
        </div>
      )}

      {post.concentrations && (
        <div className="mt-10 md:mt-14 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {post.concentrations.map((tier) => (
            <div key={tier.grade} className="border border-white/10 bg-white/[0.02] p-5 sm:p-6">
              <h3 className="text-[17px] font-normal text-white">{tier.grade}</h3>
              <p className="mt-1 text-[12px] uppercase tracking-[0.14em] text-[#d4a36a]">{tier.oil}</p>
              <p className="mt-3 text-[13px] sm:text-[14px] leading-[1.65] text-[#D4D4D4] font-light">
                {tier.trait}
              </p>
            </div>
          ))}
        </div>
      )}

      {post.botanicals && (
        <div className="mt-10 md:mt-14 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {post.botanicals.map((item) => (
            <div key={item.name} className="border border-white/10 bg-white/[0.02] p-5">
              <h3 className="text-[17px] font-normal text-white">{item.name}</h3>
              <p className="mt-1 text-[12px] text-[#d4a36a] font-light">{item.origin}</p>
              <p className="mt-2.5 text-[13px] sm:text-[14px] leading-[1.6] text-[#D4D4D4] font-light">
                {item.note}
              </p>
            </div>
          ))}
        </div>
      )}

      {post.careRules && (
        <div className="mt-10 md:mt-14 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {post.careRules.map((item) => (
            <div key={item.rule} className="border border-white/10 bg-white/[0.02] p-5">
              <p className="text-[12px] uppercase tracking-[0.16em] text-[#d4a36a]">{item.rule}</p>
              <p className="mt-2 text-[14px] leading-[1.65] text-[#E0E0E0] font-light">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Sections + Secondary Image arranged asymmetrically according to layout */}
      <div className="mt-10 md:mt-14 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 lg:gap-16 items-center">
        {post.layout === 'gallery-focus' || post.layout === 'conc-guide' || post.layout === 'collector-archive' ? (
          <>
            <div className="md:col-span-5">
              <BlogImage
                image={secondaryImage}
                isSelected={imgId === post.secondaryImageId}
                onSelect={onSelectImage}
                imgClassName="w-full aspect-[4/5] object-cover block"
              />
            </div>
            <div className="md:col-span-7 space-y-8 md:space-y-10">
              {post.sections.map((section) => (
                <ArticleSection key={section.title} title={section.title} body={section.body} />
              ))}
            </div>
          </>
        ) : (
          <>
            <div className="md:col-span-7 space-y-8 md:space-y-10">
              {post.sections.map((section) => (
                <ArticleSection key={section.title} title={section.title} body={section.body} />
              ))}
            </div>
            <div className="md:col-span-5">
              <BlogImage
                image={secondaryImage}
                isSelected={imgId === post.secondaryImageId}
                onSelect={onSelectImage}
                imgClassName="w-full aspect-[4/3] object-cover block"
              />
            </div>
          </>
        )}
      </div>

      <ArticleClosing closing={post.closing} signOff={post.signOff} author={post.author} />
    </>
  )
}

/** Renders the top header & hero banner with subtle structural variation per layout. */
export function PostHeroHeader({ post, totalPosts, postIndex, imgId, onSelectImage }) {
  const heroImage = BLOG_IMAGES[post.heroImageId]

  if (post.layout === 'split-hero') {
    return (
      <div className="max-w-[1320px] mx-auto px-6 sm:px-10 lg:px-14 pt-10 md:pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <header className="lg:col-span-5 text-left">
            <p className="text-[12px] uppercase tracking-[0.18em] text-[#d4a36a]">
              Chapter {String(postIndex + 1).padStart(2, '0')} of {totalPosts} · {post.category}
            </p>
            <p className="mt-2 text-[13px] md:text-[14px] text-[#C8C8C8] font-light">
              {post.date} · {post.readTime}
            </p>
            <h1 className="mt-5 text-[26px] sm:text-[32px] md:text-[38px] font-normal text-white leading-[1.24] tracking-[-0.01em]">
              {post.title}{' '}
              <span className="block text-[#E5E5E5] mt-1">{post.titleAccent}</span>
            </h1>
          </header>
          <div className="lg:col-span-7">
            <BlogImage
              image={heroImage}
              isSelected={imgId === post.heroImageId}
              onSelect={onSelectImage}
              imgClassName="w-full aspect-[16/9] object-cover object-center block"
            />
          </div>
        </div>
      </div>
    )
  }

  return (
    <>
      <header className="max-w-[960px] mx-auto px-6 pt-10 pb-8 md:pt-14 md:pb-12 text-center">
        {post.layout !== 'classic' && (
          <p className="mb-3 text-[11px] sm:text-[12px] uppercase tracking-[0.2em] text-[#d4a36a]">
            Chapter {String(postIndex + 1).padStart(2, '0')} / {totalPosts}
          </p>
        )}
        <p className="text-[13px] md:text-[15px] text-[#C8C8C8] font-light">
          {post.date}
          {post.layout !== 'classic' && post.readTime ? ` · ${post.readTime}` : ''}
        </p>
        <p className="mt-1.5 text-[13px] md:text-[15px] text-[#C8C8C8] font-light">
          {post.category}
        </p>
        <h1 className="mt-6 md:mt-7 text-[24px] sm:text-[32px] md:text-[38px] lg:text-[42px] font-normal text-white leading-[1.28] tracking-[-0.01em]">
          {post.title}
          <br className="hidden sm:inline" /> {post.titleAccent}
        </h1>
      </header>

      <div
        className={
          post.layout === 'noir-editorial'
            ? 'w-full max-w-[1160px] mx-auto px-6'
            : 'w-full max-w-[1440px] mx-auto'
        }
      >
        <BlogImage
          image={heroImage}
          isSelected={imgId === post.heroImageId}
          onSelect={onSelectImage}
          imgClassName={
            post.layout === 'noir-editorial'
              ? 'w-full aspect-[16/8] object-cover object-center block border border-white/10'
              : 'w-full aspect-[16/7.2] sm:aspect-[16/6.8] object-cover object-center block'
          }
        />
      </div>
    </>
  )
}

/** Dispatches the article body renderer based on the post's layout variant. */
export function PostBody({ post, imgId, onSelectImage }) {
  if (post.layout === 'classic') {
    return <ClassicBody post={post} imgId={imgId} onSelectImage={onSelectImage} />
  }
  return <EditorialVariantBody post={post} imgId={imgId} onSelectImage={onSelectImage} />
}
