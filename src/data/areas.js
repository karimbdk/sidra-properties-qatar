export const areas = [
  {
    id: "lusail",
    slug: "lusail",
    name: { ar: "لوسيل", en: "Lusail City" },
    tagline: { ar: "مدينة المستقبل وعاصمة الاستدامة الذكية", en: "City of the Future & Smart Waterfront Living" },
    description: {
      ar: "لوسيل هي أحدث وأكثر المدن تخطيطاً في قطر. تتميز بواجهاتها البحرية، شبكة ترام متطورة، بلاس فاندوم مول، وأبراج المارينا الأيقونية. وجهة أولى للباحثين عن أسلوب حياة عصري وتملك حر متكامل.",
      en: "Lusail is Qatar's foremost master-planned smart metropolis. Renowned for its waterfront marinas, modern tram system, Place Vendôme Mall, and futuristic architecture. A prime hub for luxury freehold ownership."
    },
    image: "/assets/lusail_hero.jpg",
    propertiesCount: 24,
    avgRent: "8,500 - 16,000 QAR",
    lifestyle: { ar: "عصري، واجهات بحرية، تقنية ذكية", en: "Modern, Waterfront, Smart City" },
    subDistricts: {
      ar: ["المارينا", "فوكس هيلز", "جبل ثعيلب", "منطقة الواجهة المائية", "جزيرة قطيفان"],
      en: ["Marina District", "Fox Hills", "Jabal Thuaileb", "Waterfront District", "Qetaifan Islands"]
    }
  },
  {
    id: "the-pearl",
    slug: "the-pearl-qatar",
    name: { ar: "اللؤلؤة – قطر", en: "The Pearl-Qatar" },
    tagline: { ar: "ريفييرا الخليج والواجهة المتوسطية الراقية", en: "The Riviera of the Gulf & Mediterranean Charm" },
    description: {
      ar: "جزيرة صناعية ساحرة تقدم أرقى أسلوب حياة متوسطي في الدوحة. ممشى يخوت في بورتو أرابيا، قنوات مائية وقناطر باستيلية في قناة كارتييه، وشواطئ خاصة ومطاعم عالمية راقية.",
      en: "An iconic man-made island offering high-end Mediterranean coastal lifestyle in Doha. Features luxury marinas in Porto Arabia, romantic canals in Qanat Quartier, private beaches, and Michelin-starred dining."
    },
    image: "/assets/the_pearl.jpg",
    propertiesCount: 31,
    avgRent: "9,000 - 22,000 QAR",
    lifestyle: { ar: "ريفييرا بحرية، مطاعم راقية، يخوت", en: "Riviera Coastal, Fine Dining, Yachts" },
    subDistricts: {
      ar: ["بورتو أرابيا", "قناة كارتييه", "فيفا بحرية", "أبراج فيردان", "فلل الشاطئ"],
      en: ["Porto Arabia", "Qanat Quartier", "Viva Bahriya", "Floresta Gardens", "Beach Villas"]
    }
  },
  {
    id: "west-bay",
    slug: "west-bay-doha",
    name: { ar: "الخليج الغربي", en: "West Bay" },
    tagline: { ar: "قلب الأعمال والأبراج الدبلوماسية الشاهقة", en: "The Epicenter of Business & Diplomatic Skyline" },
    description: {
      ar: "المركز المالي والتجاري النابض للدوحة. يجمع بين ناطحات السحاب المذهلة، المقرات الدبلوماسية والحكومية، وأفخم الفنادق والمنتجعات مع قرب كورنيش الدوحة الشهير.",
      en: "Doha's central business and financial power district. Home to stunning high-rise architectural towers, global embassies, governmental headquarters, luxury hotels, and the scenic Doha Corniche."
    },
    image: "/assets/west_bay_office.jpg",
    propertiesCount: 19,
    avgRent: "8,000 - 20,000 QAR",
    lifestyle: { ar: "أعمال تنفيذية، مراكز دبلوماسية، حياة فندقية", en: "Executive, Diplomatic, High-Rise Living" },
    subDistricts: {
      ar: ["المنطقة الدبلوماسية", "أبراج الكورنيش", "الخليج الغربي لاغون"],
      en: ["Diplomatic District", "Corniche Towers", "West Bay Lagoon"]
    }
  },
  {
    id: "msheireb",
    slug: "msheireb-downtown",
    name: { ar: "مشيرب قلب الدوحة", en: "Msheireb Downtown" },
    tagline: { ar: "أول مشروع تجديد حضري مستدام في العالم", en: "World's First Sustainable Downtown Regeneration" },
    description: {
      ar: "تحفة معمارية تمزج بين الأصالة القطرية وأحدث تقنيات المدن الذكية المستدامة. شوارع مظللة، ترام مجاني، متاحف تاريخية وقرب مباشر من سوق واقف العريق.",
      en: "An architectural masterpiece harmonizing Qatari heritage with pioneering sustainable urban design. Shaded pedestrian avenues, free tram line, heritage museums, and adjacent to historic Souq Waqif."
    },
    image: "/assets/msheireb.jpg",
    propertiesCount: 12,
    avgRent: "10,000 - 19,000 QAR",
    lifestyle: { ar: "استدامة، ثقافة، مشي وحياة حضرية هادئة", en: "Sustainable, Cultural, Pedestrian Walkable" },
    subDistricts: {
      ar: ["براحة مشيرب", "شارع الكهرباء", "منطقة التراث والمتاحف"],
      en: ["Barahat Msheireb", "Al Kahraba Street", "Heritage Quarter"]
    }
  },
  {
    id: "al-wakra",
    slug: "al-wakra",
    name: { ar: "الوكرة", en: "Al Wakra" },
    tagline: { ar: "الهدوء الساحلي ومساحات السكن العائلي الرحبة", en: "Coastal Serenity & Spacious Family Living" },
    description: {
      ar: "مدينة ساحلية تاريخية سريعة التطور تتميز بفلل عائلية واسعة، سوق واقف الوكرة التقليدي على البحر، وموقع ممتاز يربط بين الدوحة وميناء حمد ومطار حمد الدولي.",
      en: "A historic coastal city known for expansive standalone villas, traditional Souq Waqif Al Wakra seaside promenade, and swift connectivity to Hamad International Airport and Doha via metro."
    },
    image: "/assets/al_wakra_villa.jpg",
    propertiesCount: 15,
    avgRent: "9,000 - 18,000 QAR",
    lifestyle: { ar: "عائلي، خصوصية، شواطئ هادئة", en: "Family Friendly, Private Villas, Seaside" },
    subDistricts: {
      ar: ["حي الجبل", "الوكرة الساحلية", "مدينة بروة"],
      en: ["Al Jabal", "Coastal Wakra", "Barwa Village"]
    }
  }
];
