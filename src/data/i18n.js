/*
 * Local Face — all website texts (EN / RU / UZ), taken from the Figma file
 * "Local Face | Perfume store web UI".
 *
 * HOW TO USE IN A COMPONENT
 *   import { useI18n } from '../components/useI18n.js'
 *   const { t, fill, plural } = useI18n()
 *   t.home.hero.title                                  -> text in the current language
 *   fill(t.products.pageOf, { page: 1, total: 4 })     -> 'Page 1 of 4'
 *   plural(t.productDetail.reviewsCount, 90)           -> '90 reviews' / '90 отзывов' / '90 ta sharh'
 *
 * STRUCTURE (the same keys exist in every language)
 *   nav, header, breadcrumbs, common, footer  -> shared by every page
 *   home           -> Home page
 *   articles       -> blog articles (used on Home + Blog collection)
 *   products       -> Products list page
 *   productDetail  -> Product detail page
 *   about          -> About Us page
 *   services       -> Our Services page
 *   blog           -> Blog collection page
 *   blogPost       -> Blog post page
 *
 * RULES
 *   - Add a new text to ALL THREE languages with the same key.
 *   - Product names and person names are not translated (see data/products.js).
 *   - Uzbek uses o‘ g‘ (‘) and the ’ sign; do not type a plain ' apostrophe.
 */

export const languages = ['en', 'ru', 'uz']
export const defaultLanguage = 'en'

export const translations = {
  /* =========================================================== ENGLISH */
  en: {
    meta: { short: 'EN', name: 'English' },

    nav: { home: 'Home', shop: 'Shop', about: 'About us', services: 'Services', blog: 'Blog' },

    header: {
      search: 'Search',
      account: 'Account',
      wishlist: 'Wishlist',
      bag: 'Bag',
      menu: 'Menu',
      language: 'Language',
      searchPh: 'Search perfumes...',
      signIn: 'Sign in',
      email: 'Email',
      password: 'Password',
      hello: 'Hello, {name}!',
      signOut: 'Sign out',
      wishInfo: 'Items in your wishlist: {n}',
      bagInfo: 'Items in your bag: {n}',
      clearBag: 'Clear bag',
      noResults: 'No perfumes found',
      openBag: 'Open bag',
      wishEmpty: 'Your wishlist is empty',
    },

    breadcrumbs: { home: 'Home', products: 'Products', about: 'About Us', services: 'Services', blog: 'Blog' },

    common: {
      shopNow: 'Shop Now',
      knowMore: 'Know More',
      readMore: 'Read More',
      loadMore: 'Load More',
      sortBy: 'Sort by',
      addToBag: 'Add to Bag',
      inBag: 'In your bag',
      addToWishlist: 'Add to wishlist',
      previous: 'Previous',
      next: 'Next',
      volume: '{n}ml',
    },

    footer: {
      newsletterTitle: 'Subscribe to Our Newsletter:',
      newsletterText: 'Receive Updates on New Arrivals and Special Promotions!',
      emailPh: 'Your email here',
      submit: 'Submit',
      thanks: 'Thank you for subscribing!',
      categories: { title: 'Categories', items: ['Fashion', 'Jewelry', 'Sports', 'Electronics', 'Indoor'] },
      shopping: { title: 'Shopping', items: ['Payments', 'Delivery options', 'Buyer protection'] },
      care: { title: 'Customer care', items: ['Help center', 'Terms & Conditions', 'Privacy policy', 'Returns & refund', 'Survey & feedback'] },
      pages: { title: 'Pages', items: ['About Us', 'Shop', 'Contact Us', 'Services', 'Blog'] },
      rights: '{year} Local Face Inc. All rights reserved',
    },

    home: {
      hero: {
        title: 'Elevate Your Spirit with Victory Scented Fragrances!',
        text: 'Shop now and embrace the sweet smell of victory with Local Face.',
      },
      welcome: {
        title: 'Welcome to Local Face',
        text: 'Welcome to Local Face Perfumes, where the spirit of victory and triumph come alive through scents that empower and inspire. Our curated collection, aptly named “Victory Scented,” is a celebration of success and elegance, designed to unleash your victorious essence. Indulge in the sweet taste of triumph with captivating fragrances that tell the tale of your achievements. At Local Face, we believe that every victory deserves a signature scent, and we are dedicated to providing unforgettable fragrances that elevate your spirit and empower your journey.',
      },
      values: {
        title: 'Our Values',
        p1: 'At Local Face, our perfume retail store is built on a foundation of passion and authenticity. We believe in celebrating the individuality of every customer, providing a diverse collection of scents that resonate with their unique personality and style. Our dedicated team of fragrance enthusiasts is committed to creating a welcoming and inclusive environment, where connections are forged, and inspiration thrives.',
        p2: 'Embracing sustainability and continuous learning, Local Face strives to be more than just a shopping destination; we are a community that inspires and empowers individuals on their fragrance journey.',
      },
      best: { title: 'Best selling products' },
      collections: {
        title: 'Our Collections',
        items: [
          'Designer Delights Collection',
          'Travel Essentials Collection',
          'Special Occasions Collection',
          'Seasonal Sensations Collection',
          'Vintage Treasures Collection',
          'Limited Edition Treasures',
          'Modern Classics Collection',
        ],
      },
      sale: {
        title: 'Perfume Year-End Sale! Up to 50% OFF',
        text: 'Discover an exquisite collection of premium perfumes at unbelievable prices during our exclusive Perfume Sale!',
      },
      articles: { title: 'Latest Articles' },
    },

    articles: {
      lavender: {
        title: 'The Soothing Symphony of Lavender Perfumes: Unlocking the Secrets of a Fragrant Elixir',
        text: 'Lavender, with its enchanting aroma and rich history, has been cherished for centuries as a symbol of relaxation, healing, and timeless beauty. In the world of perfumery, lavender plays a key role in creating captivating fragrances loved by many.',
      },
      curating: {
        title: 'The Art of Curating a Luxury Perfume Collection: A Symphony of Scents and Stories',
        text: 'A luxury perfume collection is not just an assortment of fragrances; it is a reflection of one’s taste, personality, and experiences. Each bottle holds a unique olfactory journey, crafted with the finest ingredients and artistic mastery.',
      },
      rose: {
        title: 'The Timeless Elegance of Rose Perfumes: Unveiling the Queen of Flowers in Fragrance',
        text: 'Rose, often referred to as the “Queen of Flowers,” has held a special place in human culture and history for centuries. Beyond its captivating beauty, this iconic bloom has also inspired perfumers to create some of the most timeless and exquisite fragrances in the world.',
      },
      signature: {
        title: 'Finding Your Signature Scent: A Guide to Perfume Personalities',
        text: 'Embark on a journey of self-discovery as we delve into the concept of perfume personalities. From bold and adventurous to elegant and timeless, there’s a fragrance that perfectly complements your essence. Let us help you find your signature scent, a fragrant expression of your unique style.',
      },
      notes: {
        title: 'Decoding Fragrance Notes: Unraveling the Symphony of Scents',
        text: 'Ever wondered how perfumers compose their masterpieces? Unravel the mystery behind fragrance notes – top, middle, and base – and learn how each layer contributes to the overall olfactory experience of a perfume. Get ready to appreciate your favorite scents on a whole new level!',
      },
      history: {
        title: 'A Journey Through Time: Unearthing Perfumery’s Rich History',
        text: 'In our blog collection, we invite you to embark on a journey through time, where we explore the fascinating history of perfumery. From ancient civilizations to modern-day masterpieces, we unravel the tales of how scents have adorned humanity throughout the ages.',
      },
    },

    products: {
      title: 'Best Selling Products',
      filterBy: 'Filter by',
      filters: { collections: 'Collections', families: 'Fragrance Families', gender: 'Gender', occasions: 'Occasions' },
      pageOf: 'Page {page} of {total}',
      offersTitle: 'Special Offers',
      offers: [
        {
          badge: 'Limited Time Offer: 20% OFF on Aqua Serenity Perfume!',
          name: 'Aqua Serenity',
          subtitle: 'Embrace the Tranquil Tides',
          text: 'Immerse yourself in the calming embrace of Aqua Serenity, a captivating fragrance that evokes the essence of water.',
        },
        {
          badge: 'Limited Time Offer: 25% OFF on Golden Angel Perfume!',
          name: 'Golden Angel',
          subtitle: 'Unleash Your Divine Glow',
          text: 'Indulge in the divine allure of Golden Angel, a fragrance that embodies celestial elegance and radiance.',
        },
      ],
    },

    productDetail: {
      reviewsAndRatings: 'Reviews and Ratings',
      qty: 'Qty',
      wishlist: 'Wishlist',
      payLater: 'Shop now and pay later with 4 payments',
      product: {
        name: 'Luxurious Elixir',
        short: 'Step into a world of unparalleled opulence with Luxurious Elixir, an exquisite fragrance that weaves an enchanting symphony of gold and luxury. This gilded elixir is a celebration of sophistication, crafted with the finest essences and imbued with the allure of precious golden hues.',
        detailsTitle: 'Product Details',
        details: 'Step into a world of unparalleled opulence with Luxurious Elixir, an exquisite fragrance that weaves an enchanting symphony of gold and luxury. This gilded elixir is a celebration of sophistication, crafted with the finest essences and imbued with the allure of precious golden hues. From the first spritz to the lingering dry-down, Luxurious Elixir promises an intoxicating experience that embodies the essence of lavish indulgence.',
        overtureTitle: 'The Golden Overture',
        overture: 'Luxurious Elixir opens with a grand flourish of radiant citrus and sun-kissed fruits, reminiscent of golden rays caressing your senses. The opulent heart unfolds with a bouquet of velvety roses and rare blooms, their essence radiating with the allure of gilded petals. As the fragrance settles, a sumptuous blend of warm amber, creamy vanilla, and smooth sandalwood evokes a sense of ultimate luxury and refinement.',
        notesTitle: 'Key Notes',
        notes: [
          { title: 'Top Note', text: 'Citrus Accord, Sun-kissed Fruits' },
          { title: 'Heart Note', text: 'Golden Roses, Rare Blooms' },
          { title: 'Base Note', text: 'Amber, Vanilla, Sandalwood' },
        ],
        eleganceTitle: 'The Heart of Elegance',
        elegance: 'Luxurious Elixir is the embodiment of elegance, drawing you into a world where glamour and prestige unite. With every spritz, the fragrance weaves a tapestry of glistening gold around you, enhancing your allure and capturing the admiration of those around.',
        luxuryTitle: 'The Ultimate Expression of Luxury',
        luxury: 'Luxurious Elixir makes an extraordinary gift, an expression of your discerning taste and admiration for the extraordinary. Delight your loved ones with this lavish elixir, a symbol of admiration and adoration.',
      },
      reviewsTitle: 'Reviews',
      stars: { one: '{n} star', other: '{n} stars' },
      outOf: '{rating} out of {max}',
      recommend: '{percent}% of reviewers recommend this product',
      reviewsCount: { one: '{n} review', other: '{n} reviews' },
      addReview: 'Add a Review',
      reviews: [
        { name: 'Jack Smith', date: 'June 03, 2023', text: 'Very lovely fragrance. Would recommend to individuals looking for a combination of sweetness and elegance in perfume. I like floral perfume, and this one is lovely, it’s not overpowering. Nice, pleasant scent. I am happy with purchase.' },
        { name: 'Ashley', date: 'January 05, 2023', text: 'I like floral perfume, and this one is lovely, it’s not overpowering. Nice, pleasant scent. I am happy with purchase.' },
        { name: 'Lauri Jess', date: 'October 05, 2022', text: 'I tried a sample and fell in love with this fragrance so I had to buy my first bottle. This fragrance is my treat for me. It helps to create a good mood. During a stressful day really nice to stop a few moments and revisit the scent from my wrists. I really love the fact that it doesn’t take the air out of the room. Some scents are so overbearing but not this one. Try it you just might really love it.' },
      ],
      discoverMore: 'Discover More',
    },

    about: {
      promiseTitle: 'Our Promise',
      promise: 'Quality, creativity and elegance are at the heart of everything we do. We want every fragrance to become a special part of your day.',
      title: 'About Us',
      intro: 'At Local Face, we believe that perfumes are more than just scents; they are expressions of one’s individuality and style. Our passion for exquisite fragrances led us to curate a collection that captures the essence of diverse personalities, bringing you an unparalleled olfactory experience.',
      storyTitle: 'Our Story',
      story: 'Local Face Perfumes was founded by a group of perfume enthusiasts with a shared vision to create a haven for perfume lovers seeking authentic, locally-inspired fragrances. Inspired by the diversity and richness of cultures around the world, we set out on a journey to curate a collection of scents that capture the essence of each region. Our aim is to bring you closer to the heart and soul of different cultures through the art of perfumery.',
      uniqueTitle: 'What Makes Us Unique',
      unique: [
        { title: 'Locally Inspired', text: 'Our perfumes are meticulously crafted to reflect the cultural heritage, traditions, and landscapes of various regions. From the vibrant streets of Marrakech to the serene cherry blossom gardens of Kyoto, each fragrance tells a unique story that resonates with its origin.' },
        { title: 'High-Quality Ingredients', text: 'We believe that the key to an extraordinary scent lies in the quality of ingredients. That’s why we collaborate with expert perfumers who source the finest and ethically-sourced materials from around the world. We never compromise on the quality of our products, ensuring a long-lasting and luxurious experience.' },
        { title: 'Personalized Service', text: 'We understand that choosing the perfect scent is a deeply personal experience. Our team of fragrance experts is always ready to assist you in finding a fragrance that complements your personality and style. Whether you’re exploring new scents or seeking to rediscover an old favorite, we’re here to guide you every step of the way.' },
      ],
      outro: 'Join us on this olfactory adventure as we celebrate the diverse tapestry of scents from around the world. Discover the captivating aromas that embrace the essence of local cultures and connect with the beauty of our shared humanity.',
      thanks: 'Thank you for being a part of our journey.',
      signature: ['With love and gratitude,', 'The Local Face Perfumes Team'],
    },

    services: {
      title: 'Our Services',
      intro: 'At Local Face, we are dedicated to providing you with a delightful and immersive perfume shopping experience. Our services are tailored to ensure that you find the perfect fragrance that complements your unique personality and style. We take pride in offering a range of services that go beyond just selling perfumes, aiming to make your journey with us truly special.',
      items: [
        { title: 'Personal Fragrance Consultations', text: 'Choosing the right fragrance can be a deeply personal experience. Our team of knowledgeable fragrance experts is here to guide you through this process. Whether you’re looking for a signature scent, a gift for a loved one, or need assistance in exploring new fragrance families, our consultants will take the time to understand your preferences and suggest the perfect matches.' },
        { title: 'Custom Fragrance Creation', text: 'Experience the art of bespoke perfumery with our custom fragrance creation service. Work closely with our skilled perfumers to craft a scent that is uniquely yours. From selecting individual notes to blending them into a harmonious symphony, we’ll help you bring your fragrance vision to life. Whether it’s a special occasion, a gift for someone dear, or simply a way to indulge in luxury, a custom-created perfume is an unforgettable experience.' },
        { title: 'Scented Gift Selection', text: 'Looking for a meaningful gift that leaves a lasting impression? Our scented gift selection service is designed to help you find the perfect fragrance gift for any occasion. Whether it’s a birthday, anniversary, or a gesture of appreciation, our experts will assist you in choosing a fragrance that perfectly conveys your sentiments and makes the recipient feel cherished.' },
        { title: 'Fragrance Events and Workshops', text: 'Join us for fragrance-centric events and workshops that celebrate the art of perfumery. Immerse yourself in the captivating world of scents, learn from experts, and discover the nuances of different fragrance families. These events are perfect for fragrance enthusiasts and novices alike, providing a unique opportunity to expand your olfactory knowledge.' },
        { title: 'Eco-friendly Initiatives', text: 'At Local Face, we are committed to sustainability and eco-conscious practices. As part of our services, we offer guidance on selecting environmentally friendly and cruelty-free fragrances. We partner with brands that share our values and are dedicated to making a positive impact on the planet.' },
        { title: 'Online Shopping Convenience', text: 'Explore our carefully curated collection of perfumes from the comfort of your home. Our user-friendly website offers a seamless online shopping experience, complete with detailed product descriptions and customer reviews. You can also reach out to our customer support team for any assistance during your shopping journey.' },
      ],
      outro: [
        'At Local Face, our passion for perfumery drives us to go above and beyond to serve you better. We invite you to experience our exceptional services and indulge in the world of luxurious scents. Let us be your trusted fragrance destination, where your olfactory dreams come to life.',
        'If you have any questions or need assistance, please do not hesitate to reach out to our friendly team. We’re here to make your fragrance exploration a truly memorable one.',
      ],
      signature: 'Your Local Face Team',
    },

    blog: {
      title: 'Our Blog Collection',
      subtitle: 'Discover the Art of Perfumery',
      intro: [
        'Welcome to Local Face’s Perfumery Blog Collection! Here, we invite you to immerse yourself in the captivating world of fragrances, where each blog post is a sensory journey that unveils the magic and allure of perfumes. Our team of fragrance enthusiasts, industry experts, and perfumers have curated an array of captivating articles to enrich your understanding and appreciation for these olfactory delights.',
        'At Local Face, we believe that perfumery is an extraordinary fusion of art, science, and emotion. Our passion for exquisite fragrances has inspired us to curate a treasure trove of blog posts, each designed to ignite your senses and deepen your appreciation for these olfactory wonders.',
      ],
      searchPh: 'Search here',
      filterByCategory: 'Filter by Category',
    },

    blogPost: {
      date: 'January 5, 2023',
      category: 'Perfume Collections',
      intro: 'Welcome, fragrance aficionados, to an exquisite journey into the captivating world of luxury perfume collections. A symphony of scents awaits as we delve into the art of curating a fragrance collection that reflects your essence, evokes cherished memories, and embraces the finest olfactory masterpieces. Just as a maestro conducts an orchestra, we invite you to become the conductor of your very own perfume symphony.',
      sections: [
        { title: 'The Perfume Collection: A Personal Overture', text: 'A perfume collection is more than an assortment of fragrances; it is a reflection of your personality, your life’s chapters, and the emotions that define you. As you embark on this aromatic voyage, consider what scents resonate with your soul, whisking you away to cherished moments and uncharted dreams. Each fragrance in your collection will tell a unique story, narrated by the notes that gracefully dance upon your skin.' },
        { title: 'The Overture: Discovering Your Signature Scent', text: 'The journey to curating a luxury perfume collection begins with finding your signature scent—the one that feels like an olfactory extension of your being. Take time to explore different fragrance families, from opulent florals to mysterious orientals, to discover the notes that harmonize perfectly with your skin chemistry. This will be the foundation upon which you build your enchanting symphony of scents.' },
        { title: 'Commemorating Milestones', text: 'Just as the notes of a melody create beautiful harmonies, certain fragrances can encapsulate significant moments in your life. Whether it’s a celebration of love, a momentous achievement, or a cherished memory with a loved one, select perfumes that become olfactory milestones. With each spritz, you’ll be transported back in time, reliving the emotions that weave your life’s narrative.' },
        { title: 'Exploring the Fragrance Palette', text: 'As you continue composing your collection, it’s essential to explore a diverse fragrance palette. Include scents that embody contrasting moods and evoke emotions ranging from serenity to exuberance. From the freshness of citrusy top notes to the warm embrace of rich base notes, each perfume adds a unique hue to your olfactory canvas.' },
        { title: 'Embracing Niche Gems', text: 'Just as a symphony benefits from unique instruments, your collection can be enriched by the discovery of niche perfumes and artisanal creations. Venture beyond the mainstream, and explore the creations of master perfumers who pour their heart and soul into crafting distinctive scents. These hidden gems add an air of exclusivity to your olfactory repertoire.' },
        { title: 'Perfume as an Art Form', text: 'Perfume is not merely a product; it is an art form that captivates the senses and transcends time. Take a moment to appreciate the artistry behind each perfume, the skill of the perfumer in blending notes, and the emotions they convey through fragrance. Embrace the poetry in each bottle, and your collection will become an ode to the beauty of scent.' },
        { title: 'Displaying Your Symphony of Scents', text: 'The grand finale of your perfume symphony lies in the elegant presentation of your collection. A tastefully curated display showcases the artistry of perfume bottles, transforming your collection into an aesthetic marvel. Whether nestled on a vintage vanity or arranged in a custom-made perfume cabinet, your fragrant ensemble becomes an exquisite visual and olfactory experience.' },
      ],
      outro: 'Dear perfume connoisseurs, may this guide inspire you to embark on a journey of curating a luxury perfume collection that harmonizes with your soul. As you add each new fragrance to your symphony, you’ll find that your collection becomes more than an assemblage of scents—it becomes a masterpiece of memories, emotions, and the art of perfumery.',
      closing: 'Happy curating!',
      author: 'Kiara Smith',
      shareOn: 'Share On',
      previousPost: 'Previous Post',
      nextPost: 'Next Post',
    },
  },

  /* =========================================================== РУССКИЙ */
  ru: {
    meta: { short: 'RU', name: 'Русский' },

    nav: { home: 'Главная', shop: 'Магазин', about: 'О нас', services: 'Услуги', blog: 'Блог' },

    header: {
      search: 'Поиск',
      account: 'Аккаунт',
      wishlist: 'Избранное',
      bag: 'Корзина',
      menu: 'Меню',
      language: 'Язык',
      searchPh: 'Поиск ароматов...',
      signIn: 'Войти',
      email: 'Email',
      password: 'Пароль',
      hello: 'Здравствуйте, {name}!',
      signOut: 'Выйти',
      wishInfo: 'Товаров в избранном: {n}',
      bagInfo: 'Товаров в корзине: {n}',
      clearBag: 'Очистить корзину',
      noResults: 'Ничего не найдено',
      openBag: 'Открыть корзину',
      wishEmpty: 'В избранном пока пусто',
    },

    breadcrumbs: { home: 'Главная', products: 'Товары', about: 'О нас', services: 'Услуги', blog: 'Блог' },

    common: {
      shopNow: 'Купить сейчас',
      knowMore: 'Подробнее',
      readMore: 'Читать далее',
      loadMore: 'Показать ещё',
      sortBy: 'Сортировка',
      addToBag: 'В корзину',
      inBag: 'В корзине',
      addToWishlist: 'В избранное',
      previous: 'Назад',
      next: 'Вперёд',
      volume: '{n} мл',
    },

    footer: {
      newsletterTitle: 'Подпишитесь на нашу рассылку:',
      newsletterText: 'Узнавайте первыми о новинках и специальных акциях!',
      emailPh: 'Ваш email',
      submit: 'Отправить',
      thanks: 'Спасибо за подписку!',
      categories: { title: 'Категории', items: ['Мода', 'Ювелирные изделия', 'Спорт', 'Электроника', 'Для дома'] },
      shopping: { title: 'Покупки', items: ['Оплата', 'Способы доставки', 'Защита покупателя'] },
      care: { title: 'Поддержка', items: ['Центр помощи', 'Условия использования', 'Политика конфиденциальности', 'Возврат и возмещение', 'Опросы и отзывы'] },
      pages: { title: 'Страницы', items: ['О нас', 'Магазин', 'Контакты', 'Услуги', 'Блог'] },
      rights: '{year} Local Face Inc. Все права защищены',
    },

    home: {
      hero: {
        title: 'Поднимите свой дух с ароматами победы!',
        text: 'Покупайте сейчас и почувствуйте сладкий аромат победы вместе с Local Face.',
      },
      welcome: {
        title: 'Добро пожаловать в Local Face',
        text: 'Добро пожаловать в Local Face Perfumes — место, где дух победы и триумфа оживает в ароматах, которые вдохновляют и придают сил. Наша коллекция с говорящим названием «Victory Scented» — это праздник успеха и элегантности, созданный, чтобы раскрыть вашу победную сущность. Насладитесь сладким вкусом триумфа с пленительными ароматами, которые рассказывают историю ваших достижений. В Local Face мы верим, что каждая победа заслуживает своего фирменного аромата, и создаём незабываемые парфюмы, которые возвышают дух и придают сил на вашем пути.',
      },
      values: {
        title: 'Наши ценности',
        p1: 'Парфюмерный магазин Local Face построен на страсти и подлинности. Мы ценим индивидуальность каждого покупателя и предлагаем разнообразную коллекцию ароматов, созвучных его характеру и стилю. Наша команда увлечённых знатоков парфюмерии создаёт тёплую и открытую атмосферу, в которой рождаются связи и живёт вдохновение.',
        p2: 'Следуя принципам устойчивого развития и постоянного обучения, Local Face стремится быть больше, чем просто магазином: мы — сообщество, которое вдохновляет и поддерживает людей на их пути в мир ароматов.',
      },
      best: { title: 'Хиты продаж' },
      collections: {
        title: 'Наши коллекции',
        items: [
          'Коллекция «Дизайнерские изыски»',
          'Коллекция «В дорогу»',
          'Коллекция «Особый случай»',
          'Коллекция «Сезонные ощущения»',
          'Коллекция «Винтажные сокровища»',
          'Сокровища лимитированной серии',
          'Коллекция «Современная классика»',
        ],
      },
      sale: {
        title: 'Новогодняя распродажа парфюмерии! Скидки до 50%',
        text: 'Откройте для себя изысканную коллекцию премиальных ароматов по невероятным ценам во время нашей эксклюзивной распродажи!',
      },
      articles: { title: 'Последние статьи' },
    },

    articles: {
      lavender: {
        title: 'Успокаивающая симфония лавандовых духов: раскрываем секреты ароматного эликсира',
        text: 'Лаванда с её чарующим ароматом и богатой историей веками ценилась как символ расслабления, исцеления и вечной красоты. В мире парфюмерии лаванда играет ключевую роль в создании пленительных ароматов, которые любят многие.',
      },
      curating: {
        title: 'Искусство собирать коллекцию люксовой парфюмерии: симфония ароматов и историй',
        text: 'Коллекция люксовой парфюмерии — это не просто набор ароматов, а отражение вкуса, характера и жизненного опыта. Каждый флакон хранит уникальное ароматное путешествие, созданное из лучших ингредиентов с художественным мастерством.',
      },
      rose: {
        title: 'Вечная элегантность розовых духов: королева цветов в парфюмерии',
        text: 'Роза, которую часто называют «королевой цветов», веками занимает особое место в культуре и истории человечества. Помимо пленительной красоты, этот знаковый цветок вдохновил парфюмеров на создание одних из самых вечных и изысканных ароматов в мире.',
      },
      signature: {
        title: 'Как найти свой фирменный аромат: гид по парфюмерным характерам',
        text: 'Отправьтесь в путешествие к себе и узнайте, что такое парфюмерный характер. Смелый и авантюрный, элегантный и вне времени — для каждого найдётся аромат, который идеально подчеркнёт его суть. Мы поможем вам найти свой фирменный аромат — благоуханное выражение вашего неповторимого стиля.',
      },
      notes: {
        title: 'Расшифровка парфюмерных нот: разгадываем симфонию ароматов',
        text: 'Задумывались ли вы, как парфюмеры создают свои шедевры? Раскройте тайну парфюмерных нот — верхних, средних и базовых — и узнайте, какой вклад каждый слой вносит в общее звучание аромата. Приготовьтесь по-новому оценить свои любимые ароматы!',
      },
      history: {
        title: 'Путешествие во времени: открываем богатую историю парфюмерии',
        text: 'В нашем блоге мы приглашаем вас в путешествие во времени, где исследуем увлекательную историю парфюмерии. От древних цивилизаций до шедевров наших дней — мы раскрываем истории о том, как ароматы украшали человечество на протяжении веков.',
      },
    },

    products: {
      title: 'Хиты продаж',
      filterBy: 'Фильтр',
      filters: { collections: 'Коллекции', families: 'Семейства ароматов', gender: 'Пол', occasions: 'Повод' },
      pageOf: 'Страница {page} из {total}',
      offersTitle: 'Специальные предложения',
      offers: [
        {
          badge: 'Только сейчас: скидка 20% на аромат Aqua Serenity!',
          name: 'Aqua Serenity',
          subtitle: 'Почувствуйте спокойствие волн',
          text: 'Погрузитесь в успокаивающие объятия Aqua Serenity — пленительного аромата, передающего саму суть воды.',
        },
        {
          badge: 'Только сейчас: скидка 25% на аромат Golden Angel!',
          name: 'Golden Angel',
          subtitle: 'Раскройте своё божественное сияние',
          text: 'Откройте для себя божественное очарование Golden Angel — аромата, воплощающего небесную элегантность и сияние.',
        },
      ],
    },

    productDetail: {
      reviewsAndRatings: 'Отзывы и оценки',
      qty: 'Кол-во',
      wishlist: 'В избранное',
      payLater: 'Покупайте сейчас, платите позже — 4 платежа',
      product: {
        name: 'Luxurious Elixir',
        short: 'Окунитесь в мир непревзойдённой роскоши с Luxurious Elixir — изысканным ароматом, который сплетает чарующую симфонию золота и роскоши. Этот золотой эликсир — праздник утончённости, созданный из лучших эссенций и наполненный очарованием драгоценных золотых оттенков.',
        detailsTitle: 'О товаре',
        details: 'Окунитесь в мир непревзойдённой роскоши с Luxurious Elixir — изысканным ароматом, который сплетает чарующую симфонию золота и роскоши. Этот золотой эликсир — праздник утончённости, созданный из лучших эссенций и наполненный очарованием драгоценных золотых оттенков. От первого распыления до долгого шлейфа Luxurious Elixir дарит пьянящие ощущения, воплощающие саму суть роскошного наслаждения.',
        overtureTitle: 'Золотая увертюра',
        overture: 'Luxurious Elixir открывается торжественным аккордом сияющих цитрусов и солнечных фруктов, напоминающих золотые лучи, которые ласкают чувства. Роскошное сердце раскрывается букетом бархатистых роз и редких цветов, излучающих очарование позолоченных лепестков. Когда аромат оседает, щедрое сочетание тёплой амбры, сливочной ванили и мягкого сандала дарит ощущение абсолютной роскоши и изысканности.',
        notesTitle: 'Ключевые ноты',
        notes: [
          { title: 'Верхние ноты', text: 'Цитрусовый аккорд, солнечные фрукты' },
          { title: 'Ноты сердца', text: 'Золотые розы, редкие цветы' },
          { title: 'Базовые ноты', text: 'Амбра, ваниль, сандал' },
        ],
        eleganceTitle: 'Сердце элегантности',
        elegance: 'Luxurious Elixir — воплощение элегантности, которое переносит вас в мир, где гламур и престиж едины. С каждым распылением аромат окутывает вас сверкающим золотым кружевом, подчёркивая вашу притягательность и вызывая восхищение окружающих.',
        luxuryTitle: 'Высшее проявление роскоши',
        luxury: 'Luxurious Elixir — исключительный подарок, отражающий ваш тонкий вкус и любовь ко всему необыкновенному. Порадуйте близких этим роскошным эликсиром — символом восхищения и обожания.',
      },
      reviewsTitle: 'Отзывы',
      stars: { one: '{n} звезда', few: '{n} звезды', many: '{n} звёзд', other: '{n} звезды' },
      outOf: '{rating} из {max}',
      recommend: '{percent}% покупателей рекомендуют этот товар',
      reviewsCount: { one: '{n} отзыв', few: '{n} отзыва', many: '{n} отзывов', other: '{n} отзыва' },
      addReview: 'Оставить отзыв',
      reviews: [
        { name: 'Jack Smith', date: '3 июня 2023', text: 'Очень приятный аромат. Рекомендую тем, кто ищет в парфюме сочетание сладости и элегантности. Я люблю цветочные ароматы, и этот прекрасен — он не навязчивый. Нежный, приятный запах. Покупка меня порадовала.' },
        { name: 'Ashley', date: '5 января 2023', text: 'Я люблю цветочные ароматы, и этот прекрасен — он не навязчивый. Нежный, приятный запах. Покупка меня порадовала.' },
        { name: 'Lauri Jess', date: '5 октября 2022', text: 'После пробника этот аромат покорил меня, и пришлось купить первый флакон. Этот аромат — мой маленький подарок себе. Он помогает создать хорошее настроение. В напряжённый день так приятно остановиться на пару мгновений и снова вдохнуть аромат на запястьях. Мне очень нравится, что он не заполняет собой всё пространство. Некоторые ароматы бывают слишком навязчивыми, но не этот. Попробуйте — возможно, вы тоже его полюбите.' },
      ],
      discoverMore: 'Смотрите также',
    },

    about: {
      promiseTitle: 'Наше обещание',
      promise: 'Качество, творчество и элегантность — основа всего, что мы делаем. Мы хотим, чтобы каждый аромат стал особенной частью вашего дня.',
      title: 'О нас',
      intro: 'В Local Face мы верим, что парфюм — это больше, чем просто аромат: это выражение индивидуальности и стиля. Любовь к изысканным ароматам вдохновила нас собрать коллекцию, которая передаёт суть самых разных характеров и дарит вам непревзойдённые ароматные впечатления.',
      storyTitle: 'Наша история',
      story: 'Local Face Perfumes основала группа увлечённых парфюмерией людей с общей мечтой — создать место для ценителей, которые ищут подлинные ароматы, вдохновлённые разными уголками мира. Вдохновившись многообразием и богатством мировых культур, мы отправились в путешествие, чтобы собрать коллекцию ароматов, передающих суть каждого региона. Наша цель — приблизить вас к сердцу и душе разных культур через искусство парфюмерии.',
      uniqueTitle: 'Что делает нас особенными',
      unique: [
        { title: 'Вдохновлено местными культурами', text: 'Наши ароматы тщательно создаются, чтобы отразить культурное наследие, традиции и пейзажи разных регионов. От ярких улиц Марракеша до безмятежных вишнёвых садов Киото — каждый аромат рассказывает уникальную историю, созвучную месту своего происхождения.' },
        { title: 'Ингредиенты высшего качества', text: 'Мы уверены, что секрет необыкновенного аромата — в качестве ингредиентов. Поэтому мы сотрудничаем с опытными парфюмерами, которые отбирают лучшее сырьё со всего мира, добытое этичным путём. Мы никогда не идём на компромисс в качестве, чтобы вы получали стойкий и роскошный аромат.' },
        { title: 'Индивидуальный подход', text: 'Мы понимаем, что выбор идеального аромата — глубоко личный процесс. Наша команда экспертов всегда готова помочь вам найти аромат, который подчеркнёт ваш характер и стиль. Открываете ли вы новые ароматы или хотите вновь найти давно любимый — мы будем рядом на каждом шагу.' },
      ],
      outro: 'Присоединяйтесь к нашему ароматному приключению, в котором мы воспеваем многообразие ароматов со всего мира. Откройте для себя пленительные запахи, вобравшие суть местных культур, и прикоснитесь к красоте нашего общего человечества.',
      thanks: 'Спасибо, что вы с нами в этом путешествии.',
      signature: ['С любовью и благодарностью,', 'Команда Local Face Perfumes'],
    },

    services: {
      title: 'Наши услуги',
      intro: 'В Local Face мы стремимся сделать покупку парфюма приятной и увлекательной. Наши услуги созданы для того, чтобы вы нашли идеальный аромат, подчёркивающий вашу индивидуальность и стиль. Мы гордимся тем, что предлагаем больше, чем просто продажу духов, и делаем всё, чтобы ваше путешествие с нами было по-настоящему особенным.',
      items: [
        { title: 'Персональные консультации по ароматам', text: 'Выбор подходящего аромата может быть глубоко личным делом. Наша команда опытных экспертов поможет вам на каждом этапе. Ищете ли вы свой фирменный аромат, подарок для близкого человека или хотите познакомиться с новыми семействами ароматов — наши консультанты внимательно изучат ваши предпочтения и предложат идеальные варианты.' },
        { title: 'Создание индивидуального аромата', text: 'Познакомьтесь с искусством индивидуальной парфюмерии благодаря нашей услуге создания аромата на заказ. Вместе с нашими опытными парфюмерами вы создадите аромат, который принадлежит только вам. От выбора отдельных нот до их соединения в гармоничную симфонию — мы поможем воплотить ваш замысел в жизнь. Особый повод, подарок дорогому человеку или просто желание побаловать себя роскошью — аромат, созданный на заказ, станет незабываемым впечатлением.' },
        { title: 'Подбор ароматных подарков', text: 'Ищете значимый подарок, который запомнится надолго? Наша услуга подбора ароматных подарков поможет найти идеальный парфюмерный подарок для любого повода. День рождения, годовщина или знак признательности — наши эксперты помогут выбрать аромат, который точно передаст ваши чувства и подарит получателю ощущение заботы.' },
        { title: 'Парфюмерные мероприятия и мастер-классы', text: 'Приходите на наши мероприятия и мастер-классы, посвящённые искусству парфюмерии. Погрузитесь в пленительный мир ароматов, учитесь у экспертов и открывайте тонкости разных семейств ароматов. Эти встречи идеально подойдут как ценителям, так и новичкам и станут уникальной возможностью расширить свои знания об ароматах.' },
        { title: 'Экологичные инициативы', text: 'Local Face придерживается принципов устойчивого развития и бережного отношения к природе. В рамках наших услуг мы помогаем выбрать экологичные ароматы, не тестируемые на животных. Мы сотрудничаем с брендами, которые разделяют наши ценности и стремятся положительно влиять на планету.' },
        { title: 'Удобные онлайн-покупки', text: 'Знакомьтесь с нашей тщательно подобранной коллекцией ароматов, не выходя из дома. Наш удобный сайт обеспечивает лёгкие онлайн-покупки с подробными описаниями товаров и отзывами покупателей. Если вам понадобится помощь, наша служба поддержки всегда на связи.' },
      ],
      outro: [
        'В Local Face любовь к парфюмерии побуждает нас делать больше, чтобы служить вам лучше. Приглашаем вас оценить наши исключительные услуги и окунуться в мир роскошных ароматов. Позвольте нам стать местом, которому вы доверяете выбор ароматов и где воплощаются ваши ароматные мечты.',
        'Если у вас есть вопросы или нужна помощь, без колебаний обращайтесь к нашей дружной команде. Мы здесь, чтобы ваше знакомство с ароматами стало по-настоящему незабываемым.',
      ],
      signature: 'Ваша команда Local Face',
    },

    blog: {
      title: 'Наш блог',
      subtitle: 'Откройте искусство парфюмерии',
      intro: [
        'Добро пожаловать в парфюмерный блог Local Face! Здесь мы приглашаем вас погрузиться в пленительный мир ароматов, где каждая статья — это чувственное путешествие, раскрывающее магию и очарование парфюмерии. Наша команда ценителей ароматов, экспертов индустрии и парфюмеров собрала для вас увлекательные статьи, которые помогут лучше понять и полюбить эти ароматные шедевры.',
        'В Local Face мы верим, что парфюмерия — это удивительный сплав искусства, науки и эмоций. Любовь к изысканным ароматам вдохновила нас собрать настоящую сокровищницу статей, каждая из которых пробуждает чувства и помогает глубже ценить чудеса мира ароматов.',
      ],
      searchPh: 'Поиск',
      filterByCategory: 'Фильтр по категориям',
    },

    blogPost: {
      date: '5 января 2023',
      category: 'Парфюмерные коллекции',
      intro: 'Добро пожаловать, ценители ароматов, в изысканное путешествие по пленительному миру люксовых парфюмерных коллекций. Нас ждёт симфония ароматов: мы погрузимся в искусство составления коллекции, которая отражает вашу суть, пробуждает дорогие воспоминания и объединяет лучшие парфюмерные шедевры. Подобно маэстро, управляющему оркестром, мы приглашаем вас стать дирижёром собственной ароматной симфонии.',
      sections: [
        { title: 'Парфюмерная коллекция: личная увертюра', text: 'Парфюмерная коллекция — это больше, чем набор ароматов: это отражение вашей личности, глав вашей жизни и эмоций, которые вас определяют. Отправляясь в это ароматное путешествие, подумайте, какие запахи находят отклик в вашей душе, унося вас к дорогим сердцу моментам и неизведанным мечтам. Каждый аромат вашей коллекции расскажет свою уникальную историю, которую поведают ноты, изящно танцующие на вашей коже.' },
        { title: 'Увертюра: в поисках фирменного аромата', text: 'Путь к коллекции люксовой парфюмерии начинается с поиска фирменного аромата — того, который ощущается продолжением вас самих. Не спешите: исследуйте разные семейства ароматов, от роскошных цветочных до загадочных восточных, чтобы найти ноты, идеально гармонирующие с химией вашей кожи. Это станет фундаментом, на котором вы построите свою чарующую симфонию ароматов.' },
        { title: 'Ароматы важных событий', text: 'Как ноты мелодии создают прекрасные гармонии, так и некоторые ароматы способны запечатлеть важные моменты вашей жизни. Празднование любви, значимое достижение или тёплое воспоминание о близком человеке — выбирайте ароматы, которые станут ароматными вехами. С каждым распылением вы будете возвращаться в прошлое, вновь переживая эмоции, из которых соткана история вашей жизни.' },
        { title: 'Палитра ароматов', text: 'Продолжая составлять коллекцию, важно исследовать разнообразную палитру ароматов. Добавьте запахи, передающие контрастные настроения и пробуждающие эмоции — от безмятежности до восторга. От свежести цитрусовых верхних нот до тёплых объятий насыщенных базовых — каждый аромат добавляет свой неповторимый оттенок на ваше ароматное полотно.' },
        { title: 'Нишевые жемчужины', text: 'Как симфония обогащается уникальными инструментами, так и вашу коллекцию украсят нишевые ароматы и авторские творения. Выйдите за рамки массового рынка и откройте для себя работы мастеров-парфюмеров, которые вкладывают душу в создание особенных ароматов. Эти скрытые жемчужины придадут вашей коллекции налёт эксклюзивности.' },
        { title: 'Парфюмерия как искусство', text: 'Парфюм — не просто продукт, а форма искусства, которая пленяет чувства и выходит за пределы времени. Найдите минуту, чтобы оценить мастерство, стоящее за каждым ароматом: умение парфюмера сочетать ноты и эмоции, которые он передаёт через запах. Почувствуйте поэзию каждого флакона — и ваша коллекция станет одой красоте аромата.' },
        { title: 'Как представить свою симфонию ароматов', text: 'Грандиозный финал вашей парфюмерной симфонии — элегантная подача коллекции. Продуманная экспозиция подчеркнёт красоту флаконов и превратит коллекцию в настоящее эстетическое чудо. Будет ли она стоять на винтажном туалетном столике или в шкафчике, сделанном на заказ, — ваш ароматный ансамбль станет изысканным зрелищем и для глаз, и для обоняния.' },
      ],
      outro: 'Дорогие ценители парфюмерии, пусть это руководство вдохновит вас на создание коллекции люксовых ароматов, созвучной вашей душе. Добавляя в свою симфонию каждый новый аромат, вы увидите, что коллекция становится больше, чем собранием запахов, — она превращается в шедевр воспоминаний, эмоций и искусства парфюмерии.',
      closing: 'Приятного коллекционирования!',
      author: 'Kiara Smith',
      shareOn: 'Поделиться',
      previousPost: 'Предыдущая статья',
      nextPost: 'Следующая статья',
    },
  },

  /* =========================================================== O‘ZBEKCHA */
  uz: {
    meta: { short: 'UZ', name: 'O‘zbekcha' },

    nav: { home: 'Bosh sahifa', shop: 'Do‘kon', about: 'Biz haqimizda', services: 'Xizmatlar', blog: 'Blog' },

    header: {
      search: 'Qidiruv',
      account: 'Profil',
      wishlist: 'Sevimlilar',
      bag: 'Savat',
      menu: 'Menyu',
      language: 'Til',
      searchPh: 'Atirlarni qidirish...',
      signIn: 'Kirish',
      email: 'Email',
      password: 'Parol',
      hello: 'Salom, {name}!',
      signOut: 'Chiqish',
      wishInfo: 'Sevimlilardagi mahsulotlar: {n}',
      bagInfo: 'Savatdagi mahsulotlar: {n}',
      clearBag: 'Savatni tozalash',
      noResults: 'Hech narsa topilmadi',
      openBag: 'Savatni ochish',
      wishEmpty: 'Sevimlilar hozircha bo‘sh',
    },

    breadcrumbs: { home: 'Bosh sahifa', products: 'Mahsulotlar', about: 'Biz haqimizda', services: 'Xizmatlar', blog: 'Blog' },

    common: {
      shopNow: 'Xarid qilish',
      knowMore: 'Batafsil',
      readMore: 'Batafsil o‘qish',
      loadMore: 'Yana yuklash',
      sortBy: 'Saralash',
      addToBag: 'Savatga qo‘shish',
      inBag: 'Savatda',
      addToWishlist: 'Sevimlilarga qo‘shish',
      previous: 'Oldingi',
      next: 'Keyingi',
      volume: '{n} ml',
    },

    footer: {
      newsletterTitle: 'Yangiliklarimizga obuna bo‘ling:',
      newsletterText: 'Yangi mahsulotlar va maxsus aksiyalar haqida birinchilardan bo‘lib xabar oling!',
      emailPh: 'Email manzilingiz',
      submit: 'Yuborish',
      thanks: 'Obuna uchun rahmat!',
      categories: { title: 'Kategoriyalar', items: ['Moda', 'Zargarlik buyumlari', 'Sport', 'Elektronika', 'Uy uchun'] },
      shopping: { title: 'Xaridlar', items: ['To‘lovlar', 'Yetkazib berish usullari', 'Xaridor himoyasi'] },
      care: { title: 'Mijozlarga yordam', items: ['Yordam markazi', 'Foydalanish shartlari', 'Maxfiylik siyosati', 'Qaytarish va pulni qaytarish', 'So‘rovnoma va fikrlar'] },
      pages: { title: 'Sahifalar', items: ['Biz haqimizda', 'Do‘kon', 'Bog‘lanish', 'Xizmatlar', 'Blog'] },
      rights: '{year} Local Face Inc. Barcha huquqlar himoyalangan',
    },

    home: {
      hero: {
        title: 'Ruhingizni g‘alaba iforli atirlar bilan yuksaltiring!',
        text: 'Hoziroq xarid qiling va Local Face bilan g‘alabaning shirin iforini his eting.',
      },
      welcome: {
        title: 'Local Face’ga xush kelibsiz',
        text: 'Local Face Perfumes’ga xush kelibsiz! Bu yerda g‘alaba va zafar ruhi ilhom va kuch bag‘ishlovchi iforlar orqali jonlanadi. «Victory Scented» deb nomlangan saralangan kolleksiyamiz muvaffaqiyat va nafosat bayrami bo‘lib, ichingizdagi g‘olibni uyg‘otish uchun yaratilgan. Yutuqlaringiz haqida hikoya qiluvchi maftunkor iforlar bilan zafarning shirin ta’mini his eting. Local Face’da har bir g‘alaba o‘zining betakror iforiga loyiq, deb ishonamiz va ruhingizni yuksaltirib, yo‘lingizga kuch beradigan unutilmas atirlarni taqdim etamiz.',
      },
      values: {
        title: 'Qadriyatlarimiz',
        p1: 'Local Face atir do‘koni ishtiyoq va samimiylik poydevoriga qurilgan. Biz har bir xaridorning o‘ziga xosligini qadrlaymiz va uning shaxsiyati hamda uslubiga mos keladigan turli-tuman iforlar kolleksiyasini taklif etamiz. Atirga oshufta jamoamiz samimiy va hammaga ochiq muhit yaratishga intiladi — bu yerda yangi aloqalar paydo bo‘ladi va ilhom gullab-yashnaydi.',
        p2: 'Barqarorlik va doimiy o‘rganishga sodiq bo‘lgan Local Face shunchaki xarid maskani emas: biz insonlarni iforlar olamidagi sayohatida ilhomlantiradigan va qo‘llab-quvvatlaydigan hamjamiyatmiz.',
      },
      best: { title: 'Eng ko‘p sotilgan mahsulotlar' },
      collections: {
        title: 'Kolleksiyalarimiz',
        items: [
          '«Dizaynerlik nafosati» kolleksiyasi',
          '«Sayohat uchun» kolleksiyasi',
          '«Alohida lahzalar» kolleksiyasi',
          '«Mavsumiy tuyg‘ular» kolleksiyasi',
          '«Vintaj xazinalar» kolleksiyasi',
          'Cheklangan nashr xazinalari',
          '«Zamonaviy klassika» kolleksiyasi',
        ],
      },
      sale: {
        title: 'Yil yakunidagi atirlar chegirmasi! 50% gacha chegirma',
        text: 'Eksklyuziv chegirmamiz davomida premium atirlarning nafis kolleksiyasini aql bovar qilmas narxlarda kashf eting!',
      },
      articles: { title: 'So‘nggi maqolalar' },
    },

    articles: {
      lavender: {
        title: 'Lavanda atirlarining osoyishta simfoniyasi: iforli eliksir sirlari',
        text: 'Maftunkor ifori va boy tarixiga ega lavanda asrlar davomida osoyishtalik, shifo va abadiy go‘zallik ramzi sifatida qadrlanib kelgan. Parfyumeriya olamida lavanda ko‘pchilik sevadigan jozibali iforlarni yaratishda muhim o‘rin tutadi.',
      },
      curating: {
        title: 'Hashamatli atirlar kolleksiyasini yig‘ish san’ati: iforlar va hikoyalar simfoniyasi',
        text: 'Hashamatli atirlar kolleksiyasi shunchaki iforlar to‘plami emas — u insonning didi, shaxsiyati va hayot tajribasining aksidir. Har bir flakonda eng sara ingrediyentlar va san’atkorona mahorat bilan yaratilgan betakror ifor sayohati mujassam.',
      },
      rose: {
        title: 'Atirgul atirlarining abadiy nafosati: iforlar olamidagi gullar malikasi',
        text: 'Ko‘pincha «gullar malikasi» deb ataladigan atirgul asrlar davomida insoniyat madaniyati va tarixida alohida o‘rin egallab kelgan. Maftunkor go‘zalligidan tashqari, bu mashhur gul parfyumerlarni dunyodagi eng nafis va abadiy iforlarni yaratishga ilhomlantirgan.',
      },
      signature: {
        title: 'O‘z iforingizni toping: atir xarakterlari bo‘yicha qo‘llanma',
        text: 'Atir xarakterlari tushunchasini birga o‘rganib, o‘zingizni kashf etish sayohatiga chiqing. Dadil va sarguzashtparastdan tortib nafis va mumtozgacha — mohiyatingizni mukammal to‘ldiradigan ifor albatta bor. Sizga o‘z iforingizni — betakror uslubingizning xushbo‘y ifodasini topishda yordam beramiz.',
      },
      notes: {
        title: 'Ifor notalarini tushunish: iforlar simfoniyasi sirlari',
        text: 'Parfyumerlar o‘z durdonalarini qanday yaratishini hech o‘ylab ko‘rganmisiz? Ifor notalari — yuqori, o‘rta va asos notalari sirini oching va har bir qatlam atirning umumiy jarangiga qanday hissa qo‘shishini bilib oling. Sevimli iforlaringizni butunlay yangicha qadrlashga tayyorlaning!',
      },
      history: {
        title: 'Vaqt bo‘ylab sayohat: parfyumeriyaning boy tarixini kashf etamiz',
        text: 'Blogimizda sizni vaqt bo‘ylab sayohatga taklif qilamiz va parfyumeriyaning qiziqarli tarixini o‘rganamiz. Qadimgi sivilizatsiyalardan bugungi durdonalargacha — iforlar asrlar davomida insoniyatni qanday bezab kelgani haqidagi hikoyalarni ochib beramiz.',
      },
    },

    products: {
      title: 'Eng ko‘p sotilgan mahsulotlar',
      filterBy: 'Filtrlash',
      filters: { collections: 'Kolleksiyalar', families: 'Ifor oilalari', gender: 'Jins', occasions: 'Munosabat' },
      pageOf: 'Sahifa {page} / {total}',
      offersTitle: 'Maxsus takliflar',
      offers: [
        {
          badge: 'Cheklangan taklif: Aqua Serenity atiriga 20% chegirma!',
          name: 'Aqua Serenity',
          subtitle: 'Osoyishta to‘lqinlar og‘ushida',
          text: 'Suvning mohiyatini aks ettiruvchi maftunkor ifor — Aqua Serenity’ning tinchlantiruvchi og‘ushiga sho‘ng‘ing.',
        },
        {
          badge: 'Cheklangan taklif: Golden Angel atiriga 25% chegirma!',
          name: 'Golden Angel',
          subtitle: 'Ilohiy jilvangizni namoyon eting',
          text: 'Samoviy nafosat va nur taratuvchi ifor — Golden Angel’ning ilohiy jozibasidan bahramand bo‘ling.',
        },
      ],
    },

    productDetail: {
      reviewsAndRatings: 'Sharhlar va baholar',
      qty: 'Soni',
      wishlist: 'Sevimlilar',
      payLater: 'Hozir xarid qiling, keyinroq 4 qismda to‘lang',
      product: {
        name: 'Luxurious Elixir',
        short: 'Luxurious Elixir bilan tengsiz hashamat olamiga qadam qo‘ying — bu oltin va hashamatning sehrli simfoniyasini to‘qiydigan nafis ifor. Ushbu zarhal eliksir nafosat bayrami bo‘lib, eng sara esensiyalardan yaratilgan va qimmatbaho oltin tuslar jozibasi bilan sug‘orilgan.',
        detailsTitle: 'Mahsulot haqida',
        details: 'Luxurious Elixir bilan tengsiz hashamat olamiga qadam qo‘ying — bu oltin va hashamatning sehrli simfoniyasini to‘qiydigan nafis ifor. Ushbu zarhal eliksir nafosat bayrami bo‘lib, eng sara esensiyalardan yaratilgan va qimmatbaho oltin tuslar jozibasi bilan sug‘orilgan. Ilk sepishdan to uzoq saqlanuvchi so‘nggi notagacha Luxurious Elixir dabdabali rohat mohiyatini mujassam etgan sehrli taassurot va’da qiladi.',
        overtureTitle: 'Oltin uvertyura',
        overture: 'Luxurious Elixir yorqin sitrus va quyoshda pishgan mevalarning tantanali akkordi bilan ochiladi — go‘yo oltin nurlar his-tuyg‘ularingizni erkalaydi. Hashamatli yuragi baxmaldek atirgullar va noyob gullar guldastasi bilan ochilib, zarhal gulbarglar jozibasini taratadi. Ifor o‘rnashgach, iliq ambra, kremsimon vanil va mayin sandal daraxtining boy uyg‘unligi mutlaq hashamat va nafosat tuyg‘usini uyg‘otadi.',
        notesTitle: 'Ifor notalari',
        notes: [
          { title: 'Yuqori notalar', text: 'Sitrus akkordi, quyoshda pishgan mevalar' },
          { title: 'Yurak notalari', text: 'Oltin atirgullar, noyob gullar' },
          { title: 'Asos notalari', text: 'Ambra, vanil, sandal daraxti' },
        ],
        eleganceTitle: 'Nafosat yuragi',
        elegance: 'Luxurious Elixir — nafosat timsoli bo‘lib, sizni jozibadorlik va obro‘ birlashgan olamga olib kiradi. Har bir sepishda ifor atrofingizni yaltiroq oltin naqsh bilan o‘rab, jozibangizni oshiradi va atrofdagilarning hayratini qozonadi.',
        luxuryTitle: 'Hashamatning oliy ifodasi',
        luxury: 'Luxurious Elixir — nozik didingiz va g‘ayrioddiy narsalarga bo‘lgan muhabbatingizni ifodalovchi ajoyib sovg‘a. Yaqinlaringizni hurmat va mehr ramzi bo‘lgan ushbu hashamatli eliksir bilan xursand qiling.',
      },
      reviewsTitle: 'Sharhlar',
      stars: { one: '{n} yulduz', other: '{n} yulduz' },
      outOf: '{max} dan {rating}',
      recommend: 'Xaridorlarning {percent}% ushbu mahsulotni tavsiya qiladi',
      reviewsCount: { one: '{n} ta sharh', other: '{n} ta sharh' },
      addReview: 'Sharh qoldirish',
      reviews: [
        { name: 'Jack Smith', date: '3-iyun, 2023', text: 'Juda yoqimli ifor. Atirda shirinlik va nafosat uyg‘unligini izlayotganlarga tavsiya qilaman. Men gulli atirlarni yoqtiraman, bu esa ajoyib — o‘tkir emas. Mayin, yoqimli hid. Xaridimdan mamnunman.' },
        { name: 'Ashley', date: '5-yanvar, 2023', text: 'Men gulli atirlarni yoqtiraman, bu esa ajoyib — o‘tkir emas. Mayin, yoqimli hid. Xaridimdan mamnunman.' },
        { name: 'Lauri Jess', date: '5-oktabr, 2022', text: 'Namunasini sinab ko‘rib, bu iforni sevib qoldim va birinchi flakonimni sotib oldim. Bu ifor — o‘zimga qilgan kichik sovg‘am. U yaxshi kayfiyat bag‘ishlaydi. Tig‘iz kunda bir necha daqiqa to‘xtab, bilaklarimdagi iforni yana his qilish juda yoqimli. Xonadagi havoni bo‘g‘ib qo‘ymasligi menga juda yoqadi. Ba’zi iforlar juda o‘tkir bo‘ladi, bu esa unday emas. Sinab ko‘ring — balki sizga ham juda yoqar.' },
      ],
      discoverMore: 'Ko‘proq kashf eting',
    },

    about: {
      promiseTitle: 'Bizning va’damiz',
      promise: 'Sifat, ijod va nafislik — har bir ishimizning asosi. Har bir ifor kuningizning alohida qismiga aylanishini istaymiz.',
      title: 'Biz haqimizda',
      intro: 'Local Face’da atir shunchaki hid emas, balki insonning o‘ziga xosligi va uslubining ifodasi, deb hisoblaymiz. Nafis iforlarga bo‘lgan ishtiyoqimiz bizni turli xarakterlar mohiyatini aks ettiruvchi va sizga tengsiz ifor taassurotlarini hadya etuvchi kolleksiya yaratishga undadi.',
      storyTitle: 'Bizning tariximiz',
      story: 'Local Face Perfumes’ga asl, mahalliy ruhdan ilhomlangan iforlarni izlovchi atir ixlosmandlari uchun maskan yaratishni orzu qilgan bir guruh atir shaydolari asos solgan. Dunyo madaniyatlarining rang-barangligi va boyligidan ilhomlanib, har bir mintaqaning mohiyatini aks ettiruvchi iforlar kolleksiyasini yaratish yo‘liga chiqdik. Maqsadimiz — parfyumeriya san’ati orqali sizni turli madaniyatlarning qalbi va ruhiga yaqinlashtirish.',
      uniqueTitle: 'Bizni nima ajratib turadi',
      unique: [
        { title: 'Mahalliy ilhom', text: 'Atirlarimiz turli mintaqalarning madaniy merosi, an’analari va manzaralarini aks ettirish uchun puxtalik bilan yaratiladi. Marrakeshning gavjum ko‘chalaridan Kiotoning osoyishta olcha bog‘larigacha — har bir ifor o‘z kelib chiqishi bilan hamohang betakror hikoyani so‘zlaydi.' },
        { title: 'Yuqori sifatli ingrediyentlar', text: 'Ajoyib iforning siri ingrediyentlar sifatida, deb ishonamiz. Shu bois butun dunyodan eng sara va axloqiy yo‘l bilan olingan xomashyoni tanlaydigan tajribali parfyumerlar bilan hamkorlik qilamiz. Mahsulotlarimiz sifatida hech qachon murosaga bormaymiz — natijada uzoq saqlanuvchi va hashamatli taassurot kafolatlanadi.' },
        { title: 'Shaxsiy yondashuv', text: 'Mukammal iforni tanlash chuqur shaxsiy jarayon ekanini tushunamiz. Ifor mutaxassislarimiz shaxsiyatingiz va uslubingizni to‘ldiradigan iforni topishda doim yordamga tayyor. Yangi iforlarni kashf etayotgan bo‘lsangiz ham, eski sevimli iforingizni qayta izlayotgan bo‘lsangiz ham — har qadamda yoningizdamiz.' },
      ],
      outro: 'Butun dunyo iforlarining rang-barangligini nishonlayotgan ushbu ifor sarguzashtimizga qo‘shiling. Mahalliy madaniyatlar mohiyatini o‘zida mujassam etgan maftunkor iforlarni kashf eting va umumiy insoniyatimiz go‘zalligini his eting.',
      thanks: 'Sayohatimizning bir qismi bo‘lganingiz uchun rahmat.',
      signature: ['Mehr va minnatdorchilik bilan,', 'Local Face Perfumes jamoasi'],
    },

    services: {
      title: 'Xizmatlarimiz',
      intro: 'Local Face’da sizga yoqimli va unutilmas atir xaridi tajribasini taqdim etishga intilamiz. Xizmatlarimiz o‘ziga xos shaxsiyatingiz va uslubingizni to‘ldiradigan mukammal iforni topishingiz uchun yaratilgan. Biz shunchaki atir sotishdan ko‘proq narsani taklif qilishdan faxrlanamiz va siz bilan bo‘lgan sayohatimizni chinakam alohida qilishga intilamiz.',
      items: [
        { title: 'Shaxsiy ifor maslahatlari', text: 'To‘g‘ri iforni tanlash chuqur shaxsiy tajriba bo‘lishi mumkin. Bilimdon ifor mutaxassislarimiz bu jarayonda sizga yo‘l-yo‘riq ko‘rsatadi. O‘z iforingizni, yaqin insoningizga sovg‘a izlayapsizmi yoki yangi ifor oilalarini o‘rganishda yordam kerakmi — maslahatchilarimiz didingizni tushunib, eng mos variantlarni taklif qiladi.' },
        { title: 'Shaxsiy ifor yaratish', text: 'Buyurtma asosida ifor yaratish xizmatimiz orqali shaxsiy parfyumeriya san’atidan bahramand bo‘ling. Mohir parfyumerlarimiz bilan hamkorlikda faqat sizga tegishli iforni yarating. Alohida notalarni tanlashdan tortib, ularni uyg‘un simfoniyaga birlashtirishgacha — ifor haqidagi tasavvuringizni hayotga tatbiq etishga yordam beramiz. Alohida voqea, aziz insonga sovg‘a yoki shunchaki hashamatdan bahramand bo‘lish istagi bo‘ladimi — buyurtma asosida yaratilgan atir unutilmas taassurot qoldiradi.' },
        { title: 'Iforli sovg‘alar tanlash', text: 'Uzoq esda qoladigan mazmunli sovg‘a izlayapsizmi? Iforli sovg‘alar tanlash xizmatimiz har qanday munosabat uchun mukammal atir sovg‘asini topishga yordam beradi. Tug‘ilgan kun, yubiley yoki minnatdorchilik ramzi bo‘ladimi — mutaxassislarimiz his-tuyg‘ularingizni to‘liq ifodalaydigan va sovg‘a egasiga o‘zini qadrli his qildiradigan iforni tanlashda yordam beradi.' },
        { title: 'Ifor tadbirlari va mahorat darslari', text: 'Parfyumeriya san’atiga bag‘ishlangan ifor tadbirlari va mahorat darslarimizga qo‘shiling. Iforlarning maftunkor olamiga sho‘ng‘ing, mutaxassislardan o‘rganing va turli ifor oilalarining nozik jihatlarini kashf eting. Bu tadbirlar ifor ixlosmandlari uchun ham, yangi boshlovchilar uchun ham ajoyib bo‘lib, ifor haqidagi bilimlaringizni kengaytirish uchun noyob imkoniyat yaratadi.' },
        { title: 'Ekologik tashabbuslar', text: 'Local Face barqarorlik va tabiatga ehtiyotkor munosabat tamoyillariga sodiq. Xizmatlarimiz doirasida ekologik toza va hayvonlarda sinovdan o‘tkazilmagan iforlarni tanlash bo‘yicha maslahat beramiz. Qadriyatlarimizni baham ko‘radigan va sayyoramizga ijobiy ta’sir ko‘rsatishga intiladigan brendlar bilan hamkorlik qilamiz.' },
        { title: 'Qulay onlayn xaridlar', text: 'Puxta saralangan atirlar kolleksiyamizni uyingizdan chiqmasdan ko‘zdan kechiring. Qulay saytimiz mahsulotlarning batafsil tavsifi va xaridorlar sharhlari bilan uzluksiz onlayn xarid tajribasini taqdim etadi. Xarid davomida har qanday yordam uchun mijozlarga yordam jamoamizga murojaat qilishingiz mumkin.' },
      ],
      outro: [
        'Local Face’da parfyumeriyaga bo‘lgan ishtiyoqimiz sizga yanada yaxshiroq xizmat ko‘rsatish uchun bor kuchimizni sarflashga undaydi. Sizni ajoyib xizmatlarimizdan bahramand bo‘lishga va hashamatli iforlar olamiga sho‘ng‘ishga taklif qilamiz. Ifor borasidagi orzularingiz ro‘yobga chiqadigan ishonchli maskaningiz bo‘lishimizga imkon bering.',
        'Savollaringiz bo‘lsa yoki yordam kerak bo‘lsa, samimiy jamoamizga murojaat qilishdan tortinmang. Iforlar olamini kashf etishingizni chinakam unutilmas qilish uchun shu yerdamiz.',
      ],
      signature: 'Sizning Local Face jamoangiz',
    },

    blog: {
      title: 'Bizning blog',
      subtitle: 'Parfyumeriya san’atini kashf eting',
      intro: [
        'Local Face parfyumeriya blogiga xush kelibsiz! Bu yerda sizni iforlarning maftunkor olamiga sho‘ng‘ishga taklif qilamiz — har bir maqola atirlarning sehri va jozibasini ochib beruvchi hissiy sayohatdir. Ifor ixlosmandlari, soha mutaxassislari va parfyumerlardan iborat jamoamiz ushbu xushbo‘y mo‘jizalarni yanada chuqurroq tushunishingiz va qadrlashingiz uchun qiziqarli maqolalar to‘plamini tayyorladi.',
        'Local Face’da parfyumeriya san’at, ilm va hissiyotlarning ajoyib uyg‘unligi, deb hisoblaymiz. Nafis iforlarga bo‘lgan ishtiyoqimiz bizni har biri his-tuyg‘ularingizni uyg‘otadigan va ifor mo‘jizalarini yanada chuqurroq qadrlashga yordam beradigan maqolalar xazinasini yaratishga ilhomlantirdi.',
      ],
      searchPh: 'Qidirish',
      filterByCategory: 'Kategoriya bo‘yicha filtrlash',
    },

    blogPost: {
      date: '5-yanvar, 2023',
      category: 'Atir kolleksiyalari',
      intro: 'Aziz ifor shaydolari, hashamatli atir kolleksiyalarining maftunkor olamiga nafis sayohatga xush kelibsiz! Mohiyatingizni aks ettiradigan, qadrli xotiralarni uyg‘otadigan va eng sara ifor durdonalarini o‘zida jamlagan kolleksiya yaratish san’atiga sho‘ng‘ir ekanmiz, bizni iforlar simfoniyasi kutmoqda. Xuddi maestro orkestrni boshqarganidek, sizni o‘z atir simfoniyangizning dirijyori bo‘lishga taklif qilamiz.',
      sections: [
        { title: 'Atir kolleksiyasi: shaxsiy uvertyura', text: 'Atir kolleksiyasi iforlar to‘plamidan ko‘ra ko‘proq narsadir: u shaxsiyatingiz, hayotingiz boblari va sizni belgilaydigan hissiyotlarning aksidir. Bu xushbo‘y sayohatga chiqar ekansiz, qaysi iforlar qalbingizga yaqin ekanini va sizni qadrli lahzalar hamda hali kashf etilmagan orzular sari olib ketishini o‘ylab ko‘ring. Kolleksiyangizdagi har bir ifor teringizda nafis raqs tushuvchi notalar orqali o‘z betakror hikoyasini so‘zlaydi.' },
        { title: 'Uvertyura: o‘z iforingizni kashf etish', text: 'Hashamatli atir kolleksiyasini yaratish yo‘li o‘z iforingizni topishdan boshlanadi — u go‘yo vujudingizning davomidek his qilinadi. Shoshilmang: dabdabali gulli iforlardan sirli sharqona iforlargacha turli ifor oilalarini o‘rganing va teringiz kimyosi bilan mukammal uyg‘unlashadigan notalarni toping. Bu sehrli iforlar simfoniyangiz quriladigan poydevor bo‘ladi.' },
        { title: 'Muhim lahzalarni abadiylashtirish', text: 'Kuy notalari go‘zal ohanglar yaratganidek, ba’zi iforlar hayotingizdagi muhim lahzalarni o‘zida saqlay oladi. Muhabbat bayrami, katta yutuq yoki yaqin inson bilan bog‘liq qadrli xotira bo‘ladimi — hayotingizning iforli nishonlariga aylanadigan atirlarni tanlang. Har bir sepishda o‘tmishga qaytib, hayotingiz hikoyasini to‘quvchi hissiyotlarni qayta yashaysiz.' },
        { title: 'Ifor palitrasini o‘rganish', text: 'Kolleksiyangizni to‘ldirishda turli-tuman ifor palitrasini o‘rganish muhim. Bir-biriga zid kayfiyatlarni ifodalovchi va osoyishtalikdan tortib shodlikkacha bo‘lgan hissiyotlarni uyg‘otuvchi iforlarni qo‘shing. Sitrusli yuqori notalarning yangiligidan to boy asos notalarining iliq og‘ushigacha — har bir atir ifor kartinangizga o‘ziga xos tus qo‘shadi.' },
        { title: 'Nisha durdonalarini kashf etish', text: 'Simfoniya noyob cholg‘ular bilan boyiganidek, kolleksiyangiz ham nisha atirlari va hunarmandlar ijodi bilan boyiydi. Ommaviy bozordan tashqariga chiqing va o‘ziga xos iforlarni yaratishga butun qalbini bag‘ishlagan usta parfyumerlar ijodini kashf eting. Bu yashirin durdonalar kolleksiyangizga eksklyuzivlik ruhini olib kiradi.' },
        { title: 'Atir — san’at turi', text: 'Atir shunchaki mahsulot emas — u his-tuyg‘ularni sehrlaydigan va vaqt chegaralarini yengib o‘tadigan san’at turidir. Har bir atir ortidagi mahoratni — parfyumerning notalarni uyg‘unlashtirish san’atini va ifor orqali yetkazadigan hissiyotlarini qadrlashga bir lahza ajrating. Har bir flakondagi she’riyatni his eting — shunda kolleksiyangiz ifor go‘zalligiga bag‘ishlangan qasidaga aylanadi.' },
        { title: 'Iforlar simfoniyangizni namoyish etish', text: 'Atir simfoniyangizning tantanali finali — kolleksiyangizni nafis tarzda taqdim etishdir. Did bilan bezatilgan vitrina atir flakonlarining san’atini namoyon etib, kolleksiyangizni estetik mo‘jizaga aylantiradi. U vintaj oynali stolda turadimi yoki maxsus buyurtma qilingan atir javonida joylashadimi — iforli ansamblingiz ko‘z va dimog‘ uchun nafis tajribaga aylanadi.' },
      ],
      outro: 'Aziz atir bilimdonlari, ushbu qo‘llanma sizni qalbingizga hamohang hashamatli atir kolleksiyasini yaratish sayohatiga ilhomlantirsin. Simfoniyangizga har bir yangi ifor qo‘shgan sari kolleksiyangiz iforlar yig‘indisidan ko‘proq narsaga — xotiralar, hissiyotlar va parfyumeriya san’atining durdonasiga aylanayotganini ko‘rasiz.',
      closing: 'Kolleksiya yig‘ishdan zavqlaning!',
      author: 'Kiara Smith',
      shareOn: 'Ulashish',
      previousPost: 'Oldingi maqola',
      nextPost: 'Keyingi maqola',
    },
  },
}
