import type { Disease, DiseaseId } from '@/types';

/**
 * Demo disease & pest library for mango leaves (8 classes, MangoLeafBD style),
 * written for the Nashik region (semi-arid, flowering Jan–Feb, harvest
 * May–June, Kesar). Based on common ICAR-CISH, MPKV Rahuri and Dr. BSKKV
 * Dapoli recommendations. Doses match src/data/pesticides.ts.
 * Prototype data only – always follow the product label.
 */
export const diseases: Disease[] = [
  /* ---------------------------------------------------------------- */
  {
    id: 'anthracnose',
    name: {
      en: 'Anthracnose',
      mr: 'करपा (ॲन्थ्रॅकनोज)',
      hi: 'एन्थ्रेक्नोज़ (श्याम वर्ण)',
    },
    pathogen: 'Colletotrichum gloeosporioides',
    type: 'fungal',
    image: 'anthracnose',
    severity: 'high',
    season: {
      en: 'Rainy season (June–September) on new leaves; at flowering (January–February) after unseasonal rain, fog or heavy dew.',
      mr: 'पावसाळ्यात (जून–सप्टेंबर) नवीन पानांवर; मोहोराच्या काळात (जानेवारी–फेब्रुवारी) अवकाळी पाऊस, धुके किंवा जास्त दव पडल्यास.',
      hi: 'बरसात में (जून–सितंबर) नई पत्तियों पर; बौर के समय (जनवरी–फरवरी) बेमौसम बारिश, कोहरा या ज़्यादा ओस होने पर।',
    },
    summary: {
      en: 'A fungal disease that causes dark brown to black spots on leaves, flowers and fruits. It spreads fast in humid, rainy weather, burns the bloom and makes fruits rot after harvest.',
      mr: 'हा बुरशीजन्य रोग पाने, मोहोर आणि फळांवर तपकिरी ते काळे डाग पाडतो. दमट, पावसाळी हवामानात तो झपाट्याने पसरतो, मोहोर करपवतो आणि काढणीनंतर फळे सडवतो.',
      hi: 'यह फफूंद से होने वाला रोग पत्तियों, बौर और फलों पर भूरे से काले धब्बे बनाता है। नम, बरसाती मौसम में यह तेज़ी से फैलता है, बौर झुलसा देता है और तुड़ाई के बाद फल सड़ा देता है।',
    },
    symptoms: [
      {
        en: 'Small, irregular dark brown to black spots on young leaves, often with a yellow edge.',
        mr: 'कोवळ्या पानांवर लहान, वेड्यावाकड्या आकाराचे गडद तपकिरी ते काळे डाग; डागांभोवती पिवळसर कडा.',
        hi: 'कोमल पत्तियों पर छोटे, टेढ़े-मेढ़े गहरे भूरे से काले धब्बे, अक्सर किनारे पर पीलापन।',
      },
      {
        en: 'Spots join into large dead patches; the dry centre falls out, leaving holes in the leaf.',
        mr: 'डाग एकत्र येऊन मोठे करपलेले चट्टे होतात; मधला वाळलेला भाग गळून पानाला छिद्रे पडतात.',
        hi: 'धब्बे मिलकर बड़े झुलसे हिस्से बन जाते हैं; बीच का सूखा भाग गिरकर पत्ती में छेद हो जाते हैं।',
      },
      {
        en: 'Black spots on flowers and panicle stalks; flowers dry and drop (blossom blight).',
        mr: 'मोहोरावर व त्याच्या दांड्यांवर काळे ठिपके; फुले वाळून गळतात (मोहोर करपा).',
        hi: 'बौर और उसकी डंठलों पर काले धब्बे; फूल सूखकर झड़ जाते हैं (बौर झुलसा)।',
      },
      {
        en: 'Sunken black patches on ripening fruit that spread and rot the fruit after harvest.',
        mr: 'पिकणाऱ्या फळांवर खोलगट काळे चट्टे पडतात आणि काढणीनंतर ते पसरून फळ सडते.',
        hi: 'पकते फलों पर धँसे हुए काले धब्बे बनते हैं जो तुड़ाई के बाद फैलकर फल सड़ा देते हैं।',
      },
    ],
    causes: [
      {
        en: 'High humidity (above 80%) with temperatures around 25–30°C.',
        mr: 'जास्त आर्द्रता (80% पेक्षा अधिक) आणि सुमारे 25–30°C तापमान.',
        hi: 'ज़्यादा नमी (80% से ऊपर) और लगभग 25–30°C तापमान।',
      },
      {
        en: 'Unseasonal rain, fog or heavy dew during flowering and fruit set.',
        mr: 'मोहोर व फळधारणेच्या काळात अवकाळी पाऊस, धुके किंवा जास्त दव.',
        hi: 'बौर और फल लगने के समय बेमौसम बारिश, कोहरा या भारी ओस।',
      },
      {
        en: 'Infected dry twigs and fallen leaves left in the orchard carry the fungus to the next season.',
        mr: 'बागेत राहिलेल्या रोगट वाळक्या फांद्या व गळलेल्या पानांतून बुरशी पुढच्या हंगामापर्यंत टिकते.',
        hi: 'बाग में पड़ी रोगी सूखी टहनियाँ और गिरी पत्तियाँ फफूंद को अगले मौसम तक पहुँचाती हैं।',
      },
    ],
    prevention: [
      {
        en: 'After harvest, prune dead and diseased twigs and burn them with the fallen leaves.',
        mr: 'काढणीनंतर वाळलेल्या व रोगट फांद्या छाटा आणि गळलेल्या पानांसह जाळून टाका.',
        hi: 'तुड़ाई के बाद सूखी और रोगी टहनियाँ काटें और गिरी पत्तियों के साथ जला दें।',
      },
      {
        en: 'Thin out crowded branches so that air and sunlight reach inside the tree.',
        mr: 'दाट फांद्यांची विरळणी करा, म्हणजे झाडात हवा खेळती राहील आणि ऊन आत पोहोचेल.',
        hi: 'घनी शाखाओं की छंटाई करें ताकि पेड़ के अंदर हवा और धूप पहुँचे।',
      },
      {
        en: 'Give a protective spray before flowering and immediately after any unseasonal rain.',
        mr: 'मोहोर येण्यापूर्वी आणि अवकाळी पावसानंतर लगेच प्रतिबंधक फवारणी करा.',
        hi: 'बौर आने से पहले और बेमौसम बारिश के तुरंत बाद बचाव का छिड़काव करें।',
      },
    ],
    treatment: [
      {
        en: 'Spray Carbendazim 50% WP @ 1 g/L at panicle emergence and again after fruit set.',
        mr: 'मोहोर फुटताना आणि फळधारणेनंतर पुन्हा Carbendazim 50% WP 1 g/L ची फवारणी करा.',
        hi: 'बौर निकलते समय और फल लगने के बाद फिर से Carbendazim 50% WP 1 g/L का छिड़काव करें।',
      },
      {
        en: 'Alternate with Mancozeb 75% WP @ 2 g/L at 15-day intervals, especially after unseasonal rain.',
        mr: 'आलटून-पालटून Mancozeb 75% WP 2 g/L ची फवारणी 15 दिवसांच्या अंतराने करा, विशेषतः अवकाळी पावसानंतर.',
        hi: 'बदल-बदल कर Mancozeb 75% WP 2 g/L का छिड़काव 15 दिन के अंतर पर करें, खासकर बेमौसम बारिश के बाद।',
      },
      {
        en: 'In the rainy season, protect new leaves with Copper Hydroxide 53.8% DF @ 2 g/L.',
        mr: 'पावसाळ्यात नवीन पालवीच्या संरक्षणासाठी Copper Hydroxide 53.8% DF 2 g/L ची फवारणी करा.',
        hi: 'बरसात में नई पत्तियों को बचाने के लिए Copper Hydroxide 53.8% DF 2 g/L का छिड़काव करें।',
      },
    ],
    organic: [
      {
        en: 'Spray 1% Bordeaux mixture (1 kg copper sulphate + 1 kg lime in 100 L water) on new leaves before the monsoon.',
        mr: 'पावसाळ्यापूर्वी नवीन पालवीवर 1% बोर्डो मिश्रण (100 लिटर पाण्यात 1 किलो मोरचूद + 1 किलो चुना) फवारा.',
        hi: 'बरसात से पहले नई पत्तियों पर 1% बोर्डो मिश्रण (100 लीटर पानी में 1 किलो नीला थोथा + 1 किलो चूना) छिड़कें।',
      },
      {
        en: 'Dip harvested fruits in hot water at 52°C for 5 minutes to reduce rotting in storage.',
        mr: 'काढलेली फळे 52°C गरम पाण्यात 5 मिनिटे बुडवा – साठवणीत फळकूज कमी होते.',
        hi: 'तोड़े गए फलों को 52°C गर्म पानी में 5 मिनट डुबोएँ – भंडारण में सड़न कम होती है।',
      },
    ],
    pesticideIds: ['carbendazim', 'mancozeb', 'copper_hydroxide'],
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'powdery_mildew',
    name: {
      en: 'Powdery Mildew',
      mr: 'भुरी रोग',
      hi: 'खर्रा रोग (सफ़ेद चूर्णी)',
    },
    pathogen: 'Oidium mangiferae',
    type: 'fungal',
    image: 'powdery_mildew',
    severity: 'high',
    season: {
      en: 'January–March, during flowering, when nights are cool and mornings are foggy or cloudy.',
      mr: 'जानेवारी–मार्च, मोहोराच्या काळात, रात्री थंडी आणि सकाळी धुके किंवा ढगाळ हवामान असताना.',
      hi: 'जनवरी–मार्च, बौर के समय, जब रातें ठंडी हों और सुबह कोहरा या बादल हों।',
    },
    summary: {
      en: 'A fungus that covers flowers, young leaves and small fruits with white powder. Affected panicles dry up and tiny fruits drop, so it can destroy a large part of the crop.',
      mr: 'या बुरशीमुळे मोहोर, कोवळी पाने आणि लहान फळांवर पांढरी भुकटी पसरते. रोगट मोहोर वाळतो आणि लहान फळे गळतात, त्यामुळे उत्पादनाचे मोठे नुकसान होते.',
      hi: 'यह फफूंद बौर, कोमल पत्तियों और छोटे फलों पर सफ़ेद पाउडर जैसी परत बना देती है। रोगी बौर सूख जाता है और छोटे फल झड़ जाते हैं, जिससे पैदावार का बड़ा नुकसान होता है।',
    },
    symptoms: [
      {
        en: 'White to grey powdery growth on flowers, panicle stalks and the underside of young leaves.',
        mr: 'मोहोर, त्याचे दांडे आणि कोवळ्या पानांच्या खालच्या बाजूवर पांढरी-राखाडी भुकटी दिसते.',
        hi: 'बौर, उसकी डंठलों और कोमल पत्तियों की निचली सतह पर सफ़ेद-स्लेटी पाउडर जैसी परत।',
      },
      {
        en: 'Affected leaves curl, become twisted and later show brown patches.',
        mr: 'रोगट पाने वाकडी होतात, आकसतात आणि नंतर त्यांवर तपकिरी चट्टे पडतात.',
        hi: 'रोगी पत्तियाँ मुड़ जाती हैं, टेढ़ी हो जाती हैं और बाद में उन पर भूरे धब्बे बनते हैं।',
      },
      {
        en: 'Flowers turn brown, dry and fall; the panicle looks burnt.',
        mr: 'फुले तपकिरी होऊन वाळतात व गळतात; मोहोर करपल्यासारखा दिसतो.',
        hi: 'फूल भूरे होकर सूखते और झड़ते हैं; बौर झुलसा हुआ दिखता है।',
      },
      {
        en: 'Pea-sized fruits get covered with powder and drop in large numbers.',
        mr: 'वाटाण्याएवढी फळे भुकटीने झाकली जातात आणि मोठ्या प्रमाणात गळतात.',
        hi: 'मटर के दाने जितने फल पाउडर से ढक जाते हैं और भारी संख्या में झड़ते हैं।',
      },
    ],
    causes: [
      {
        en: 'Cool nights (10–15°C) followed by warm days (25–30°C).',
        mr: 'रात्री थंडी (10–15°C) आणि दिवसा उबदार (25–30°C) हवामान.',
        hi: 'ठंडी रातें (10–15°C) और गर्म दिन (25–30°C)।',
      },
      {
        en: 'Cloudy or foggy weather with moderate humidity at flowering time.',
        mr: 'मोहोराच्या काळात ढगाळ किंवा धुक्याचे हवामान आणि मध्यम आर्द्रता.',
        hi: 'बौर के समय बादल या कोहरे वाला मौसम और मध्यम नमी।',
      },
      {
        en: 'Spores carried by wind from infected trees and old infected leaves.',
        mr: 'रोगट झाडे व जुन्या रोगट पानांवरील बीजाणू वाऱ्याबरोबर पसरतात.',
        hi: 'रोगी पेड़ों और पुरानी रोगी पत्तियों से फफूंद के बीजाणु हवा के साथ फैलते हैं।',
      },
    ],
    prevention: [
      {
        en: 'Start spraying as soon as panicles emerge – do not wait for the white powder to appear.',
        mr: 'मोहोर फुटू लागताच फवारणी सुरू करा – पांढरी भुकटी दिसण्याची वाट पाहू नका.',
        hi: 'बौर निकलते ही छिड़काव शुरू करें – सफ़ेद पाउडर दिखने का इंतज़ार न करें।',
      },
      {
        en: 'Remove and burn malformed or infected panicles and leaves left from the previous season.',
        mr: 'मागील हंगामातील विकृत व रोगट मोहोर आणि पाने काढून जाळून टाका.',
        hi: 'पिछले मौसम के विकृत और रोगी बौर व पत्तियाँ हटाकर जला दें।',
      },
      {
        en: 'Avoid excess nitrogen fertilizer before flowering – it gives soft growth that the fungus attacks easily.',
        mr: 'मोहोरापूर्वी नत्र खत जास्त देऊ नका – त्यामुळे येणाऱ्या कोवळ्या वाढीवर रोग लवकर येतो.',
        hi: 'बौर से पहले ज़्यादा नाइट्रोजन खाद न दें – इससे आने वाली कोमल बढ़वार पर रोग जल्दी लगता है।',
      },
    ],
    treatment: [
      {
        en: '1st spray: Wettable Sulphur 80% WP @ 2 g/L at panicle emergence.',
        mr: 'पहिली फवारणी: मोहोर फुटताना Wettable Sulphur 80% WP 2 g/L.',
        hi: 'पहला छिड़काव: बौर निकलते समय Wettable Sulphur 80% WP 2 g/L।',
      },
      {
        en: '2nd spray after 15 days: Hexaconazole 5% EC @ 1 ml/L.',
        mr: 'दुसरी फवारणी 15 दिवसांनी: Hexaconazole 5% EC 1 ml/L.',
        hi: 'दूसरा छिड़काव 15 दिन बाद: Hexaconazole 5% EC 1 ml/L।',
      },
      {
        en: '3rd spray after another 15 days, if cool foggy weather continues: Carbendazim 50% WP @ 1 g/L.',
        mr: 'तिसरी फवारणी आणखी 15 दिवसांनी, थंड-धुक्याचे हवामान राहिल्यास: Carbendazim 50% WP 1 g/L.',
        hi: 'तीसरा छिड़काव फिर 15 दिन बाद, अगर ठंडा कोहरे वाला मौसम बना रहे: Carbendazim 50% WP 1 g/L।',
      },
    ],
    organic: [
      {
        en: 'Wettable sulphur is allowed in organic farming – use it as the main spray instead of synthetic fungicides.',
        mr: 'Wettable Sulphur सेंद्रिय शेतीत वापरण्यास परवानगी आहे – रासायनिक बुरशीनाशकांऐवजी तेच मुख्य फवारणीसाठी वापरा.',
        hi: 'Wettable Sulphur जैविक खेती में मान्य है – रासायनिक फफूंदनाशकों की जगह इसी को मुख्य छिड़काव में इस्तेमाल करें।',
      },
      {
        en: 'Prune after harvest to keep the tree open – the fungus grows less where there is sunlight and moving air.',
        mr: 'काढणीनंतर छाटणी करून झाड मोकळे ठेवा – ऊन आणि खेळती हवा असल्यास बुरशी कमी वाढते.',
        hi: 'तुड़ाई के बाद छंटाई करके पेड़ को खुला रखें – धूप और हवा मिलने पर फफूंद कम बढ़ती है।',
      },
    ],
    pesticideIds: ['wettable_sulphur', 'hexaconazole', 'carbendazim'],
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'bacterial_canker',
    name: {
      en: 'Bacterial Canker',
      mr: 'जिवाणूजन्य कँकर (काळे डाग)',
      hi: 'बैक्टीरियल कैंकर (काला धब्बा)',
    },
    pathogen: 'Xanthomonas campestris pv. mangiferaeindicae',
    type: 'bacterial',
    image: 'bacterial_canker',
    severity: 'medium',
    season: {
      en: 'Monsoon (July–September) and after unseasonal rain or hail; fruit spots appear in March–May.',
      mr: 'पावसाळा (जुलै–सप्टेंबर) आणि अवकाळी पाऊस किंवा गारपिटीनंतर; फळांवरील डाग मार्च–मे मध्ये दिसतात.',
      hi: 'बरसात (जुलाई–सितंबर) और बेमौसम बारिश या ओलावृष्टि के बाद; फलों पर धब्बे मार्च–मई में दिखते हैं।',
    },
    summary: {
      en: 'A bacterial disease that makes raised, black, water-soaked spots on leaves, twigs and fruits. It spreads with rain splash and wind, and spotted fruits fetch a lower price.',
      mr: 'हा जिवाणूजन्य रोग पाने, फांद्या आणि फळांवर फुगीर, काळे, ओलसर दिसणारे डाग पाडतो. पावसाचे शिंतोडे व वाऱ्याने तो पसरतो आणि डाग असलेल्या फळांना बाजारात कमी भाव मिळतो.',
      hi: 'यह जीवाणु रोग पत्तियों, टहनियों और फलों पर उभरे हुए, काले, पानी भरे जैसे धब्बे बनाता है। बारिश की छींटों और हवा से फैलता है, और धब्बे वाले फलों का दाम कम मिलता है।',
    },
    symptoms: [
      {
        en: 'Small water-soaked spots on leaves that become raised, black and angular, often with a yellow halo.',
        mr: 'पानांवर लहान, ओलसर दिसणारे ठिपके, जे नंतर फुगीर, काळे व कोनदार होतात; भोवती पिवळे वलय.',
        hi: 'पत्तियों पर छोटे पानी भरे जैसे धब्बे, जो बाद में उभरे, काले और कोणदार हो जाते हैं; चारों ओर पीला घेरा।',
      },
      {
        en: 'The centre of old spots cracks and feels rough like a scab.',
        mr: 'जुन्या डागांचा मधला भाग तडकतो आणि खपलीसारखा खडबडीत लागतो.',
        hi: 'पुराने धब्बों का बीच का भाग फट जाता है और पपड़ी जैसा खुरदरा लगता है।',
      },
      {
        en: 'Black, cracked cankers on twigs and fruit stalks; gum may ooze out.',
        mr: 'फांद्या व देठांवर काळ्या, भेगाळलेल्या जखमा; त्यातून डिंक येऊ शकतो.',
        hi: 'टहनियों और डंठलों पर काले, फटे घाव; उनसे गोंद निकल सकता है।',
      },
      {
        en: 'Dark raised spots on fruits that crack and let rot set in; heavy fruit drop in bad cases.',
        mr: 'फळांवर गडद फुगीर डाग पडून ते तडकतात आणि फळ सडते; जास्त प्रादुर्भावात फळगळ होते.',
        hi: 'फलों पर गहरे उभरे धब्बे जो फटकर सड़न लाते हैं; ज़्यादा प्रकोप में फल झड़ते हैं।',
      },
    ],
    causes: [
      {
        en: 'Rain splash and strong wind carry the bacteria from tree to tree.',
        mr: 'पावसाचे शिंतोडे आणि जोराच्या वाऱ्याने जिवाणू एका झाडावरून दुसऱ्या झाडावर जातात.',
        hi: 'बारिश की छींटें और तेज़ हवा जीवाणुओं को एक पेड़ से दूसरे पेड़ तक ले जाती हैं।',
      },
      {
        en: 'Wounds from hail, insects or pruning tools let the bacteria enter.',
        mr: 'गारपीट, कीड किंवा छाटणीच्या हत्यारांमुळे झालेल्या जखमांतून जिवाणू आत शिरतात.',
        hi: 'ओलावृष्टि, कीड़ों या छंटाई के औज़ारों से बने घावों से जीवाणु अंदर घुसते हैं।',
      },
      {
        en: 'Infected nursery grafts bring the disease into a new orchard.',
        mr: 'रोगट कलमांमुळे नव्या बागेत रोग येतो.',
        hi: 'रोगी कलमी पौधों से नए बाग में रोग आता है।',
      },
    ],
    prevention: [
      {
        en: 'Buy healthy, disease-free grafts only from a registered nursery.',
        mr: 'नोंदणीकृत रोपवाटिकेतूनच निरोगी, रोगमुक्त कलमे खरेदी करा.',
        hi: 'पंजीकृत नर्सरी से ही स्वस्थ, रोग-मुक्त कलमी पौधे खरीदें।',
      },
      {
        en: 'Cut and burn infected twigs; clean pruning tools with spirit or bleaching powder solution after each tree.',
        mr: 'रोगट फांद्या कापून जाळा; प्रत्येक झाडानंतर छाटणीची हत्यारे स्पिरिट किंवा ब्लिचिंग पावडरच्या द्रावणाने स्वच्छ करा.',
        hi: 'रोगी टहनियाँ काटकर जलाएँ; हर पेड़ के बाद छंटाई के औज़ार स्पिरिट या ब्लीचिंग पाउडर के घोल से साफ़ करें।',
      },
      {
        en: 'Plant a wind-break around the orchard to reduce wind injury and spread.',
        mr: 'वाऱ्यामुळे होणारी इजा व प्रसार कमी करण्यासाठी बागेभोवती वारारोधक झाडे लावा.',
        hi: 'हवा से होने वाली चोट और फैलाव कम करने के लिए बाग के चारों ओर हवा रोकने वाले पेड़ लगाएँ।',
      },
    ],
    treatment: [
      {
        en: 'At the first symptoms, spray Copper Oxychloride 50% WP @ 3 g/L – 3 sprays at 10–15 day intervals.',
        mr: 'पहिली लक्षणे दिसताच Copper Oxychloride 50% WP 3 g/L फवारा – 10–15 दिवसांच्या अंतराने 3 फवारण्या.',
        hi: 'पहले लक्षण दिखते ही Copper Oxychloride 50% WP 3 g/L छिड़कें – 10–15 दिन के अंतर पर 3 छिड़काव।',
      },
      {
        en: 'Or use Copper Hydroxide 53.8% DF @ 2 g/L on the same schedule – never mix two copper products in one tank.',
        mr: 'किंवा Copper Hydroxide 53.8% DF 2 g/L त्याच अंतराने फवारा – दोन कॉपर औषधे एकाच पंपात कधीही मिसळू नका.',
        hi: 'या Copper Hydroxide 53.8% DF 2 g/L उसी अंतर पर छिड़कें – दो कॉपर दवाएँ एक टंकी में कभी न मिलाएँ।',
      },
      {
        en: 'Give a protective copper spray before the monsoon and after every hailstorm.',
        mr: 'पावसाळ्यापूर्वी आणि प्रत्येक गारपिटीनंतर कॉपरची प्रतिबंधक फवारणी करा.',
        hi: 'बरसात से पहले और हर ओलावृष्टि के बाद कॉपर का बचाव छिड़काव करें।',
      },
    ],
    organic: [
      {
        en: 'Spray 1% Bordeaux mixture before the monsoon and repeat after heavy rain.',
        mr: 'पावसाळ्यापूर्वी 1% बोर्डो मिश्रण फवारा आणि जोरदार पावसानंतर पुन्हा फवारा.',
        hi: 'बरसात से पहले 1% बोर्डो मिश्रण छिड़कें और तेज़ बारिश के बाद दोहराएँ।',
      },
      {
        en: 'Collect and burn fallen spotted leaves and fruits; do not dump them near the orchard.',
        mr: 'गळलेली डागाळलेली पाने व फळे गोळा करून जाळा; ती बागेजवळ टाकू नका.',
        hi: 'गिरी हुई धब्बेदार पत्तियाँ और फल इकट्ठा करके जलाएँ; उन्हें बाग के पास न फेंकें।',
      },
    ],
    pesticideIds: ['copper_oxychloride', 'copper_hydroxide'],
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'sooty_mould',
    name: {
      en: 'Sooty Mould',
      mr: 'काळी बुरशी (कोळशी)',
      hi: 'काली फफूंद (सूटी मोल्ड)',
    },
    pathogen: 'Capnodium mangiferae',
    type: 'fungal',
    image: 'sooty_mould',
    severity: 'low',
    season: {
      en: 'January–April, when mango hoppers are active during flowering and fruit set.',
      mr: 'जानेवारी–एप्रिल, मोहोर व फळधारणेच्या काळात तुडतुडे वाढल्यावर.',
      hi: 'जनवरी–अप्रैल, बौर और फल लगने के समय जब भुनगे (हॉपर) सक्रिय होते हैं।',
    },
    summary: {
      en: 'A black, soot-like coating on leaves that grows on the sticky honeydew left by hoppers and other sucking insects. It blocks sunlight, weakens the tree and spoils the look of the fruit.',
      mr: 'तुडतुडे व इतर रस शोषणाऱ्या किडींनी सोडलेल्या चिकट गोड स्रावावर वाढणारा, पानांवरील काजळीसारखा काळा थर. त्यामुळे पानांना ऊन मिळत नाही, झाड अशक्त होते आणि फळे खराब दिसतात.',
      hi: 'पत्तियों पर कालिख जैसी काली परत, जो भुनगों और दूसरे रस चूसने वाले कीटों के छोड़े चिपचिपे मीठे रस पर उगती है। इससे पत्तियों को धूप नहीं मिलती, पेड़ कमज़ोर होता है और फल खराब दिखते हैं।',
    },
    symptoms: [
      {
        en: 'Black, velvety or papery coating on the upper surface of leaves.',
        mr: 'पानांच्या वरच्या बाजूवर काळा, मखमली किंवा कागदासारखा थर.',
        hi: 'पत्तियों की ऊपरी सतह पर काली, मखमली या कागज़ जैसी परत।',
      },
      {
        en: 'Leaves feel sticky before turning black; ants are often seen moving on them.',
        mr: 'काळी होण्यापूर्वी पाने चिकट लागतात; त्यांवर मुंग्या फिरताना दिसतात.',
        hi: 'काली होने से पहले पत्तियाँ चिपचिपी लगती हैं; उन पर अक्सर चींटियाँ घूमती दिखती हैं।',
      },
      {
        en: 'The black layer rubs or peels off easily – the leaf underneath is still green.',
        mr: 'काळा थर बोटाने घासल्यास सहज निघतो – खालचे पान हिरवेच असते.',
        hi: 'काली परत रगड़ने पर आसानी से उतर जाती है – नीचे पत्ती हरी ही होती है।',
      },
      {
        en: 'Flowers and fruits also get a black coating; fruits lose their shine and price.',
        mr: 'मोहोर आणि फळांवरही काळा थर येतो; फळांची चकाकी व भाव कमी होतो.',
        hi: 'बौर और फलों पर भी काली परत आ जाती है; फलों की चमक और दाम घट जाते हैं।',
      },
    ],
    causes: [
      {
        en: 'Sticky honeydew from mango hoppers, mealybugs and scale insects.',
        mr: 'तुडतुडे, पिठ्या ढेकूण आणि खवले कीड यांचा चिकट गोड स्राव.',
        hi: 'भुनगे, मिलीबग और स्केल कीटों का चिपचिपा मीठा रस।',
      },
      {
        en: 'A dense, shady canopy with little air movement.',
        mr: 'दाट, सावलीची झाडी आणि हवा खेळती नसणे.',
        hi: 'घना, छायादार पेड़ जिसमें हवा कम चलती है।',
      },
      {
        en: 'Humid weather and dew that keep the leaf surface moist.',
        mr: 'दमट हवामान आणि दवामुळे पाने ओलसर राहणे.',
        hi: 'नम मौसम और ओस से पत्तियों का गीला रहना।',
      },
    ],
    prevention: [
      {
        en: 'Control hoppers on time at panicle emergence – no honeydew means no sooty mould.',
        mr: 'मोहोर फुटताना तुडतुड्यांचे वेळेवर नियंत्रण करा – चिकट स्राव नाही तर काळी बुरशी नाही.',
        hi: 'बौर निकलते समय भुनगों का समय पर नियंत्रण करें – मीठा रस नहीं तो काली फफूंद नहीं।',
      },
      {
        en: 'Prune crowded branches to let in sunlight and air.',
        mr: 'दाट फांद्यांची छाटणी करून ऊन व हवा आत येऊ द्या.',
        hi: 'घनी शाखाओं की छंटाई करके धूप और हवा अंदर आने दें।',
      },
      {
        en: 'Tie a greased polythene band around the trunk to stop ants and mealybugs from climbing.',
        mr: 'मुंग्या व पिठ्या ढेकूण झाडावर चढू नयेत म्हणून खोडाभोवती ग्रीस लावलेली प्लास्टिकची पट्टी बांधा.',
        hi: 'चींटियों और मिलीबग को पेड़ पर चढ़ने से रोकने के लिए तने पर ग्रीस लगी पॉलिथीन की पट्टी बाँधें।',
      },
    ],
    treatment: [
      {
        en: 'Control hoppers with Imidacloprid 17.8% SL @ 0.3 ml/L or Thiamethoxam 25% WG @ 0.2 g/L – spray at panicle emergence, not at full bloom.',
        mr: 'तुडतुड्यांच्या नियंत्रणासाठी Imidacloprid 17.8% SL 0.3 ml/L किंवा Thiamethoxam 25% WG 0.2 g/L फवारा – मोहोर फुटताना, पूर्ण फुलोऱ्यात नाही.',
        hi: 'भुनगों के नियंत्रण के लिए Imidacloprid 17.8% SL 0.3 ml/L या Thiamethoxam 25% WG 0.2 g/L छिड़कें – बौर निकलते समय, पूरे खिले बौर पर नहीं।',
      },
      {
        en: 'Once hoppers are under control, spray starch (maida) solution @ 50 g/L on a sunny day – the dried starch peels off with the black coating.',
        mr: 'तुडतुडे आटोक्यात आल्यावर उन्हाच्या दिवशी मैद्याचे द्रावण 50 g/L फवारा – वाळलेला स्टार्च काळ्या थरासह निघून जातो.',
        hi: 'भुनगे काबू में आने के बाद धूप वाले दिन मैदे का घोल 50 g/L छिड़कें – सूखा स्टार्च काली परत के साथ उतर जाता है।',
      },
    ],
    organic: [
      {
        en: 'Spray neem oil (Azadirachtin 1500 ppm) @ 3 ml/L on leaves and panicles to keep hoppers away.',
        mr: 'तुडतुडे दूर ठेवण्यासाठी पाने व मोहोरावर निंबोळी तेल (Azadirachtin 1500 ppm) 3 ml/L फवारा.',
        hi: 'भुनगों को दूर रखने के लिए पत्तियों और बौर पर नीम तेल (Azadirachtin 1500 ppm) 3 ml/L छिड़कें।',
      },
      {
        en: 'In humid weather, spray the bio-insecticide Beauveria bassiana 1.15% WP @ 5 g/L to reduce hoppers.',
        mr: 'दमट हवामानात तुडतुडे कमी करण्यासाठी जैविक कीटकनाशक Beauveria bassiana 1.15% WP 5 g/L फवारा.',
        hi: 'नम मौसम में भुनगे कम करने के लिए जैविक कीटनाशक Beauveria bassiana 1.15% WP 5 g/L छिड़कें।',
      },
    ],
    pesticideIds: ['imidacloprid', 'thiamethoxam', 'starch_spray'],
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'die_back',
    name: {
      en: 'Die Back',
      mr: 'शेंडेमर (फांद्या वाळणे)',
      hi: 'डाई बैक (टहनी सूखना)',
    },
    pathogen: 'Lasiodiplodia theobromae',
    type: 'fungal',
    severity: 'medium',
    season: {
      en: 'October–December after the rains; also in summer on trees stressed by heat or lack of water.',
      mr: 'पावसाळ्यानंतर ऑक्टोबर–डिसेंबर; तसेच उन्हाळ्यात उष्णता किंवा पाण्याच्या ताणाखालील झाडांवर.',
      hi: 'बरसात के बाद अक्टूबर–दिसंबर; गर्मी में लू या पानी की कमी से कमज़ोर पेड़ों पर भी।',
    },
    summary: {
      en: 'A fungal disease in which twigs and branches dry from the tip downwards, as if burnt by fire. If not pruned in time, it spreads to bigger branches and can kill the tree.',
      mr: 'या बुरशीजन्य रोगात फांद्या शेंड्याकडून खाली वाळत जातात, जणू आगीत होरपळल्या आहेत. वेळेवर छाटणी न केल्यास रोग मोठ्या फांद्यांपर्यंत पसरतो आणि झाड मरू शकते.',
      hi: 'इस फफूंद रोग में टहनियाँ और शाखाएँ ऊपर से नीचे की ओर सूखती जाती हैं, जैसे आग से झुलस गई हों। समय पर छंटाई न करने पर यह बड़ी शाखाओं तक फैलकर पेड़ को मार सकता है।',
    },
    symptoms: [
      {
        en: 'Twigs dry from the tip backwards; leaves turn brown, roll upwards and fall.',
        mr: 'फांद्या शेंड्याकडून मागे वाळत जातात; पाने तपकिरी होऊन वरच्या बाजूला गुंडाळतात व गळतात.',
        hi: 'टहनियाँ सिरे से पीछे की ओर सूखती हैं; पत्तियाँ भूरी होकर ऊपर की ओर मुड़ती हैं और झड़ जाती हैं।',
      },
      {
        en: 'Bark of affected twigs turns dark; the wood inside shows brown streaks when cut.',
        mr: 'रोगट फांदीची साल काळसर होते; कापल्यावर आतील लाकडात तपकिरी रेषा दिसतात.',
        hi: 'रोगी टहनी की छाल काली पड़ जाती है; काटने पर अंदर की लकड़ी में भूरी धारियाँ दिखती हैं।',
      },
      {
        en: 'Gum oozes from cracks in branches and the main trunk.',
        mr: 'फांद्या व खोडावरील भेगांतून डिंक बाहेर येतो.',
        hi: 'शाखाओं और मुख्य तने की दरारों से गोंद निकलता है।',
      },
      {
        en: 'The tree looks scorched, with bare dry twigs at the top of the canopy.',
        mr: 'झाड होरपळल्यासारखे दिसते; वरच्या भागात पानांविना वाळलेल्या काड्या दिसतात.',
        hi: 'पेड़ झुलसा हुआ दिखता है; ऊपरी हिस्से में बिना पत्तियों की सूखी टहनियाँ दिखती हैं।',
      },
    ],
    causes: [
      {
        en: 'The fungus enters through pruning cuts, bark cracks and insect wounds.',
        mr: 'छाटणीच्या जखमा, सालीवरील भेगा आणि किडींनी केलेल्या जखमांतून बुरशी आत शिरते.',
        hi: 'छंटाई के घाव, छाल की दरारें और कीड़ों के बनाए घावों से फफूंद अंदर घुसती है।',
      },
      {
        en: 'Tree stress from drought, heat, waterlogging or poor nutrition.',
        mr: 'पाण्याचा ताण, जास्त उष्णता, पाणी साचणे किंवा अपुरे पोषण यामुळे झाड अशक्त होणे.',
        hi: 'सूखा, ज़्यादा गर्मी, जलभराव या पोषण की कमी से पेड़ का कमज़ोर होना।',
      },
      {
        en: 'A sudden change from humid to dry weather after the monsoon.',
        mr: 'पावसाळ्यानंतर दमट हवामानातून अचानक कोरडे हवामान होणे.',
        hi: 'बरसात के बाद नम मौसम से अचानक सूखे मौसम में बदलाव।',
      },
    ],
    prevention: [
      {
        en: 'Water trees regularly in summer and mulch the basin to hold moisture.',
        mr: 'उन्हाळ्यात नियमित पाणी द्या आणि ओलावा टिकवण्यासाठी आळ्यात आच्छादन करा.',
        hi: 'गर्मी में नियमित पानी दें और नमी बनाए रखने के लिए थाले में मल्चिंग करें।',
      },
      {
        en: 'Give balanced manure and fertilizer after harvest so the tree stays strong.',
        mr: 'झाड सशक्त राहण्यासाठी काढणीनंतर संतुलित शेणखत व खते द्या.',
        hi: 'पेड़ मज़बूत रहे इसके लिए तुड़ाई के बाद संतुलित गोबर खाद और उर्वरक दें।',
      },
      {
        en: 'Avoid wounding the trunk while ploughing or tying, and control stem borers on time.',
        mr: 'नांगरणी करताना किंवा झाड बांधताना खोडाला जखम होऊ देऊ नका आणि खोडकिडीचे वेळेवर नियंत्रण करा.',
        hi: 'जुताई या पेड़ बाँधते समय तने पर घाव न होने दें और तना छेदक कीट का समय पर नियंत्रण करें।',
      },
    ],
    treatment: [
      {
        en: 'Cut dried twigs 7–10 cm into the green, healthy wood and burn them, then spray Copper Oxychloride 50% WP @ 3 g/L on the whole tree.',
        mr: 'वाळलेल्या फांद्या 7–10 cm हिरव्या, निरोगी भागापर्यंत कापून जाळा; नंतर संपूर्ण झाडावर Copper Oxychloride 50% WP 3 g/L फवारा.',
        hi: 'सूखी टहनियाँ 7–10 cm हरे, स्वस्थ भाग तक काटकर जलाएँ; फिर पूरे पेड़ पर Copper Oxychloride 50% WP 3 g/L छिड़कें।',
      },
      {
        en: 'After 15 days, spray Carbendazim 50% WP @ 1 g/L, especially in October–November.',
        mr: '15 दिवसांनी Carbendazim 50% WP 1 g/L फवारा, विशेषतः ऑक्टोबर–नोव्हेंबरमध्ये.',
        hi: '15 दिन बाद Carbendazim 50% WP 1 g/L छिड़कें, खासकर अक्टूबर–नवंबर में।',
      },
    ],
    organic: [
      {
        en: 'Prune and burn all dried twigs regularly; do not leave cut branches lying in the orchard.',
        mr: 'सर्व वाळलेल्या फांद्या नियमित छाटून जाळा; छाटलेल्या फांद्या बागेत पडू देऊ नका.',
        hi: 'सभी सूखी टहनियाँ नियमित काटकर जलाएँ; कटी शाखाएँ बाग में पड़ी न रहने दें।',
      },
      {
        en: 'Apply Bordeaux paste (1 kg copper sulphate + 1 kg lime in 10 L water) on cut ends and trunk wounds.',
        mr: 'कापलेल्या टोकांवर व खोडावरील जखमांवर बोर्डो पेस्ट (10 लिटर पाण्यात 1 किलो मोरचूद + 1 किलो चुना) लावा.',
        hi: 'कटे सिरों और तने के घावों पर बोर्डो पेस्ट (10 लीटर पानी में 1 किलो नीला थोथा + 1 किलो चूना) लगाएँ।',
      },
    ],
    pesticideIds: ['copper_oxychloride', 'carbendazim'],
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'gall_midge',
    name: {
      en: 'Gall Midge',
      mr: 'गॉल मिज (पानांवर गाठी)',
      hi: 'गॉल मिज (पत्तियों पर गांठें)',
    },
    pathogen: 'Procontarinia spp.',
    type: 'pest',
    image: 'gall_midge',
    severity: 'medium',
    season: {
      en: 'August–November on the new flush after the monsoon; also on new panicles in January–February.',
      mr: 'पावसाळ्यानंतरच्या नवीन पालवीवर ऑगस्ट–नोव्हेंबर; तसेच जानेवारी–फेब्रुवारीत नवीन मोहोरावर.',
      hi: 'बरसात के बाद नई पत्तियों पर अगस्त–नवंबर; जनवरी–फरवरी में नए बौर पर भी।',
    },
    summary: {
      en: 'Tiny flies lay eggs in tender leaves, and their larvae form small wart-like galls. Heavily galled leaves dry and drop early, which weakens the tree before flowering.',
      mr: 'अतिशय लहान माश्या कोवळ्या पानांत अंडी घालतात आणि त्यांच्या अळ्या पानांवर मस्सासारख्या लहान गाठी तयार करतात. जास्त गाठी असलेली पाने वाळून लवकर गळतात, त्यामुळे मोहोरापूर्वीच झाड अशक्त होते.',
      hi: 'बहुत छोटी मक्खियाँ कोमल पत्तियों में अंडे देती हैं और उनके लार्वा छोटी मस्से जैसी गांठें बनाते हैं। ज़्यादा गांठ वाली पत्तियाँ सूखकर जल्दी झड़ जाती हैं, जिससे बौर से पहले ही पेड़ कमज़ोर हो जाता है।',
    },
    symptoms: [
      {
        en: 'Many small, raised, wart-like galls (2–4 mm) on both sides of the leaf.',
        mr: 'पानाच्या दोन्ही बाजूंवर अनेक लहान, फुगीर, मस्सासारख्या गाठी (2–4 mm).',
        hi: 'पत्ती के दोनों तरफ़ कई छोटी, उभरी, मस्से जैसी गांठें (2–4 mm)।',
      },
      {
        en: 'Galls are green at first, then turn yellow, brown and finally black.',
        mr: 'गाठी सुरुवातीला हिरव्या, नंतर पिवळ्या, तपकिरी व शेवटी काळ्या होतात.',
        hi: 'गांठें पहले हरी, फिर पीली, भूरी और अंत में काली हो जाती हैं।',
      },
      {
        en: 'Tiny exit holes appear on old galls after the larvae drop to the soil.',
        mr: 'अळ्या जमिनीत गेल्यानंतर जुन्या गाठींवर बारीक छिद्रे दिसतात.',
        hi: 'लार्वा मिट्टी में गिरने के बाद पुरानी गांठों पर बारीक छेद दिखते हैं।',
      },
      {
        en: 'Badly affected leaves curl, dry and drop early.',
        mr: 'जास्त प्रादुर्भाव झालेली पाने वाकडी होतात, वाळतात आणि लवकर गळतात.',
        hi: 'ज़्यादा प्रभावित पत्तियाँ मुड़ जाती हैं, सूखती हैं और जल्दी झड़ जाती हैं।',
      },
    ],
    causes: [
      {
        en: 'A flush of new tender leaves – the only stage in which the midge can lay eggs.',
        mr: 'नवीन कोवळी पालवी – याच अवस्थेत माशी अंडी घालू शकते.',
        hi: 'नई कोमल पत्तियों का फुटाव – इसी अवस्था में मक्खी अंडे दे पाती है।',
      },
      {
        en: 'Warm, humid weather after the rains.',
        mr: 'पावसानंतरचे उबदार, दमट हवामान.',
        hi: 'बारिश के बाद गर्म और नम मौसम।',
      },
      {
        en: 'Pupae from the previous season resting in the soil under the tree.',
        mr: 'मागील हंगामातील कोष झाडाखालच्या मातीत लपून राहतात.',
        hi: 'पिछले मौसम के प्यूपा पेड़ के नीचे की मिट्टी में छिपे रहते हैं।',
      },
    ],
    prevention: [
      {
        en: 'Dig or rake the soil under the canopy after the rains to expose pupae to sun and birds.',
        mr: 'पावसाळ्यानंतर झाडाखालची माती खोदून किंवा हलवून कोष उन्हाला व पक्ष्यांना उघडे करा.',
        hi: 'बरसात के बाद पेड़ के नीचे की मिट्टी खोदें ताकि प्यूपा धूप और पक्षियों के सामने आ जाएँ।',
      },
      {
        en: 'On young trees, pick and burn galled leaves.',
        mr: 'लहान झाडांवरील गाठी असलेली पाने तोडून जाळा.',
        hi: 'छोटे पेड़ों की गांठ वाली पत्तियाँ तोड़कर जला दें।',
      },
      {
        en: 'Watch every new flush closely and act as soon as the first galls appear.',
        mr: 'प्रत्येक नवीन पालवीवर लक्ष ठेवा आणि पहिल्या गाठी दिसताच उपाय करा.',
        hi: 'हर नए फुटाव पर नज़र रखें और पहली गांठें दिखते ही उपाय करें।',
      },
    ],
    treatment: [
      {
        en: 'Spray Thiamethoxam 25% WG @ 0.2 g/L at the bud-burst / new flush stage.',
        mr: 'नवीन पालवी फुटताना Thiamethoxam 25% WG 0.2 g/L फवारा.',
        hi: 'नई पत्तियाँ फूटते समय Thiamethoxam 25% WG 0.2 g/L छिड़कें।',
      },
      {
        en: 'If new galls keep appearing, spray Lambda-cyhalothrin 5% EC @ 0.5 ml/L after 15 days.',
        mr: 'नवीन गाठी येत राहिल्यास 15 दिवसांनी Lambda-cyhalothrin 5% EC 0.5 ml/L फवारा.',
        hi: 'नई गांठें आती रहें तो 15 दिन बाद Lambda-cyhalothrin 5% EC 0.5 ml/L छिड़कें।',
      },
    ],
    organic: [
      {
        en: 'Spray neem oil (Azadirachtin 1500 ppm) @ 3 ml/L on new flush every 10 days to stop egg laying.',
        mr: 'अंडी घालणे थांबवण्यासाठी नवीन पालवीवर दर 10 दिवसांनी निंबोळी तेल (Azadirachtin 1500 ppm) 3 ml/L फवारा.',
        hi: 'अंडे देना रोकने के लिए नई पत्तियों पर हर 10 दिन में नीम तेल (Azadirachtin 1500 ppm) 3 ml/L छिड़कें।',
      },
      {
        en: 'Mix neem cake (2–3 kg per grown tree) into the soil of the basin to reduce pupae.',
        mr: 'मातीतील कोष कमी करण्यासाठी आळ्यात निंबोळी पेंड (मोठ्या झाडाला 2–3 किलो) मातीत मिसळा.',
        hi: 'मिट्टी में प्यूपा कम करने के लिए थाले में नीम की खली (बड़े पेड़ को 2–3 किलो) मिट्टी में मिलाएँ।',
      },
    ],
    pesticideIds: ['thiamethoxam', 'lambda_cyhalothrin', 'neem_oil'],
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'cutting_weevil',
    name: {
      en: 'Leaf Cutting Weevil',
      mr: 'पाने कापणारा भुंगा',
      hi: 'पत्ती काटने वाला घुन',
    },
    pathogen: 'Deporaus marginatus',
    type: 'pest',
    image: 'leaves_tender',
    severity: 'low',
    season: {
      en: 'June–October, whenever new tender leaves come out; worst on young trees.',
      mr: 'जून–ऑक्टोबर, जेव्हा जेव्हा नवीन कोवळी पालवी येते; लहान झाडांवर जास्त.',
      hi: 'जून–अक्टूबर, जब भी नई कोमल पत्तियाँ निकलती हैं; छोटे पेड़ों पर ज़्यादा।',
    },
    summary: {
      en: 'A small weevil that lays eggs in tender leaves and then cuts them near the base, as if with scissors. The cut leaves fall to the ground and the new flush is left bare.',
      mr: 'हा लहान भुंगा कोवळ्या पानांत अंडी घालतो आणि ती पाने देठाजवळ कात्रीने कापल्यासारखी कापतो. कापलेली पाने जमिनीवर पडतात आणि नवीन पालवी उघडी पडते.',
      hi: 'यह छोटा घुन कोमल पत्तियों में अंडे देकर उन्हें डंठल के पास ऐसे काटता है जैसे कैंची से काटा हो। कटी पत्तियाँ ज़मीन पर गिर जाती हैं और नया फुटाव खाली रह जाता है।',
    },
    symptoms: [
      {
        en: 'Tender copper-red leaves cut straight across near the base.',
        mr: 'तांबूस-लाल कोवळी पाने देठाजवळ सरळ रेषेत कापलेली दिसतात.',
        hi: 'तांबे जैसी लाल कोमल पत्तियाँ डंठल के पास सीधी कटी हुई दिखती हैं।',
      },
      {
        en: 'Many freshly cut leaves lying on the ground under the tree.',
        mr: 'झाडाखाली जमिनीवर ताजी कापलेली पाने मोठ्या प्रमाणात पडलेली दिसतात.',
        hi: 'पेड़ के नीचे ज़मीन पर ताज़ी कटी पत्तियाँ बड़ी संख्या में पड़ी दिखती हैं।',
      },
      {
        en: 'New shoots look bare, with only short leaf stubs left.',
        mr: 'नवीन फूट उघडी दिसते; फक्त पानांचे छोटे देठ शिल्लक राहतात.',
        hi: 'नई शाखाएँ खाली दिखती हैं; सिर्फ़ पत्तियों के छोटे ठूँठ बचते हैं।',
      },
      {
        en: 'Small brownish weevils (about 5 mm) with a long snout seen on new leaves.',
        mr: 'नवीन पानांवर लांब सोंड असलेले लहान तपकिरी भुंगे (सुमारे 5 mm) दिसतात.',
        hi: 'नई पत्तियों पर लंबी सूंड वाले छोटे भूरे घुन (लगभग 5 mm) दिखते हैं।',
      },
    ],
    causes: [
      {
        en: 'Flushes of new tender leaves during and after the monsoon.',
        mr: 'पावसाळ्यात व नंतर येणारी नवीन कोवळी पालवी.',
        hi: 'बरसात में और उसके बाद आने वाली नई कोमल पत्तियाँ।',
      },
      {
        en: 'Cut leaves left on the ground – the eggs inside hatch and the grubs grow into new weevils.',
        mr: 'जमिनीवर पडून राहिलेली कापलेली पाने – त्यातील अंड्यांतून अळ्या निघून नवे भुंगे तयार होतात.',
        hi: 'ज़मीन पर पड़ी कटी पत्तियाँ – उनके अंदर के अंडों से ग्रब निकलकर नए घुन बनते हैं।',
      },
      {
        en: 'Uneven flushing, so tender leaves are available for a long time.',
        mr: 'झाडाला वेगवेगळ्या वेळी पालवी येणे, त्यामुळे कोवळी पाने दीर्घकाळ उपलब्ध असणे.',
        hi: 'पेड़ पर अलग-अलग समय पर फुटाव होना, जिससे कोमल पत्तियाँ लंबे समय तक मिलती रहती हैं।',
      },
    ],
    prevention: [
      {
        en: 'Collect fallen cut leaves every 2–3 days and burn them or bury them deep.',
        mr: 'दर 2–3 दिवसांनी गळलेली कापलेली पाने गोळा करून जाळा किंवा खोल पुरा.',
        hi: 'हर 2–3 दिन में गिरी कटी पत्तियाँ इकट्ठा करके जलाएँ या गहरा गाड़ दें।',
      },
      {
        en: 'Keep the area under the tree clean and plough lightly after the monsoon.',
        mr: 'झाडाखालची जागा स्वच्छ ठेवा आणि पावसाळ्यानंतर हलकी नांगरट करा.',
        hi: 'पेड़ के नीचे की जगह साफ़ रखें और बरसात के बाद हल्की जुताई करें।',
      },
      {
        en: 'Check young trees and nursery plants daily while new leaves are coming.',
        mr: 'नवीन पालवी येत असताना लहान झाडे व रोपवाटिकेतील कलमे रोज तपासा.',
        hi: 'नई पत्तियाँ आते समय छोटे पेड़ और नर्सरी के पौधे रोज़ जाँचें।',
      },
    ],
    treatment: [
      {
        en: 'Spray Lambda-cyhalothrin 5% EC @ 0.5 ml/L on the new flush as soon as cut leaves are seen.',
        mr: 'कापलेली पाने दिसताच नवीन पालवीवर Lambda-cyhalothrin 5% EC 0.5 ml/L फवारा.',
        hi: 'कटी पत्तियाँ दिखते ही नई पत्तियों पर Lambda-cyhalothrin 5% EC 0.5 ml/L छिड़कें।',
      },
      {
        en: 'Repeat once after 15 days only if damage continues, and spray only the affected trees.',
        mr: 'नुकसान चालूच राहिल्यास 15 दिवसांनी एकदाच पुन्हा फवारा, आणि फक्त नुकसान झालेल्या झाडांवरच.',
        hi: 'नुकसान जारी रहे तभी 15 दिन बाद एक बार फिर छिड़कें, और सिर्फ़ प्रभावित पेड़ों पर ही।',
      },
    ],
    organic: [
      {
        en: 'Spray neem oil (Azadirachtin 1500 ppm) @ 3 ml/L on tender leaves every 10 days to keep weevils away.',
        mr: 'भुंगे दूर ठेवण्यासाठी कोवळ्या पानांवर दर 10 दिवसांनी निंबोळी तेल (Azadirachtin 1500 ppm) 3 ml/L फवारा.',
        hi: 'घुन को दूर रखने के लिए कोमल पत्तियों पर हर 10 दिन में नीम तेल (Azadirachtin 1500 ppm) 3 ml/L छिड़कें।',
      },
      {
        en: 'On young trees, pick the weevils by hand early in the morning and drop them in soapy water.',
        mr: 'लहान झाडांवर सकाळी लवकर भुंगे हाताने वेचून साबणाच्या पाण्यात टाका.',
        hi: 'छोटे पेड़ों पर सुबह जल्दी घुन हाथ से चुनकर साबुन वाले पानी में डाल दें।',
      },
    ],
    pesticideIds: ['lambda_cyhalothrin', 'neem_oil'],
  },

  /* ---------------------------------------------------------------- */
  {
    id: 'healthy',
    name: {
      en: 'Healthy Leaf',
      mr: 'निरोगी पान',
      hi: 'स्वस्थ पत्ती',
    },
    pathogen: '—',
    type: 'healthy',
    image: 'leaves_healthy',
    severity: 'none',
    season: {
      en: 'All year – take extra care before flowering (October–December) and after harvest (June–July).',
      mr: 'वर्षभर – मोहोरापूर्वी (ऑक्टोबर–डिसेंबर) आणि काढणीनंतर (जून–जुलै) विशेष काळजी घ्या.',
      hi: 'पूरे साल – बौर से पहले (अक्टूबर–दिसंबर) और तुड़ाई के बाद (जून–जुलाई) खास देखभाल करें।',
    },
    summary: {
      en: 'No disease or pest found – the leaf looks healthy. Keep up regular care and keep watching the orchard, especially during new flush and flowering.',
      mr: 'कोणताही रोग किंवा कीड आढळली नाही – पान निरोगी दिसते. नियमित निगा चालू ठेवा आणि विशेषतः नवीन पालवी व मोहोराच्या काळात बागेवर लक्ष ठेवा.',
      hi: 'कोई रोग या कीट नहीं मिला – पत्ती स्वस्थ दिखती है। नियमित देखभाल जारी रखें और खासकर नए फुटाव और बौर के समय बाग पर नज़र रखें।',
    },
    symptoms: [
      {
        en: 'Even dark green colour with a glossy upper surface.',
        mr: 'एकसारखा गडद हिरवा रंग आणि वरची बाजू चकचकीत.',
        hi: 'एक जैसा गहरा हरा रंग और ऊपरी सतह चमकदार।',
      },
      {
        en: 'No spots, powder, black coating or galls on either side.',
        mr: 'दोन्ही बाजूंवर डाग, भुकटी, काळा थर किंवा गाठी नाहीत.',
        hi: 'दोनों तरफ़ कोई धब्बे, पाउडर, काली परत या गांठें नहीं।',
      },
      {
        en: 'The leaf is flat, firm and fully grown, with smooth, unbroken edges.',
        mr: 'पान सपाट, टणक व पूर्ण वाढलेले; कडा गुळगुळीत व अखंड.',
        hi: 'पत्ती सीधी, मज़बूत और पूरी बढ़ी हुई; किनारे चिकने और साबुत।',
      },
      {
        en: 'New leaves are copper-red and turn evenly green as they mature.',
        mr: 'नवीन पाने तांबूस-लाल असतात आणि वाढताना एकसारखी हिरवी होतात.',
        hi: 'नई पत्तियाँ तांबे जैसी लाल होती हैं और बढ़ने के साथ एक समान हरी हो जाती हैं।',
      },
    ],
    causes: [
      {
        en: 'Balanced nutrition from organic manure and timely fertilizer.',
        mr: 'शेणखत आणि वेळेवर दिलेल्या खतांमुळे संतुलित पोषण.',
        hi: 'गोबर खाद और समय पर दिए उर्वरकों से संतुलित पोषण।',
      },
      {
        en: 'Good sunlight and air movement inside the canopy.',
        mr: 'झाडाच्या आत भरपूर ऊन आणि खेळती हवा.',
        hi: 'पेड़ के अंदर अच्छी धूप और हवा का आना-जाना।',
      },
      {
        en: 'Correct watering – no water stress and no waterlogging.',
        mr: 'योग्य पाणी व्यवस्थापन – पाण्याचा ताण नाही आणि पाणी साचत नाही.',
        hi: 'सही सिंचाई – न पानी की कमी, न जलभराव।',
      },
    ],
    prevention: [
      {
        en: 'After harvest, prune dead wood and apply well-rotted manure and fertilizer as per soil test.',
        mr: 'काढणीनंतर वाळलेल्या फांद्या छाटा आणि माती परीक्षणानुसार कुजलेले शेणखत व खते द्या.',
        hi: 'तुड़ाई के बाद सूखी टहनियाँ काटें और मिट्टी जाँच के अनुसार सड़ी गोबर खाद और उर्वरक दें।',
      },
      {
        en: 'Walk through the orchard every week and check both sides of new leaves and panicles.',
        mr: 'दर आठवड्याला बागेत फिरून नवीन पाने व मोहोर दोन्ही बाजूंनी तपासा.',
        hi: 'हर हफ़्ते बाग में घूमकर नई पत्तियाँ और बौर दोनों तरफ़ से जाँचें।',
      },
      {
        en: 'Keep the orchard floor clean – remove fallen leaves, fruits and weeds.',
        mr: 'बागेतील जमीन स्वच्छ ठेवा – गळलेली पाने, फळे व तण काढून टाका.',
        hi: 'बाग की ज़मीन साफ़ रखें – गिरी पत्तियाँ, फल और खरपतवार हटाएँ।',
      },
    ],
    treatment: [
      {
        en: 'No spray is needed now. Avoid unnecessary chemical sprays – they kill friendly insects and add to cost.',
        mr: 'सध्या फवारणीची गरज नाही. विनाकारण रासायनिक फवारणी टाळा – त्यामुळे मित्रकीटक मरतात आणि खर्च वाढतो.',
        hi: 'अभी किसी छिड़काव की ज़रूरत नहीं। बेवजह रासायनिक छिड़काव न करें – इससे मित्र कीट मरते हैं और खर्च बढ़ता है।',
      },
      {
        en: 'Spray only at the right stage: sulphur at panicle emergence against powdery mildew, and insecticide only if hoppers are seen.',
        mr: 'फवारणी फक्त योग्य अवस्थेत करा: भुरीसाठी मोहोर फुटताना गंधक, आणि तुडतुडे दिसले तरच कीटकनाशक.',
        hi: 'छिड़काव सिर्फ़ सही अवस्था में करें: खर्रा रोग के लिए बौर निकलते समय सल्फर, और भुनगे दिखें तभी कीटनाशक।',
      },
    ],
    organic: [
      {
        en: 'Apply vermicompost or well-rotted farmyard manure, and mulch the basin with dry leaves or straw to save moisture.',
        mr: 'गांडूळखत किंवा चांगले कुजलेले शेणखत द्या आणि ओलावा टिकवण्यासाठी आळ्यात पालापाचोळा किंवा गवताचे आच्छादन करा.',
        hi: 'वर्मी कम्पोस्ट या अच्छी सड़ी गोबर खाद दें और नमी बचाने के लिए थाले में सूखी पत्तियों या पुआल की मल्चिंग करें।',
      },
      {
        en: 'Protect bees and friendly insects – they pollinate the flowers and eat pests. Use neem-based sprays where possible.',
        mr: 'मधमाश्या आणि मित्रकीटकांचे संरक्षण करा – ते परागीभवन करतात आणि किडी खातात. शक्य तिथे निंबोळीयुक्त फवारणी वापरा.',
        hi: 'मधुमक्खियों और मित्र कीटों की रक्षा करें – वे परागण करते हैं और कीटों को खाते हैं। जहाँ संभव हो, नीम आधारित छिड़काव करें।',
      },
    ],
    pesticideIds: [],
  },
];

export const diseaseById: Record<DiseaseId, Disease> = diseases.reduce(
  (acc, disease) => {
    acc[disease.id] = disease;
    return acc;
  },
  {} as Record<DiseaseId, Disease>,
);

export function getDisease(id: string): Disease | undefined {
  return diseases.find((d) => d.id === id);
}
