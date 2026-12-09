/**
 * Mango growing guide – bundled demo content (works offline).
 * Based on standard ICAR-CISH, MPKV Rahuri and Dr. BSKKV Dapoli recommendations,
 * adapted to Nashik conditions. Always follow the product label.
 */
import type { GuideArticle } from '@/types';

export const guideArticles: GuideArticle[] = [
  /* ---------------------------------------------------------------- */
  {
    id: 'soil_climate',
    icon: 'earth-outline',
    color: '#8B5E3C',
    image: 'orchard',
    title: { en: 'Soil & Climate', mr: 'जमीन व हवामान', hi: 'मिट्टी और जलवायु' },
    summary: {
      en: "Choose the right soil and understand Nashik's weather to build a healthy, long-lived mango orchard.",
      mr: 'निरोगी आणि दीर्घायुषी आंबा बागेसाठी योग्य जमीन निवडा आणि नाशिकचे हवामान समजून घ्या.',
      hi: 'स्वस्थ और लंबे समय तक चलने वाले आम के बाग के लिए सही मिट्टी चुनें और नासिक का मौसम समझें।',
    },
    readMinutes: 4,
    sections: [
      {
        heading: { en: 'Choosing the right soil', mr: 'योग्य जमिनीची निवड', hi: 'सही मिट्टी का चुनाव' },
        points: [
          {
            en: 'Mango grows best in deep (at least 1.5 m), well-drained medium-black or loamy soil with pH 5.5–7.5.',
            mr: 'किमान 1.5 मी. खोल, पाण्याचा चांगला निचरा होणारी मध्यम काळी किंवा पोयट्याची जमीन, सामू (pH) 5.5–7.5 असल्यास आंबा चांगला येतो.',
            hi: 'कम से कम 1.5 मी. गहरी, अच्छे जल-निकास वाली मध्यम काली या दोमट मिट्टी, जिसका pH 5.5–7.5 हो, आम के लिए सबसे अच्छी है।',
          },
          {
            en: 'Avoid heavy black soils that stay waterlogged after rain; in shallow murum soils, dig large pits and fill them with good soil and compost.',
            mr: 'पावसानंतर पाणी साचून राहणारी भारी काळी जमीन टाळा; उथळ मुरमाड जमिनीत मोठे खड्डे घेऊन ते चांगली माती व शेणखताने भरा.',
            hi: 'बारिश के बाद पानी भरा रहने वाली भारी काली मिट्टी से बचें; उथली मुरुम वाली ज़मीन में बड़े गड्ढे खोदकर उन्हें अच्छी मिट्टी और गोबर खाद से भरें।',
          },
          {
            en: 'Test your soil at the KVK or taluka soil lab before planting; soils with high lime or salt content are not suitable.',
            mr: 'लागवडीपूर्वी कृषी विज्ञान केंद्र किंवा तालुका माती परीक्षण प्रयोगशाळेत माती तपासा; जास्त चुनखडी किंवा क्षार असलेली जमीन योग्य नाही.',
            hi: 'रोपण से पहले कृषि विज्ञान केंद्र या तालुका मिट्टी जाँच प्रयोगशाला में मिट्टी की जाँच कराएँ; ज़्यादा चूने या लवण वाली मिट्टी ठीक नहीं है।',
          },
        ],
      },
      {
        heading: { en: 'Nashik climate', mr: 'नाशिकचे हवामान', hi: 'नासिक की जलवायु' },
        points: [
          {
            en: "Nashik's semi-arid climate, with a dry winter and 500–1,000 mm of monsoon rain, suits mango well.",
            mr: 'कोरडा हिवाळा आणि 500–1,000 मिमी पाऊस असलेले नाशिकचे निमशुष्क हवामान आंब्यासाठी चांगले आहे.',
            hi: 'सूखी सर्दी और 500–1,000 मिमी बारिश वाली नासिक की अर्ध-शुष्क जलवायु आम के लिए अच्छी है।',
          },
          {
            en: 'A cool, dry spell in December–January, with nights at 10–15 °C, brings good flowering.',
            mr: 'डिसेंबर–जानेवारीतील थंड व कोरडे हवामान (रात्रीचे तापमान 10–15 °C) चांगला मोहोर येण्यास मदत करते.',
            hi: 'दिसंबर–जनवरी का ठंडा और सूखा मौसम (रात का तापमान 10–15 °C) अच्छा बौर आने में मदद करता है।',
          },
          {
            en: 'Cloudy weather, fog or unseasonal rain during flowering increases powdery mildew and hoppers, so watch the orchard closely.',
            mr: 'मोहोराच्या काळात ढगाळ हवा, धुके किंवा अवकाळी पाऊस आल्यास भुरी व तुडतुड्यांचा प्रादुर्भाव वाढतो, त्यामुळे बागेवर बारीक लक्ष ठेवा.',
            hi: 'बौर के समय बादल, कोहरा या बेमौसम बारिश से खर्रा (पाउडरी मिल्ड्यू) और भुनगा (हॉपर) बढ़ते हैं, इसलिए बाग पर कड़ी नज़र रखें।',
          },
        ],
      },
      {
        heading: { en: 'Protecting the orchard', mr: 'बागेचे संरक्षण', hi: 'बाग की सुरक्षा' },
        points: [
          {
            en: 'Plant a windbreak of tall trees like casuarina, silver oak or bamboo on the west side to block hot summer winds.',
            mr: 'उन्हाळ्यातील उष्ण वाऱ्यांपासून बचावासाठी बागेच्या पश्चिम बाजूला सुरू, सिल्व्हर ओक किंवा बांबूसारखी उंच झाडे लावा.',
            hi: 'गर्मी की लू से बचाने के लिए बाग की पश्चिम दिशा में सरू (कैज़ुरिना), सिल्वर ओक या बाँस जैसे ऊँचे पेड़ लगाएँ।',
          },
          {
            en: 'Paint young trunks with lime or Bordeaux paste before summer to prevent sun-scald.',
            mr: 'उन्हाळ्यापूर्वी लहान झाडांच्या खोडांना चुना किंवा Bordeaux paste लावा, म्हणजे उन्हाने खोड करपणार नाही.',
            hi: 'गर्मी से पहले छोटे पेड़ों के तने पर चूना या Bordeaux paste लगाएँ, ताकि धूप से तना न झुलसे।',
          },
          {
            en: 'During May heatwaves above 42 °C, give light irrigation in the evening and mulch the basin to reduce fruit drop.',
            mr: 'मे महिन्यात तापमान 42 °C च्या वर गेल्यास संध्याकाळी हलके पाणी द्या आणि आळ्यात आच्छादन करा, म्हणजे फळगळ कमी होते.',
            hi: 'मई में तापमान 42 °C से ऊपर जाने पर शाम को हल्की सिंचाई करें और थाले में मल्चिंग करें, इससे फल झड़ना कम होता है।',
          },
        ],
      },
    ],
  },
  /* ---------------------------------------------------------------- */
  {
    id: 'planting',
    icon: 'leaf-outline',
    color: '#4E8B3A',
    image: 'seedling',
    title: { en: 'Planting & Spacing', mr: 'लागवड व अंतर', hi: 'रोपण और दूरी' },
    summary: {
      en: 'Pick healthy grafts, prepare pits properly and choose the right spacing for a strong start.',
      mr: 'चांगल्या सुरुवातीसाठी निरोगी कलमे निवडा, खड्डे नीट तयार करा आणि योग्य अंतर ठेवा.',
      hi: 'अच्छी शुरुआत के लिए स्वस्थ कलमें चुनें, गड्ढे सही तरीके से तैयार करें और सही दूरी रखें।',
    },
    readMinutes: 5,
    sections: [
      {
        heading: { en: 'Choosing grafts', mr: 'कलमांची निवड', hi: 'कलम का चुनाव' },
        points: [
          {
            en: 'Buy 1–2 year old softwood or stone grafts from a government or registered nursery, such as the Rahuri or Dapoli agricultural university nurseries.',
            mr: 'शासकीय किंवा नोंदणीकृत रोपवाटिकेतून (उदा. राहुरी किंवा दापोली कृषी विद्यापीठाची रोपवाटिका) 1–2 वर्षांची मृदुकाष्ठ किंवा कोय कलमे घ्या.',
            hi: 'सरकारी या पंजीकृत नर्सरी (जैसे राहुरी या दापोली कृषि विश्वविद्यालय की नर्सरी) से 1–2 साल पुरानी सॉफ़्टवुड या स्टोन कलमें लें।',
          },
          {
            en: 'Choose grafts with a straight, healthy stem, a well-healed graft joint and no sign of pests or disease.',
            mr: 'खोड सरळ व निरोगी, कलमाचा जोड नीट भरलेला आणि रोग-किडीचा प्रादुर्भाव नसलेली कलमे निवडा.',
            hi: 'सीधे और स्वस्थ तने वाली, अच्छी तरह जुड़े कलम-जोड़ वाली और रोग-कीट रहित कलमें चुनें।',
          },
          {
            en: 'About a month after planting, remove the grafting tape and keep rubbing off shoots that grow below the graft joint.',
            mr: 'लागवडीनंतर सुमारे महिनाभराने कलमाच्या जोडावरील प्लास्टिक पट्टी काढा आणि जोडाखालून येणारी फूट वेळोवेळी काढून टाका.',
            hi: 'रोपण के लगभग एक महीने बाद कलम-जोड़ की प्लास्टिक पट्टी हटा दें और जोड़ के नीचे से निकलने वाले कल्ले समय-समय पर तोड़ते रहें।',
          },
        ],
      },
      {
        heading: { en: 'Preparing pits', mr: 'खड्डे तयार करणे', hi: 'गड्ढे तैयार करना' },
        points: [
          {
            en: 'Dig 1×1×1 m pits in April–May and leave them open in the sun for 2–3 weeks to kill soil pests.',
            mr: 'एप्रिल–मे महिन्यात 1×1×1 मी. आकाराचे खड्डे खणा आणि जमिनीतील किडी नष्ट होण्यासाठी 2–3 आठवडे उन्हात उघडे ठेवा.',
            hi: 'अप्रैल–मई में 1×1×1 मी. के गड्ढे खोदें और मिट्टी के कीट नष्ट करने के लिए 2–3 हफ़्ते धूप में खुले छोड़ दें।',
          },
          {
            en: 'Fill each pit with topsoil mixed with 20–25 kg well-rotted FYM, 2 kg Single Super Phosphate and 1 kg neem cake against termites.',
            mr: 'प्रत्येक खड्डा वरच्या मातीत 20–25 किलो चांगले कुजलेले शेणखत, 2 किलो Single Super Phosphate आणि वाळवीपासून बचावासाठी 1 किलो निंबोळी पेंड मिसळून भरा.',
            hi: 'हर गड्ढे को ऊपरी मिट्टी में 20–25 किलो अच्छी सड़ी गोबर खाद, 2 किलो Single Super Phosphate और दीमक से बचाव के लिए 1 किलो नीम खली मिलाकर भरें।',
          },
          {
            en: 'Plant at the start of the monsoon (July–August), keeping the graft joint 10–15 cm above the soil, and tie the plant to a stake.',
            mr: 'पावसाळ्याच्या सुरुवातीला (जुलै–ऑगस्ट) लागवड करा; कलमाचा जोड जमिनीपासून 10–15 सेंमी वर ठेवा आणि काठीचा आधार द्या.',
            hi: 'बरसात की शुरुआत (जुलाई–अगस्त) में रोपण करें; कलम-जोड़ ज़मीन से 10–15 सेमी ऊपर रखें और पौधे को लकड़ी का सहारा दें।',
          },
        ],
      },
      {
        heading: { en: 'Spacing options', mr: 'लागवडीचे अंतर', hi: 'रोपण की दूरी' },
        points: [
          {
            en: 'Traditional spacing of 10×10 m holds 40 trees per acre and suits large, long-lived trees.',
            mr: 'पारंपरिक 10×10 मी. अंतरावर एकरी 40 झाडे बसतात; मोठ्या आणि दीर्घायुषी झाडांसाठी हे अंतर योग्य आहे.',
            hi: 'पारंपरिक 10×10 मी. दूरी पर प्रति एकड़ 40 पेड़ लगते हैं; यह बड़े और लंबे समय तक चलने वाले पेड़ों के लिए ठीक है।',
          },
          {
            en: 'High-density planting at 5×5 m holds about 160 trees per acre and, with regular pruning, gives earlier and higher yields.',
            mr: 'सघन लागवडीत 5×5 मी. अंतरावर एकरी सुमारे 160 झाडे बसतात; नियमित छाटणी केल्यास लवकर आणि जास्त उत्पादन मिळते.',
            hi: 'सघन बागवानी में 5×5 मी. दूरी पर प्रति एकड़ लगभग 160 पेड़ लगते हैं; नियमित छँटाई से जल्दी और ज़्यादा उपज मिलती है।',
          },
          {
            en: 'Kesar suits high-density planting in Nashik when drip irrigation and pruning are planned from the start.',
            mr: 'सुरुवातीपासून ठिबक सिंचन आणि छाटणीचे नियोजन केल्यास नाशिकमध्ये केसर सघन लागवडीसाठी उत्तम आहे.',
            hi: 'शुरुआत से ड्रिप सिंचाई और छँटाई की योजना हो तो नासिक में केसर सघन बागवानी के लिए बहुत अच्छा है।',
          },
        ],
      },
    ],
  },
  /* ---------------------------------------------------------------- */
  {
    id: 'irrigation',
    icon: 'water-outline',
    color: '#2F7EA8',
    image: 'nashik_farm',
    title: { en: 'Irrigation', mr: 'पाणी व्यवस्थापन', hi: 'सिंचाई प्रबंधन' },
    summary: {
      en: 'Give the right amount of water at each stage, and stop it at the right time for good flowering.',
      mr: 'प्रत्येक अवस्थेत योग्य प्रमाणात पाणी द्या आणि चांगल्या मोहोरासाठी योग्य वेळी पाणी बंद करा.',
      hi: 'हर अवस्था में सही मात्रा में पानी दें और अच्छे बौर के लिए सही समय पर पानी बंद करें।',
    },
    readMinutes: 4,
    sections: [
      {
        heading: { en: 'Young trees', mr: 'लहान झाडांना पाणी', hi: 'छोटे पेड़ों की सिंचाई' },
        points: [
          {
            en: 'If there is no rain, water new grafts every 3–4 days in summer and every 8–10 days in winter.',
            mr: 'पाऊस नसल्यास नव्या कलमांना उन्हाळ्यात दर 3–4 दिवसांनी आणि हिवाळ्यात दर 8–10 दिवसांनी पाणी द्या.',
            hi: 'बारिश न हो तो नई कलमों को गर्मी में हर 3–4 दिन और सर्दी में हर 8–10 दिन पर पानी दें।',
          },
          {
            en: 'Make a ring basin around the plant and keep water from touching the stem to prevent collar rot.',
            mr: 'झाडाभोवती गोल आळे करा आणि खोडाला पाणी लागणार नाही याची काळजी घ्या, म्हणजे खोड कुजणार नाही.',
            hi: 'पौधे के चारों ओर गोल थाला बनाएँ और ध्यान रखें कि पानी तने को न छुए, ताकि तना न सड़े।',
          },
          {
            en: 'Cover the basin with dry grass, leaves or sugarcane trash to save moisture in summer.',
            mr: 'उन्हाळ्यात ओलावा टिकवण्यासाठी आळ्यात वाळलेले गवत, पालापाचोळा किंवा उसाचे पाचट टाका.',
            hi: 'गर्मी में नमी बचाने के लिए थाले में सूखी घास, पत्ते या गन्ने की पत्तियाँ बिछाएँ।',
          },
        ],
      },
      {
        heading: { en: 'Water stress for flowering', mr: 'मोहोरासाठी पाण्याचा ताण', hi: 'बौर के लिए पानी रोकना' },
        points: [
          {
            en: 'Stop watering bearing trees from October–November until flower buds appear; this dry spell helps the tree flower.',
            mr: 'फळ देणाऱ्या झाडांचे पाणी ऑक्टोबर–नोव्हेंबरपासून मोहोर दिसेपर्यंत बंद ठेवा; या ताणामुळे चांगला मोहोर येतो.',
            hi: 'फल देने वाले पेड़ों की सिंचाई अक्टूबर–नवंबर से बौर दिखने तक बंद रखें; इस सूखे से पेड़ पर अच्छा बौर आता है।',
          },
          {
            en: 'Watering in this period brings new leaves instead of flowers, so avoid it even if leaves droop slightly.',
            mr: 'या काळात पाणी दिल्यास मोहोराऐवजी नवी पालवी येते, त्यामुळे पाने थोडी सुकल्यासारखी दिसली तरी पाणी देऊ नका.',
            hi: 'इस समय पानी देने से बौर की जगह नई पत्तियाँ आती हैं, इसलिए पत्ते थोड़े मुरझाएँ तब भी पानी न दें।',
          },
          {
            en: 'Do not stress trees younger than 3 years; keep giving them light irrigation.',
            mr: '3 वर्षांखालील लहान झाडांना ताण देऊ नका; त्यांना हलके पाणी देत राहा.',
            hi: '3 साल से छोटे पेड़ों का पानी न रोकें; उन्हें हल्की सिंचाई देते रहें।',
          },
        ],
      },
      {
        heading: { en: 'After fruit set', mr: 'फळधारणेनंतरचे पाणी', hi: 'फल लगने के बाद सिंचाई' },
        points: [
          {
            en: 'Start irrigation once fruits reach pea size and water every 10–12 days until harvest.',
            mr: 'फळे वाटाण्याएवढी झाल्यावर पाणी सुरू करा आणि काढणीपर्यंत दर 10–12 दिवसांनी पाणी द्या.',
            hi: 'फल मटर के दाने जितने होने पर सिंचाई शुरू करें और तुड़ाई तक हर 10–12 दिन पर पानी दें।',
          },
          {
            en: 'On drip, a full-grown tree needs about 60–100 litres of water a day in April–May.',
            mr: 'ठिबक सिंचनाने पूर्ण वाढलेल्या झाडाला एप्रिल–मे महिन्यात दररोज सुमारे 60–100 लिटर पाणी लागते.',
            hi: 'ड्रिप सिंचाई में पूरे बड़े पेड़ को अप्रैल–मई में रोज़ लगभग 60–100 लीटर पानी चाहिए।',
          },
          {
            en: 'Stop irrigation 10–15 days before harvest to improve sweetness and keeping quality.',
            mr: 'फळांची गोडी व टिकाऊपणा वाढवण्यासाठी काढणीपूर्वी 10–15 दिवस पाणी बंद करा.',
            hi: 'फलों की मिठास और टिकाऊपन बढ़ाने के लिए तुड़ाई से 10–15 दिन पहले सिंचाई बंद करें।',
          },
        ],
      },
    ],
  },
  /* ---------------------------------------------------------------- */
  {
    id: 'nutrition',
    icon: 'flask-outline',
    color: '#A0782A',
    image: 'fertilizer',
    title: { en: 'Fertilizer & Nutrition', mr: 'खत व्यवस्थापन', hi: 'खाद एवं पोषण' },
    summary: {
      en: 'Feed trees according to their age with manure, NPK and micronutrients at the right time.',
      mr: 'झाडांच्या वयानुसार शेणखत, NPK आणि सूक्ष्म अन्नद्रव्ये योग्य वेळी द्या.',
      hi: 'पेड़ों की उम्र के अनुसार गोबर खाद, NPK और सूक्ष्म पोषक तत्व सही समय पर दें।',
    },
    readMinutes: 5,
    sections: [
      {
        heading: { en: 'Dose by tree age', mr: 'वयानुसार खतमात्रा', hi: 'उम्र के अनुसार खाद' },
        points: [
          {
            en: 'In the first year, give each tree 10 kg FYM with 100 g N, 50 g P and 100 g K, and increase the dose every year.',
            mr: 'पहिल्या वर्षी प्रत्येक झाडाला 10 किलो शेणखत, 100 ग्रॅम नत्र, 50 ग्रॅम स्फुरद आणि 100 ग्रॅम पालाश द्या आणि दरवर्षी ही मात्रा वाढवा.',
            hi: 'पहले साल हर पेड़ को 10 किलो गोबर खाद, 100 ग्राम नाइट्रोजन, 50 ग्राम फॉस्फोरस और 100 ग्राम पोटाश दें और हर साल मात्रा बढ़ाएँ।',
          },
          {
            en: 'From the 10th year, give 50 kg FYM plus about 2.2 kg Urea, 3 kg Single Super Phosphate and 1.7 kg Muriate of Potash per tree each year.',
            mr: '10 व्या वर्षापासून प्रत्येक झाडाला दरवर्षी 50 किलो शेणखत आणि सुमारे 2.2 किलो Urea, 3 किलो Single Super Phosphate व 1.7 किलो Muriate of Potash द्या.',
            hi: '10वें साल से हर पेड़ को हर साल 50 किलो गोबर खाद और लगभग 2.2 किलो Urea, 3 किलो Single Super Phosphate व 1.7 किलो Muriate of Potash दें।',
          },
          {
            en: 'Give all the FYM and P with half the N and K in June–July, and the rest in September, in a ring trench under the canopy edge.',
            mr: 'संपूर्ण शेणखत व स्फुरद आणि अर्धे नत्र व पालाश जून–जुलैमध्ये आणि उरलेले सप्टेंबरमध्ये, झाडाच्या घेराखाली गोल चर काढून द्या.',
            hi: 'पूरी गोबर खाद व फॉस्फोरस और आधा नाइट्रोजन व पोटाश जून–जुलाई में तथा बाकी सितंबर में, पेड़ के फैलाव के नीचे गोल नाली बनाकर दें।',
          },
        ],
      },
      {
        heading: { en: 'Organic manures', mr: 'सेंद्रिय खते', hi: 'जैविक खाद' },
        points: [
          {
            en: 'Well-rotted FYM or compost improves the structure of black soil and helps roots breathe.',
            mr: 'चांगले कुजलेले शेणखत किंवा कंपोस्ट काळ्या जमिनीचा पोत सुधारते आणि मुळांना हवा मिळते.',
            hi: 'अच्छी सड़ी गोबर खाद या कम्पोस्ट काली मिट्टी की बनावट सुधारती है और जड़ों को हवा मिलती है।',
          },
          {
            en: 'Add 2–5 kg neem cake per mature tree to supply nutrients and reduce termite and nematode problems.',
            mr: 'मोठ्या झाडाला 2–5 किलो निंबोळी पेंड द्या; त्यामुळे अन्नद्रव्ये मिळतात आणि वाळवी व सूत्रकृमींचा त्रास कमी होतो.',
            hi: 'बड़े पेड़ को 2–5 किलो नीम खली दें; इससे पोषण मिलता है और दीमक व सूत्रकृमि की समस्या कम होती है।',
          },
          {
            en: 'Sow a green manure crop like sunhemp or dhaincha between rows in the monsoon and turn it into the soil after about 45 days.',
            mr: 'पावसाळ्यात दोन ओळींमध्ये ताग किंवा धैंचा पेरा आणि सुमारे 45 दिवसांनी जमिनीत गाडून टाका.',
            hi: 'बरसात में कतारों के बीच सनई या ढैंचा बोएँ और लगभग 45 दिन बाद मिट्टी में दबा दें।',
          },
        ],
      },
      {
        heading: { en: 'Micronutrient sprays', mr: 'सूक्ष्म अन्नद्रव्यांची फवारणी', hi: 'सूक्ष्म पोषक तत्वों का छिड़काव' },
        points: [
          {
            en: 'If leaves turn yellow between the veins or come out small and narrow, spray Zinc Sulphate 0.5% (5 g per litre).',
            mr: 'पानांच्या शिरांमधील भाग पिवळा पडत असल्यास किंवा पाने लहान व अरुंद येत असल्यास Zinc Sulphate 0.5% (5 ग्रॅम प्रति लिटर) फवारा.',
            hi: 'पत्तियों की नसों के बीच पीलापन हो या पत्तियाँ छोटी और पतली आएँ तो Zinc Sulphate 0.5% (5 ग्राम प्रति लीटर) का छिड़काव करें।',
          },
          {
            en: 'Spray Borax 0.2% (2 g per litre) before flowering and at pea-size fruit stage to improve fruit set and reduce cracking.',
            mr: 'फळधारणा वाढवण्यासाठी आणि फळे तडकू नयेत म्हणून मोहोरापूर्वी व फळे वाटाण्याएवढी असताना Borax 0.2% (2 ग्रॅम प्रति लिटर) फवारा.',
            hi: 'फल लगना बढ़ाने और फल फटने से रोकने के लिए बौर से पहले और मटर जितने फल होने पर Borax 0.2% (2 ग्राम प्रति लीटर) का छिड़काव करें।',
          },
          {
            en: 'A spray of 13:0:45 (Potassium Nitrate) at 10 g per litre at marble stage improves fruit size and colour.',
            mr: 'फळे गोटीएवढी असताना 13:0:45 (Potassium Nitrate) 10 ग्रॅम प्रति लिटर फवारल्यास फळांचा आकार व रंग सुधारतो.',
            hi: 'फल कंचे जितने होने पर 13:0:45 (Potassium Nitrate) 10 ग्राम प्रति लीटर छिड़कने से फलों का आकार और रंग सुधरता है।',
          },
        ],
      },
    ],
  },
  /* ---------------------------------------------------------------- */
  {
    id: 'pruning',
    icon: 'cut-outline',
    color: '#7B4B6A',
    image: 'tree_fruits',
    title: { en: 'Pruning & Canopy', mr: 'छाटणी व झाडाचा आकार', hi: 'छँटाई और छत्र प्रबंधन' },
    summary: {
      en: 'Shape young trees early and prune after harvest to let in light and keep trees productive.',
      mr: 'लहान झाडांना सुरुवातीपासून योग्य आकार द्या आणि काढणीनंतर छाटणी करून झाडात प्रकाश येऊ द्या.',
      hi: 'छोटे पेड़ों को शुरू से सही आकार दें और तुड़ाई के बाद छँटाई करके पेड़ में रोशनी आने दें।',
    },
    readMinutes: 4,
    sections: [
      {
        heading: { en: 'Training young trees', mr: 'लहान झाडांना वळण', hi: 'छोटे पेड़ों को आकार देना' },
        points: [
          {
            en: 'Keep the main stem clear up to 60–75 cm from the ground and remove all lower shoots.',
            mr: 'मुख्य खोड जमिनीपासून 60–75 सेंमी उंचीपर्यंत मोकळे ठेवा आणि खालच्या सर्व फुटी काढा.',
            hi: 'मुख्य तने को ज़मीन से 60–75 सेमी ऊँचाई तक साफ़ रखें और नीचे के सभी कल्ले हटा दें।',
          },
          {
            en: 'Above this height, keep 3–4 well-spaced branches growing in different directions to build a strong frame.',
            mr: 'त्यावर वेगवेगळ्या दिशांना वाढणाऱ्या 3–4 मजबूत फांद्या ठेवा, म्हणजे झाडाचा सांगाडा मजबूत होतो.',
            hi: 'उसके ऊपर अलग-अलग दिशाओं में बढ़ने वाली 3–4 मज़बूत शाखाएँ रखें, ताकि पेड़ का ढाँचा मज़बूत बने।',
          },
          {
            en: 'Remove flower panicles for the first 3 years so the young tree puts its energy into growth.',
            mr: 'पहिली 3 वर्षे येणारा मोहोर काढून टाका, म्हणजे झाडाची वाढ जोमाने होते.',
            hi: 'पहले 3 साल आने वाला बौर तोड़ दें, ताकि पेड़ की बढ़वार अच्छी हो।',
          },
        ],
      },
      {
        heading: { en: 'Pruning after harvest', mr: 'काढणीनंतर छाटणी', hi: 'तुड़ाई के बाद छँटाई' },
        points: [
          {
            en: 'Prune within a month after harvest (June–July) so that new shoots mature in time for the next flowering.',
            mr: 'काढणीनंतर महिनाभरात (जून–जुलै) छाटणी करा, म्हणजे नवी फूट पुढील मोहोरापर्यंत पक्व होते.',
            hi: 'तुड़ाई के एक महीने के अंदर (जून–जुलाई) छँटाई करें, ताकि नई टहनियाँ अगले बौर तक पक जाएँ।',
          },
          {
            en: 'Remove dead, diseased, crossing and inward-growing branches to open up the centre of the tree.',
            mr: 'वाळलेल्या, रोगट, एकमेकांत घुसलेल्या आणि आतल्या बाजूला वाढणाऱ्या फांद्या काढून झाडाचा मधला भाग मोकळा करा.',
            hi: 'सूखी, रोगी, आपस में फँसी और अंदर की ओर बढ़ने वाली शाखाएँ काटकर पेड़ का बीच का भाग खुला करें।',
          },
          {
            en: 'Apply Bordeaux paste or Copper Oxychloride paste on every cut thicker than 2 cm to prevent infection.',
            mr: '2 सेंमी पेक्षा जाड फांद्यांच्या कापांवर Bordeaux paste किंवा Copper Oxychloride ची पेस्ट लावा, म्हणजे संसर्ग होणार नाही.',
            hi: '2 सेमी से मोटी शाखाओं के कटे भाग पर Bordeaux paste या Copper Oxychloride का लेप लगाएँ, ताकि संक्रमण न हो।',
          },
        ],
      },
      {
        heading: { en: 'High-density canopy', mr: 'सघन बागेतील छाटणी', hi: 'सघन बाग में छँटाई' },
        points: [
          {
            en: "In 5×5 m orchards, cut back the previous season's shoots every year after harvest to keep trees below 2.5–3 m.",
            mr: '5×5 मी. बागेत दरवर्षी काढणीनंतर मागील हंगामातील फांद्यांचे शेंडे कापा आणि झाडाची उंची 2.5–3 मी. च्या आत ठेवा.',
            hi: '5×5 मी. वाले बाग में हर साल तुड़ाई के बाद पिछले मौसम की टहनियाँ ऊपर से काटें और पेड़ की ऊँचाई 2.5–3 मी. से कम रखें।',
          },
          {
            en: 'Keep an open, umbrella-shaped canopy so sunlight reaches inside and spraying is easier.',
            mr: 'झाडाचा आकार छत्रीसारखा उघडा ठेवा, म्हणजे आतपर्यंत ऊन पोहोचते आणि फवारणी सोपी होते.',
            hi: 'पेड़ का आकार छतरी जैसा खुला रखें, ताकि अंदर तक धूप पहुँचे और छिड़काव आसान हो।',
          },
          {
            en: 'Remove water shoots growing straight up from the trunk and main branches, as they take food but rarely bear fruit.',
            mr: 'खोडावर व मुख्य फांद्यांवर सरळ वर वाढणाऱ्या जोमदार फुटी (वॉटर शूट) काढा; त्या अन्न घेतात पण क्वचितच फळ देतात.',
            hi: 'तने और मुख्य शाखाओं पर सीधी ऊपर बढ़ने वाली तेज़ टहनियाँ (वॉटर शूट) हटाएँ; ये भोजन लेती हैं पर फल कम ही देती हैं।',
          },
        ],
      },
    ],
  },
  /* ---------------------------------------------------------------- */
  {
    id: 'flowering',
    icon: 'flower-outline',
    color: '#C8664A',
    image: 'flower',
    title: { en: 'Flowering & Fruit Set', mr: 'मोहोर व फळधारणा', hi: 'बौर और फल लगना' },
    summary: {
      en: 'Protect the January–February bloom and help more flowers turn into fruit.',
      mr: 'जानेवारी–फेब्रुवारीतील मोहोराचे संरक्षण करा आणि जास्तीत जास्त फुलांपासून फळे मिळवा.',
      hi: 'जनवरी–फरवरी के बौर की रक्षा करें और ज़्यादा से ज़्यादा फूलों से फल पाएँ।',
    },
    readMinutes: 5,
    sections: [
      {
        heading: { en: 'Getting good flowering', mr: 'चांगल्या मोहोरासाठी', hi: 'अच्छे बौर के लिए' },
        points: [
          {
            en: 'In Nashik, Kesar flowers mainly in January–February after a dry, cool spell from November onwards.',
            mr: 'नाशिकमध्ये नोव्हेंबरपासूनच्या कोरड्या व थंड हवामानानंतर केसरला मुख्यतः जानेवारी–फेब्रुवारीत मोहोर येतो.',
            hi: 'नासिक में नवंबर से सूखे और ठंडे मौसम के बाद केसर पर मुख्य रूप से जनवरी–फरवरी में बौर आता है।',
          },
          {
            en: 'Paclobutrazol 23% SC given as a soil drench in August–September can bring regular flowering in trees over 5 years old; use only the dose an expert advises.',
            mr: '5 वर्षांपेक्षा जुन्या झाडांना ऑगस्ट–सप्टेंबरमध्ये Paclobutrazol 23% SC आळ्यात दिल्यास नियमित मोहोर येतो; मात्र तज्ज्ञांनी सांगितलेलीच मात्रा वापरा.',
            hi: '5 साल से पुराने पेड़ों में अगस्त–सितंबर में Paclobutrazol 23% SC थाले में देने से नियमित बौर आता है; लेकिन विशेषज्ञ द्वारा बताई गई मात्रा ही इस्तेमाल करें।',
          },
          {
            en: 'Avoid nitrogen fertilizer and irrigation from October until panicles appear, as they push new leaves instead of flowers.',
            mr: 'ऑक्टोबरपासून मोहोर दिसेपर्यंत नत्रयुक्त खत व पाणी देऊ नका, नाहीतर मोहोराऐवजी नवी पालवी येते.',
            hi: 'अक्टूबर से बौर दिखने तक नाइट्रोजन खाद और सिंचाई न दें, वरना बौर की जगह नई पत्तियाँ आती हैं।',
          },
        ],
      },
      {
        heading: { en: 'Protecting the bloom', mr: 'मोहोराचे संरक्षण', hi: 'बौर की सुरक्षा' },
        points: [
          {
            en: 'Hoppers and powdery mildew are the biggest threats to the bloom; check panicles every 2–3 days during flowering.',
            mr: 'तुडतुडे आणि भुरी हे मोहोराचे सर्वात मोठे शत्रू आहेत; मोहोराच्या काळात दर 2–3 दिवसांनी मोहोर तपासा.',
            hi: 'भुनगा (हॉपर) और खर्रा (पाउडरी मिल्ड्यू) बौर के सबसे बड़े दुश्मन हैं; बौर के समय हर 2–3 दिन पर बौर की जाँच करें।',
          },
          {
            en: 'As panicles emerge, spray Wettable Sulphur 80% WP (2 g per litre) with a recommended insecticide such as Imidacloprid 17.8% SL (0.3 ml per litre).',
            mr: 'मोहोर बाहेर पडताना Wettable Sulphur 80% WP (2 ग्रॅम प्रति लिटर) सोबत शिफारस केलेले कीटकनाशक, उदा. Imidacloprid 17.8% SL (0.3 मिली प्रति लिटर) फवारा.',
            hi: 'बौर निकलते समय Wettable Sulphur 80% WP (2 ग्राम प्रति लीटर) के साथ सिफ़ारिश किया गया कीटनाशक, जैसे Imidacloprid 17.8% SL (0.3 मिली प्रति लीटर) छिड़कें।',
          },
          {
            en: 'Do not spray insecticides at full bloom, as it kills the bees and flies that pollinate the flowers.',
            mr: 'पूर्ण मोहोर असताना कीटकनाशक फवारू नका, कारण परागीभवन करणाऱ्या मधमाश्या व माश्या मरतात.',
            hi: 'पूरे बौर के समय कीटनाशक न छिड़कें, क्योंकि इससे परागण करने वाली मधुमक्खियाँ और मक्खियाँ मर जाती हैं।',
          },
        ],
      },
      {
        heading: { en: 'Improving fruit set', mr: 'फळधारणा वाढवणे', hi: 'फल लगना बढ़ाना' },
        points: [
          {
            en: 'Keep 1–2 bee boxes per acre during flowering to improve pollination.',
            mr: 'परागीभवन वाढवण्यासाठी मोहोराच्या काळात एकरी 1–2 मधमाशी पेट्या ठेवा.',
            hi: 'परागण बढ़ाने के लिए बौर के समय प्रति एकड़ 1–2 मधुमक्खी बक्से रखें।',
          },
          {
            en: 'Spray NAA 20 ppm when fruits are pea-sized to reduce early fruit drop.',
            mr: 'सुरुवातीची फळगळ कमी करण्यासाठी फळे वाटाण्याएवढी असताना NAA 20 ppm फवारा.',
            hi: 'शुरुआती फल झड़न कम करने के लिए मटर जितने फल होने पर NAA 20 ppm का छिड़काव करें।',
          },
          {
            en: 'Cut off malformed, bunchy panicles with 15–20 cm of shoot and destroy them so the problem does not spread.',
            mr: 'गुच्छासारखा झालेला विकृत मोहोर 15–20 सेंमी फांदीसह कापून नष्ट करा, म्हणजे विकृती पसरणार नाही.',
            hi: 'गुच्छा रोग वाले विकृत बौर को 15–20 सेमी टहनी सहित काटकर नष्ट करें, ताकि यह समस्या न फैले।',
          },
        ],
      },
    ],
  },
  /* ---------------------------------------------------------------- */
  {
    id: 'pest_management',
    icon: 'bug-outline',
    color: '#9E3B3B',
    image: 'sprayer',
    title: { en: 'Pest & Disease Control', mr: 'कीड व रोग नियंत्रण', hi: 'कीट एवं रोग नियंत्रण' },
    summary: {
      en: 'Spot common mango pests and diseases early and control them with safe, timely sprays.',
      mr: 'आंब्यावरील प्रमुख कीड व रोग वेळीच ओळखा आणि सुरक्षित, वेळेवर फवारणीने त्यांचे नियंत्रण करा.',
      hi: 'आम के प्रमुख कीट और रोग समय पर पहचानें और सुरक्षित व समय पर छिड़काव से उनका नियंत्रण करें।',
    },
    readMinutes: 6,
    sections: [
      {
        heading: { en: 'Major pests', mr: 'प्रमुख किडी', hi: 'प्रमुख कीट' },
        points: [
          {
            en: 'Hoppers suck sap from tender shoots and flowers and leave sticky honeydew on which black sooty mould grows.',
            mr: 'तुडतुडे कोवळ्या फुटी व मोहोरातील रस शोषतात आणि चिकट गोड स्राव सोडतात, ज्यावर काळी काजळी वाढते.',
            hi: 'भुनगा (हॉपर) कोमल टहनियों और बौर का रस चूसता है और चिपचिपा मीठा पदार्थ छोड़ता है, जिस पर काली फफूंद (सूटी मोल्ड) उग आती है।',
          },
          {
            en: 'Fruit flies lay eggs in ripening fruit; from April hang 4–6 Methyl Eugenol traps per acre and bury fallen fruits.',
            mr: 'फळमाशी पिकणाऱ्या फळांत अंडी घालते; एप्रिलपासून एकरी 4–6 Methyl Eugenol सापळे लावा आणि गळलेली फळे गोळा करून गाडून टाका.',
            hi: 'फल मक्खी पकते फलों में अंडे देती है; अप्रैल से प्रति एकड़ 4–6 Methyl Eugenol ट्रैप लगाएँ और गिरे हुए फल इकट्ठा करके गाड़ दें।',
          },
          {
            en: 'Mealybugs climb the trunk in December–January; tie a 25 cm wide plastic band around the trunk and apply grease on its lower edge to stop them.',
            mr: 'पिठ्या ढेकूण डिसेंबर–जानेवारीत खोडावरून वर चढतात; त्यांना रोखण्यासाठी खोडाभोवती 25 सेंमी रुंद प्लास्टिक पट्टी बांधून तिच्या खालच्या कडेला ग्रीस लावा.',
            hi: 'गुजिया (मिलीबग) दिसंबर–जनवरी में तने पर चढ़ती है; रोकने के लिए तने पर 25 सेमी चौड़ी प्लास्टिक पट्टी बाँधें और उसके निचले किनारे पर ग्रीस लगाएँ।',
          },
        ],
      },
      {
        heading: { en: 'Major diseases', mr: 'प्रमुख रोग', hi: 'प्रमुख रोग' },
        points: [
          {
            en: 'Powdery mildew covers flowers and young fruits with white powder; spray Wettable Sulphur 80% WP (2 g/L) or Hexaconazole 5% EC (1 ml/L).',
            mr: 'भुरी रोगात मोहोर व लहान फळांवर पांढरी भुकटी दिसते; Wettable Sulphur 80% WP (2 ग्रॅम/लिटर) किंवा Hexaconazole 5% EC (1 मिली/लिटर) फवारा.',
            hi: 'खर्रा (पाउडरी मिल्ड्यू) में बौर और छोटे फलों पर सफ़ेद पाउडर दिखता है; Wettable Sulphur 80% WP (2 ग्राम/लीटर) या Hexaconazole 5% EC (1 मिली/लीटर) छिड़कें।',
          },
          {
            en: 'Anthracnose causes black spots on leaves, flowers and fruits, mostly after rain or fog; spray Carbendazim 50% WP (1 g/L) or Copper Oxychloride 50% WP (3 g/L).',
            mr: 'करपा रोगात पाने, मोहोर व फळांवर काळे डाग पडतात, विशेषतः पाऊस किंवा धुक्यानंतर; Carbendazim 50% WP (1 ग्रॅम/लिटर) किंवा Copper Oxychloride 50% WP (3 ग्रॅम/लिटर) फवारा.',
            hi: 'एन्थ्रेक्नोज रोग में पत्तियों, बौर और फलों पर काले धब्बे पड़ते हैं, ख़ासकर बारिश या कोहरे के बाद; Carbendazim 50% WP (1 ग्राम/लीटर) या Copper Oxychloride 50% WP (3 ग्राम/लीटर) छिड़कें।',
          },
          {
            en: 'Bacterial canker forms raised, black, cracked spots on leaves and fruits; in the monsoon spray Copper Oxychloride 50% WP (3 g/L) every 15–20 days and remove infected twigs.',
            mr: 'जिवाणूजन्य करप्यात (कँकर) पाने व फळांवर उंचावलेले काळे, भेगाळलेले डाग पडतात; पावसाळ्यात दर 15–20 दिवसांनी Copper Oxychloride 50% WP (3 ग्रॅम/लिटर) फवारा आणि रोगट फांद्या काढा.',
            hi: 'जीवाणु कैंकर में पत्तियों और फलों पर उभरे हुए काले, फटे धब्बे बनते हैं; बरसात में हर 15–20 दिन पर Copper Oxychloride 50% WP (3 ग्राम/लीटर) छिड़कें और रोगी टहनियाँ हटाएँ।',
          },
        ],
      },
      {
        heading: { en: 'Safe spraying', mr: 'सुरक्षित फवारणी', hi: 'सुरक्षित छिड़काव' },
        points: [
          {
            en: 'Wear gloves, a mask and full-sleeve clothes while spraying, and never eat, drink or smoke in between.',
            mr: 'फवारणी करताना हातमोजे, मास्क आणि पूर्ण बाह्यांचे कपडे घाला; फवारणीदरम्यान खाणे, पिणे किंवा धूम्रपान करू नका.',
            hi: 'छिड़काव करते समय दस्ताने, मास्क और पूरी बाँह के कपड़े पहनें; बीच में कुछ खाएँ, पिएँ या धूम्रपान न करें।',
          },
          {
            en: 'Spray in the early morning or evening when there is no wind, and skip spraying when rain is expected.',
            mr: 'वारा नसताना सकाळी लवकर किंवा संध्याकाळी फवारणी करा आणि पावसाची शक्यता असल्यास फवारणी टाळा.',
            hi: 'हवा न हो तब सुबह जल्दी या शाम को छिड़काव करें और बारिश की संभावना हो तो छिड़काव न करें।',
          },
          {
            en: 'Follow the waiting period on the label and stop all chemical sprays at least 15 days before harvest, especially for export fruit.',
            mr: 'लेबलवरील प्रतीक्षा कालावधी पाळा आणि काढणीपूर्वी किमान 15 दिवस सर्व रासायनिक फवारण्या बंद करा, विशेषतः निर्यातीच्या फळांसाठी.',
            hi: 'लेबल पर लिखी प्रतीक्षा अवधि का पालन करें और तुड़ाई से कम से कम 15 दिन पहले सभी रासायनिक छिड़काव बंद करें, ख़ासकर निर्यात वाले फलों के लिए।',
          },
        ],
      },
    ],
  },
  /* ---------------------------------------------------------------- */
  {
    id: 'harvesting',
    icon: 'basket-outline',
    color: '#2A7F72',
    image: 'harvest',
    title: { en: 'Harvest & Post-harvest', mr: 'काढणी व साठवण', hi: 'तुड़ाई और भंडारण' },
    summary: {
      en: 'Pick fruits at the right maturity, handle them gently and ripen them safely for the best price.',
      mr: 'चांगल्या भावासाठी फळे योग्य पक्वतेला काढा, काळजीपूर्वक हाताळा आणि सुरक्षित पद्धतीने पिकवा.',
      hi: 'अच्छे भाव के लिए फल सही समय पर तोड़ें, सावधानी से संभालें और सुरक्षित तरीके से पकाएँ।',
    },
    readMinutes: 4,
    sections: [
      {
        heading: { en: 'When to harvest', mr: 'काढणी केव्हा करावी', hi: 'तुड़ाई कब करें' },
        points: [
          {
            en: 'In Nashik, Kesar is ready from mid-May to June, about 110–120 days after fruit set.',
            mr: 'नाशिकमध्ये केसर मेच्या मध्यापासून जूनपर्यंत, म्हणजे फळधारणेनंतर सुमारे 110–120 दिवसांनी काढणीस तयार होतो.',
            hi: 'नासिक में केसर मई के बीच से जून तक, यानी फल लगने के लगभग 110–120 दिन बाद तुड़ाई के लिए तैयार होता है।',
          },
          {
            en: 'Mature fruits have full shoulders raised above the stalk and a lighter green skin, and they sink in water.',
            mr: 'तयार फळाचे खांदे देठापेक्षा वर फुगलेले असतात, सालीचा रंग फिकट हिरवा होतो आणि फळ पाण्यात बुडते.',
            hi: 'तैयार फल के कंधे डंठल से ऊपर उभरे होते हैं, छिलके का रंग हल्का हरा हो जाता है और फल पानी में डूब जाता है।',
          },
          {
            en: 'Harvest in the cool morning hours and keep picked fruits in the shade, never directly on the soil.',
            mr: 'काढणी सकाळच्या थंड वेळी करा आणि काढलेली फळे सावलीत ठेवा, थेट जमिनीवर ठेवू नका.',
            hi: 'तुड़ाई सुबह के ठंडे समय में करें और तोड़े गए फल छाँव में रखें, सीधे ज़मीन पर न रखें।',
          },
        ],
      },
      {
        heading: { en: 'Careful picking', mr: 'काळजीपूर्वक काढणी', hi: 'सावधानी से तुड़ाई' },
        points: [
          {
            en: 'Pick by hand or with a net-pole mango harvester, leaving about 1 cm of stalk on each fruit.',
            mr: 'हाताने किंवा झेल्याने फळे काढा आणि प्रत्येक फळाला सुमारे 1 सेंमी देठ ठेवा.',
            hi: 'हाथ से या जाली वाले बाँस (मैंगो हार्वेस्टर) से फल तोड़ें और हर फल पर लगभग 1 सेमी डंठल छोड़ें।',
          },
          {
            en: 'Never let fruits fall to the ground, as bruised fruits rot quickly and fetch a lower price.',
            mr: 'फळे जमिनीवर पडू देऊ नका; मार लागलेली फळे लवकर सडतात आणि भाव कमी मिळतो.',
            hi: 'फल ज़मीन पर न गिरने दें; चोट लगे फल जल्दी सड़ते हैं और भाव कम मिलता है।',
          },
          {
            en: 'Keep fruits stalk-end down for a while to drain the sap (chik), which otherwise leaves black burn marks on the skin.',
            mr: 'फळांचा चीक निघून जावा म्हणून ती काही वेळ देठ खाली करून ठेवा; नाहीतर चिकामुळे सालीवर काळे डाग पडतात.',
            hi: 'फलों का चेप निकल जाए, इसलिए उन्हें कुछ देर डंठल नीचे करके रखें; नहीं तो चेप से छिलके पर काले दाग पड़ते हैं।',
          },
        ],
      },
      {
        heading: { en: 'Ripening & storage', mr: 'पिकवणी व साठवण', hi: 'पकाना और भंडारण' },
        points: [
          {
            en: 'Dip fruits in hot water at 52 °C for 5 minutes to reduce anthracnose and stem-end rot during ripening.',
            mr: 'पिकवताना करपा व देठकूज कमी करण्यासाठी फळे 52 °C गरम पाण्यात 5 मिनिटे बुडवा.',
            hi: 'पकाते समय एन्थ्रेक्नोज और डंठल सड़न कम करने के लिए फलों को 52 °C गर्म पानी में 5 मिनट डुबोएँ।',
          },
          {
            en: 'Ripen fruits in paddy straw or in an Ethylene ripening chamber; never use Calcium Carbide, which is banned and harmful to health.',
            mr: 'फळे भाताच्या पेंढ्यात किंवा Ethylene वापरणाऱ्या पिकवणी कक्षात पिकवा; Calcium Carbide कधीही वापरू नका, त्यावर बंदी असून ते आरोग्यास घातक आहे.',
            hi: 'फलों को पुआल में या Ethylene वाले पकाने के कक्ष (राइपनिंग चैंबर) में पकाएँ; Calcium Carbide का कभी इस्तेमाल न करें, यह प्रतिबंधित और सेहत के लिए हानिकारक है।',
          },
          {
            en: 'Grade fruits by size and pack them in ventilated corrugated boxes; Kesar keeps for 3–4 weeks in cold storage at 12–13 °C.',
            mr: 'फळांची आकारानुसार प्रतवारी करून हवा खेळती राहणाऱ्या कोरुगेटेड खोक्यांत भरा; केसर 12–13 °C शीतगृहात 3–4 आठवडे टिकतो.',
            hi: 'फलों को आकार के अनुसार छाँटकर हवादार कोरुगेटेड डिब्बों में पैक करें; केसर 12–13 °C कोल्ड स्टोरेज में 3–4 हफ़्ते तक टिकता है।',
          },
        ],
      },
    ],
  },
];

export function getArticle(id: string): GuideArticle | undefined {
  return guideArticles.find((a) => a.id === id);
}
