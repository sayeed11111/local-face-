export const steps = ['Bag', 'Delivery', 'Review']
export const freeFrom = 200
export const shipping = [
  { name: 'Standard', price: 8, eta: '2–4 business days' },
  { name: 'Express', price: 18, eta: '1–2 business days' }
]
export const fields = [
  ['name', 'Full name', 'name'],
  ['phone', 'Phone', 'tel'],
  ['country', 'Country', 'country-name'],
  ['city', 'City', 'address-level2'],
  ['street', 'Street and house number', 'address-line1'],
  ['unit', 'Apartment / office', 'address-line2', true],
  ['zip', 'Postal code', 'postal-code', true],
]
export const emptyAddress = Object.fromEntries(fields.map(([key]) => [key, '']))
export const addressText = a => [a.street, a.unit, a.city, a.zip, a.country].filter(Boolean).join(', ')

