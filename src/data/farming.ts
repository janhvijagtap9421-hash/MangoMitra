/**
 * Season calendar, soil tips and weather advisories for Kesar mango in Nashik
 * (semi-arid; flowering Jan–Feb, harvest May–June). Demo data.
 */
import type { Advisory, GrowthStage, GrowthStageId, SoilType } from '@/types';

export const growthStages: GrowthStage[] = [
  {
    id: 'post_harvest',
    icon: 'cut-outline',
    name: { en: 'Post-harvest', mr: 'काढणीनंतर', hi: 'तुड़ाई के बाद' },
    months: { en: 'Jun – Jul', mr: 'जून – जुलै', hi: 'जून – जुलाई' },
    advice: [
      {
        en: 'Prune dead, diseased and crowded branches right after harvest; apply Bordeaux paste on big cuts.',
        mr: 'काढणी झाल्यावर लगेच वाळलेल्या, रोगट व दाटीच्या फांद्यांची छाटणी करा; मोठ्या कापांवर Bordeaux पेस्ट लावा.',
        hi: 'तुड़ाई के तुरंत बाद सूखी, रोगी और घनी टहनियों की छंटाई करें; बड़े कटों पर Bordeaux पेस्ट लगाएँ।',
      },
      {
        en: 'With the first rains give 50 kg FYM and half of the yearly N, P, K per grown tree in a ring under the canopy edge.',
        mr: 'पहिल्या पावसानंतर मोठ्या झाडाला 50 kg शेणखत आणि वर्षाच्या N, P, K ची अर्धी मात्रा घेराच्या कडेखाली गोल चरात द्या.',
        hi: 'पहली बारिश के बाद बड़े पेड़ को 50 kg गोबर खाद और साल भर की N, P, K की आधी मात्रा छत्र के किनारे गोल नाली में दें।',
      },
      {
        en: 'Clean the basins, remove weeds and open drainage channels so rainwater does not stand near the trunk.',
        mr: 'आळी स्वच्छ करा, तण काढा आणि चर काढून पावसाचे पाणी खोडाजवळ साचणार नाही याची काळजी घ्या.',
        hi: 'थाले साफ़ करें, खरपतवार निकालें और नालियाँ बनाएँ ताकि बारिश का पानी तने के पास न रुके।',
      },
    ],
    sprays: [
      {
        en: 'Bordeaux mixture 1% on the whole tree after pruning, to protect cuts from anthracnose and canker',
        mr: 'छाटणीनंतर संपूर्ण झाडावर Bordeaux mixture 1% — कापलेल्या भागांचे करपा व कॅन्करपासून संरक्षण',
        hi: 'छंटाई के बाद पूरे पेड़ पर Bordeaux mixture 1% — कटे हिस्सों को श्यामवर्ण और कैंकर से बचाने के लिए',
      },
      {
        en: '19:19:19 0.5% (5 g/L) on the new flush to help the tree recover after fruiting',
        mr: 'नवीन पालवीवर 19:19:19 0.5% (5 g/L) — फळांनंतर झाडाला लवकर ताकद येण्यासाठी',
        hi: 'नई पत्तियों पर 19:19:19 0.5% (5 g/L) — फल देने के बाद पेड़ को जल्दी ताकत मिलने के लिए',
      },
    ],
  },
  {
    id: 'vegetative',
    icon: 'leaf-outline',
    name: { en: 'Vegetative growth', mr: 'पालवी वाढ', hi: 'नई पत्तियों की बढ़वार' },
    months: { en: 'Aug – Oct', mr: 'ऑगस्ट – ऑक्टोबर', hi: 'अगस्त – अक्टूबर' },
    advice: [
      {
        en: 'Give the second half of the fertilizer dose in Aug–Sep; no nitrogen after September so the shoots can mature.',
        mr: 'खताची उरलेली अर्धी मात्रा ऑगस्ट–सप्टेंबरमध्ये द्या; सप्टेंबरनंतर नत्र देऊ नका म्हणजे फांद्या पक्व होतील.',
        hi: 'खाद की बाकी आधी मात्रा अगस्त–सितंबर में दें; सितंबर के बाद नाइट्रोजन न दें ताकि टहनियाँ पक सकें।',
      },
      {
        en: 'Use Paclobutrazol (soil drench) only at the dose advised by your KVK or agri officer for your canopy size.',
        mr: 'Paclobutrazol (मातीतून) फक्त KVK किंवा कृषी अधिकाऱ्यांनी झाडाच्या घेरानुसार सांगितलेल्या मात्रेतच द्या.',
        hi: 'Paclobutrazol (मिट्टी में) सिर्फ़ KVK या कृषि अधिकारी द्वारा पेड़ के छत्र के अनुसार बताई मात्रा में ही दें।',
      },
      {
        en: 'No irrigation is needed in the monsoon; after the rains stop, water only young trees and keep the orchard weed-free.',
        mr: 'पावसाळ्यात पाण्याची गरज नसते; पाऊस थांबल्यावर फक्त लहान झाडांना पाणी द्या आणि बाग तणमुक्त ठेवा.',
        hi: 'बरसात में सिंचाई की ज़रूरत नहीं; बारिश रुकने के बाद सिर्फ़ छोटे पेड़ों को पानी दें और बाग़ खरपतवार-मुक्त रखें।',
      },
    ],
    sprays: [
      {
        en: 'Zinc sulphate 0.5% (5 g/L) on new leaves if they are small or yellow between the veins',
        mr: 'नवीन पाने लहान किंवा शिरांमध्ये पिवळी असल्यास Zinc sulphate 0.5% (5 g/L)',
        hi: 'नई पत्तियाँ छोटी या नसों के बीच पीली हों तो Zinc sulphate 0.5% (5 g/L)',
      },
      {
        en: 'Copper Oxychloride 50% WP 3 g/L after heavy rain, against anthracnose and bacterial canker',
        mr: 'जोरदार पावसानंतर करपा व जिवाणूजन्य करप्यासाठी Copper Oxychloride 50% WP 3 g/L',
        hi: 'तेज़ बारिश के बाद श्यामवर्ण और जीवाणु कैंकर से बचाव के लिए Copper Oxychloride 50% WP 3 g/L',
      },
    ],
  },
  {
    id: 'pre_flowering',
    icon: 'hourglass-outline',
    name: { en: 'Pre-flowering', mr: 'मोहोरापूर्वी', hi: 'बौर से पहले' },
    months: { en: 'Nov – Dec', mr: 'नोव्हेंबर – डिसेंबर', hi: 'नवंबर – दिसंबर' },
    advice: [
      {
        en: 'Hold irrigation on bearing trees until panicles appear — mild water stress and cool nights bring flowering.',
        mr: 'मोहोर दिसेपर्यंत फळ देणाऱ्या झाडांचे पाणी बंद ठेवा — हलका ताण आणि थंड रात्रींमुळे मोहोर येतो.',
        hi: 'बौर दिखने तक फल देने वाले पेड़ों की सिंचाई रोकें — हल्के तनाव और ठंडी रातों से बौर आता है।',
      },
      {
        en: 'Do not apply nitrogen or urea now; it brings new leaves instead of flowers.',
        mr: 'या काळात नत्र किंवा युरिया देऊ नका; त्यामुळे मोहोराऐवजी नवीन पालवी येते.',
        hi: 'इस समय नाइट्रोजन या यूरिया न दें; इससे बौर की जगह नई पत्तियाँ निकलती हैं।',
      },
      {
        en: 'Remove dried twigs and check the first panicles every few days for hoppers and powdery mildew.',
        mr: 'वाळलेल्या काड्या काढा आणि पहिल्या मोहोरावर तुडतुडे व भुरी आहे का ते दर काही दिवसांनी तपासा.',
        hi: 'सूखी टहनियाँ हटाएँ और पहले बौर पर भुनगा और खर्रा हर कुछ दिन में जाँचते रहें।',
      },
    ],
    sprays: [
      {
        en: '13:0:45 (Potassium nitrate) 1% – 10 g/L on mature shoots for early, uniform flowering',
        mr: 'पक्व फांद्यांवर 13:0:45 (Potassium nitrate) 1% – 10 g/L — लवकर व एकसारख्या मोहोरासाठी',
        hi: 'पकी टहनियों पर 13:0:45 (Potassium nitrate) 1% – 10 g/L — जल्दी और एक साथ बौर के लिए',
      },
      {
        en: 'Wettable Sulphur 80% WP 2 g/L as buds start to burst, to keep powdery mildew away',
        mr: 'कळ्या फुटू लागताच भुरीपासून बचावासाठी Wettable Sulphur 80% WP 2 g/L',
        hi: 'कलियाँ फूटते ही खर्रा से बचाव के लिए Wettable Sulphur 80% WP 2 g/L',
      },
    ],
  },
  {
    id: 'flowering',
    icon: 'flower-outline',
    name: { en: 'Flowering', mr: 'मोहोर', hi: 'बौर आना' },
    months: { en: 'Jan – Feb', mr: 'जानेवारी – फेब्रुवारी', hi: 'जनवरी – फरवरी' },
    advice: [
      {
        en: 'Avoid irrigation during full bloom — it can cause flower drop and a new leaf flush.',
        mr: 'मोहोर पूर्ण फुललेला असताना पाणी देऊ नका — मोहोर गळतो आणि नवीन पालवी फुटते.',
        hi: 'पूरे खिले बौर के समय सिंचाई न करें — इससे बौर झड़ता है और नई पत्तियाँ निकल आती हैं।',
      },
      {
        en: 'Keep 2 bee boxes per acre or protect natural pollinators — good pollination means good fruit set.',
        mr: 'एकरी 2 मधमाशी पेट्या ठेवा किंवा नैसर्गिक परागीकरण करणाऱ्या कीटकांचे संरक्षण करा — चांगल्या परागीभवनाने फळधारणा चांगली होते.',
        hi: 'प्रति एकड़ 2 मधुमक्खी बक्से रखें या प्राकृतिक परागण करने वाले कीटों को बचाएँ — अच्छे परागण से फल अच्छे लगते हैं।',
      },
      {
        en: 'Check panicles every 3–4 days for hoppers, powdery mildew and blackening (anthracnose).',
        mr: 'दर 3–4 दिवसांनी मोहोरावर तुडतुडे, भुरी आणि काळेपणा (करपा) आहे का ते पाहा.',
        hi: 'हर 3–4 दिन में बौर पर भुनगा, खर्रा और कालापन (श्यामवर्ण) जाँचें।',
      },
    ],
    sprays: [
      {
        en: 'Boron 0.2% (2 g/L) at panicle emergence for better pollination and fruit set',
        mr: 'मोहोर फुटताना चांगले परागीभवन व फळधारणेसाठी Boron 0.2% (2 g/L)',
        hi: 'बौर निकलते समय अच्छे परागण और फल लगने के लिए Boron 0.2% (2 g/L)',
      },
      {
        en: 'Hexaconazole 5% EC 1 ml/L if powdery mildew appears; avoid insecticides during full bloom to protect bees',
        mr: 'भुरी दिसल्यास Hexaconazole 5% EC 1 ml/L; मधमाश्या वाचवण्यासाठी पूर्ण फुललेल्या मोहोरावर कीटकनाशक फवारू नका',
        hi: 'खर्रा दिखे तो Hexaconazole 5% EC 1 ml/L; मधुमक्खियों को बचाने के लिए पूरे खिले बौर पर कीटनाशक न छिड़कें',
      },
    ],
  },
  {
    id: 'fruit_set',
    icon: 'ellipse-outline',
    name: { en: 'Fruit set', mr: 'फळधारणा', hi: 'फल लगना' },
    months: { en: 'Feb – Mar', mr: 'फेब्रुवारी – मार्च', hi: 'फरवरी – मार्च' },
    advice: [
      {
        en: 'Start light irrigation once fruits are pea-sized, then water every 10–12 days.',
        mr: 'फळे वाटाण्याएवढी झाल्यावर हलके पाणी सुरू करा, नंतर 10–12 दिवसांनी पाणी द्या.',
        hi: 'फल मटर के दाने जितने होने पर हल्की सिंचाई शुरू करें, फिर 10–12 दिन पर पानी दें।',
      },
      {
        en: 'Some natural fruit drop is normal; avoid sudden water stress to stop extra drop.',
        mr: 'थोडी फळगळ नैसर्गिक असते; पाण्याचा अचानक ताण टाळल्यास जास्तीची गळ थांबते.',
        hi: 'थोड़ा फल झड़ना सामान्य है; पानी की अचानक कमी न होने दें ताकि ज़्यादा फल न झड़ें।',
      },
      {
        en: 'Mulch the basins with dry leaves or straw to keep the soil moist and cool.',
        mr: 'माती ओलसर व थंड राहण्यासाठी आळ्यात वाळलेली पाने किंवा पाचट पसरा.',
        hi: 'मिट्टी नम और ठंडी रखने के लिए थाले में सूखी पत्तियाँ या पुआल बिछाएँ।',
      },
    ],
    sprays: [
      {
        en: 'NAA 20 ppm at pea-size stage to reduce fruit drop (follow the label)',
        mr: 'फळगळ कमी करण्यासाठी वाटाणा अवस्थेत NAA 20 ppm (लेबलप्रमाणे)',
        hi: 'फल झड़ना कम करने के लिए मटर अवस्था में NAA 20 ppm (लेबल के अनुसार)',
      },
      {
        en: '19:19:19 1% (10 g/L) after fruit set for early fruit growth',
        mr: 'फळधारणेनंतर फळांच्या सुरुवातीच्या वाढीसाठी 19:19:19 1% (10 g/L)',
        hi: 'फल लगने के बाद शुरुआती बढ़वार के लिए 19:19:19 1% (10 g/L)',
      },
    ],
  },
  {
    id: 'fruit_development',
    icon: 'nutrition-outline',
    name: { en: 'Fruit development', mr: 'फळवाढ', hi: 'फलों की बढ़वार' },
    months: { en: 'Mar – May', mr: 'मार्च – मे', hi: 'मार्च – मई' },
    advice: [
      {
        en: 'Irrigate every 10–12 days (drip about 40–60 L per tree per day in April–May); stop 15–20 days before harvest.',
        mr: '10–12 दिवसांनी पाणी द्या (ठिबक: एप्रिल–मेमध्ये झाडाला रोज सुमारे 40–60 L); काढणीपूर्वी 15–20 दिवस पाणी बंद करा.',
        hi: '10–12 दिन पर सिंचाई करें (ड्रिप: अप्रैल–मई में प्रति पेड़ रोज़ लगभग 40–60 L); तुड़ाई से 15–20 दिन पहले पानी बंद करें।',
      },
      {
        en: 'Hang Methyl eugenol fruit fly traps from early April — 4 traps per acre.',
        mr: 'एप्रिलच्या सुरुवातीपासून फळमाशीसाठी Methyl eugenol सापळे लावा — एकरी 4 सापळे.',
        hi: 'अप्रैल की शुरुआत से फल मक्खी के लिए Methyl eugenol ट्रैप लगाएँ — प्रति एकड़ 4 ट्रैप।',
      },
      {
        en: 'Collect and bury fallen fruits every day so fruit fly and diseases do not spread.',
        mr: 'फळमाशी व रोग पसरू नयेत म्हणून गळलेली फळे रोज गोळा करून पुरा.',
        hi: 'फल मक्खी और बीमारी न फैले, इसलिए गिरे फल रोज़ इकट्ठा करके गाड़ दें।',
      },
    ],
    sprays: [
      {
        en: '0:0:50 (Potassium sulphate) 1% – 10 g/L at marble stage, repeat after 20 days for size and sweetness',
        mr: 'गोटी अवस्थेत 0:0:50 (Potassium sulphate) 1% – 10 g/L, 20 दिवसांनी पुन्हा — आकार व गोडीसाठी',
        hi: 'कंचे जैसी अवस्था में 0:0:50 (Potassium sulphate) 1% – 10 g/L, 20 दिन बाद दोहराएँ — आकार और मिठास के लिए',
      },
      {
        en: 'Carbendazim 50% WP 1 g/L only if black spots appear on fruits — keep the label waiting period before harvest',
        mr: 'फळांवर काळे डाग दिसले तरच Carbendazim 50% WP 1 g/L — काढणीपूर्वीचा लेबलवरील प्रतीक्षा कालावधी पाळा',
        hi: 'फलों पर काले दाग दिखें तभी Carbendazim 50% WP 1 g/L — तुड़ाई से पहले लेबल की प्रतीक्षा अवधि मानें',
      },
    ],
  },
];

/** Growth stage for each month in Nashik – index 0 = January */
export const stageByMonth: GrowthStageId[] = [
  'flowering', // Jan
  'flowering', // Feb
  'fruit_set', // Mar
  'fruit_development', // Apr
  'fruit_development', // May
  'post_harvest', // Jun
  'post_harvest', // Jul
  'vegetative', // Aug
  'vegetative', // Sep
  'vegetative', // Oct
  'pre_flowering', // Nov
  'pre_flowering', // Dec
];

export const soilTypes: SoilType[] = [
  {
    id: 'black',
    name: { en: 'Black (heavy) soil', mr: 'काळी भारी जमीन', hi: 'काली भारी मिट्टी' },
    tips: [
      {
        en: 'Holds water for long — irrigate less often and never let water stand near the trunk.',
        mr: 'पाणी जास्त काळ धरून ठेवते — कमी वेळा पाणी द्या आणि खोडाजवळ पाणी साचू देऊ नका.',
        hi: 'पानी देर तक रोकती है — कम बार सिंचाई करें और तने के पास पानी न रुकने दें।',
      },
      {
        en: 'Make drainage channels or plant on raised mounds; mango roots rot in waterlogged soil.',
        mr: 'निचऱ्यासाठी चर काढा किंवा उंच ओट्यावर लागवड करा; पाणी साचल्यास मुळे कुजतात.',
        hi: 'जल-निकास की नालियाँ बनाएँ या ऊँची मेड़ पर पौधे लगाएँ; पानी भरने से जड़ें सड़ती हैं।',
      },
      {
        en: 'Mulch the basin in summer to reduce deep cracks and moisture loss.',
        mr: 'उन्हाळ्यात आळ्यात आच्छादन करा म्हणजे खोल भेगा व ओलावा कमी होणे टळते.',
        hi: 'गर्मी में थाले में मल्च बिछाएँ ताकि गहरी दरारें न पड़ें और नमी बनी रहे।',
      },
    ],
  },
  {
    id: 'medium',
    name: { en: 'Medium soil', mr: 'मध्यम जमीन', hi: 'मध्यम मिट्टी' },
    tips: [
      {
        en: 'Ideal for mango — good balance of drainage and water holding.',
        mr: 'आंब्यासाठी सर्वात चांगली — निचरा आणि ओलावा धरण्याची क्षमता दोन्ही संतुलित.',
        hi: 'आम के लिए सबसे अच्छी — जल-निकास और नमी रोकने की क्षमता दोनों संतुलित।',
      },
      {
        en: 'Irrigate every 8–10 days in summer and add 40–50 kg FYM per grown tree every year.',
        mr: 'उन्हाळ्यात 8–10 दिवसांनी पाणी द्या आणि दरवर्षी मोठ्या झाडाला 40–50 kg शेणखत द्या.',
        hi: 'गर्मी में 8–10 दिन पर सिंचाई करें और हर साल बड़े पेड़ को 40–50 kg गोबर खाद दें।',
      },
      {
        en: 'Split fertilizer into two doses (June–July and Aug–Sep) for better uptake.',
        mr: 'खत दोन हप्त्यांत द्या (जून–जुलै आणि ऑगस्ट–सप्टेंबर) म्हणजे झाड चांगले शोषते.',
        hi: 'खाद दो बार में दें (जून–जुलाई और अगस्त–सितंबर) ताकि पेड़ अच्छी तरह ले सके।',
      },
    ],
  },
  {
    id: 'light',
    name: { en: 'Light (murum/sandy) soil', mr: 'हलकी (मुरमाड) जमीन', hi: 'हल्की (रेतीली/कंकरीली) मिट्टी' },
    tips: [
      {
        en: 'Water drains fast — irrigate more often in smaller amounts; drip works best.',
        mr: 'पाणी लवकर निघून जाते — थोडे थोडे पण वारंवार पाणी द्या; ठिबक सर्वात उत्तम.',
        hi: 'पानी जल्दी निकल जाता है — थोड़ा-थोड़ा पर बार-बार पानी दें; ड्रिप सबसे अच्छा है।',
      },
      {
        en: 'Add plenty of FYM or compost (50 kg or more per tree) and mulch to hold moisture.',
        mr: 'ओलावा टिकवण्यासाठी भरपूर शेणखत किंवा कंपोस्ट (झाडाला 50 kg किंवा जास्त) द्या आणि आच्छादन करा.',
        hi: 'नमी बनाए रखने के लिए भरपूर गोबर खाद या कम्पोस्ट (प्रति पेड़ 50 kg या ज़्यादा) दें और मल्च बिछाएँ।',
      },
      {
        en: 'Give fertilizer in 3–4 small split doses so it is not washed below the roots.',
        mr: 'खत 3–4 लहान हप्त्यांत द्या म्हणजे ते पाण्याबरोबर मुळांच्या खाली वाहून जात नाही.',
        hi: 'खाद 3–4 छोटी किस्तों में दें ताकि वह पानी के साथ जड़ों से नीचे न बह जाए।',
      },
    ],
  },
  {
    id: 'laterite',
    name: { en: 'Laterite (red, acidic) soil', mr: 'जांभी (लाल, आम्लधर्मी) जमीन', hi: 'लेटराइट (लाल, अम्लीय) मिट्टी' },
    tips: [
      {
        en: 'Usually acidic — if a soil test shows pH below 5.5, apply agricultural lime as advised, a few weeks before fertilizer.',
        mr: 'ही जमीन बहुधा आम्लधर्मी असते — माती परीक्षणात pH 5.5 पेक्षा कमी आल्यास सल्ल्यानुसार चुना द्या, खत देण्याआधी काही आठवडे.',
        hi: 'यह मिट्टी अक्सर अम्लीय होती है — जाँच में pH 5.5 से कम हो तो सलाह के अनुसार चूना डालें, खाद से कुछ हफ़्ते पहले।',
      },
      {
        en: 'Low in organic matter — add FYM, green manure and leaf mulch every year.',
        mr: 'सेंद्रिय पदार्थ कमी असतात — दरवर्षी शेणखत, हिरवळीचे खत आणि पाचोळ्याचे आच्छादन द्या.',
        hi: 'जैविक पदार्थ कम होते हैं — हर साल गोबर खाद, हरी खाद और पत्तियों की मल्च डालें।',
      },
      {
        en: 'Drains well but holds little water — keep basins mulched and irrigate regularly in summer.',
        mr: 'निचरा चांगला पण ओलावा कमी टिकतो — आळ्यात आच्छादन ठेवा आणि उन्हाळ्यात नियमित पाणी द्या.',
        hi: 'जल-निकास अच्छा पर नमी कम रुकती है — थालों में मल्च रखें और गर्मी में नियमित सिंचाई करें।',
      },
    ],
  },
];

/** Advisories for a typical early-December (pre-flowering) week in Nashik */
export const weatherAdvisories: Advisory[] = [
  {
    id: 'spray_window',
    icon: 'checkmark-circle-outline',
    level: 'good',
    title: { en: 'Good spray window', mr: 'फवारणीसाठी योग्य वेळ', hi: 'छिड़काव का सही समय' },
    body: {
      en: 'Clear skies and light winds from Monday to Wednesday. Spray between 7 and 10 am for the best coverage.',
      mr: 'सोमवार ते बुधवार आकाश निरभ्र आणि वारा मंद राहील. चांगल्या परिणामासाठी सकाळी 7 ते 10 दरम्यान फवारणी करा.',
      hi: 'सोमवार से बुधवार आसमान साफ़ और हवा धीमी रहेगी। अच्छे असर के लिए सुबह 7 से 10 बजे के बीच छिड़काव करें।',
    },
  },
  {
    id: 'mildew_risk',
    icon: 'water-outline',
    level: 'warning',
    title: { en: 'Powdery mildew risk', mr: 'भुरीचा धोका', hi: 'खर्रा रोग का ख़तरा' },
    body: {
      en: 'Humidity may cross 80% with misty mornings from Thursday. Spray Wettable Sulphur 80% WP 2 g/L on emerging panicles before then.',
      mr: 'गुरुवारपासून आर्द्रता 80% पेक्षा जास्त आणि सकाळी धुके राहण्याची शक्यता आहे. त्याआधी फुटणाऱ्या मोहोरावर Wettable Sulphur 80% WP 2 g/L फवारा.',
      hi: 'गुरुवार से नमी 80% से ऊपर और सुबह कोहरा रहने की संभावना है। उससे पहले निकलते बौर पर Wettable Sulphur 80% WP 2 g/L छिड़कें।',
    },
  },
  {
    id: 'hopper_alert',
    icon: 'bug-outline',
    level: 'warning',
    title: { en: 'Hoppers on new panicles', mr: 'नवीन मोहोरावर तुडतुडे', hi: 'नए बौर पर भुनगा' },
    body: {
      en: 'Cool nights (10–12°C) favour hoppers on emerging panicles. Tap a few panicles in the morning; if many hoppers fly out, spray Imidacloprid 17.8% SL 0.3 ml/L before full bloom.',
      mr: 'थंड रात्रींमुळे (10–12°C) फुटणाऱ्या मोहोरावर तुडतुडे वाढतात. सकाळी काही मोहोर हलवून पाहा; खूप तुडतुडे उडाल्यास मोहोर पूर्ण फुलण्याआधी Imidacloprid 17.8% SL 0.3 ml/L फवारा.',
      hi: 'ठंडी रातों (10–12°C) में निकलते बौर पर भुनगे बढ़ते हैं। सुबह कुछ बौर हिलाकर देखें; बहुत भुनगे उड़ें तो पूरा बौर खिलने से पहले Imidacloprid 17.8% SL 0.3 ml/L छिड़कें।',
    },
  },
  {
    id: 'hold_irrigation',
    icon: 'pause-circle-outline',
    level: 'info',
    title: { en: 'Hold irrigation', mr: 'पाणी थांबवा', hi: 'सिंचाई रोकें' },
    body: {
      en: 'Keep bearing trees without water until panicles appear — mild stress in cool weather gives uniform flowering. Water only young trees.',
      mr: 'मोहोर दिसेपर्यंत फळ देणाऱ्या झाडांना पाणी देऊ नका — थंडीत हलका ताण मिळाल्याने मोहोर एकसारखा येतो. फक्त लहान झाडांना पाणी द्या.',
      hi: 'बौर दिखने तक फल देने वाले पेड़ों को पानी न दें — ठंड में हल्के तनाव से बौर एक साथ आता है। सिर्फ़ छोटे पेड़ों को पानी दें।',
    },
  },
  {
    id: 'no_spray_rain',
    icon: 'rainy-outline',
    level: 'danger',
    title: { en: 'No spraying on Saturday', mr: 'शनिवारी फवारणी नको', hi: 'शनिवार को छिड़काव नहीं' },
    body: {
      en: 'Clouds and light rain are forecast for Saturday and can wash off the spray. Skip that day and spray once the leaves are dry.',
      mr: 'शनिवारी ढगाळ हवामान व हलक्या पावसाचा अंदाज आहे, त्यामुळे औषध धुऊन जाऊ शकते. त्या दिवशी फवारणी टाळा आणि पाने सुकल्यावरच फवारा.',
      hi: 'शनिवार को बादल और हल्की बारिश का अनुमान है, जिससे दवा धुल सकती है। उस दिन छिड़काव न करें और पत्तियाँ सूखने के बाद ही छिड़कें।',
    },
  },
];
