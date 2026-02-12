export const siteInfo = {
  name: 'Kiran Copper House',
  tagline: 'Your Trusted Mobile Partner in Rajgarh',
  phone: '9302492158',
  whatsapp: '9302492158',
  email: 'luckyjain02@gmail.com',
  addressLine: '[Shop Address]',
  landmark: '[Landmark]',
  city: 'Rajgarh, Dhar - 454116, Madhya Pradesh',
  hours: 'Monday - Sunday, 9:00 AM - 9:00 PM',
  instagram: [
    'https://www.instagram.com/kiran.copper.house',
    'https://www.instagram.com/thisislucky99',
    'https://www.instagram.com/rajgarh.the.city.of.pilgrim',
  ],
  facebook: 'https://www.facebook.com/[page-name]',
  mapEmbed: 'https://maps.google.com/maps?q=Rajgarh%20Dhar%20Madhya%20Pradesh&t=&z=15&ie=UTF8&iwloc=&output=embed',
  mapDirections: 'https://maps.google.com/?q=Rajgarh%20Dhar%20Madhya%20Pradesh',
};

export const whatsappLink = (text) => {
  const base = 'https://wa.me/91' + siteInfo.whatsapp;
  return `${base}?text=${encodeURIComponent(text)}`;
};

export const phoneLink = `tel:+91${siteInfo.phone}`;
