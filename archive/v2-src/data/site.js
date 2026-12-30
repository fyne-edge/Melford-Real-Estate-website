// Everything the client needs to replace before launch lives in this file.
export const site = {
  name: 'Melford Real Estate',
  phone: '+971 4 555 0100',
  whatsapp: '971555550100', // digits only, with country code
  email: 'hello@melford.example',
  address: ['Business Bay', 'Dubai, United Arab Emirates'],
  hours: 'Monday to Saturday, 9am to 7pm',
}

export const tel = `tel:${site.phone.replace(/\s/g, '')}`
export const whatsappLink = (text) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`
