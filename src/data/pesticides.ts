import type { Pesticide } from '@/types';

/**
 * Demo pesticide catalogue for mango orchards in the Nashik region.
 *
 * Doses are product quantity per 1 litre of water for a normal knapsack /
 * power sprayer, based on common ICAR-CISH, MPKV Rahuri and Dr. BSKKV Dapoli
 * recommendations. Prototype data only – always follow the product label.
 */
export const pesticides: Pesticide[] = [
  {
    id: 'wettable_sulphur',
    name: 'Wettable Sulphur 80% WP',
    category: 'fungicide',
    dosePerLitre: 2,
    doseUnit: 'g',
    targets: ['powdery_mildew'],
    targetLabel: {
      en: 'Powdery mildew',
      mr: 'भुरी रोग',
      hi: 'खर्रा रोग (सफ़ेद चूर्णी)',
    },
    phiDays: 7,
    toxicity: 'green',
    safety: [
      {
        en: 'Do not spray when the temperature is above 35°C – it can scorch tender leaves and flowers.',
        mr: 'तापमान 35°C पेक्षा जास्त असताना फवारू नका – कोवळी पाने आणि मोहोर करपू शकतो.',
        hi: '35°C से ज़्यादा तापमान में छिड़काव न करें – कोमल पत्तियाँ और बौर झुलस सकते हैं।',
      },
      {
        en: 'Keep a gap of at least 15 days between sulphur and any oil spray (neem oil or mineral oil).',
        mr: 'गंधक आणि कोणत्याही तेलाच्या फवारणीत (निंबोळी तेल किंवा मिनरल ऑईल) किमान 15 दिवसांचे अंतर ठेवा.',
        hi: 'सल्फर और किसी भी तेल वाले छिड़काव (नीम तेल या मिनरल ऑयल) के बीच कम से कम 15 दिन का अंतर रखें।',
      },
      {
        en: 'The fine powder irritates eyes and skin – wear a mask and goggles while mixing.',
        mr: 'बारीक भुकटी डोळ्यांना व त्वचेला त्रास देते – द्रावण बनवताना मास्क आणि चष्मा वापरा.',
        hi: 'बारीक पाउडर आँखों और त्वचा में जलन करता है – घोल बनाते समय मास्क और चश्मा पहनें।',
      },
    ],
    note: {
      en: 'First spray when panicles start emerging (January); repeat after 10–15 days if cool, foggy weather continues.',
      mr: 'मोहोर फुटू लागताच (जानेवारी) पहिली फवारणी करा; थंड, धुक्याचे हवामान राहिल्यास 10–15 दिवसांनी पुन्हा करा.',
      hi: 'बौर निकलना शुरू होते ही (जनवरी) पहला छिड़काव करें; ठंडा, कोहरे वाला मौसम बना रहे तो 10–15 दिन बाद दोहराएँ।',
    },
  },
  {
    id: 'hexaconazole',
    name: 'Hexaconazole 5% EC',
    category: 'fungicide',
    dosePerLitre: 1,
    doseUnit: 'ml',
    targets: ['powdery_mildew'],
    targetLabel: {
      en: 'Powdery mildew',
      mr: 'भुरी रोग',
      hi: 'खर्रा रोग (सफ़ेद चूर्णी)',
    },
    phiDays: 15,
    toxicity: 'blue',
    safety: [
      {
        en: 'Do not use more than 3 times in a season; alternate with sulphur or carbendazim to avoid resistance.',
        mr: 'एका हंगामात 3 पेक्षा जास्त वेळा वापरू नका; बुरशी निर्ढावू नये म्हणून गंधक किंवा कार्बेन्डाझिमसोबत आलटून-पालटून वापरा.',
        hi: 'एक सीज़न में 3 बार से ज़्यादा इस्तेमाल न करें; प्रतिरोध से बचने के लिए सल्फर या कार्बेन्डाज़िम के साथ बदल-बदल कर इस्तेमाल करें।',
      },
      {
        en: 'The liquid stings the eyes – wear gloves and goggles, and wash hands well before eating.',
        mr: 'हे द्रव डोळ्यांना झोंबते – हातमोजे व चष्मा घाला आणि जेवणापूर्वी हात स्वच्छ धुवा.',
        hi: 'यह तरल आँखों में जलन करता है – दस्ताने और चश्मा पहनें, और खाने से पहले हाथ अच्छी तरह धोएँ।',
      },
      {
        en: 'Do not wash the sprayer or empty bottles in a well, stream or canal.',
        mr: 'पंप किंवा रिकाम्या बाटल्या विहीर, ओढा किंवा कालव्यात धुऊ नका.',
        hi: 'स्प्रेयर या खाली बोतलें कुएँ, नाले या नहर में न धोएँ।',
      },
    ],
    note: {
      en: 'Use as the 2nd powdery mildew spray during flowering, about 15 days after the sulphur spray.',
      mr: 'मोहोराच्या काळात भुरीसाठी दुसरी फवारणी म्हणून, गंधकाच्या फवारणीनंतर सुमारे 15 दिवसांनी वापरा.',
      hi: 'बौर के समय खर्रा रोग के दूसरे छिड़काव के रूप में, सल्फर के छिड़काव के लगभग 15 दिन बाद इस्तेमाल करें।',
    },
  },
  {
    id: 'carbendazim',
    name: 'Carbendazim 50% WP',
    category: 'fungicide',
    dosePerLitre: 1,
    doseUnit: 'g',
    targets: ['anthracnose', 'powdery_mildew', 'die_back'],
    targetLabel: {
      en: 'Anthracnose, Powdery mildew, Die back',
      mr: 'करपा, भुरी रोग, शेंडेमर',
      hi: 'एन्थ्रेक्नोज़, खर्रा रोग, डाई बैक',
    },
    phiDays: 15,
    toxicity: 'green',
    safety: [
      {
        en: 'Do not use it alone again and again – the fungus becomes resistant. Alternate with copper or mancozeb.',
        mr: 'हेच औषध पुन्हा पुन्हा वापरू नका – बुरशी निर्ढावते. कॉपर किंवा मँकोझेबसोबत आलटून-पालटून वापरा.',
        hi: 'इसे बार-बार अकेले इस्तेमाल न करें – फफूंद पर असर कम हो जाता है। कॉपर या मैंकोज़ेब के साथ बदल-बदल कर इस्तेमाल करें।',
      },
      {
        en: 'In export orchards, avoid sprays close to harvest – residues are checked strictly.',
        mr: 'निर्यातक्षम बागेत काढणीच्या जवळ फवारणी टाळा – फळांतील अवशेषांची कडक तपासणी होते.',
        hi: 'निर्यात वाले बागों में तुड़ाई के पास छिड़काव न करें – फलों में अवशेषों की सख़्त जाँच होती है।',
      },
      {
        en: 'Wear gloves and a mask; store away from children, food and cattle feed.',
        mr: 'हातमोजे व मास्क वापरा; मुले, अन्न आणि जनावरांच्या चाऱ्यापासून दूर ठेवा.',
        hi: 'दस्ताने और मास्क पहनें; बच्चों, खाने और पशु चारे से दूर रखें।',
      },
    ],
    note: {
      en: 'Spray at 15-day intervals: at panicle emergence and again after fruit set. Also useful after pruning dried twigs.',
      mr: '15 दिवसांच्या अंतराने फवारा: मोहोर फुटताना आणि फळधारणेनंतर पुन्हा. वाळलेल्या फांद्या छाटल्यानंतरही उपयोगी.',
      hi: '15 दिन के अंतर पर छिड़कें: बौर निकलते समय और फल लगने के बाद फिर से। सूखी टहनियाँ काटने के बाद भी उपयोगी।',
    },
  },
  {
    id: 'copper_oxychloride',
    name: 'Copper Oxychloride 50% WP',
    category: 'fungicide',
    dosePerLitre: 3,
    doseUnit: 'g',
    targets: ['bacterial_canker', 'die_back'],
    targetLabel: {
      en: 'Bacterial canker, Die back',
      mr: 'जिवाणूजन्य कँकर, शेंडेमर',
      hi: 'बैक्टीरियल कैंकर, डाई बैक',
    },
    phiDays: 15,
    toxicity: 'blue',
    safety: [
      {
        en: 'Avoid spraying at full bloom – copper can scorch open flowers.',
        mr: 'पूर्ण फुलोऱ्यात फवारणी टाळा – कॉपरमुळे उमललेली फुले करपू शकतात.',
        hi: 'पूरे खिले बौर पर छिड़काव न करें – कॉपर से खिले फूल झुलस सकते हैं।',
      },
      {
        en: 'Harmful to fish – do not let the spray or tank washings reach ponds or streams.',
        mr: 'माशांसाठी घातक – फवारणीचे पाणी किंवा पंप धुतलेले पाणी तळे किंवा ओढ्यात जाऊ देऊ नका.',
        hi: 'मछलियों के लिए हानिकारक – छिड़काव या टंकी धोने का पानी तालाब या नाले में न जाने दें।',
      },
      {
        en: 'Wear gloves and a mask; wash spray clothes separately after use.',
        mr: 'हातमोजे व मास्क वापरा; फवारणीचे कपडे वापरानंतर वेगळे धुवा.',
        hi: 'दस्ताने और मास्क पहनें; छिड़काव के कपड़े इस्तेमाल के बाद अलग धोएँ।',
      },
    ],
    note: {
      en: 'Spray before the monsoon and repeat every 15–20 days in rainy weather. Stir the tank often – the powder settles.',
      mr: 'पावसाळ्यापूर्वी फवारणी करा आणि पावसाळी हवामानात दर 15–20 दिवसांनी पुन्हा करा. पंपातील द्रावण वारंवार ढवळा – भुकटी तळाशी बसते.',
      hi: 'बरसात से पहले छिड़काव करें और बारिश के मौसम में हर 15–20 दिन पर दोहराएँ। टंकी का घोल बार-बार हिलाएँ – पाउडर नीचे बैठ जाता है।',
    },
  },
  {
    id: 'mancozeb',
    name: 'Mancozeb 75% WP',
    category: 'fungicide',
    dosePerLitre: 2,
    doseUnit: 'g',
    targets: ['anthracnose'],
    targetLabel: {
      en: 'Anthracnose',
      mr: 'करपा',
      hi: 'एन्थ्रेक्नोज़',
    },
    phiDays: 15,
    toxicity: 'green',
    safety: [
      {
        en: 'Can cause skin rash in some people – wear full sleeves and gloves.',
        mr: 'काही लोकांना त्वचेवर पुरळ येऊ शकते – पूर्ण बाह्यांचे कपडे आणि हातमोजे घाला.',
        hi: 'कुछ लोगों को त्वचा पर दाने हो सकते हैं – पूरी बाँह के कपड़े और दस्ताने पहनें।',
      },
      {
        en: 'Do not mix with lime or Bordeaux mixture in the same tank.',
        mr: 'चुना किंवा बोर्डो मिश्रणासोबत एकाच पंपात मिसळू नका.',
        hi: 'चूना या बोर्डो मिश्रण के साथ एक ही टंकी में न मिलाएँ।',
      },
      {
        en: 'Spray in the morning or evening; avoid strong wind and hot afternoons.',
        mr: 'सकाळी किंवा संध्याकाळी फवारा; जोराचा वारा आणि दुपारचे कडक ऊन टाळा.',
        hi: 'सुबह या शाम को छिड़कें; तेज़ हवा और दोपहर की कड़ी धूप में न छिड़कें।',
      },
    ],
    note: {
      en: 'A protective spray: use after fruit set or right after unseasonal rain, and repeat after 15 days.',
      mr: 'ही प्रतिबंधक फवारणी आहे: फळधारणेनंतर किंवा अवकाळी पावसानंतर लगेच करा आणि 15 दिवसांनी पुन्हा करा.',
      hi: 'यह बचाव वाला छिड़काव है: फल लगने के बाद या बेमौसम बारिश के तुरंत बाद करें और 15 दिन बाद दोहराएँ।',
    },
  },
  {
    id: 'copper_hydroxide',
    name: 'Copper Hydroxide 53.8% DF',
    category: 'bactericide',
    dosePerLitre: 2,
    doseUnit: 'g',
    targets: ['bacterial_canker', 'anthracnose'],
    targetLabel: {
      en: 'Bacterial canker, Anthracnose',
      mr: 'जिवाणूजन्य कँकर, करपा',
      hi: 'बैक्टीरियल कैंकर, एन्थ्रेक्नोज़',
    },
    phiDays: 15,
    toxicity: 'blue',
    safety: [
      {
        en: 'Causes serious eye irritation – wear goggles and gloves while mixing.',
        mr: 'डोळ्यांना तीव्र जळजळ होते – द्रावण बनवताना चष्मा आणि हातमोजे घाला.',
        hi: 'आँखों में तेज़ जलन करता है – घोल बनाते समय चश्मा और दस्ताने पहनें।',
      },
      {
        en: 'Do not mix with Copper Oxychloride or any other copper product – too much copper burns leaves and flowers.',
        mr: 'Copper Oxychloride किंवा इतर कोणत्याही कॉपर औषधासोबत मिसळू नका – जास्त कॉपरमुळे पाने व मोहोर करपतो.',
        hi: 'Copper Oxychloride या किसी दूसरी कॉपर दवा के साथ न मिलाएँ – ज़्यादा कॉपर से पत्तियाँ और बौर झुलस जाते हैं।',
      },
      {
        en: 'Harmful to fish – keep the spray and tank washings away from ponds, streams and wells.',
        mr: 'माशांसाठी घातक – फवारणीचे व पंप धुतलेले पाणी तळे, ओढे आणि विहिरींपासून दूर ठेवा.',
        hi: 'मछलियों के लिए हानिकारक – छिड़काव और टंकी धोने का पानी तालाब, नाले और कुओं से दूर रखें।',
      },
    ],
    note: {
      en: 'Spray before the monsoon and at the first sign of spots; repeat every 10–15 days in rainy weather (up to 3 sprays). Add the granules slowly to water while stirring.',
      mr: 'पावसाळ्यापूर्वी आणि डाग दिसू लागताच फवारा; पावसाळी हवामानात दर 10–15 दिवसांनी पुन्हा करा (जास्तीत जास्त 3 फवारण्या). दाणे ढवळत ढवळत हळूहळू पाण्यात टाका.',
      hi: 'बरसात से पहले और धब्बे दिखते ही छिड़कें; बारिश के मौसम में हर 10–15 दिन पर दोहराएँ (अधिकतम 3 छिड़काव)। दाने हिलाते हुए धीरे-धीरे पानी में डालें।',
    },
  },
  {
    id: 'imidacloprid',
    name: 'Imidacloprid 17.8% SL',
    category: 'insecticide',
    dosePerLitre: 0.3,
    doseUnit: 'ml',
    targets: ['sooty_mould'],
    targetLabel: {
      en: 'Mango hoppers (cause of sooty mould)',
      mr: 'तुडतुडे (काळ्या बुरशीचे कारण)',
      hi: 'आम का भुनगा / हॉपर (काली फफूंद का कारण)',
    },
    phiDays: 45,
    toxicity: 'yellow',
    safety: [
      {
        en: 'Highly toxic to honey bees – do not spray on fully opened flowers; spray at panicle emergence or in the evening.',
        mr: 'मधमाश्यांसाठी अतिशय घातक – पूर्ण उमललेल्या मोहोरावर फवारू नका; मोहोर फुटताना किंवा संध्याकाळी फवारा.',
        hi: 'मधुमक्खियों के लिए बहुत ज़हरीला – पूरे खिले बौर पर न छिड़कें; बौर निकलते समय या शाम को छिड़कें।',
      },
      {
        en: 'Do not use more than 2 times in a season – hoppers become resistant.',
        mr: 'एका हंगामात 2 पेक्षा जास्त वेळा वापरू नका – तुडतुडे निर्ढावतात.',
        hi: 'एक सीज़न में 2 बार से ज़्यादा इस्तेमाल न करें – भुनगों पर असर कम हो जाता है।',
      },
      {
        en: 'Yellow label: keep locked away from children and food; wear a mask, gloves and full clothes.',
        mr: 'पिवळे लेबल: मुले आणि अन्नापासून दूर, कुलूपबंद ठेवा; मास्क, हातमोजे व पूर्ण कपडे घाला.',
        hi: 'पीला लेबल: बच्चों और खाने से दूर, ताले में रखें; मास्क, दस्ताने और पूरे कपड़े पहनें।',
      },
    ],
    note: {
      en: 'Spray when hoppers are seen at panicle emergence (January); repeat after 15–20 days only if needed. Wet the trunk and branches too – hoppers hide there.',
      mr: 'मोहोर फुटताना (जानेवारी) तुडतुडे दिसल्यास फवारा; गरज असेल तरच 15–20 दिवसांनी पुन्हा करा. खोड व फांद्याही भिजवा – तुडतुडे तिथे लपतात.',
      hi: 'बौर निकलते समय (जनवरी) भुनगे दिखें तो छिड़कें; ज़रूरत हो तभी 15–20 दिन बाद दोहराएँ। तना और शाखाएँ भी भिगोएँ – भुनगे वहाँ छिपते हैं।',
    },
  },
  {
    id: 'thiamethoxam',
    name: 'Thiamethoxam 25% WG',
    category: 'insecticide',
    dosePerLitre: 0.2,
    doseUnit: 'g',
    targets: ['sooty_mould', 'gall_midge'],
    targetLabel: {
      en: 'Mango hoppers (cause of sooty mould), Gall midge',
      mr: 'तुडतुडे (काळ्या बुरशीचे कारण), गॉल मिज',
      hi: 'आम का भुनगा / हॉपर (काली फफूंद का कारण), गॉल मिज',
    },
    phiDays: 30,
    toxicity: 'blue',
    safety: [
      {
        en: 'Toxic to honey bees – avoid spraying at full bloom; spray early morning or evening.',
        mr: 'मधमाश्यांसाठी घातक – पूर्ण फुलोऱ्यात फवारणी टाळा; सकाळी लवकर किंवा संध्याकाळी फवारा.',
        hi: 'मधुमक्खियों के लिए ज़हरीला – पूरे खिले बौर पर छिड़काव न करें; सुबह जल्दी या शाम को छिड़कें।',
      },
      {
        en: 'It belongs to the same group as Imidacloprid – do not use the two one after another.',
        mr: 'हे Imidacloprid च्याच गटातील आहे – दोन्ही एकामागोमाग एक वापरू नका.',
        hi: 'यह Imidacloprid के ही समूह की दवा है – दोनों को एक के बाद एक इस्तेमाल न करें।',
      },
      {
        en: 'Wear gloves and a mask; do not eat, drink or smoke while spraying.',
        mr: 'हातमोजे व मास्क वापरा; फवारणी करताना खाणे, पिणे किंवा धूम्रपान करू नका.',
        hi: 'दस्ताने और मास्क पहनें; छिड़काव करते समय खाना, पीना या धूम्रपान न करें।',
      },
    ],
    note: {
      en: 'For hoppers spray at panicle emergence; for gall midge spray on the new flush when the first galls appear. That is 2 g for a 10-litre pump.',
      mr: 'तुडतुड्यांसाठी मोहोर फुटताना फवारा; गॉल मिजसाठी नवीन पालवीवर पहिल्या गाठी दिसताच फवारा. 10 लिटरच्या पंपाला 2 g.',
      hi: 'भुनगों के लिए बौर निकलते समय छिड़कें; गॉल मिज के लिए नई पत्तियों पर पहली गांठें दिखते ही छिड़कें। 10 लीटर की टंकी में 2 g।',
    },
  },
  {
    id: 'lambda_cyhalothrin',
    name: 'Lambda-cyhalothrin 5% EC',
    category: 'insecticide',
    dosePerLitre: 0.5,
    doseUnit: 'ml',
    targets: ['gall_midge', 'cutting_weevil'],
    targetLabel: {
      en: 'Gall midge, Leaf cutting weevil',
      mr: 'गॉल मिज, पाने कापणारा भुंगा',
      hi: 'गॉल मिज, पत्ती काटने वाला घुन',
    },
    phiDays: 15,
    toxicity: 'yellow',
    safety: [
      {
        en: 'Very toxic to fish and bees – keep away from ponds and do not spray on open flowers.',
        mr: 'मासे आणि मधमाश्यांसाठी अतिशय घातक – तळ्यांपासून दूर ठेवा आणि उमललेल्या फुलांवर फवारू नका.',
        hi: 'मछलियों और मधुमक्खियों के लिए बहुत ज़हरीला – तालाबों से दूर रखें और खिले फूलों पर न छिड़कें।',
      },
      {
        en: 'Can cause tingling and burning of the face and skin – wear full clothes, gloves and a mask.',
        mr: 'चेहरा व त्वचेला मुंग्या येणे, जळजळ होऊ शकते – पूर्ण कपडे, हातमोजे व मास्क घाला.',
        hi: 'चेहरे और त्वचा पर झुनझुनी व जलन हो सकती है – पूरे कपड़े, दस्ताने और मास्क पहनें।',
      },
      {
        en: 'Yellow label: store locked, away from children, food and animal feed.',
        mr: 'पिवळे लेबल: मुले, अन्न आणि जनावरांच्या चाऱ्यापासून दूर, कुलूपबंद ठेवा.',
        hi: 'पीला लेबल: बच्चों, खाने और पशु चारे से दूर, ताले में रखें।',
      },
    ],
    note: {
      en: 'Spray on tender new leaves as soon as cut leaves or galls are seen; repeat after 15 days only if damage continues.',
      mr: 'कापलेली पाने किंवा गाठी दिसताच कोवळ्या पालवीवर फवारा; नुकसान चालू राहिल्यासच 15 दिवसांनी पुन्हा करा.',
      hi: 'कटी पत्तियाँ या गांठें दिखते ही नई कोमल पत्तियों पर छिड़कें; नुकसान जारी रहे तभी 15 दिन बाद दोहराएँ।',
    },
  },
  {
    id: 'neem_oil',
    name: 'Neem Oil (Azadirachtin 1500 ppm)',
    category: 'organic',
    dosePerLitre: 3,
    doseUnit: 'ml',
    targets: ['gall_midge', 'cutting_weevil'],
    targetLabel: {
      en: 'Gall midge, Leaf cutting weevil (also keeps hoppers away)',
      mr: 'गॉल मिज, पाने कापणारा भुंगा (तुडतुडेही दूर राहतात)',
      hi: 'गॉल मिज, पत्ती काटने वाला घुन (भुनगे भी दूर रहते हैं)',
    },
    phiDays: 3,
    toxicity: 'green',
    safety: [
      {
        en: 'Add a little liquid soap (1 ml/L) so the oil mixes with water, and shake the pump often.',
        mr: 'तेल पाण्यात मिसळावे म्हणून थोडा द्रव साबण (1 ml/L) घाला आणि पंप वारंवार हलवा.',
        hi: 'तेल पानी में मिल जाए इसके लिए थोड़ा तरल साबुन (1 ml/L) डालें और टंकी बार-बार हिलाएँ।',
      },
      {
        en: 'Do not spray in the hot afternoon sun – it can scorch tender leaves; spray in the evening.',
        mr: 'दुपारच्या कडक उन्हात फवारू नका – कोवळी पाने करपू शकतात; संध्याकाळी फवारा.',
        hi: 'दोपहर की तेज़ धूप में न छिड़कें – कोमल पत्तियाँ झुलस सकती हैं; शाम को छिड़कें।',
      },
      {
        en: 'Keep a 15-day gap from sulphur sprays.',
        mr: 'गंधकाच्या फवारणीपासून 15 दिवसांचे अंतर ठेवा.',
        hi: 'सल्फर के छिड़काव से 15 दिन का अंतर रखें।',
      },
    ],
    note: {
      en: 'Works best as prevention: spray on new flush every 10 days. Prepare a fresh solution each time.',
      mr: 'प्रतिबंधासाठी सर्वात उपयोगी: नवीन पालवीवर दर 10 दिवसांनी फवारा. प्रत्येक वेळी ताजे द्रावण बनवा.',
      hi: 'बचाव के लिए सबसे अच्छा: नई पत्तियों पर हर 10 दिन में छिड़कें। हर बार ताज़ा घोल बनाएँ।',
    },
  },
  {
    id: 'starch_spray',
    name: 'Starch (Maida) Solution',
    category: 'organic',
    dosePerLitre: 50,
    doseUnit: 'g',
    targets: ['sooty_mould'],
    targetLabel: {
      en: 'Sooty mould',
      mr: 'काळी बुरशी (कोळशी)',
      hi: 'काली फफूंद (सूटी मोल्ड)',
    },
    phiDays: 0,
    toxicity: 'green',
    safety: [
      {
        en: 'Safe for people and bees – no waiting period before harvest.',
        mr: 'माणसे आणि मधमाश्यांसाठी सुरक्षित – काढणीपूर्वी थांबण्याची गरज नाही.',
        hi: 'इंसानों और मधुमक्खियों के लिए सुरक्षित – तुड़ाई से पहले रुकने की ज़रूरत नहीं।',
      },
      {
        en: 'Boil 1 kg maida in 5 L water, cool it and dilute to 20 L. Filter through cloth – lumps block the nozzle.',
        mr: '1 किलो मैदा 5 लिटर पाण्यात उकळा, थंड करून 20 लिटर करा. कापडाने गाळून घ्या – गुठळ्यांनी नोझल बंद होते.',
        hi: '1 किलो मैदा 5 लीटर पानी में उबालें, ठंडा करके 20 लीटर बनाएँ। कपड़े से छान लें – गुठलियों से नोज़ल बंद हो जाता है।',
      },
      {
        en: 'Spray on a sunny day so the starch dries and peels off with the black coating.',
        mr: 'उन्हाच्या दिवशी फवारा, म्हणजे स्टार्च वाळून काळ्या थरासह निघून जाईल.',
        hi: 'धूप वाले दिन छिड़कें ताकि स्टार्च सूखकर काली परत के साथ उतर जाए।',
      },
    ],
    note: {
      en: 'Spray only after hoppers are under control; 1–2 sprays, 10 days apart.',
      mr: 'तुडतुडे आटोक्यात आल्यानंतरच फवारा; 10 दिवसांच्या अंतराने 1–2 फवारण्या.',
      hi: 'भुनगे काबू में आने के बाद ही छिड़कें; 10 दिन के अंतर पर 1–2 छिड़काव।',
    },
  },
];

export function getPesticide(id: string): Pesticide | undefined {
  return pesticides.find((p) => p.id === id);
}
