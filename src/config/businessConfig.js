export const businessConfig = {
  name: 'Take Care IT Support',
  tagline: 'Your Trusted IT Partner for Business & Home',
  location: 'Coimbatore, Tamil Nadu, India',
  address: 'AK Complex, Ellaithodam Road, Peelamedu, Coimbatore – 641004',
  email: 'hello@takecareitsupport.com',
  website: 'https://takecareitsupport.com',
  phones: {
    primary: '',
    secondary: '',
  },
  whatsapp: '',
  whatsappMessage: 'Hi Take Care IT Support, I would like to enquire about your IT services.',
  workingHours: 'Monday – Saturday: 9:00 AM – 7:00 PM',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=AK+Complex+Ellaithodam+Road+Peelamedu+Coimbatore+641004',
  socials: {
    instagram: '',
    facebook: '',
    linkedin: '',
  },
}

export const phoneDisplay = businessConfig.phones.primary || 'Phone number coming soon'
