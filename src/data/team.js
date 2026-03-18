/**
 * Team Data
 * =========
 * Clinic team members and practitioners
 */

export const team = [
  {
    id: 1,
    name: 'Dr. Sarah Mitchell',
    slug: 'dr-sarah-mitchell',
    role: 'Medical Director & Lead Practitioner',
    shortRole: 'Medical Director',
    image: '/images/team/dr-sarah-mitchell.jpg',
    thumbnail: '/images/team/dr-sarah-mitchell-thumb.jpg',
    qualifications: ['MBBS', 'MRCGP', 'Level 7 Aesthetics', 'PGDip Aesthetic Medicine'],
    specializations: [
      'Advanced Facial Rejuvenation',
      'Non-Surgical Rhinoplasty',
      'Skin Quality',
      'Full Face Harmonization',
    ],
    experience: '12+ Years',
    yearsExperience: 12,
    bio: 'Dr. Sarah is our founding Medical Director with over 12 years of experience in aesthetic medicine. Her passion for natural-looking results and patient safety has established our clinic as a leader in the industry.',
    fullBio: `Dr. Sarah Mitchell founded Derma Advanced Aesthetics with a vision to provide premium, medically-led aesthetic treatments in a luxurious, welcoming environment. After qualifying from Imperial College London and completing her GP training, she pursued advanced training in aesthetic medicine, earning her Level 7 qualification and Postgraduate Diploma in Aesthetic Medicine.

With over 12 years of experience, Dr. Sarah has treated thousands of patients and is renowned for her artistic eye and meticulous technique. She believes in the "less is more" philosophy, focusing on enhancing natural beauty rather than creating an overdone appearance.

Dr. Sarah regularly attends international conferences and training to stay at the forefront of aesthetic innovations. She is a member of the British College of Aesthetic Medicine and the Aesthetics Complications Expert Group.`,
    education: [
      { year: '2008', qualification: 'MBBS Medicine', institution: 'Imperial College London' },
      { year: '2012', qualification: 'MRCGP', institution: 'Royal College of General Practitioners' },
      { year: '2015', qualification: 'Level 7 Aesthetics', institution: 'Harley Academy' },
      { year: '2018', qualification: 'PGDip Aesthetic Medicine', institution: 'Queen Mary University' },
    ],
    treatments: ['anti-wrinkle', 'dermal-fillers', 'profhilo', 'thread-lift'],
    social: {
      instagram: 'dr.sarah.aesthetics',
      linkedin: 'dr-sarah-mitchell-aesthetics',
      twitter: null,
    },
    featured: true,
    bookingAvailable: true,
    consultationFee: 0,
    languages: ['English', 'French'],
    awards: [
      'Best Aesthetic Practitioner 2023 - London',
      'Excellence in Patient Care 2022',
    ],
  },
  {
    id: 2,
    name: 'Emma Thompson',
    slug: 'emma-thompson',
    role: 'Senior Aesthetic Practitioner',
    shortRole: 'Senior Practitioner',
    image: '/images/team/emma-thompson.jpg',
    thumbnail: '/images/team/emma-thompson-thumb.jpg',
    qualifications: ['RGN', 'INP', 'Level 7 Aesthetics', 'Advanced Lip Masterclass'],
    specializations: [
      'Lip Augmentation',
      'Dermal Fillers',
      'Skin Boosters',
      'Russian Lips Technique',
    ],
    experience: '8+ Years',
    yearsExperience: 8,
    bio: 'Emma brings artistic precision to every treatment. Specializing in lip augmentation and facial harmonization, she is renowned for creating beautifully balanced results.',
    fullBio: `Emma Thompson is our Senior Aesthetic Practitioner with 8 years of experience in aesthetic nursing. She initially trained as a Registered General Nurse before discovering her passion for aesthetics.

Emma is particularly renowned for her lip augmentation work, having developed her skills through advanced masterclasses across Europe. Her signature approach creates natural-looking, beautifully proportioned lips that enhance each client's unique features.

Beyond lips, Emma excels in overall facial harmonization, using her artistic eye to create balanced, beautiful results. She is known for her gentle technique and the calming atmosphere she creates during treatments.

Emma regularly trains other practitioners in advanced lip techniques and has been featured in leading aesthetics publications.`,
    education: [
      { year: '2012', qualification: 'BSc Nursing', institution: 'King\'s College London' },
      { year: '2016', qualification: 'Level 7 Aesthetics', institution: 'SkinViva Training' },
      { year: '2019', qualification: 'Advanced Lip Masterclass', institution: 'Acquisition Aesthetics' },
    ],
    treatments: ['lip-enhancement', 'dermal-fillers', 'skin-boosters', 'profhilo'],
    social: {
      instagram: 'emma.aesthetics',
      linkedin: null,
      twitter: null,
    },
    featured: true,
    bookingAvailable: true,
    consultationFee: 0,
    languages: ['English'],
    awards: [
      'Lip Specialist of the Year 2023',
    ],
  },
  {
    id: 3,
    name: 'Dr. James Chen',
    slug: 'dr-james-chen',
    role: 'Aesthetic Physician',
    shortRole: 'Aesthetic Physician',
    image: '/images/team/dr-james-chen.jpg',
    thumbnail: '/images/team/dr-james-chen-thumb.jpg',
    qualifications: ['MBBS', 'BSc', 'Dip Aesthetic Medicine'],
    specializations: [
      'Male Aesthetics',
      'Jawline Contouring',
      'Hair Restoration',
      'Body Contouring',
    ],
    experience: '6+ Years',
    yearsExperience: 6,
    bio: 'Dr. James specializes in male aesthetics and facial masculinization. His understanding of male facial anatomy ensures natural, refined results for our male clients.',
    fullBio: `Dr. James Chen brings a unique perspective to aesthetics, specializing in treatments for male clients. After completing his medical degree and BSc at UCL, he pursued additional training in aesthetic medicine.

Dr. James understands that men often want subtle enhancements that aren't noticeable to others. His approach focuses on creating masculine, defined features while maintaining a natural appearance.

He is particularly skilled in jawline contouring, chin enhancement, and hair restoration treatments. Dr. James also has expertise in body contouring, helping clients achieve their ideal physique.

His discreet, professional manner has made him the go-to practitioner for male executives and professionals seeking aesthetic treatments.`,
    education: [
      { year: '2014', qualification: 'MBBS Medicine', institution: 'UCL' },
      { year: '2014', qualification: 'BSc Biomedical Sciences', institution: 'UCL' },
      { year: '2018', qualification: 'Diploma Aesthetic Medicine', institution: 'BCAM' },
    ],
    treatments: ['anti-wrinkle', 'dermal-fillers', 'body-contouring'],
    social: {
      instagram: 'dr.james.aesthetics',
      linkedin: 'dr-james-chen',
      twitter: null,
    },
    featured: false,
    bookingAvailable: true,
    consultationFee: 0,
    languages: ['English', 'Mandarin', 'Cantonese'],
    awards: [],
  },
  {
    id: 4,
    name: 'Sophie Williams',
    slug: 'sophie-williams',
    role: 'Skin Specialist',
    shortRole: 'Skin Specialist',
    image: '/images/team/sophie-williams.jpg',
    thumbnail: '/images/team/sophie-williams-thumb.jpg',
    qualifications: ['BTEC Level 4 Aesthetics', 'VTCT Level 3', 'HydraFacial Certified', 'SkinPen Certified'],
    specializations: [
      'HydraFacial',
      'Chemical Peels',
      'Microneedling',
      'LED Therapy',
    ],
    experience: '5+ Years',
    yearsExperience: 5,
    bio: 'Sophie is our dedicated skin health expert. With advanced training in various skin treatments, she creates personalized skincare journeys for transformative results.',
    fullBio: `Sophie Williams is our resident skin expert, dedicated to helping clients achieve their best skin ever. With 5 years of experience in medical aesthetics, she specializes in non-invasive skin treatments.

Sophie takes a holistic approach to skin health, understanding that beautiful skin comes from addressing underlying issues rather than just treating symptoms. She creates personalized treatment plans that combine in-clinic treatments with homecare recommendations.

Her expertise includes HydraFacial (she's completed advanced certifications), microneedling, chemical peels, and LED therapy. Sophie is passionate about educating clients about their skin and empowering them to maintain results at home.

She is known for her gentle touch and the relaxing experience she creates during treatments.`,
    education: [
      { year: '2018', qualification: 'BTEC Level 4 Aesthetics', institution: 'London School of Beauty' },
      { year: '2019', qualification: 'HydraFacial Certified', institution: 'HydraFacial' },
      { year: '2020', qualification: 'SkinPen Microneedling', institution: 'Crown Aesthetics' },
    ],
    treatments: ['hydrafacial', 'microneedling', 'chemical-peel', 'skin-boosters'],
    social: {
      instagram: 'sophie.skin',
      linkedin: null,
      twitter: null,
    },
    featured: false,
    bookingAvailable: true,
    consultationFee: 0,
    languages: ['English'],
    awards: [],
  },
  {
    id: 5,
    name: 'Lucy Parker',
    slug: 'lucy-parker',
    role: 'Clinic Manager & Patient Coordinator',
    shortRole: 'Clinic Manager',
    image: '/images/team/lucy-parker.jpg',
    thumbnail: '/images/team/lucy-parker-thumb.jpg',
    qualifications: ['BA Business Management', 'Customer Experience Certified'],
    specializations: [
      'Patient Experience',
      'Treatment Coordination',
      'Aftercare Support',
    ],
    experience: '7+ Years',
    yearsExperience: 7,
    bio: 'Lucy ensures every client receives exceptional care from their first enquiry to post-treatment follow-up. She coordinates all appointments and patient journeys.',
    fullBio: `Lucy Parker is the heart of our clinic operations. With 7 years of experience in luxury healthcare and hospitality, she ensures every client's experience is seamless and exceptional.

Lucy manages all patient coordination, from initial enquiries and booking to aftercare follow-ups. She takes the time to understand each client's needs and ensures they are matched with the right practitioner.

Her warm, professional manner puts nervous first-time clients at ease, and her organizational skills mean the clinic runs smoothly. Lucy is often the first point of contact for clients and takes pride in building lasting relationships.

Outside the clinic, Lucy oversees our client communications, special events, and VIP programme.`,
    education: [
      { year: '2015', qualification: 'BA Business Management', institution: 'University of Surrey' },
    ],
    treatments: [],
    social: {
      instagram: null,
      linkedin: 'lucy-parker',
      twitter: null,
    },
    featured: false,
    bookingAvailable: false,
    consultationFee: null,
    languages: ['English', 'Spanish'],
    awards: [],
  },
];

// Get all team members
export const getAllTeam = () => team;

// Get practitioners only (can perform treatments)
export const getPractitioners = () => team.filter((m) => m.treatments && m.treatments.length > 0);

// Get featured team members
export const getFeaturedTeam = () => team.filter((m) => m.featured);

// Get team member by ID
export const getTeamById = (id) => team.find((m) => m.id === id);

// Get team member by slug
export const getTeamBySlug = (slug) => team.find((m) => m.slug === slug);

// Get practitioners who perform a specific treatment
export const getPractitionersByTreatment = (treatmentId) => 
  team.filter((m) => m.treatments && m.treatments.includes(treatmentId));

// Get total years of combined experience
export const getTotalExperience = () => 
  team.reduce((acc, m) => acc + (m.yearsExperience || 0), 0);

// Stats
export const teamStats = {
  totalMembers: team.length,
  practitioners: getPractitioners().length,
  totalExperience: getTotalExperience(),
  languages: [...new Set(team.flatMap((m) => m.languages || []))],
};

export default team;