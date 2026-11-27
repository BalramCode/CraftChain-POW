// import cdo from "../assets/cdo.jpeg";
// import collector from "../assets/collector.jpeg";
// import doctor from "../assets/doctor.jpeg";
// import daptasanjeeb from "../assets/daptaSanjeeb.jpg";
// import daptabalram from "../assets/daptaBalram.jpg";
// import autism1 from "../assets/autism1.jpg";
// import parent1 from "../assets/parent1.jpg";
// import parent2 from "../assets/parent2.png";
// import ritumam from "../assets/ritumam.jpg";
// import psy from "../assets/psychiatrist.jpg";
// import cdmo from "../assets/cdmo.png";
// import minatiDash from "../assets/minatiDash.png";

const cdo = "https://res.cloudinary.com/ddptxvwrj/image/upload/v1793352456/81c816ac-e357-4794-be40-0027c8dbee5d.png";
const collector = "https://res.cloudinary.com/ddptxvwrj/image/upload/v1795591350/05d65ebc-04b2-476e-9942-e482f2037d05.png";
const doctor = "https://res.cloudinary.com/ddptxvwrj/image/upload/v1793352437/fddcd8c2-b1bf-4f41-91d1-c99f58c8f3c2.png";
const daptasanjeeb = "https://res.cloudinary.com/ddptxvwrj/image/upload/v1793352587/0eaabe5b-70eb-41f6-9f40-eecc33bf72d0.png";
const daptabalram = "https://res.cloudinary.com/ddptxvwrj/image/upload/v1793352579/3073ae8b-2e7d-4764-8187-bf7770b04c45.png";
const autism1 = "https://res.cloudinary.com/ddptxvwrj/image/upload/v1793352987/1d965189-c460-447b-8b51-4e15cba66956.png";
const parent1 = "https://res.cloudinary.com/ddptxvwrj/image/upload/v1793352640/53450b10-848f-4b51-9bf5-3b4af8953934.png";
const parent2 = "https://res.cloudinary.com/ddptxvwrj/image/upload/v1793352949/3e524a70-c67b-4d29-b359-a43cb14a13ac.png";
const ritumam = "https://res.cloudinary.com/ddptxvwrj/image/upload/v1793352658/ab415aee-c0c9-4a00-ba22-c472c595ce3e.png";
const psy = "https://res.cloudinary.com/ddptxvwrj/image/upload/v1793352654/0eff2d4c-e7e9-4557-896e-2f15462376f4.png";
const cdmo = "https://res.cloudinary.com/ddptxvwrj/image/upload/v1793352500/f8a349ad-ccd3-43f4-956c-0872f0e1b953.png";
const minatiDash = "https://res.cloudinary.com/ddptxvwrj/image/upload/v1793352470/4cabdbaa-b886-4463-bf41-9317d8156787.png";

export const stakeholders = [
  {
    id: 'bureaucrats',
    title: 'Government Officials',
    subtitle: 'District Administration & Textile Industry Leadership — Odisha',
    officials: [
      {
        id: 'collector',
        title: 'District Collector – Kalahandi',
        designation: 'District Magistrate & Collector',
        department: 'District Administration, Kalahandi',
        location: 'Government Perspective',
        heading: 'Potential Perspective on CraftChain:',
        description:
          'CraftChain proposes a blockchain-powered traceability ecosystem for Odisha handicrafts, enabling greater transparency in the journey of traditional products from artisan to consumer. From a district administration perspective, such a platform could potentially strengthen the visibility of local artisans, preserve regional craft identities, and support rural economic development.\n\nWith appropriate institutional partnerships, the initiative could contribute to protecting Odisha’s traditional handicraft heritage while creating opportunities for artisans to participate in more transparent and accessible markets.',
        observations: [
          'Could strengthen the visibility of traditional artisans and local crafts',
          'Could support rural economic development and artisan livelihoods',
          'Could improve transparency and consumer trust in authentic handicrafts',
        ],
        images: [collector],
      },
      {
        id: 'cdo',
        title: 'Chief Development Officer, Zilla Parishad – Kalahandi',
        designation: 'CDO-cum-EO, Zilla Parishad',
        department: 'Panchayati Raj & Drinking Water Department',
        location: 'Rural Development Perspective',
        heading: 'Potential Perspective on CraftChain:',
        description:
          'CraftChain explores how digital technology and blockchain-based product traceability can support traditional artisan communities. By connecting artisans, producer groups, cooperatives, and buyers through a transparent digital ecosystem, the platform could potentially improve market visibility and create new economic opportunities.\n\nIts broader development potential lies in supporting rural entrepreneurship, strengthening artisan-led enterprises, and helping traditional crafts reach wider markets through digital infrastructure.',
        observations: [
          'Could strengthen rural artisan entrepreneurship',
          'Could improve market connectivity for traditional craft communities',
          'Could support sustainable livelihoods through digital inclusion',
        ],
        images: [cdo],
      },
      {
        id: 'cdmo',
        title: 'Chief District Medical Officer – Kalahandi',
        designation: 'Chief District Medical & Public Health Officer',
        department: 'Health & Family Welfare Department',
        location: '—',
        heading: 'Not a relevant stakeholder for CraftChain',
        description:
          'This stakeholder should be replaced with an official from the Directorate of Textiles, Directorate of Handicrafts, or another relevant government institution working in the handloom and handicraft sector.',
        observations: [
          'Recommended replacement: District-level textile or handicraft official',
          'Relevant focus: Artisan welfare, craft preservation, and market development',
        ],
        images: [cdmo],
      },
    ],
  },

  {
    id: 'textile-industry',
    title: 'Textile Industry',
    subtitle: 'Government Textile Administration & Field-Level Expertise',
    eyebrow: 'Professional Perspective — Fieldwork Visit',
    profiles: [
      {
        id: 'textile-director',
        title: 'Directorate of Textiles / Handloom Industry Representative',
        designation: 'Textile Industry Representative',
        department: 'Handlooms, Textiles & Handicrafts',
        location: 'Odisha',
        heading: 'Potential Perspective on CraftChain:',
        description:
          'Our interaction with the textile industry helped us understand the operational ecosystem behind Odisha’s traditional handloom sector. We explored the role of weaving infrastructure, artisan networks, production processes, and institutional support in sustaining traditional textile practices.\n\nCraftChain aims to complement this ecosystem through blockchain-based traceability, digital product identities, and NFC-enabled verification, helping preserve product authenticity and improve transparency across the supply chain.',
        observations: [
          'Understanding the traditional handloom production process',
          'Identifying opportunities for digital product traceability',
          'Exploring technology-driven authentication of handloom products',
        ],
        images: [minatiDash],
      },
    ],
  },

  {
    id: 'cooperative-society',
    title: 'Cooperative Society',
    subtitle: 'Boyanika — Odisha State Handloom Weavers Cooperative Society',
    eyebrow: 'Institutional Perspective — Fieldwork Consultation',
    profiles: [
      {
        id: 'boyanika',
        title: 'Boyanika Representative',
        designation: 'Representative of Odisha State Handloom Weavers Cooperative Society',
        department: 'Handlooms, Textiles & Handicrafts',
        location: '— State Handloom Office',
        heading: 'Potential Perspective on CraftChain:',
        shortTitle: 'Boyanika',
        caption: 'Fieldwork consultation with Mr. Rajat Mishra',
        tag: 'Handloom Cooperative Consultation • Odisha',
        imagePosition: 'center 20%',
        description:
          'Our visit to Boyanika provided insights into the institutional ecosystem supporting Odisha’s handloom weavers. We explored the role of cooperatives in artisan representation, procurement, product marketing, and connecting traditional handloom products with consumers.\n\nThe discussion helped us understand the challenges associated with product authenticity, artisan recognition, supply-chain transparency, and market accessibility. CraftChain aims to address these challenges through blockchain-backed product records and NFC-enabled verification.',
        observations: [
          'Understanding cooperative-based procurement and marketing systems',
          'Exploring transparent product origin and authenticity verification',
          'Improving artisan recognition and consumer confidence',
        ],
        images: [parent1],
      },
    ],
  },

  {
    id: 'ngo',
    title: 'NGO & Development Partners',
    subtitle: 'Community-Based Organizations & Artisan Development',
    eyebrow: 'Social Impact Perspective',
    heading: 'Potential Perspective from an NGO Partner:',
    location: 'Kalahandi, Odisha',
    description:
      'Our interaction with DAPTA NGO helped us understand the importance of community participation and grassroots engagement in preserving traditional livelihoods. The discussion highlighted the challenges faced by artisan communities, including limited market exposure, lack of digital access, and difficulties in establishing product recognition.\n\nCraftChain aims to create a technology-enabled ecosystem that connects artisans with institutions, buyers, and consumers while strengthening the economic and cultural value of traditional craftsmanship.',
    observations: [
      'Could support artisan communities through digital inclusion',
      'Could improve visibility and recognition of traditional crafts',
      'Could create opportunities for NGO, CSR, and institutional partnerships',
    ],
    images: [daptasanjeeb, daptabalram],
  },

  {
    id: 'master-weaver',
    title: 'Padma Shri Awardee',
    subtitle: 'Traditional Master Weaver — Kotpad, Koraput',
    eyebrow: 'Artisan Perspective — Fieldwork Visit',
    profiles: [
      {
        id: 'gobardhan-panika',
        title: 'Shri Gobardhan Panika',
        designation: 'Padma Shri Awardee & Master Weaver',
        department: 'Traditional Kotpad Handloom',
        location: '— Kotpad, Koraput, Odisha',
        heading: 'Artisan Perspective on CraftChain:',
        shortTitle: 'Gobardhan Panika',
        caption: 'Fieldwork interaction with Padma Shri awardee Shri Gobardhan Panika',
        tag: 'Master Weaver Consultation • Kotpad, Koraput',
        description:
          'We had the privilege of meeting Padma Shri awardee Shri Gobardhan Panika, a renowned master weaver associated with the traditional Kotpad handloom tradition. The interaction offered valuable insights into the craftsmanship, cultural heritage, traditional techniques, and dedication involved in producing authentic Kotpad textiles.\n\nWe explored how traditional weaving knowledge can be preserved and how digital technologies such as blockchain and NFC can help document a product’s origin, recognize the artisans behind it, and establish greater consumer confidence in authentic handloom products.',
        observations: [
          'Preserving the identity and heritage of traditional Kotpad weaving',
          'Recognizing individual artisans and documenting their craftsmanship',
          'Using blockchain to establish verifiable product origin and authenticity',
          'Connecting traditional craftsmanship with technology-driven markets',
        ],
        images: [daptasanjeeb, daptabalram],
      },
    ],
  },
];
