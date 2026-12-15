const descriptions = {
  'luxurious-elixir': 'Step into a world of unparalleled opulence with Luxurious Elixir, an exquisite fragrance that weaves an enchanting symphony of gold and luxury. This gilded elixir is a celebration of sophistication, crafted with the finest essences and imbued with the allure of precious golden hues.',
}

const catalog = [
  ['luxurious-elixir-rough', 'Luxurious Elixir Rough', 220, 60, 0],
  ['the-golden-legacy', 'The Golden Legacy', 160, 103, 1],
  ['luxurious-elixir', 'Luxurious Elixir', 250, 90, 2],
  ['luxurious-essence', 'Luxurious Essence', 260, 212, 3],
  ['aurum-aura', 'Aurum Aura', 200, 103, 4],
  ['gleaming-gilt', 'Gleaming Gilt', 160, 103, 5],
  ['gilded-elixir-rough', 'Gilded Elixir Rough', 170, 103, 6],
  ['golden-luminary', 'Golden Luminary', 120, 103, 7],
  ['decadent-opal', 'Decadent Opal', 160, 40, 8],
  ['gilded-elixir', 'Gilded Elixir', 200, 10, 9],
  ['glamorous-gilt', 'Glamorous Gilt', 160, 121, 10],
  ['luxury-enigma', 'Luxury Enigma', 190, 103, 11],
  ['amber-reverie', 'Amber Reverie', 180, 86, 8],
  ['luxurious-golden-legacy', 'Luxurious Golden Legacy', 240, 74, 1],
  ['velvet-noir', 'Velvet Noir', 210, 52, 6],
  ['saffron-eclipse', 'Saffron Eclipse', 230, 67, 9],
]

const fragranceNotes = [
  ['Citrus', 'Amber', 'Sandalwood'], ['Bergamot', 'Rose', 'Vanilla'], ['Citrus', 'Golden rose', 'Amber'], ['Saffron', 'Jasmine', 'Musk'],
  ['Mandarin', 'White florals', 'Musk'], ['Pear', 'Iris', 'Amber'], ['Pink pepper', 'Rose', 'Woods'], ['Citrus', 'Jasmine', 'Vanilla'],
  ['Bergamot', 'Iris', 'Sandalwood'], ['Saffron', 'Amber', 'Vanilla'], ['Rose', 'Oud', 'Musk'], ['Cardamom', 'Cedar', 'Amber'],
]

export const products = catalog.map(([slug, name, price, reviews, cell], index) => ({
  id: index + 1,
  slug,
  name,
  price,
  reviews,
  rating: [0, 1, 3, 4, 5, 6, 7, 10].includes(index) ? 4 : 5,
  volume: '100ml',
  category: index % 3 === 0 ? 'For him' : index % 3 === 1 ? 'For her' : 'Unisex',
  collection: index < 4 ? 'Best sellers' : index < 8 ? 'Golden collection' : 'Signature scents',
  occasion: index % 2 ? 'Everyday' : 'Evening',
  notes: fragranceNotes[cell] || fragranceNotes[index % 12],
  image: index < 12 ? '/assets/bottle-' + (index + 1) + '.png'
    : '/assets/' + (slug === 'luxurious-golden-legacy' ? 'legacy' : slug) + '.png',
  hero: slug === 'luxurious-elixir' ? '/assets/elixir.png' : null,
  description: descriptions[slug] || `${name} opens with ${fragranceNotes[cell][0].toLowerCase()}, softens into ${fragranceNotes[cell][1].toLowerCase()} and settles into a lingering trail of ${fragranceNotes[cell][2].toLowerCase()}.`,
}))

export const featuredNotes = [
  { label: 'Top Note', notes: 'Citrus Accord, Sun-kissed Fruits', image: '/assets/fruit.png' },
  { label: 'Heart Note', notes: 'Golden Roses, Rare Blooms', image: '/assets/roses.png' },
  { label: 'Base Note', notes: 'Amber, Vanilla, Sandalwood', image: '/assets/amber.png' },
]
