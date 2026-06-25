import type { Metadata } from 'next';
import { SOCIAL_LINKS } from '@/lib/doctor';

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.drabdullahalmasud.com';

export const SITE_NAME = 'Dr. Abdullah Al Masud - Oral & Maxillofacial Surgeon';

export const DOCTOR_OG_IMAGE = `${SITE_URL}/images/dr-abdullah-al-masud.png`;

export const SEO_KEYWORDS = [
  'Dr Abdullah Al Masud',
  'oral maxillofacial surgeon Dhaka',
  'maxillofacial surgery Bangladesh',
  'jaw surgery Dhaka',
  'oral cancer surgeon Bangladesh',
  'dental implant Dhaka',
  'orthognathic surgery Bangladesh',
  'cleft lip palate surgery Dhaka',
  'TMJ surgery Bangladesh',
  'facial trauma surgery Dhaka',
  'FCPS oral surgery Bangladesh',
  'Dhaka Dental College HOD',
  'best oral surgeon Dhaka',
  'maxillofacial specialist Bangladesh',
  'FacialSurgeryBD',
  'ওরাল সার্জন ঢাকা',
  'ম্যাক্সিলোফেসিয়াল সার্জারি বাংলাদেশ',
  'Zigatola dental surgeon',
  'craniofacial surgery Dhaka',
  'microtia surgery Bangladesh',
];

export const GEO_META = {
  'geo.region': 'BD-C',
  'geo.placename': 'Dhaka, Bangladesh',
  'geo.position': '23.7461;90.3742',
  ICBM: '23.7461, 90.3742',
  language: 'English, Bengali',
  coverage: 'Bangladesh',
  distribution: 'global',
  rating: 'general',
  'revisit-after': '7 days',
};

export const DOCTOR_ALT =
  'Dr. Abdullah Al Masud - Head of Department, Oral & Maxillofacial Surgery, Dhaka Dental College & Hospital';

export function pageUrl(path: string = ''): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return normalized === '/' ? SITE_URL : `${SITE_URL}${normalized}`;
}

export function pageAlternates(path: string = ''): Metadata['alternates'] {
  const url = pageUrl(path);
  return {
    canonical: url,
    languages: {
      'en-US': url,
      'bn-BD': url,
    },
  };
}

export function createPageMetadata({
  title,
  description,
  path = '',
  openGraph,
}: {
  title: string;
  description: string;
  path?: string;
  openGraph?: Metadata['openGraph'];
}): Metadata {
  const url = pageUrl(path);

  return {
    title: { absolute: title },
    description,
    alternates: pageAlternates(path),
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: 'en_US',
      type: 'website',
      images: [
        {
          url: DOCTOR_OG_IMAGE,
          width: 1200,
          height: 630,
          alt: DOCTOR_ALT,
        },
      ],
      ...openGraph,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [DOCTOR_OG_IMAGE],
    },
  };
}

export const FAQ_ITEMS = [
  {
    question: "Where is Dr. Abdullah Al Masud's chamber?",
    answer:
      'Dr. Abdullah Al Masud practices at Dental & Maxillofacial Surgery Center, 23/1 Zigatola (2nd floor of Sonali Bank), Dhaka-1209. Visiting hours: Saturday to Thursday, 5:00 PM to 10:00 PM.',
  },
  {
    question: "What is Dr. Abdullah Al Masud's qualification?",
    answer:
      'Dr. Abdullah Al Masud holds BDS (2001) from Dhaka Dental College and FCPS in Oral & Maxillofacial Surgery (2010) from Bangladesh College of Physicians and Surgeons (BCPS).',
  },
  {
    question: 'How to book an appointment with Dr. Abdullah Al Masud?',
    answer:
      'You can book an appointment by calling +8801711236437 or by filling out the online appointment form on this website. The chamber is open Saturday to Thursday from 5:00 PM to 10:00 PM.',
  },
  {
    question: 'What surgeries does Dr. Abdullah Al Masud perform?',
    answer:
      'Dr. Abdullah Al Masud specializes in orthognathic surgery, oral cancer surgery, dental implants, cleft lip & palate surgery, TMJ surgery, facial trauma reconstruction, craniofacial surgery, microtia surgery, and distraction osteogenesis.',
  },
  {
    question: "What is Dr. Abdullah Al Masud's current position?",
    answer:
      "Dr. Abdullah Al Masud is currently the Head of Department (HOD) of Oral & Maxillofacial Surgery at Dhaka Dental College & Hospital, one of Bangladesh's most prestigious dental institutions.",
  },
  {
    question: 'Is Dr. Abdullah Al Masud available on Friday?',
    answer:
      'No, the chamber is closed on Fridays. Dr. Abdullah Al Masud is available Saturday to Thursday from 5:00 PM to 10:00 PM.',
  },
] as const;

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: pageUrl(item.path),
    })),
  };
}

export const physicianSchema = {
  '@context': 'https://schema.org',
  '@type': ['Person', 'Physician'],
  '@id': `${SITE_URL}/#doctor`,
  name: 'Dr. Abdullah Al Masud',
  givenName: 'Abdullah Al',
  familyName: 'Masud',
  honorificPrefix: 'Dr.',
  honorificSuffix: 'BDS, FCPS',
  jobTitle: 'Head of Department, Oral & Maxillofacial Surgery',
  description:
    'Head of Department, Oral & Maxillofacial Surgery at Dhaka Dental College & Hospital. Specialist in jaw surgery, oral cancer, dental implants, cleft lip & palate, and facial reconstruction.',
  image: DOCTOR_OG_IMAGE,
  url: SITE_URL,
  telephone: '+8801711236437',
  sameAs: [
    SOCIAL_LINKS.facebook,
    SOCIAL_LINKS.linkedin,
    SOCIAL_LINKS.youtube,
    'https://www.doctorbangladesh.com/dr-abdullah-al-masud/',
    'https://labaidcancer.com/doctor-details/Dr-Abdullah-Al-Masud',
  ],
  knowsLanguage: ['English', 'Bengali'],
  alumniOf: [
    {
      '@type': 'EducationalOrganization',
      name: 'Dhaka Dental College',
      description: 'BDS - 2001',
    },
    {
      '@type': 'EducationalOrganization',
      name: 'Bangladesh College of Physicians and Surgeons (BCPS)',
      description: 'FCPS in Oral & Maxillofacial Surgery - 2010',
    },
  ],
  hasCredential: [
    {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'degree',
      name: 'BDS (Bachelor of Dental Surgery)',
      recognizedBy: { '@type': 'Organization', name: 'Dhaka Dental College' },
    },
    {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'degree',
      name: 'FCPS (Oral & Maxillofacial Surgery)',
      recognizedBy: {
        '@type': 'Organization',
        name: 'Bangladesh College of Physicians and Surgeons',
      },
    },
  ],
  worksFor: {
    '@type': 'Hospital',
    name: 'Dhaka Dental College & Hospital',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Dhaka',
      addressCountry: 'BD',
    },
  },
  medicalSpecialty: [
    'Oral and Maxillofacial Surgery',
    'Oral Cancer Surgery',
    'Orthognathic Surgery',
    'Dental Implantology',
    'Craniofacial Surgery',
  ],
};

export const clinicSchema = {
  '@context': 'https://schema.org',
  '@type': ['MedicalClinic', 'LocalBusiness'],
  '@id': `${SITE_URL}/#clinic`,
  name: 'Dental & Maxillofacial Surgery Center',
  description:
    'Specialist dental and maxillofacial surgery center by Dr. Abdullah Al Masud, HOD at Dhaka Dental College & Hospital.',
  url: SITE_URL,
  telephone: '+8801711236437',
  image: DOCTOR_OG_IMAGE,
  address: {
    '@type': 'PostalAddress',
    streetAddress: '23/1, Zigatola, 2nd floor of Sonali Bank',
    addressLocality: 'Dhaka',
    postalCode: '1209',
    addressCountry: 'BD',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 23.7461,
    longitude: 90.3742,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'],
      opens: '17:00',
      closes: '22:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Friday',
      opens: '00:00',
      closes: '00:00',
    },
  ],
  priceRange: '$$',
  currenciesAccepted: 'BDT',
  paymentAccepted: 'Cash, bKash, Nagad',
  medicalSpecialty: 'Oral and Maxillofacial Surgery',
  availableService: [
    { '@type': 'MedicalProcedure', name: 'Orthognathic Surgery' },
    { '@type': 'MedicalProcedure', name: 'Oral Cancer Surgery' },
    { '@type': 'MedicalProcedure', name: 'Dental Implant' },
    { '@type': 'MedicalProcedure', name: 'Cleft Lip and Palate Surgery' },
    { '@type': 'MedicalProcedure', name: 'TMJ Surgery' },
    { '@type': 'MedicalProcedure', name: 'Facial Trauma Surgery' },
    { '@type': 'MedicalProcedure', name: 'Craniofacial Surgery' },
    { '@type': 'MedicalProcedure', name: 'Microtia Surgery' },
    { '@type': 'MedicalProcedure', name: 'Distraction Osteogenesis' },
  ],
};

export const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_ITEMS.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
};
