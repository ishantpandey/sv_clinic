export const clinic = {
  name: 'SV Physiotherapy',
  doctor: 'Dr. Jai Prakash Yadav',
  yearsOfExperience: 5,
  phone: '088585 02455',
  internationalPhone: '+918858502455',
  address: 'Green Hills Resort, Pelhar, Vanotha Pada, Pelhar, Nalasopara East, Vasai-Virar, Maharashtra 401208, India.',
  hours: '',
  whatsapp: '918858502455',
  googlePlaceId: 'ChIJBzngNQCp5zsRcW-xfkS5SgU',
  mapEmbed: 'https://maps.google.com/maps?cid=381320822300700529&output=embed',
  googleReviews: 'https://search.google.com/local/reviews?placeid=ChIJBzngNQCp5zsRcW-xfkS5SgU',
  qualifications: [],
  certifications: [],
  specializations: [],
  social: [],
};

const destination = encodeURIComponent(clinic.googlePlaceId ? clinic.name : `${clinic.name}, ${clinic.address}`);
export const maps = {
  directions: `https://www.google.com/maps/dir/?api=1&destination=${destination}${clinic.googlePlaceId ? `&destination_place_id=${encodeURIComponent(clinic.googlePlaceId)}` : ''}`,
  listing: `https://www.google.com/maps/search/?api=1&query=${destination}${clinic.googlePlaceId ? `&query_place_id=${encodeURIComponent(clinic.googlePlaceId)}` : ''}`,
  embed: clinic.mapEmbed || `https://maps.google.com/maps?q=${destination}&output=embed`,
};
export const nav = ['Home', 'About', 'Services', 'Doctor', 'Reviews', 'Contact'];
export const treatments = [
  ['Back Pain Treatment', 'Pain management', 'Care for lower and upper back discomfort that gets in the way of daily life.'],
  ['Neck Pain Treatment', 'Pain management', 'Explore movement, positioning and exercises for a stiff or uncomfortable neck.'],
  ['Sports Injury Rehabilitation', 'Rehabilitation', 'A gradual return to the movements your sport and training demand.'],
  ['Orthopedic Physiotherapy', 'Movement care', 'Movement and strength support for concerns involving muscles, bones and joints.'],
  ['Joint Pain Management', 'Pain management', 'Individual guidance for everyday activities affected by joint pain or stiffness.'],
  ['Post-Surgical Rehabilitation', 'Rehabilitation', 'A step-by-step approach to movement within your surgical team’s guidance.'],
  ['Posture Correction', 'Movement care', 'Practical adjustments for the way you sit, stand and move throughout the day.'],
  ['Exercise Therapy', 'Movement care', 'Guided exercises tailored to your starting point, comfort and movement goals.'],
  ['Paralysis Rehabilitation', 'Rehabilitation', 'Work on positioning, transfers and everyday movement at your own pace.'],
  ['Sciatica Pain', 'Pain management', 'Discuss pain that travels down your leg and explore ways to make daily movement more comfortable.'],
  ['IASTM', 'Movement care', 'Instrument-assisted soft tissue mobilization uses handheld tools to work on muscles and other soft tissues.'],
  ['All Other Body Pain', 'Pain management', 'If your pain is not listed here, tell us where you feel it and which activities it affects.'],
];
export const photo = name => `${import.meta.env.BASE_URL}care/${name}.jpg`;
