/**
 * Mango varieties – bundled demo content (works offline).
 * Values are indicative, based on standard ICAR-CISH / MPKV / Dr. BSKKV information.
 */
import type { LText, Variety, VarietyAttribute } from '@/types';

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const labels = {
  weight: { en: 'Fruit weight', mr: 'फळाचे वजन', hi: 'फल का वज़न' },
  sweetness: { en: 'Sweetness (TSS)', mr: 'गोडी (TSS)', hi: 'मिठास (TSS)' },
  shelfLife: { en: 'Shelf life', mr: 'टिकाऊपणा', hi: 'टिकाऊपन' },
  yield: { en: 'Yield per tree', mr: 'प्रति झाड उत्पादन', hi: 'प्रति पेड़ उपज' },
} satisfies Record<string, LText>;

const grams = (range: string): LText => ({
  en: `${range} g`,
  mr: `${range} ग्रॅम`,
  hi: `${range} ग्राम`,
});

const days = (range: string): LText => ({
  en: `${range} days`,
  mr: `${range} दिवस`,
  hi: `${range} दिन`,
});

const kg = (range: string): LText => ({
  en: `${range} kg`,
  mr: `${range} किलो`,
  hi: `${range} किलो`,
});

function attributes(weight: LText, sweetness: LText, shelfLife: LText, yieldPerTree: LText): VarietyAttribute[] {
  return [
    { icon: 'scale-outline', label: labels.weight, value: weight },
    { icon: 'sparkles-outline', label: labels.sweetness, value: sweetness },
    { icon: 'time-outline', label: labels.shelfLife, value: shelfLife },
    { icon: 'basket-outline', label: labels.yield, value: yieldPerTree },
  ];
}

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

export const varieties: Variety[] = [
  {
    id: 'kesar',
    name: { en: 'Kesar', mr: 'केसर', hi: 'केसर' },
    image: 'kesar',
    gallery: ['kesar', 'tree_fruits', 'bloom_tree', 'harvest'],
    region: {
      en: 'Junagadh, Marathwada & Nashik',
      mr: 'जुनागड, मराठवाडा व नाशिक',
      hi: 'जूनागढ़, मराठवाड़ा व नासिक',
    },
    rating: 4.8,
    reviews: 342,
    season: { en: 'May – June', mr: 'मे – जून', hi: 'मई – जून' },
    priceRange: '₹100–180/kg',
    recommendedForNashik: true,
    description: {
      en: 'Kesar is the most popular mango of Nashik and Marathwada, loved for its saffron-coloured pulp and strong aroma. It handles the dry heat and medium-black soils of the region better than Alphonso and bears more regularly. The fruit is sweet, fibreless and travels well, so it fetches good prices in local and export markets. It also does very well under high-density planting.',
      mr: 'केसर हा नाशिक आणि मराठवाड्यातील सर्वात लोकप्रिय आंबा आहे; त्याचा केशरी गर आणि सुगंध सर्वांना आवडतो. हापूसपेक्षा तो इथली कोरडी उष्णता आणि मध्यम काळी जमीन चांगली सहन करतो आणि नियमित फळ देतो. फळ गोड, धागे नसलेले आणि वाहतुकीत टिकणारे असल्याने स्थानिक बाजारात व निर्यातीत चांगला भाव मिळतो. सघन लागवडीसाठीही केसर उत्तम आहे.',
      hi: 'केसर नासिक और मराठवाड़ा का सबसे लोकप्रिय आम है; इसका केसरिया गूदा और खुशबू सबको पसंद आती है। हापुस (अल्फांसो) की तुलना में यह यहाँ की सूखी गर्मी और मध्यम काली मिट्टी को बेहतर सहता है और नियमित फल देता है। फल मीठा, बिना रेशे वाला और ढुलाई में टिकाऊ होता है, इसलिए स्थानीय बाज़ार और निर्यात दोनों में अच्छा भाव मिलता है। सघन बागवानी के लिए भी केसर बहुत अच्छा है।',
    },
    attributes: attributes(
      grams('250–350'),
      { en: 'Very sweet · 18–21 °Brix', mr: 'खूप गोड · 18–21 °Brix', hi: 'बहुत मीठा · 18–21 °Brix' },
      days('10–12'),
      kg('80–120'),
    ),
    idealConditions: [
      {
        en: 'Medium-black, well-drained soil with pH 6.5–7.5',
        mr: 'पाण्याचा चांगला निचरा होणारी मध्यम काळी जमीन, सामू (pH) 6.5–7.5',
        hi: 'अच्छे जल-निकास वाली मध्यम काली मिट्टी, pH 6.5–7.5',
      },
      {
        en: 'Dry, cool winter (December–January) for good flowering',
        mr: 'चांगल्या मोहोरासाठी कोरडा व थंड हिवाळा (डिसेंबर–जानेवारी)',
        hi: 'अच्छे बौर के लिए सूखी और ठंडी सर्दी (दिसंबर–जनवरी)',
      },
      {
        en: 'Spacing 10×10 m, or 5×5 m for high-density planting',
        mr: 'अंतर 10×10 मी., सघन लागवडीसाठी 5×5 मी.',
        hi: 'दूरी 10×10 मी., सघन बागवानी के लिए 5×5 मी.',
      },
    ],
  },
  {
    id: 'alphonso',
    name: { en: 'Alphonso', mr: 'हापूस', hi: 'अल्फांसो' },
    image: 'alphonso',
    gallery: ['alphonso', 'fruits_on_tree', 'flower', 'orchard'],
    region: {
      en: 'Konkan coast (Ratnagiri, Devgad)',
      mr: 'कोकण किनारपट्टी (रत्नागिरी, देवगड)',
      hi: 'कोंकण तट (रत्नागिरी, देवगढ़)',
    },
    rating: 4.9,
    reviews: 386,
    season: { en: 'March – May', mr: 'मार्च – मे', hi: 'मार्च – मई' },
    priceRange: '₹200–400/kg',
    recommendedForNashik: false,
    description: {
      en: "Alphonso, or Hapus, is India's most famous mango, prized for its rich taste, aroma and saffron-yellow pulp. It grows best in the humid coastal climate and laterite soils of Konkan. In hot, dry inland areas like Nashik it often bears irregularly and suffers from spongy tissue, a sour, spongy patch inside the pulp. Grow it in Nashik only on a small scale, with mulching and regular watering during fruit growth.",
      mr: 'हापूस हा भारतातील सर्वात प्रसिद्ध आंबा आहे; त्याची चव, सुगंध आणि केशरी-पिवळा गर यासाठी तो ओळखला जातो. कोकणातील दमट किनारी हवामान आणि जांभ्या जमिनीत तो सर्वोत्तम येतो. नाशिकसारख्या उष्ण व कोरड्या भागात त्याला अनियमित फळे येतात आणि गरात साका होण्याचे प्रमाण जास्त असते. नाशिकमध्ये हापूस लावायचा असल्यास थोड्या प्रमाणात लावा आणि फळवाढीच्या काळात आच्छादन व नियमित पाणी द्या.',
      hi: 'अल्फांसो या हापुस भारत का सबसे मशहूर आम है, जो अपने स्वाद, खुशबू और केसरिया-पीले गूदे के लिए जाना जाता है। यह कोंकण की नम तटीय जलवायु और लेटराइट मिट्टी में सबसे अच्छा होता है। नासिक जैसे गर्म और सूखे इलाकों में इसमें फल अनियमित आते हैं और गूदे के अंदर स्पंजी टिश्यू (खट्टा, स्पंज जैसा सफ़ेद भाग) की समस्या ज़्यादा होती है। नासिक में इसे थोड़े पैमाने पर ही लगाएँ और फल बढ़ते समय मल्चिंग व नियमित सिंचाई करें।',
    },
    attributes: attributes(
      grams('200–300'),
      { en: 'Very sweet, rich · 19–22 °Brix', mr: 'खूप गोड, भरपूर चव · 19–22 °Brix', hi: 'बहुत मीठा, भरपूर स्वाद · 19–22 °Brix' },
      days('7–10'),
      kg('40–80'),
    ),
    idealConditions: [
      {
        en: 'Warm, humid coastal climate with mild winters',
        mr: 'उबदार, दमट किनारी हवामान आणि सौम्य हिवाळा',
        hi: 'गर्म, नम तटीय जलवायु और हल्की सर्दी',
      },
      {
        en: 'Well-drained laterite or red soil',
        mr: 'पाण्याचा निचरा होणारी जांभी किंवा तांबडी जमीन',
        hi: 'अच्छे जल-निकास वाली लेटराइट या लाल मिट्टी',
      },
      {
        en: 'In Nashik: mulch and water regularly during fruit growth to reduce spongy tissue',
        mr: 'नाशिकमध्ये: साका कमी करण्यासाठी फळवाढीच्या काळात आच्छादन व नियमित पाणी द्या',
        hi: 'नासिक में: स्पंजी टिश्यू कम करने के लिए फल बढ़ते समय मल्चिंग और नियमित सिंचाई करें',
      },
    ],
  },
  {
    id: 'totapuri',
    name: { en: 'Totapuri', mr: 'तोतापुरी', hi: 'तोतापुरी' },
    image: 'totapuri',
    gallery: ['totapuri', 'tree_fruits', 'harvest', 'orchard'],
    region: {
      en: 'Karnataka, Andhra Pradesh & Tamil Nadu',
      mr: 'कर्नाटक, आंध्र प्रदेश व तमिळनाडू',
      hi: 'कर्नाटक, आंध्र प्रदेश व तमिलनाडु',
    },
    rating: 4.3,
    reviews: 96,
    season: { en: 'June – July', mr: 'जून – जुलै', hi: 'जून – जुलाई' },
    priceRange: '₹30–60/kg',
    recommendedForNashik: true,
    description: {
      en: 'Totapuri is easy to recognise by its long fruit with a parrot-beak tip. It is a hardy tree that tolerates drought and poorer soils and gives a heavy crop every year. The pulp is mildly sweet with a slight tang, so it is used more for pulp, juice and pickles than as a table fruit. In Nashik it is a safe choice for farmers who can sell to processing units.',
      mr: 'तोतापुरी आंबा त्याच्या लांबट फळावरून आणि पोपटाच्या चोचीसारख्या टोकावरून सहज ओळखता येतो. हे झाड काटक असून दुष्काळ व हलकी जमीन सहन करते आणि दरवर्षी भरपूर फळ देते. गर मध्यम गोड व किंचित आंबट असल्याने तो खाण्यापेक्षा पल्प, ज्यूस आणि लोणच्यासाठी जास्त वापरला जातो. प्रक्रिया उद्योगाला माल विकू शकणाऱ्या नाशिकच्या शेतकऱ्यांसाठी हा सुरक्षित पर्याय आहे.',
      hi: 'तोतापुरी आम अपने लंबे फल और तोते की चोंच जैसी नोक से आसानी से पहचाना जाता है। यह पेड़ मज़बूत होता है, सूखा और कमज़ोर मिट्टी सह लेता है और हर साल भरपूर फल देता है। गूदा हल्का मीठा और थोड़ा खट्टा होता है, इसलिए इसे खाने से ज़्यादा पल्प, जूस और अचार के लिए इस्तेमाल किया जाता है। प्रोसेसिंग यूनिट को माल बेच सकने वाले नासिक के किसानों के लिए यह सुरक्षित विकल्प है।',
    },
    attributes: attributes(
      grams('300–450'),
      { en: 'Mildly sweet, tangy · 14–17 °Brix', mr: 'मध्यम गोड, किंचित आंबट · 14–17 °Brix', hi: 'हल्का मीठा, थोड़ा खट्टा · 14–17 °Brix' },
      days('12–15'),
      kg('120–200'),
    ),
    idealConditions: [
      {
        en: 'Tolerates hot, dry weather and low rainfall',
        mr: 'उष्ण, कोरडे हवामान व कमी पाऊस सहन करतो',
        hi: 'गर्म, सूखा मौसम और कम बारिश सह लेता है',
      },
      {
        en: 'Grows well on light to medium soils with good drainage',
        mr: 'पाण्याचा निचरा होणाऱ्या हलक्या ते मध्यम जमिनीत चांगला येतो',
        hi: 'अच्छे जल-निकास वाली हल्की से मध्यम मिट्टी में अच्छा होता है',
      },
      {
        en: 'Most profitable where a pulp or juice factory buys the crop',
        mr: 'जवळ पल्प किंवा ज्यूस कारखाना असल्यास सर्वात फायदेशीर',
        hi: 'पास में पल्प या जूस फ़ैक्ट्री हो तो सबसे फ़ायदेमंद',
      },
    ],
  },
  {
    id: 'langra',
    name: { en: 'Langra', mr: 'लंगडा', hi: 'लंगड़ा' },
    image: 'langra',
    gallery: ['langra', 'fruits_on_tree', 'bloom_tree', 'harvest'],
    region: {
      en: 'Varanasi (Uttar Pradesh) & Bihar',
      mr: 'वाराणसी (उत्तर प्रदेश) व बिहार',
      hi: 'वाराणसी (उत्तर प्रदेश) व बिहार',
    },
    rating: 4.5,
    reviews: 154,
    season: { en: 'July', mr: 'जुलै', hi: 'जुलाई' },
    priceRange: '₹50–100/kg',
    recommendedForNashik: false,
    description: {
      en: 'Langra is a famous North Indian mango from Varanasi, known for its skin that stays green even when ripe and its juicy, sweet pulp with a pleasant tang. It grows best in the subtropical plains with a clear cold winter and tends to bear in alternate years. The fruit keeps for only a few days, so it must be sold quickly after harvest. It is not recommended for commercial orchards in Nashik.',
      mr: 'लंगडा हा वाराणसीचा प्रसिद्ध उत्तर भारतीय आंबा आहे; पिकल्यावरही त्याची साल हिरवीच राहते आणि गर रसाळ, गोड व किंचित आंबट चवीचा असतो. चांगली थंडी पडणाऱ्या उत्तरेकडील मैदानी भागात तो चांगला येतो आणि त्याला एक वर्षाआड फळ येण्याची सवय असते. फळ जास्त दिवस टिकत नाही, त्यामुळे काढणीनंतर लवकर विकावे लागते. नाशिकमध्ये व्यापारी लागवडीसाठी याची शिफारस नाही.',
      hi: 'लंगड़ा वाराणसी का मशहूर उत्तर भारतीय आम है; पकने पर भी इसका छिलका हरा रहता है और गूदा रसीला, मीठा व हल्का खट्टा होता है। यह अच्छी ठंड वाले उत्तर के मैदानी इलाकों में अच्छा होता है और इसमें एक साल छोड़कर फल आने की आदत है। फल ज़्यादा दिन नहीं टिकता, इसलिए तुड़ाई के बाद जल्दी बेचना पड़ता है। नासिक में व्यावसायिक बाग के लिए इसकी सिफ़ारिश नहीं है।',
    },
    attributes: attributes(
      grams('250–350'),
      { en: 'Sweet, slightly tangy · 17–20 °Brix', mr: 'गोड, किंचित आंबट · 17–20 °Brix', hi: 'मीठा, हल्का खट्टा · 17–20 °Brix' },
      days('4–6'),
      kg('60–100'),
    ),
    idealConditions: [
      {
        en: 'North Indian climate with a clear, cold winter',
        mr: 'चांगली थंडी पडणारे उत्तर भारतासारखे हवामान',
        hi: 'अच्छी ठंड पड़ने वाली उत्तर भारत जैसी जलवायु',
      },
      {
        en: 'Deep, fertile alluvial loam soil',
        mr: 'खोल, सुपीक गाळाची पोयट्याची जमीन',
        hi: 'गहरी, उपजाऊ जलोढ़ दोमट मिट्टी',
      },
      {
        en: 'Quick sale after harvest because of short shelf life',
        mr: 'फळ कमी टिकत असल्याने काढणीनंतर लगेच विक्री',
        hi: 'फल कम टिकता है, इसलिए तुड़ाई के बाद तुरंत बिक्री',
      },
    ],
  },
  {
    id: 'dasheri',
    name: { en: 'Dasheri', mr: 'दशेरी', hi: 'दशहरी' },
    image: 'dasheri',
    gallery: ['dasheri', 'tree_fruits', 'flower', 'orchard'],
    region: {
      en: 'Malihabad, Lucknow (Uttar Pradesh)',
      mr: 'मलिहाबाद, लखनऊ (उत्तर प्रदेश)',
      hi: 'मलीहाबाद, लखनऊ (उत्तर प्रदेश)',
    },
    rating: 4.6,
    reviews: 218,
    season: { en: 'June – July', mr: 'जून – जुलै', hi: 'जून – जुलाई' },
    priceRange: '₹60–120/kg',
    recommendedForNashik: false,
    description: {
      en: 'Dasheri is a popular North Indian mango from Malihabad near Lucknow, with small to medium, long fruit and very sweet, fibreless pulp. Its thin stone gives a high share of pulp, and it is one parent of the hybrid Amrapali. It needs a cold winter to flower well and tends to bear in alternate years. In Nashik the tree grows but yields are irregular, so it suits home gardens rather than commercial orchards.',
      mr: 'दशेरी हा लखनऊजवळील मलिहाबादचा लोकप्रिय उत्तर भारतीय आंबा आहे; फळ लहान ते मध्यम, लांबट आणि गर खूप गोड व धागे नसलेला असतो. कोय पातळ असल्याने गर जास्त मिळतो आणि आम्रपाली या संकरित जातीचा तो एक पालक आहे. चांगल्या मोहोरासाठी त्याला कडक थंडी लागते आणि एक वर्षाआड फळ येण्याची सवय असते. नाशिकमध्ये झाड वाढते पण उत्पादन अनियमित मिळते, त्यामुळे व्यापारी बागेपेक्षा घरगुती बागेसाठी योग्य आहे.',
      hi: 'दशहरी लखनऊ के पास मलीहाबाद का लोकप्रिय उत्तर भारतीय आम है; फल छोटे से मध्यम, लंबे और गूदा बहुत मीठा व बिना रेशे का होता है। गुठली पतली होने से गूदा ज़्यादा मिलता है और यह आम्रपाली संकर किस्म का एक जनक है। अच्छे बौर के लिए इसे कड़ाके की ठंड चाहिए और इसमें एक साल छोड़कर फल आने की आदत है। नासिक में पेड़ तो बढ़ता है पर उपज अनियमित रहती है, इसलिए यह व्यावसायिक बाग के बजाय घरेलू बगीचे के लिए ठीक है।',
    },
    attributes: attributes(
      grams('150–250'),
      { en: 'Very sweet · 19–22 °Brix', mr: 'खूप गोड · 19–22 °Brix', hi: 'बहुत मीठा · 19–22 °Brix' },
      days('6–8'),
      kg('80–120'),
    ),
    idealConditions: [
      {
        en: 'Cold winter (below 15 °C) to bring good flowering',
        mr: 'चांगल्या मोहोरासाठी कडक थंडी (15 °C पेक्षा कमी)',
        hi: 'अच्छे बौर के लिए कड़ाके की ठंड (15 °C से कम)',
      },
      {
        en: 'Deep, well-drained loam soil',
        mr: 'खोल, पाण्याचा निचरा होणारी पोयट्याची जमीन',
        hi: 'गहरी, अच्छे जल-निकास वाली दोमट मिट्टी',
      },
      {
        en: 'In Nashik, suited to home gardens rather than commercial orchards',
        mr: 'नाशिकमध्ये व्यापारी बागेऐवजी घरगुती बागेसाठी योग्य',
        hi: 'नासिक में व्यावसायिक बाग के बजाय घरेलू बगीचे के लिए ठीक',
      },
    ],
  },
];

export function getVariety(id: string): Variety | undefined {
  return varieties.find((v) => v.id === id);
}
