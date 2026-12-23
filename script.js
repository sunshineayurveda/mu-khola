(function () {
  'use strict';

  var WHATSAPP_NUMBER = '919537531791';

  var WA_ICON_SVG =
    '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.94 9.94 0 0 0-8.5 15.1L2 22l5.05-1.48A9.95 9.95 0 1 0 12.04 2Zm5.8 14.07c-.24.68-1.42 1.3-1.97 1.38-.5.07-1.15.1-1.85-.12-.43-.14-.98-.32-1.69-.62-2.98-1.29-4.92-4.3-5.07-4.5-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.6-.37.8-.37h.57c.18 0 .43-.07.67.51.24.58.83 2.02.9 2.17.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.18-.31.4-.45.54-.15.15-.3.31-.13.6.17.3.78 1.28 1.67 2.07 1.15 1.02 2.11 1.34 2.41 1.49.3.15.47.12.65-.07.18-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.75.82 2.05.97.3.15.5.22.57.35.08.13.08.72-.16 1.4Z"></path></svg>';

  var VIDEO_ITEMS = {
    hi: [
      {
        id: 'v1',
        name: 'विकास तिवारी',
        videoUrl:
          'https://hubkirti.com/cdn/shop/videos/c/vp/190fd9fc6fa84ab3a2422779678a55b5/190fd9fc6fa84ab3a2422779678a55b5.HD-1080p-7.2Mbps-47329114.mp4?v=0',
        thumbnail: './assets/reviews/vid-1-thumb.jpg',
        quote:
          'काफी समय से मुँह खोलने में खिंचाव और परेशानी महसूस हो रही थी। MU-KHOLA ट्राई किया और मेरा अनुभव अच्छा रहा।',
      },
      {
        id: 'v2',
        name: 'रोहित शर्मा',
        videoUrl:
          'https://hubkirti.com/cdn/shop/videos/c/vp/1915ad805d744ff2a73831b5b72de29b/1915ad805d744ff2a73831b5b72de29b.HD-1080p-7.2Mbps-47329113.mp4?v=0',
        thumbnail: './assets/reviews/vid-2-thumb.jpg',
        quote:
          'मुँह खोलने में परेशानी होने के कारण कई चीज़ें टालनी पड़ती थीं। MU-KHOLA के बारे में जानने के बाद इसका उपयोग किया। कुल मिलाकर अनुभव अच्छा रहा।',
      },
      {
        id: 'v3',
        name: 'केतन पटेल',
        videoUrl:
          'https://hubkirti.com/cdn/shop/videos/c/vp/5e7a42b5823c48b982fc285d86c3a323/5e7a42b5823c48b982fc285d86c3a323.HD-1080p-2.5Mbps-47329112.mp4?v=0',
        thumbnail: './assets/reviews/vid-3-thumb.jpg',
        quote:
          'मुँह खोलते समय बहुत दर्द होता था। खाना खाने में भी परेशानी होती थी। MU-KHOLA का उपयोग करने के बाद मेरा अनुभव अच्छा रहा।',
      },
      {
        id: 'v4',
        name: 'मनोज वर्मा',
        videoUrl:
          'https://hubkirti.com/cdn/shop/videos/c/vp/7328df36696845a2b8f251ec87d83a57/7328df36696845a2b8f251ec87d83a57.HD-1080p-7.2Mbps-47329111.mp4?v=0',
        thumbnail: './assets/reviews/vid-4-thumb.jpg',
        quote:
          'मुँह खोलने में होने वाली परेशानी की वजह से मनपसंद खाना भी टालना पड़ता था। MU-KHOLA का उपयोग करने का अनुभव अच्छा रहा।',
      },
      {
        id: 'v5',
        name: 'हरप्रीत सिंह',
        videoUrl:
          'https://hubkirti.com/cdn/shop/videos/c/vp/e5a2a1bdceb44943a4e4e12e8b109ea8/e5a2a1bdceb44943a4e4e12e8b109ea8.HD-1080p-7.2Mbps-46049408.mp4?v=0',
        thumbnail: './assets/reviews/vid-5-thumb.jpg',
        quote:
          'खाना खाते समय होने वाले दर्द और मुँह कम खुलने की समस्या से परेशान हो गया था। MU-KHOLA ट्राई करने के बाद अच्छा अनुभव रहा।',
      },
    ],
    gu: [
      {
        id: 'v1',
        name: 'વિકાસ તિવારી',
        videoUrl:
          'https://hubkirti.com/cdn/shop/videos/c/vp/190fd9fc6fa84ab3a2422779678a55b5/190fd9fc6fa84ab3a2422779678a55b5.HD-1080p-7.2Mbps-47329114.mp4?v=0',
        thumbnail: './assets/reviews/vid-1-thumb.jpg',
        quote:
          'ઘણા સમયથી મોઢું ખોલવામાં ખેંચાણ અને તકલીફ અનુભવાતી હતી. MU-KHOLA try કર્યું અને મારો અનુભવ સારો રહ્યો.',
      },
      {
        id: 'v2',
        name: 'રોહિત શર્મા',
        videoUrl:
          'https://hubkirti.com/cdn/shop/videos/c/vp/1915ad805d744ff2a73831b5b72de29b/1915ad805d744ff2a73831b5b72de29b.HD-1080p-7.2Mbps-47329113.mp4?v=0',
        thumbnail: './assets/reviews/vid-2-thumb.jpg',
        quote:
          'મોઢું ખોલવામાં તકલીફ હોવાથી ઘણી વસ્તુઓ ટાળવી પડતી હતી. MU-KHOLA વિશે જાણ્યા પછી ઉપયોગ કર્યો. Overall experience સારો રહ્યો.',
      },
      {
        id: 'v3',
        name: 'કેતનભાઈ પટેલ',
        videoUrl:
          'https://hubkirti.com/cdn/shop/videos/c/vp/5e7a42b5823c48b982fc285d86c3a323/5e7a42b5823c48b982fc285d86c3a323.HD-1080p-2.5Mbps-47329112.mp4?v=0',
        thumbnail: './assets/reviews/vid-3-thumb.jpg',
        quote:
          'મોઢું ખોલતી વખતે ખૂબ દુખાવો થતો હતો. જમવામાં પણ તકલીફ પડતી હતી. MU-KHOLA નો ઉપયોગ કર્યા પછી મને સારો અનુભવ રહ્યો.',
      },
      {
        id: 'v4',
        name: 'મનોજ વર્મા',
        videoUrl:
          'https://hubkirti.com/cdn/shop/videos/c/vp/7328df36696845a2b8f251ec87d83a57/7328df36696845a2b8f251ec87d83a57.HD-1080p-7.2Mbps-47329111.mp4?v=0',
        thumbnail: './assets/reviews/vid-4-thumb.jpg',
        quote:
          'મોઢું ખોલવામાં થતી તકલીફને કારણે મનપસંદ ખાવાનું પણ ટાળવું પડતું હતું. MU-KHOLA નો ઉપયોગ કરવાનો અનુભવ સારો રહ્યો.',
      },
      {
        id: 'v5',
        name: 'હરપ્રીત સિંહ',
        videoUrl:
          'https://hubkirti.com/cdn/shop/videos/c/vp/e5a2a1bdceb44943a4e4e12e8b109ea8/e5a2a1bdceb44943a4e4e12e8b109ea8.HD-1080p-7.2Mbps-46049408.mp4?v=0',
        thumbnail: './assets/reviews/vid-5-thumb.jpg',
        quote:
          'જમતી વખતે થતો દુખાવો અને મોઢું ઓછું ખૂલવાની સમસ્યાથી કંટાળી ગયો હતો. MU-KHOLA try કર્યા પછી સારો અનુભવ રહ્યો.',
      },
    ],
    en: [
      {
        id: 'v1',
        name: 'Vikas Tiwari',
        videoUrl:
          'https://hubkirti.com/cdn/shop/videos/c/vp/190fd9fc6fa84ab3a2422779678a55b5/190fd9fc6fa84ab3a2422779678a55b5.HD-1080p-7.2Mbps-47329114.mp4?v=0',
        thumbnail: './assets/reviews/vid-1-thumb.jpg',
        quote:
          'For a long time I felt tightness and difficulty while opening my mouth. I tried MU-KHOLA and my experience was good.',
      },
      {
        id: 'v2',
        name: 'Rohit Sharma',
        videoUrl:
          'https://hubkirti.com/cdn/shop/videos/c/vp/1915ad805d744ff2a73831b5b72de29b/1915ad805d744ff2a73831b5b72de29b.HD-1080p-7.2Mbps-47329113.mp4?v=0',
        thumbnail: './assets/reviews/vid-2-thumb.jpg',
        quote:
          'Because of difficulty opening my mouth, I had to avoid many things. After learning about MU-KHOLA, I started using it. Overall experience was good.',
      },
      {
        id: 'v3',
        name: 'Ketan Patel',
        videoUrl:
          'https://hubkirti.com/cdn/shop/videos/c/vp/5e7a42b5823c48b982fc285d86c3a323/5e7a42b5823c48b982fc285d86c3a323.HD-1080p-2.5Mbps-47329112.mp4?v=0',
        thumbnail: './assets/reviews/vid-3-thumb.jpg',
        quote:
          'I used to feel a lot of pain when opening my mouth, and eating was also difficult. After using MU-KHOLA, my experience was good.',
      },
      {
        id: 'v4',
        name: 'Manoj Verma',
        videoUrl:
          'https://hubkirti.com/cdn/shop/videos/c/vp/7328df36696845a2b8f251ec87d83a57/7328df36696845a2b8f251ec87d83a57.HD-1080p-7.2Mbps-47329111.mp4?v=0',
        thumbnail: './assets/reviews/vid-4-thumb.jpg',
        quote:
          'Due to the trouble opening my mouth, I even had to avoid my favorite foods. My experience using MU-KHOLA has been good.',
      },
      {
        id: 'v5',
        name: 'Harpreet Singh',
        videoUrl:
          'https://hubkirti.com/cdn/shop/videos/c/vp/e5a2a1bdceb44943a4e4e12e8b109ea8/e5a2a1bdceb44943a4e4e12e8b109ea8.HD-1080p-7.2Mbps-46049408.mp4?v=0',
        thumbnail: './assets/reviews/vid-5-thumb.jpg',
        quote:
          'I was tired of the pain while eating and limited mouth opening. After trying MU-KHOLA, my experience was good.',
      },
    ],
  };

  var PHOTO_REVIEWS = {
    hi: [
      {
        id: 'r1',
        author: 'अरविंद कुमार',
        image: './assets/aistudio/WhatsApp_kImage_2026-12-22_at_11.55.34_AM_1b4ca81c.jpeg',
        quote:
          'काफी समय से मुँह खोलने में परेशानी हो रही थी। खाना खाते समय भी बहुत दिक्कत होती थी। इस समस्या से परेशान हो गया था। फिर MU-KHOLA के बारे में जानकारी मिली। प्रोडक्ट के बारे में जानकारी ली और इसका उपयोग शुरू किया। कैप्सूल लेना आसान है और पैकेजिंग भी अच्छी है। अपने अनुभव में आए बदलावों से मैं संतुष्ट हूँ।',
      },
      {
        id: 'r2',
        author: 'दीपक चौहान',
        image: './assets/aistudio/WhatsAjpp_Image_2026-12-22_at_11.55.33_AM_e260128d.jpeg',
        quote:
          'मुँह ठीक से न खुलने की दिक्कत के कारण लोगों से बात करते समय भी मुझे असहज महसूस होता था। इस समस्या को लेकर लगातार चिंता बनी रहती थी। MU-KHOLA के बारे में जानने के बाद इसकी पूरी जानकारी ली। प्रोडक्ट का उपयोग करने का अनुभव अच्छा रहा।',
      },
      {
        id: 'r3',
        author: 'प्रशांत देशमुख',
        image: './assets/aistudio/WhatsApp_Image_2026-12-22_at_12.32.54_PM_ea50a7ea.jpeg',
        quote:
          'मुझे हमेशा यह समस्या रहती थी कि मुँह खोलने में सहजता महसूस नहीं होती थी। कई बार खाना खाना भी मुश्किल हो जाता था। MU-KHOLA के बारे में जाना और इसका उपयोग शुरू किया। मुझे इसका कैप्सूल फ़ॉर्मेट और पैकेजिंग बहुत अच्छी लगी। कुल मिलाकर प्रोडक्ट का अनुभव अच्छा रहा।',
      },
      {
        id: 'r4',
        author: 'सुरेश रेड्डी',
        image: './assets/aistudio/WhatsApp_Image_2026-12-22_at_12.32.53_PM_a2b87859.jpeg',
        quote:
          'MU-KHOLA का उपयोग करने का मेरा कुल मिलाकर अनुभव अच्छा रहा। शुरुआत में मैं इस प्रोडक्ट को लेकर थोड़ा अनिश्चित था, लेकिन इसके बारे में जानकारी लेने के बाद इसे आज़माया। कैप्सूल लेना आसान है और पैकेजिंग भी अच्छी है। प्रोडक्ट को लेकर मेरी समग्र राय सकारात्मक है।',
      },
      {
        id: 'r5',
        author: 'राहुल कुलकर्णी',
        image: './assets/aistudio/IMG_0860_b34691a7.jpeg',
        quote:
          'लंबे समय से सुबह मुँह खोलने में जकड़न महसूस होती थी। MU-KHOLA के बारे में जानकर ऑर्डर किया और पैकेजिंग समय पर व सुरक्षित मिली। कैप्सूल लेना आसान है और नियमित उपयोग से मुझे अच्छा लग रहा है।',
      },
      {
        id: 'r6',
        author: 'मनीष अग्रवाल',
        image: './assets/aistudio/IMG_0861_ed434ea6.jpeg',
        quote:
          'खाना खाते समय गालों में खिंचाव रहता था जिससे कई बार परेशानी होती थी। MU-KHOLA का उपयोग शुरू करने के बाद रोज़मर्रा के कामों में अच्छा आराम महसूस हो रहा है। प्रोडक्ट की गुणवत्ता और कैप्सूल फॉर्म दोनों अच्छे हैं।',
      },
      {
        id: 'r7',
        author: 'संदीप नायर',
        image: './assets/aistudio/IMG_0862_3f7eae39.jpeg',
        quote:
          'मैंने MU-KHOLA और Addict Beat स्प्रे दोनों एक साथ ऑर्डर किए थे। स्प्रे उपयोग करने में सुविधाजनक है और कैप्सूल के साथ इसका कॉम्बिनेशन बहुत अच्छा है। समय पर डिलीवरी और भरोसेमंद प्रोडक्ट से काफी संतुष्टि मिली।',
      },
    ],
    gu: [
      {
        id: 'r1',
        author: 'અરવિંદ કુમાર',
        image: './assets/aistudio/WhatsApp_kImage_2026-12-22_at_11.55.34_AM_1b4ca81c.jpeg',
        quote:
          'ઘણા સમયથી મોઢું ખોલવામાં તકલીફ થતી હતી. જમતી વખતે પણ ઘણી મુશ્કેલી પડતી હતી. આ સમસ્યાથી કંટાળી ગયો હતો. પછી MU-KHOLA વિશે જાણવા મળ્યું. Product વિશે માહિતી મેળવી અને તેનો ઉપયોગ શરૂ કર્યો. Capsules લેવા સરળ છે અને packaging પણ સારી છે. મારા અનુભવમાં થયેલા ફેરફારો અંગે હું સંતુષ્ટ છું.',
      },
      {
        id: 'r2',
        author: 'દીપક ચૌહાણ',
        image: './assets/aistudio/WhatsAjpp_Image_2026-12-22_at_11.55.33_AM_e260128d.jpeg',
        quote:
          'મોઢું બરાબર ખોલવામાં તકલીફ થતી હોવાથી લોકો સાથે વાત કરતી વખતે પણ હું uncomfortable અનુભવતો હતો. આ સમસ્યાને લઈને સતત ચિંતા રહેતી હતી. MU-KHOLA વિશે જાણવા મળ્યા પછી તેના વિશે માહિતી મેળવી. Product નો ઉપયોગ કરવાનો અનુભવ સારો રહ્યો.',
      },
      {
        id: 'r3',
        author: 'પ્રશાંત દેશમુખ',
        image: './assets/aistudio/WhatsApp_Image_2026-12-22_at_12.32.54_PM_ea50a7ea.jpeg',
        quote:
          'મને હંમેશા એવી સમસ્યા હતી કે મોઢું ખોલવામાં સરળતા અનુભવાતી નહોતી. ઘણી વખત જમવાનું પણ મુશ્કેલ બનતું હતું. MU-KHOLA વિશે જાણ્યું અને તેનો ઉપયોગ શરૂ કર્યો. મને તેની capsule format અને packaging ખૂબ સારી લાગી. Overall product experience સારો રહ્યો.',
      },
      {
        id: 'r4',
        author: 'સુરેશ રેડ્ડી',
        image: './assets/aistudio/WhatsApp_Image_2026-12-22_at_12.32.53_PM_a2b87859.jpeg',
        quote:
          'MU-KHOLA નો ઉપયોગ કરવાનો મારો overall અનુભવ સારો રહ્યો. શરૂઆતમાં હું આ product વિશે થોડો unsure હતો, પરંતુ તેના વિશે માહિતી મેળવ્યા પછી try કર્યું. Capsules લેવા સરળ છે અને packaging પણ સારી છે. Product વિશેની મારી overall impression positive છે.',
      },
      {
        id: 'r5',
        author: 'રાહુલ કુલકર્ણી',
        image: './assets/aistudio/IMG_0860_b34691a7.jpeg',
        quote:
          'લાંબા સમયથી સવારે મોઢું ખોલવામાં જકડાહટ અનુભવાતી હતી. MU-KHOLA વિશે જાણીને ઓર્ડર કર્યું અને પેકેજિંગ સમયસર અને સુરક્ષિત મળ્યું. કેપ્સ્યુલ લેવામાં સરળ છે અને નિયમિત વપરાશથી મને સારું લાગી રહ્યું છે.',
      },
      {
        id: 'r6',
        author: 'મનીષ અગ્રવાલ',
        image: './assets/aistudio/IMG_0861_ed434ea6.jpeg',
        quote:
          'જમતી વખતે ગાલમાં ખેંચાણ રહેતું હતું એટલે ઘણી વખત પરેશાની થતી હતી. MU-KHOLA નો ઉપયોગ શરૂ કર્યા પછી દૈનિક જીવનમાં સારો આરામ અનુભવાય છે. પ્રોડક્ટની ગુણવત્તા અને કેપ્સ્યુલ ફોર્મ બંને સારા છે.',
      },
      {
        id: 'r7',
        author: 'સંદીપ નાયર',
        image: './assets/aistudio/IMG_0862_3f7eae39.jpeg',
        quote:
          'મેં MU-KHOLA અને Addict Beat સ્પ્રે બંને સાથે ઓર્ડર કર્યા હતા. સ્પ્રે વાપરવામાં અનુકૂળ છે અને કેપ્સ્યુલ સાથે તેનું કોમ્બિનેશન ઘણું સારું છે. સમયસર ડિલિવરી અને વિશ્વસનીય પ્રોડક્ટ માટે ખૂબ સંતોષ છે.',
      },
    ],
    en: [
      {
        id: 'r1',
        author: 'Arvind Kumar',
        image: './assets/aistudio/WhatsApp_kImage_2026-12-22_at_11.55.34_AM_1b4ca81c.jpeg',
        quote:
          'For a long time I was having trouble opening my mouth, and eating meals was also very difficult. I had grown tired of this issue before finding out about MU-KHOLA. After learning about the product, I started using it—the capsules are easy to take and the packaging is good. I am satisfied with the changes in my experience.',
      },
      {
        id: 'r2',
        author: 'Deepak Chauhan',
        image: './assets/aistudio/WhatsAjpp_Image_2026-12-22_at_11.55.33_AM_e260128d.jpeg',
        quote:
          'Because of difficulty opening my mouth properly, I even felt uncomfortable talking with people and felt constantly worried about it. After learning about MU-KHOLA and checking the product details, my experience using the product has been good.',
      },
      {
        id: 'r3',
        author: 'Prashant Deshmukh',
        image: './assets/aistudio/WhatsApp_Image_2026-12-22_at_12.32.54_PM_ea50a7ea.jpeg',
        quote:
          'I always had a problem where opening my mouth didn’t feel comfortable, and often even eating became hard. I learned about MU-KHOLA and began using it—I really liked its capsule format and packaging. My overall product experience has been good.',
      },
      {
        id: 'r4',
        author: 'Suresh Reddy',
        image: './assets/aistudio/WhatsApp_Image_2026-12-22_at_12.32.53_PM_a2b87859.jpeg',
        quote:
          'My overall experience using MU-KHOLA has been good. Initially I was a little unsure about this product, but after learning about it I decided to try it. The capsules are easy to take and the packaging is good. My overall impression of the product is positive.',
      },
      {
        id: 'r5',
        author: 'Rahul Kulkarni',
        image: './assets/aistudio/IMG_0860_b34691a7.jpeg',
        quote:
          'For a long time I used to feel morning stiffness while opening my mouth. After learning about MU-KHOLA, I ordered it and received neat, timely packaging. The capsules are easy to take and regular use has been feeling good.',
      },
      {
        id: 'r6',
        author: 'Manish Agarwal',
        image: './assets/aistudio/IMG_0861_ed434ea6.jpeg',
        quote:
          'While eating meals I used to feel tightness in my cheeks, which caused discomfort. After starting MU-KHOLA, daily comfort feels noticeably better. Both the product quality and capsule format are good.',
      },
      {
        id: 'r7',
        author: 'Sandeep Nair',
        image: './assets/aistudio/IMG_0862_3f7eae39.jpeg',
        quote:
          'I ordered both MU-KHOLA and Addict Beat Spray together. The spray is convenient to use and pairs really well with the capsules. Very satisfied with the timely delivery and reliable product experience.',
      },
    ],
  };

  var COPY = {
    hi: {
      pageTitle: 'MU-KHOLA और Addict Beat | 100% आयुर्वेदिक',
      brandName: 'MU-KHOLA & Addict Beat',
      topOfferBar: 'ऑनलाइन एडवांस पेमेंट पर ₹100–₹150 की तुरंत छूट! पूरे भारत में कैश ऑन डिलीवरी उपलब्ध',
      langLabel: 'भाषा चुनें:',
      inquiryBtn: 'पूछताछ / सुझाव',
      inquiryMessage: 'नमस्ते, मुझे MU-KHOLA और Addict Beat के बारे में पूछताछ / सुझाव चाहिए।',
      nav: [
        { href: '#order-section', label: 'ऑर्डर करें' },
        { href: '#reviews', label: 'रिव्यूज़' },
        { href: '#benefits', label: 'फायदे' },
        { href: '#how-to-use', label: 'उपयोग विधि' },
        { href: '#faq', label: 'सवाल' },
      ],
      heroBadge: '100% आयुर्वेदिक · पूरे भारत में डिलीवरी',
      heroTitle: 'मुँह कम खुलने और तंबाकू की आदत से परेशान हैं?',
      heroSubtitle: 'MU-KHOLA (60 कैप्सूल) और Addict Beat स्प्रे (50ml) — आसान, सुरक्षित और रोज़ाना इस्तेमाल के लिए बढ़िया।',
      heroPoints: [
        'कैश ऑन डिलीवरी (COD) पूरे भारत में उपलब्ध',
        'एडवांस पेमेंट करने पर सीधी बड़ी छूट',
        '100% शुद्ध शाकाहारी · कोई साइड इफेक्ट नहीं',
      ],
      orderNowBtn: 'अभी ऑर्डर करें',
      watchReviewsBtn: 'वीडियो रिव्यू देखें',
      trustItems: [
        { text: 'कैश ऑन डिलीवरी उपलब्ध', cls: 'trust-red' },
        { text: '100% सुरक्षित पैकेजिंग', cls: 'trust-green' },
        { text: 'संपूर्ण भारत में तेज़ डिलीवरी', cls: 'trust-blue' },
      ],
      orderHeading: 'अपना पैक चुनें और तुरंत ऑर्डर करें',
      orderSubheading: 'नीचे फॉर्म भरें या सीधे पैक चुनकर व्हाट्सएप पर ऑर्डर करें',
      offerTimerTitle: 'सीमित समय का ऑफर! जल्दी ऑर्डर करें',
      offerTimerHoursLabel: 'घंटे',
      offerTimerMinutesLabel: 'मिनट',
      offerTimerSecondsLabel: 'सेकंड',
      quickFormTitle: 'सीधे फॉर्म भरकर WhatsApp पर भेजें',
      quickFormNameLabel: 'आपका नाम *',
      quickFormNamePlaceholder: 'अपना पूरा नाम लिखें',
      quickFormPhoneLabel: 'मोबाइल नंबर *',
      quickFormPhonePlaceholder: '10 अंकों का मोबाइल नंबर लिखें',
      quickFormAddressLabel: 'पूरा पता (Address) *',
      quickFormAddressPlaceholder: 'मकान नंबर, गली/गांव, शहर, राज्य और पिन कोड लिखें',
      quickFormProductLabel: 'प्रोडक्ट चुनें *',
      quickFormProductPlaceholder: '-- प्रोडक्ट चुनें --',
      quickFormSubmitText: 'WhatsApp पर भेजें',
      quickFormErrName: 'कृपया अपना नाम लिखें।',
      quickFormErrPhone: 'कृपया सही 10 अंकों का मोबाइल नंबर लिखें।',
      quickFormErrAddress: 'कृपया अपना पूरा पता और पिन कोड लिखें।',
      quickFormErrProduct: 'कृपया एक प्रोडक्ट चुनें।',
      quickFormMsg: function (name, phone, address, productTitle) {
        return (
          'नमस्ते! मुझे यह प्रोडक्ट चाहिए:\n' +
          'नाम: ' + name + '\n' +
          'मोबाइल नंबर: ' + phone + '\n' +
          'पता: ' + address + '\n' +
          'प्रोडक्ट: ' + productTitle
        );
      },
      paymentToggleLabel: 'भुगतान का तरीका चुनें (एडवांस पेमेंट में सस्ता पड़ेगा):',
      advanceLabel: 'एडवांस पेमेंट',
      advanceSub: 'सबसे कम कीमत — तुरंत बचत!',
      codLabel: 'कैश ऑन डिलीवरी (COD)',
      codSub: 'सामान घर पर आने पर पैसे दें',
      totalLabel: 'कुल राशि:',
      mrpPrefix: 'MRP: ',
      orderWaBtn: 'WhatsApp पर ऑर्डर करें',
      products: [
        {
          id: 'combined',
          best: true,
          badge: 'सबसे बेस्ट ऑफर · पूरा कॉम्बो पैक',
          title: 'MU-KHOLA + Addict Beat कॉम्बो',
          subtitle: '60 वेज कैप्सूल + 50ml लिक्विड स्प्रे (दोनों साथ)',
          image: './images/mukhola_combo_studio_1797848799982.jpg',
          mrp: 2498,
          advancePrice: 1149,
          codPrice: 1299,
          points: [
            'मुँह खुलने और जकड़न में पूरा साथ',
            'तंबाकू व गुटखा की तलब कम करने में स्प्रे',
            'कॉम्बो पैक में सबसे ज़्यादा बचत',
          ],
        },
        {
          id: 'mukhola',
          best: false,
          badge: 'विकल्प 1 · केवल कैप्सूल',
          title: 'MU-KHOLA (60 वेज कैप्सूल)',
          subtitle: '100% प्लांट बेस्ड आयुर्वेदिक सप्लीमेंट',
          image: './images/mukhola_studio_shot_1797848798317.jpg',
          mrp: 1499,
          advancePrice: 699,
          codPrice: 799,
          points: [
            'मुँह खोलने में आसानी के लिए सहायक',
            'लेने में बिल्कुल आसान वेज कैप्सूल',
            '1 महीने का पूरा पैक (60 कैप्सूल)',
          ],
        },
        {
          id: 'spray',
          best: false,
          badge: 'विकल्प 2 · केवल स्प्रे',
          title: 'Addict Beat लिक्विड स्प्रे (50ml)',
          subtitle: 'नेचुरल फ़ॉर्मूला · GMP & ISO प्रमाणित',
          image: './images/addict_beat_studio_shot_1797848797505.jpg',
          mrp: 999,
          advancePrice: 599,
          codPrice: 699,
          points: [
            'गुटखा/तंबाकू की तलब कम करने में सहायक',
            'जेब में रखने लायक आसान 50ml बोतल',
            'साँसों में तुरंत ताज़गी और ठंडक',
          ],
        },
      ],
      videoReviewsHeading: 'ग्राहकों के वीडियो रिव्यूज़',
      videoCarouselHint: 'वीडियो देखने के लिए कार्ड पर क्लिक करें',
      playLabel: '▶ वीडियो देखें',
      photoReviewsHeading: 'ग्राहकों के फ़ोटो रिव्यूज़',
      photoCarouselHint: 'धीरे-धीरे अपने आप आगे बढ़ रहा है (रोकने के लिए छूएँ)',
      prevLabel: 'पिछला',
      nextLabel: 'अगला',
      midCtaTitle: 'देर न करें! आज ही अपना ऑर्डर बुक करें',
      midCtaSubtitle: 'पूरे भारत में घर बैठे सुरक्षित डिलीवरी और कैश ऑन डिलीवरी उपलब्ध',
      benefitsHeading: 'इस प्रोडक्ट के मुख्य फायदे',
      benefits: [
        { title: 'मुँह खोलने में सहूलियत', desc: 'गालों और जबड़े की जकड़न में रोज़ाना आराम और लचीलेपन के लिए सहायक।' },
        { title: 'खाने व बोलने में आसानी', desc: 'नियमित उपयोग से रोज़ के भोजन और बातचीत में सहजता का अनुभव।' },
        { title: 'तलब पर नियंत्रण', desc: 'Addict Beat स्प्रे तंबाकू व गुटखा छोड़ने में मन को ताज़गी व सहारा देता है।' },
        { title: '100% शाकाहारी व सुरक्षित', desc: 'GMP और ISO प्रमाणित शुद्ध जड़ी-बूटियों से तैयार, आसान पैकेजिंग।' },
      ],
      howToHeading: 'इस्तेमाल करने का आसान तरीका',
      steps: [
        { badge: 'स्टेप 1', title: 'MU-KHOLA कैप्सूल', desc: 'सुबह और शाम भोजन के बाद 1-1 कैप्सूल गुनगुने पानी के साथ लें।' },
        { badge: 'स्टेप 2', title: 'Addict Beat स्प्रे', desc: 'जब भी तंबाकू या गुटखा की तलब लगे, मुँह में 2-3 बार स्प्रे करें।' },
        { badge: 'स्टेप 3', title: 'नियमित उपयोग करें', desc: 'अच्छे अनुभव के लिए रोज़ाना समय पर लें और पर्याप्त पानी पिएँ।' },
      ],
      faqHeading: 'अक्सर पूछे जाने वाले सवाल',
      faqs: [
        { q: 'क्या कैश ऑन डिलीवरी (COD) मिलेगी?', a: 'हाँ, पूरे भारत में कैश ऑन डिलीवरी उपलब्ध है। एडवांस पेमेंट करने पर आपको सीधा ₹100 से ₹150 तक का डिस्काउंट मिलता है।' },
        { q: 'ऑर्डर कितने दिन में घर पहुँच जाएगा?', a: 'आमतौर पर 4 से 7 दिनों में सुरक्षित पैकेजिंग के साथ आपके पते पर डिलीवरी हो जाती है।' },
        { q: 'क्या यह पूरी तरह शाकाहारी और सुरक्षित है?', a: 'जी हाँ, यह 100% प्लांट-बेस्ड (शाकाहारी) और GMP व ISO प्रमाणित प्रोडक्ट है।' },
        { q: 'ऑर्डर कैसे करना है?', a: 'ऊपर अपने पसंद के पैक के नीचे हरे "WhatsApp पर ऑर्डर करें" बटन पर क्लिक करें — मैसेज अपने आप बन जाएगा, बस Send कर दें।' },
      ],
      reviewsSpotlightTag: '★ सबसे पहले असली ग्राहकों के वीडियो और फ़ोटो रिव्यूज़ देखें ★',
      orderMsg: function (productTitle, qty, isAdvance, total) {
        var mode = isAdvance ? 'एडवांस पेमेंट (ऑनलाइन डिस्काउंट)' : 'कैश ऑन डिलीवरी (COD)';
        return (
          'नमस्ते! मुझे यह ऑर्डर करना है:\n' +
          'पैक: ' + productTitle + '\n' +
          'मात्रा: ' + qty + '\n' +
          'भुगतान: ' + mode + '\n' +
          'कुल राशि: ₹' + total
        );
      },
    },
    gu: {
      pageTitle: 'MU-KHOLA અને Addict Beat | 100% આયુર્વેદિક',
      brandName: 'MU-KHOLA & Addict Beat',
      topOfferBar: 'ઓનલાઇન એડવાન્સ પેમેન્ટ પર ₹100–₹150 ની સીધી બચત! આખા ભારતમાં કેશ ઓન ડિલિવરી ઉપલબ્ધ',
      langLabel: 'ભાષા પસંદ કરો:',
      inquiryBtn: 'પૂછપરછ / સૂચન',
      inquiryMessage: 'નમસ્તે, મને MU-KHOLA અને Addict Beat વિશે પૂછપરછ / સૂચન જોઈએ છે.',
      nav: [
        { href: '#order-section', label: 'ઓર્ડર કરો' },
        { href: '#reviews', label: 'રિવ્યુઝ' },
        { href: '#benefits', label: 'ફાયદા' },
        { href: '#how-to-use', label: 'વાપરવાની રીત' },
        { href: '#faq', label: 'સવાલો' },
      ],
      heroBadge: '100% આયુર્વેદિક · આખા ભારતમાં ડિલિવરી',
      heroTitle: 'મોઢું ઓછું ખૂલવાની અને તમાકુની તકલીફથી પરેશાન છો?',
      heroSubtitle: 'MU-KHOLA (60 કેપ્સ્યુલ) અને Addict Beat સ્પ્રે (50ml) — સરળ, સુરક્ષિત અને રોજિંદા ઉપયોગ માટે શ્રેષ્ઠ.',
      heroPoints: [
        'આખા ભારતમાં કેશ ઓન ડિલિવરી (COD) ઉપલબ્ધ',
        'એડવાન્સ પેમેન્ટ પર સીધું મોટું ડિસ્કાઉન્ટ',
        '100% શુદ્ધ શાકાહારી · કોઈ આડઅસર નથી',
      ],
      orderNowBtn: 'હમણાં ઓર્ડર કરો',
      watchReviewsBtn: 'વિડિયો રિવ્યુ જુઓ',
      trustItems: [
        { text: 'કેશ ઓન ડિલિવરી ઉપલબ્ધ', cls: 'trust-red' },
        { text: '100% સુરક્ષિત પેકેજિંગ', cls: 'trust-green' },
        { text: 'આખા ભારતમાં ઝડપી ડિલિવરી', cls: 'trust-blue' },
      ],
      orderHeading: 'તમારો પેક પસંદ કરો અને તરત ઓર્ડર કરો',
      orderSubheading: 'નીચે ફોર્મ ભરો અથવા સીધો પેક પસંદ કરી WhatsApp પર ઓર્ડર કરો',
      offerTimerTitle: 'મર્યાદિત સમયની ઓફર! જલ્દી ઓર્ડર કરો',
      offerTimerHoursLabel: 'કલાક',
      offerTimerMinutesLabel: 'મિનિટ',
      offerTimerSecondsLabel: 'સેકન્ડ',
      quickFormTitle: 'સીધું ફોર્મ ભરીને WhatsApp પર મોકલો',
      quickFormNameLabel: 'તમારું નામ *',
      quickFormNamePlaceholder: 'તમારું પૂરું નામ લખો',
      quickFormPhoneLabel: 'મોબાઇલ નંબર *',
      quickFormPhonePlaceholder: '10 અંકનો મોબાઇલ નંબર લખો',
      quickFormAddressLabel: 'પૂરું સરનામું (Address) *',
      quickFormAddressPlaceholder: 'ઘર નંબર, વિસ્તાર/ગામ, શહેર અને પિન કોડ લખો',
      quickFormProductLabel: 'પ્રોડક્ટ પસંદ કરો *',
      quickFormProductPlaceholder: '-- પ્રોડક્ટ પસંદ કરો --',
      quickFormSubmitText: 'WhatsApp પર મોકલો',
      quickFormErrName: 'કૃપા કરીને તમારું નામ લખો.',
      quickFormErrPhone: 'કૃપા કરીને સાચો 10 અંકનો મોબાઇલ નંબર લખો.',
      quickFormErrAddress: 'કૃપા કરીને તમારું પૂરું સરનામું અને પિન કોડ લખો.',
      quickFormErrProduct: 'કૃપા કરીને એક પ્રોડક્ટ પસંદ કરો.',
      quickFormMsg: function (name, phone, address, productTitle) {
        return (
          'નમસ્તે! મારે આ પ્રોડક્ટ જોઈએ છે:\n' +
          'નામ: ' + name + '\n' +
          'મોબાઇલ નંબર: ' + phone + '\n' +
          'સરનામું: ' + address + '\n' +
          'પ્રોડક્ટ: ' + productTitle
        );
      },
      paymentToggleLabel: 'પેમેન્ટ રીત પસંદ કરો (એડવાન્સ પેમેન્ટમાં સસ્તું પડશે):',
      advanceLabel: 'એડવાન્સ પેમેન્ટ',
      advanceSub: 'સૌથી ઓછી કિંમત — તરત બચત!',
      codLabel: 'કેશ ઓન ડિલિવરી (COD)',
      codSub: 'પાર્સલ ઘરે આવે ત્યારે પૈસા આપો',
      totalLabel: 'કુલ રકમ:',
      mrpPrefix: 'MRP: ',
      orderWaBtn: 'WhatsApp પર ઓર્ડર કરો',
      products: [
        {
          id: 'combined',
          best: true,
          badge: 'સૌથી બેસ્ટ ઓફર · આખો કોમ્બો પેક',
          title: 'MU-KHOLA + Addict Beat કોમ્બો',
          subtitle: '60 વેજ કેપ્સ્યુલ + 50ml લિક્વિડ સ્પ્રે (બંને સાથે)',
          image: './images/mukhola_combo_studio_1797848799982.jpg',
          mrp: 2498,
          advancePrice: 1149,
          codPrice: 1299,
          points: [
            'મોઢું ખોલવામાં અને જકડાહટમાં પૂરો સાથ',
            'તમાકુ-ગુટખાની તલપ ઘટાડવામાં સ્પ્રે',
            'કોમ્બો પેકમાં સૌથી વધારે બચત',
          ],
        },
        {
          id: 'mukhola',
          best: false,
          badge: 'વિકલ્પ 1 · ફક્ત કેપ્સ્યુલ',
          title: 'MU-KHOLA (60 વેજ કેપ્સ્યુલ)',
          subtitle: '100% પ્લાન્ટ બેઝ્ડ આયુર્વેદિક સપ્લિમેન્ટ',
          image: './images/mukhola_studio_shot_1797848798317.jpg',
          mrp: 1499,
          advancePrice: 699,
          codPrice: 799,
          points: [
            'મોઢું ખોલવામાં સરળતા માટે સહાયક',
            'લેવામાં બિલકુલ સરળ વેજ કેપ્સ્યુલ',
            '1 મહિનાનો પૂરો પેક (60 કેપ્સ્યુલ)',
          ],
        },
        {
          id: 'spray',
          best: false,
          badge: 'વિકલ્પ 2 · ફક્ત સ્પ્રે',
          title: 'Addict Beat લિક્વિડ સ્પ્રે (50ml)',
          subtitle: 'નેચરલ ફોર્મ્યુલા · GMP & ISO પ્રમાણિત',
          image: './images/addict_beat_studio_shot_1797848797505.jpg',
          mrp: 999,
          advancePrice: 599,
          codPrice: 699,
          points: [
            'ગુટખા/તમાકુની તલપ ઘટાડવામાં સહાયક',
            'ખિસ્સામાં રાખી શકાય તેવી 50ml બોટલ',
            'શ્વાસમાં તરત તાજગી અને ઠંડક',
          ],
        },
      ],
      videoReviewsHeading: 'ગ્રાહકોના વિડિયો રિવ્યુઝ',
      videoCarouselHint: 'વિડિયો જોવા માટે કાર્ડ પર ક્લિક કરો',
      playLabel: '▶ વિડિયો જુઓ',
      photoReviewsHeading: 'ગ્રાહકોના ફોટો રિવ્યુઝ',
      photoCarouselHint: 'ધીમે ધીમે આપમેળે આગળ વધી રહ્યું છે (રોકવા માટે ટચ કરો)',
      prevLabel: 'પાછળ',
      nextLabel: 'આગળ',
      midCtaTitle: 'મોડું ન કરો! આજે જ તમારો ઓર્ડર બુક કરો',
      midCtaSubtitle: 'આખા ભારતમાં ઘરે બેઠા સુરક્ષિત ડિલિવરી અને કેશ ઓન ડિલિવરી ઉપલબ્ધ',
      benefitsHeading: 'આ પ્રોડક્ટના મુખ્ય ફાયદા',
      benefits: [
        { title: 'મોઢું ખોલવામાં સરળતા', desc: 'ગાલ અને જડબાની જકડાહટમાં રોજિંદા આરામ અને લવચીકતા માટે સહાયક.' },
        { title: 'જમવામાં અને બોલવામાં સહજતા', desc: 'નિયમિત ઉપયોગથી રોજના ભોજન અને વાતચીતમાં સારો અનુભવ.' },
        { title: 'તલપ પર નિયંત્રણ', desc: 'Addict Beat સ્પ્રે તમાકુ અને ગુટખા છોડવામાં તાજગી અને સહાય આપે છે.' },
        { title: '100% શાકાહારી અને સુરક્ષિત', desc: 'GMP અને ISO પ્રમાણિત શુદ્ધ ઔષધિઓથી તૈયાર, સારી પેકેજિંગ.' },
      ],
      howToHeading: 'વાપરવાની સરળ રીત',
      steps: [
        { badge: 'સ્ટેપ 1', title: 'MU-KHOLA કેપ્સ્યુલ', desc: 'સવારે અને સાંજે જમ્યા પછી 1-1 કેપ્સ્યુલ હુંફાળા પાણી સાથે લો.' },
        { badge: 'સ્ટેપ 2', title: 'Addict Beat સ્પ્રે', desc: 'જ્યારે પણ તમાકુ કે ગુટખાની તલપ લાગે ત્યારે મોઢામાં 2-3 વાર સ્પ્રે કરો.' },
        { badge: 'સ્ટેપ 3', title: 'નિયમિત ઉપયોગ કરો', desc: 'સારા અનુભવ માટે રોજ સમયસર લો અને પૂરતું પાણી પીઓ.' },
      ],
      faqHeading: 'વારંવાર પૂછાતા સવાલો',
      faqs: [
        { q: 'શું કેશ ઓન ડિલિવરી (COD) મળશે?', a: 'હા, આખા ભારતમાં કેશ ઓન ડિલિવરી ઉપલબ્ધ છે. એડવાન્સ પેમેન્ટ કરવાથી ₹100 થી ₹150 સુધીની સીધી બચત થાય છે.' },
        { q: 'ઓર્ડર કેટલા દિવસમાં ઘરે આવશે?', a: 'સામાન્ય રીતે 4 થી 7 દિવસમાં સુરક્ષિત પેકેજિંગ સાથે તમારા સરનામે ડિલિવરી થઈ જાય છે.' },
        { q: 'શું આ સંપૂર્ણ શાકાહારી અને સુરક્ષિત છે?', a: 'હા, આ 100% પ્લાન્ટ-બેઝ્ડ (શાકાહારી) અને GMP & ISO પ્રમાણિત પ્રોડક્ટ છે.' },
        { q: 'ઓર્ડર કેવી રીતે કરવો?', a: 'ઉપર તમારા પસંદ કરેલા પેક નીચે લીલા "WhatsApp પર ઓર્ડર કરો" બટન પર ક્લિક કરો — મેસેજ આપમેળે બની જશે, ફક્ત Send કરી દો.' },
      ],
      reviewsSpotlightTag: '★ સૌથી પહેલા સાચા ગ્રાહકોના વિડિયો અને ફોટો રિવ્યુઝ જુઓ ★',
      orderMsg: function (productTitle, qty, isAdvance, total) {
        var mode = isAdvance ? 'એડવાન્સ પેમેન્ટ (ઓનલાઇન ડિસ્કાઉન્ટ)' : 'કેશ ઓન ડિલિવરી (COD)';
        return (
          'નમસ્તે! મારે આ ઓર્ડર કરવો છે:\n' +
          'પેક: ' + productTitle + '\n' +
          'જથ્થો: ' + qty + '\n' +
          'પેમેન્ટ: ' + mode + '\n' +
          'કુલ રકમ: ₹' + total
        );
      },
    },
    en: {
      pageTitle: 'MU-KHOLA & Addict Beat | 100% Herbal',
      brandName: 'MU-KHOLA & Addict Beat',
      topOfferBar: 'Save ₹100–₹150 Instantly on Advance Pay! Cash on Delivery Available All Over India',
      langLabel: 'Select Language:',
      inquiryBtn: 'Inquiry / Suggest',
      inquiryMessage: 'Hello, I have an inquiry / would like suggestions about MU-KHOLA and Addict Beat.',
      nav: [
        { href: '#order-section', label: 'Order Now' },
        { href: '#reviews', label: 'Reviews' },
        { href: '#benefits', label: 'Benefits' },
        { href: '#how-to-use', label: 'How to Use' },
        { href: '#faq', label: 'FAQ' },
      ],
      heroBadge: '100% Herbal · All India Delivery',
      heroTitle: 'Trouble Opening Mouth or Tobacco Cravings?',
      heroSubtitle: 'MU-KHOLA (60 Capsules) & Addict Beat Spray (50ml) — simple, safe, and easy for daily use.',
      heroPoints: [
        'Cash on Delivery (COD) Available Across India',
        'Big Instant Discount on Advance Payment',
        '100% Plant-Based Veg · Easy Daily Routine',
      ],
      orderNowBtn: 'ORDER NOW',
      watchReviewsBtn: 'WATCH VIDEO REVIEWS',
      trustItems: [
        { text: 'Cash on Delivery Available', cls: 'trust-red' },
        { text: '100% Safe Packaging', cls: 'trust-green' },
        { text: 'Fast All-India Delivery', cls: 'trust-blue' },
      ],
      orderHeading: 'Choose Your Pack & Order Now',
      orderSubheading: 'Fill the form below or choose your pack to order on WhatsApp',
      offerTimerTitle: 'Limited Time Offer! Hurry Up',
      offerTimerHoursLabel: 'Hours',
      offerTimerMinutesLabel: 'Minutes',
      offerTimerSecondsLabel: 'Seconds',
      quickFormTitle: 'Fill Form & Send on WhatsApp',
      quickFormNameLabel: 'Your Name *',
      quickFormNamePlaceholder: 'Enter your full name',
      quickFormPhoneLabel: 'Phone Number *',
      quickFormPhonePlaceholder: 'Enter 10-digit mobile number',
      quickFormAddressLabel: 'Full Address *',
      quickFormAddressPlaceholder: 'House No., Street/Village, City, State & Pin Code',
      quickFormProductLabel: 'Select Product *',
      quickFormProductPlaceholder: '-- Select Product --',
      quickFormSubmitText: 'Send on WhatsApp',
      quickFormErrName: 'Please enter your name.',
      quickFormErrPhone: 'Please enter a valid 10-digit phone number.',
      quickFormErrAddress: 'Please enter your full delivery address.',
      quickFormErrProduct: 'Please select a product.',
      quickFormMsg: function (name, phone, address, productTitle) {
        return (
          'Hello! I would like to inquire/order this product:\n' +
          'Name: ' + name + '\n' +
          'Phone Number: ' + phone + '\n' +
          'Address: ' + address + '\n' +
          'Product: ' + productTitle
        );
      },
      paymentToggleLabel: 'Select Payment Option (Advance Pay saves more):',
      advanceLabel: 'Advance Pay',
      advanceSub: 'Lowest Price — Save Instantly!',
      codLabel: 'Cash on Delivery (COD)',
      codSub: 'Pay when parcel arrives at home',
      totalLabel: 'Total:',
      mrpPrefix: 'MRP: ',
      orderWaBtn: 'Order on WhatsApp',
      products: [
        {
          id: 'combined',
          best: true,
          badge: 'BEST OFFER · COMPLETE COMBO',
          title: 'MU-KHOLA + Addict Beat Combo',
          subtitle: '60 Veg Capsules + 50ml Liquid Spray (Both)',
          image: './images/mukhola_combo_studio_1797848799982.jpg',
          mrp: 2498,
          advancePrice: 1149,
          codPrice: 1299,
          points: [
            'Complete daily support for mouth opening',
            'Spray helps manage tobacco/gutkha cravings',
            'Maximum savings in the combo pack',
          ],
        },
        {
          id: 'mukhola',
          best: false,
          badge: 'OPTION 1 · CAPSULES ONLY',
          title: 'MU-KHOLA (60 Veg Capsules)',
          subtitle: '100% Plant-Based Ayurvedic Supplement',
          image: './images/mukhola_studio_shot_1797848798317.jpg',
          mrp: 1499,
          advancePrice: 699,
          codPrice: 799,
          points: [
            'Supports comfortable mouth opening',
            'Easy-to-swallow vegetarian capsules',
            'Full 1-month pack (60 capsules)',
          ],
        },
        {
          id: 'spray',
          best: false,
          badge: 'OPTION 2 · SPRAY ONLY',
          title: 'Addict Beat Liquid Spray (50ml)',
          subtitle: 'Natural Formula · GMP & ISO Certified',
          image: './images/addict_beat_studio_shot_1797848797505.jpg',
          mrp: 999,
          advancePrice: 599,
          codPrice: 699,
          points: [
            'Helps ease tobacco & gutkha cravings',
            'Pocket-friendly 50ml spray bottle',
            'Instant cool, fresh breath anywhere',
          ],
        },
      ],
      videoReviewsHeading: 'Customer Video Reviews',
      videoCarouselHint: 'Tap any card to play video review',
      playLabel: '▶ Play Video',
      photoReviewsHeading: 'Customer Photo Reviews',
      photoCarouselHint: 'Slowly auto-scrolling (touch or hover to pause)',
      prevLabel: 'Previous',
      nextLabel: 'Next',
      midCtaTitle: 'Don’t Wait! Book Your Order Today',
      midCtaSubtitle: 'Safe home delivery and Cash on Delivery available across India',
      benefitsHeading: 'Key Benefits',
      benefits: [
        { title: 'Mouth Opening Support', desc: 'Supports daily comfort and flexibility in cheeks and jaw tightness.' },
        { title: 'Easier Eating & Talking', desc: 'Regular use helps make meals and everyday talking more comfortable.' },
        { title: 'Craving Control Support', desc: 'Addict Beat Spray gives quick freshness when tobacco or gutkha urges hit.' },
        { title: '100% Veg & Safe', desc: 'GMP & ISO certified plant-based formula with neat, safe packaging.' },
      ],
      howToHeading: 'Simple How To Use',
      steps: [
        { badge: 'STEP 1', title: 'MU-KHOLA Capsules', desc: 'Take 1 capsule morning and 1 capsule evening after meals with warm water.' },
        { badge: 'STEP 2', title: 'Addict Beat Spray', desc: 'Use 2–3 sprays in mouth whenever you feel tobacco or gutkha cravings.' },
        { badge: 'STEP 3', title: 'Stay Regular', desc: 'Follow daily on time and drink plenty of water for best experience.' },
      ],
      faqHeading: 'Frequently Asked Questions',
      faqs: [
        { q: 'Is Cash on Delivery (COD) available?', a: 'Yes, COD is available across India. Choosing Advance Pay gives you an instant ₹100 to ₹150 discount.' },
        { q: 'How many days does delivery take?', a: 'Orders usually arrive safely at your address within 4 to 7 days.' },
        { q: 'Is it vegetarian and safe?', a: 'Yes, it is 100% plant-based vegetarian and GMP & ISO certified.' },
        { q: 'How do I place an order?', a: 'Tap the green "Order on WhatsApp" button on your pack above — your message opens ready to send.' },
      ],
      reviewsSpotlightTag: '★ Watch Real Customer Video & Photo Reviews First ★',
      orderMsg: function (productTitle, qty, isAdvance, total) {
        var mode = isAdvance ? 'Advance Pay (Online Discount)' : 'Cash on Delivery (COD)';
        return (
          'Hello! I want to order:\n' +
          'Pack: ' + productTitle + '\n' +
          'Quantity: ' + qty + '\n' +
          'Payment: ' + mode + '\n' +
          'Total: ₹' + total
        );
      },
    },
  };

  // State — Default language MUST be Hindi ('hi')
  var state = {
    lang: 'hi',
    paymentMode: 'advance', // 'advance' | 'cod'
    qty: { combined: 1, mukhola: 1, spray: 1 },
    activeVideoIdx: null,
    openFaqIdx: 0,
  };

  function waUrl(message) {
    return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function setText(id, text) {
    var el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  function initIcons() {
    document.querySelectorAll('.wa-icon').forEach(function (el) {
      el.innerHTML = WA_ICON_SVG;
    });
  }

  function renderLangSwitchers() {
    var langs = [
      { code: 'hi', label: 'हिंदी' },
      { code: 'gu', label: 'ગુજરાતી' },
      { code: 'en', label: 'English' },
    ];
    ['topLangSwitcher'].forEach(function (containerId) {
      var wrap = document.getElementById(containerId);
      if (!wrap) return;
      wrap.innerHTML = langs
        .map(function (l) {
          var active = state.lang === l.code ? ' active' : '';
          return (
            '<button type="button" class="lang-btn' +
            active +
            '" data-lang="' +
            l.code +
            '">' +
            l.label +
            '</button>'
          );
        })
        .join('');
    });
  }

  function renderQuickOrderForm() {
    var c = COPY[state.lang];
    setText('offerTimerTitle', c.offerTimerTitle);
    setText('offerTimerHoursLabel', c.offerTimerHoursLabel);
    setText('offerTimerMinutesLabel', c.offerTimerMinutesLabel);
    setText('offerTimerSecondsLabel', c.offerTimerSecondsLabel);
    setText('quickFormTitle', c.quickFormTitle);
    setText('quickFormNameLabel', c.quickFormNameLabel);
    setText('quickFormPhoneLabel', c.quickFormPhoneLabel);
    setText('quickFormAddressLabel', c.quickFormAddressLabel);
    setText('quickFormProductLabel', c.quickFormProductLabel);
    setText('quickFormSubmitText', c.quickFormSubmitText);

    var nameInput = document.getElementById('orderUserName');
    if (nameInput) nameInput.placeholder = c.quickFormNamePlaceholder;

    var phoneInput = document.getElementById('orderUserPhone');
    if (phoneInput) phoneInput.placeholder = c.quickFormPhonePlaceholder;

    var addrInput = document.getElementById('orderUserAddress');
    if (addrInput) addrInput.placeholder = c.quickFormAddressPlaceholder;

    var select = document.getElementById('orderProductSelect');
    if (select) {
      var prevVal = select.value;
      select.innerHTML =
        '<option value="">' +
        escapeHtml(c.quickFormProductPlaceholder) +
        '</option>' +
        c.products
          .map(function (p) {
            return (
              '<option value="' +
              escapeHtml(p.id) +
              '">' +
              escapeHtml(p.title) +
              '</option>'
            );
          })
          .join('');
      if (prevVal) select.value = prevVal;
    }

    var errEl = document.getElementById('quickFormError');
    if (errEl) {
      errEl.hidden = true;
      errEl.textContent = '';
    }
  }

  function renderProducts() {
    var c = COPY[state.lang];
    var isAdvance = state.paymentMode === 'advance';

    // Payment Mode Toggle
    var toggle = document.getElementById('paymentToggle');
    if (toggle) {
      toggle.innerHTML =
        '<button type="button" class="pay-mode-btn ' +
        (isAdvance ? 'active-advance' : '') +
        '" data-pay="advance">' +
        '<span>&#9989; ' +
        escapeHtml(c.advanceLabel) +
        '</span>' +
        '<span class="pay-sub">' +
        escapeHtml(c.advanceSub) +
        '</span></button>' +
        '<button type="button" class="pay-mode-btn ' +
        (!isAdvance ? 'active-cod' : '') +
        '" data-pay="cod">' +
        '<span>&#128666; ' +
        escapeHtml(c.codLabel) +
        '</span>' +
        '<span class="pay-sub">' +
        escapeHtml(c.codSub) +
        '</span></button>';
    }

    var grid = document.getElementById('productsGrid');
    if (!grid) return;
    productTrackEl = grid;

    var buildCard = function (p, isDup) {
      return (
        '<article class="product-card' +
        (p.best ? ' is-best' : '') +
        (isDup ? ' product-card-dup' : '') +
        '"' +
        (isDup ? ' aria-hidden="true"' : '') +
        '>' +
        '<div class="product-top-badge">' +
        escapeHtml(p.badge) +
        '</div>' +
        '<div class="product-photo-wrap">' +
        '<img src="' +
        p.image +
        '" alt="' +
        escapeHtml(p.title) +
        '" class="product-photo" loading="lazy" />' +
        '</div>' +
        '<div class="product-body">' +
        '<h3 class="product-title">' +
        escapeHtml(p.title) +
        '</h3>' +
        '<p class="product-subtitle">' +
        escapeHtml(p.subtitle) +
        '</p>' +
        '<ul class="product-points">' +
        p.points
          .map(function (pt) {
            return (
              '<li><span class="dot-check">&#10004;</span><span>' +
              escapeHtml(pt) +
              '</span></li>'
            );
          })
          .join('') +
        '</ul>' +
        '<div class="mrp-line">' +
        escapeHtml(c.mrpPrefix) +
        '₹' +
        p.mrp.toLocaleString('en-IN') +
        '</div>' +
        '<div class="dual-price-grid">' +
        '<div class="price-box price-box-advance">' +
        '<span class="price-box-label">' +
        escapeHtml(c.advanceLabel) +
        '</span>' +
        '<span class="price-box-value">₹' +
        p.advancePrice.toLocaleString('en-IN') +
        '</span></div>' +
        '<div class="price-box price-box-cod">' +
        '<span class="price-box-label">COD</span>' +
        '<span class="price-box-value">₹' +
        p.codPrice.toLocaleString('en-IN') +
        '</span></div>' +
        '</div>' +
        '</div>' +
        '</article>'
      );
    };

    var originals = c.products.map(function (p) {
      return buildCard(p, false);
    });
    var duplicates = c.products.map(function (p) {
      return buildCard(p, true);
    });
    grid.innerHTML = originals.concat(duplicates).join('');
    productScrollFloat = 0;
    grid.scrollLeft = 0;
  }

  var productTrackEl = null;
  var productRafId = null;
  var productScrollFloat = 0;
  var productLastTime = 0;
  var productHoverPaused = false;
  var productManualPause = false;
  var productResumeTimer = null;

  function getProductLoopWidth() {
    if (!productTrackEl) return 0;
    var count = COPY[state.lang].products.length;
    var first = productTrackEl.children[0];
    var loopStart = productTrackEl.children[count];
    if (first && loopStart && loopStart.offsetLeft > first.offsetLeft) {
      return loopStart.offsetLeft - first.offsetLeft;
    }
    return 0;
  }

  function productAutoStep(now) {
    var dt = Math.min(0.05, Math.max(0, (now - productLastTime) / 1000));
    productLastTime = now;

    if (
      productTrackEl &&
      !productHoverPaused &&
      !productManualPause &&
      !isAnyModalOpen()
    ) {
      var loopWidth = getProductLoopWidth();
      if (loopWidth > 0 && productTrackEl.scrollWidth > productTrackEl.clientWidth + 8) {
        productScrollFloat += 26 * dt;
        if (productScrollFloat >= loopWidth) {
          productScrollFloat -= loopWidth;
        }
        productTrackEl.scrollLeft = productScrollFloat;
      }
    }

    productRafId = window.requestAnimationFrame(productAutoStep);
  }

  function startProductAutoScroll() {
    if (productRafId) window.cancelAnimationFrame(productRafId);
    productLastTime = performance.now();
    productRafId = window.requestAnimationFrame(productAutoStep);
  }

  function pauseProductBriefly(ms) {
    productManualPause = true;
    if (productResumeTimer) window.clearTimeout(productResumeTimer);
    productResumeTimer = window.setTimeout(function () {
      if (productTrackEl) {
        var lw = getProductLoopWidth();
        if (lw > 0 && productTrackEl.scrollLeft >= lw) {
          productTrackEl.scrollLeft = productTrackEl.scrollLeft % lw;
        }
        productScrollFloat = productTrackEl.scrollLeft;
      }
      productManualPause = false;
    }, ms || 1200);
  }

  function renderVideoReviews() {
    var c = COPY[state.lang];
    var list = VIDEO_ITEMS[state.lang];
    var track = document.getElementById('videoTrack');
    if (!track) return;

    track.innerHTML = list
      .map(function (v, idx) {
        return (
          '<button type="button" class="video-card" data-video-idx="' +
          idx +
          '">' +
          '<div class="video-thumb-wrap">' +
          '<img src="' +
          v.thumbnail +
          '" alt="' +
          escapeHtml(v.name) +
          '" class="video-thumb" loading="lazy" />' +
          '</div>' +
          '<div class="video-card-body">' +
          '<p class="review-quote">“' +
          escapeHtml(v.quote) +
          '”</p>' +
          '<div class="video-card-footer">' +
          '<span class="review-user-name">' +
          escapeHtml(v.name) +
          '</span>' +
          '<span class="play-pill">' +
          escapeHtml(c.playLabel) +
          '</span>' +
          '</div>' +
          '</div>' +
          '</button>'
        );
      })
      .join('');
  }

  // Continuous slow smooth auto-scroll for Photo Reviews
  var photoTrackEl = null;
  var photoRafId = null;
  var photoScrollFloat = 0;
  var photoLastTime = 0;
  var photoHoverPaused = false;
  var photoManualPause = false;
  var photoResumeTimer = null;

  function getPhotoLoopWidth() {
    if (!photoTrackEl) return 0;
    var count = PHOTO_REVIEWS[state.lang].length;
    var first = photoTrackEl.children[0];
    var loopStart = photoTrackEl.children[count];
    if (first && loopStart) {
      return loopStart.offsetLeft - first.offsetLeft;
    }
    return photoTrackEl.scrollWidth / 2;
  }

  function isAnyModalOpen() {
    var vm = document.getElementById('videoModal');
    var pm = document.getElementById('photoModal');
    return (vm && !vm.hidden) || (pm && !pm.hidden);
  }

  function photoAutoStep(now) {
    var dt = Math.min(0.05, Math.max(0, (now - photoLastTime) / 1000));
    photoLastTime = now;

    if (
      photoTrackEl &&
      !photoHoverPaused &&
      !photoManualPause &&
      !isAnyModalOpen()
    ) {
      var loopWidth = getPhotoLoopWidth();
      if (loopWidth > 0 && photoTrackEl.scrollWidth > photoTrackEl.clientWidth + 8) {
        photoScrollFloat += 36 * dt;
        if (photoScrollFloat >= loopWidth) {
          photoScrollFloat -= loopWidth;
        }
        photoTrackEl.scrollLeft = photoScrollFloat;
      }
    }

    photoRafId = window.requestAnimationFrame(photoAutoStep);
  }

  function startPhotoAutoScroll() {
    if (photoRafId) window.cancelAnimationFrame(photoRafId);
    photoLastTime = performance.now();
    photoRafId = window.requestAnimationFrame(photoAutoStep);
  }

  function pausePhotoBriefly(ms) {
    photoManualPause = true;
    if (photoResumeTimer) window.clearTimeout(photoResumeTimer);
    photoResumeTimer = window.setTimeout(function () {
      if (photoTrackEl) {
        var lw = getPhotoLoopWidth();
        if (lw > 0 && photoTrackEl.scrollLeft >= lw) {
          photoTrackEl.scrollLeft = photoTrackEl.scrollLeft % lw;
        }
        photoScrollFloat = photoTrackEl.scrollLeft;
      }
      photoManualPause = false;
    }, ms || 1200);
  }

  function renderPhotoReviews() {
    var list = PHOTO_REVIEWS[state.lang];
    photoTrackEl = document.getElementById('photoTrack');
    if (!photoTrackEl) return;

    var cardsHtml = '';
    for (var copyIdx = 0; copyIdx < 2; copyIdx++) {
      cardsHtml += list
        .map(function (r, idx) {
          return (
            '<figure class="photo-card"' +
            (copyIdx === 1 ? ' aria-hidden="true"' : '') +
            '>' +
            '<button type="button" class="photo-card-img-btn" data-photo-idx="' +
            idx +
            '"' +
            (copyIdx === 1 ? ' tabindex="-1"' : '') +
            '>' +
            '<img src="' +
            r.image +
            '" alt="' +
            escapeHtml(r.author) +
            '" class="photo-card-img" loading="lazy" />' +
            '</button>' +
            '<div class="photo-card-body">' +
            '<blockquote class="review-quote">“' +
            escapeHtml(r.quote) +
            '”</blockquote>' +
            '<figcaption class="photo-card-name">' +
            escapeHtml(r.author) +
            '</figcaption>' +
            '</div>' +
            '</figure>'
          );
        })
        .join('');
    }
    photoTrackEl.innerHTML = cardsHtml;
    photoScrollFloat = 0;
    photoTrackEl.scrollLeft = 0;
  }

  function renderFaqs() {
    var c = COPY[state.lang];
    var list = document.getElementById('faqList');
    if (!list) return;

    list.innerHTML = c.faqs
      .map(function (f, idx) {
        var open = state.openFaqIdx === idx;
        return (
          '<div class="faq-item">' +
          '<button type="button" class="faq-q-btn" data-faq-idx="' +
          idx +
          '" aria-expanded="' +
          open +
          '">' +
          '<span>' +
          escapeHtml(f.q) +
          '</span>' +
          '<span>' +
          (open ? '&#8722;' : '&#43;') +
          '</span>' +
          '</button>' +
          '<div class="faq-answer"' +
          (open ? '' : ' hidden') +
          '>' +
          escapeHtml(f.a) +
          '</div>' +
          '</div>'
        );
      })
      .join('');
  }

  function renderAll() {
    var c = COPY[state.lang];
    document.documentElement.lang = state.lang;
    document.title = c.pageTitle;

    setText('topOfferBar', c.topOfferBar);
    setText('headerBrandName', c.brandName);
    setText('headerOrderText', c.orderNowBtn);
    setText('floatingOrderText', c.orderNowBtn);
    setText('langLabel', c.langLabel);

    // Header & Mobile Nav
    var navHtml = c.nav
      .map(function (item) {
        return '<a href="' + item.href + '">' + escapeHtml(item.label) + '</a>';
      })
      .join('');
    var headerNav = document.getElementById('headerNav');
    if (headerNav) headerNav.innerHTML = navHtml;

    var mobileMenu = document.getElementById('mobileMenu');
    if (mobileMenu) {
      mobileMenu.innerHTML =
        c.nav
          .map(function (item) {
            return '<a href="' + item.href + '">' + escapeHtml(item.label) + '</a>';
          })
          .join('') +
        '<a href="#order-section" class="mobile-order-link">' +
        escapeHtml(c.orderNowBtn) +
        '</a>';
    }

    // Hero section now uses image-only auto-scrolling banners (5s per slide)

    // Trust strip
    var trustGrid = document.getElementById('trustGrid');
    if (trustGrid) {
      trustGrid.innerHTML = c.trustItems
        .map(function (item) {
          return (
            '<div class="trust-item ' +
            item.cls +
            '">' +
            escapeHtml(item.text) +
            '</div>'
          );
        })
        .join('');
    }

    // Order section headings & quick form
    setText('orderHeading', c.orderHeading);
    setText('orderSubheading', c.orderSubheading);
    setText('paymentToggleLabel', c.paymentToggleLabel);
    renderQuickOrderForm();

    // Reviews headings
    setText('videoReviewsHeading', c.videoReviewsHeading);
    setText('videoCarouselHint', c.videoCarouselHint);
    setText('photoReviewsHeading', c.photoReviewsHeading);
    setText('photoCarouselHint', c.photoCarouselHint);
    setText('videoModalPrev', '❮ ' + c.prevLabel);
    setText('videoModalNext', c.nextLabel + ' ❯');

    // Mid CTA
    setText('midCtaTitle', c.midCtaTitle);
    setText('midCtaSubtitle', c.midCtaSubtitle);
    setText('midCtaOrderBtn', c.orderNowBtn);

    // Benefits
    setText('benefitsHeading', c.benefitsHeading);
    setText('benefitsOrderBtn', c.orderNowBtn);
    var benefitsGrid = document.getElementById('benefitsGrid');
    if (benefitsGrid) {
      benefitsGrid.innerHTML = c.benefits
        .map(function (b, i) {
          return (
            '<div class="benefit-card">' +
            '<span class="benefit-num">' +
            (i + 1) +
            '</span>' +
            '<div><h3>' +
            escapeHtml(b.title) +
            '</h3><p>' +
            escapeHtml(b.desc) +
            '</p></div></div>'
          );
        })
        .join('');
    }

    // How To Use
    setText('howToHeading', c.howToHeading);
    setText('howToOrderBtn', c.orderNowBtn);
    var stepsGrid = document.getElementById('stepsGrid');
    if (stepsGrid) {
      stepsGrid.innerHTML = c.steps
        .map(function (s) {
          return (
            '<div class="step-card">' +
            '<span class="step-badge">' +
            escapeHtml(s.badge) +
            '</span>' +
            '<h3>' +
            escapeHtml(s.title) +
            '</h3>' +
            '<p>' +
            escapeHtml(s.desc) +
            '</p></div>'
          );
        })
        .join('');
    }

    // FAQ
    setText('faqHeading', c.faqHeading);
    setText('faqOrderBtn', c.orderNowBtn);

    // Reviews Spotlight Tag & CTA
    setText('reviewsSpotlightTag', c.reviewsSpotlightTag);
    setText('reviewsOrderBtn', c.orderNowBtn);

    renderLangSwitchers();
    renderProducts();
    renderVideoReviews();
    renderPhotoReviews();
    renderFaqs();
  }

  // Video Modal Controls
  function openVideoModal(idx) {
    var list = VIDEO_ITEMS[state.lang];
    var v = list[idx];
    if (!v) return;
    state.activeVideoIdx = idx;

    var modal = document.getElementById('videoModal');
    var player = document.getElementById('modalVideoPlayer');
    setText('videoModalName', v.name);
    setText('videoModalQuote', '“' + v.quote + '”');
    if (player) {
      player.poster = v.thumbnail;
      player.src = v.videoUrl;
      player.load();
      player.play().catch(function () {});
    }
    if (modal) modal.hidden = false;
  }

  function closeVideoModal() {
    var modal = document.getElementById('videoModal');
    var player = document.getElementById('modalVideoPlayer');
    if (player) {
      player.pause();
      player.removeAttribute('src');
      player.load();
    }
    if (modal) modal.hidden = true;
    state.activeVideoIdx = null;
  }

  // Photo Modal Controls
  function openPhotoModal(idx) {
    var r = PHOTO_REVIEWS[state.lang][idx];
    if (!r) return;
    var modal = document.getElementById('photoModal');
    var img = document.getElementById('modalPhotoImg');
    setText('photoModalName', r.author);
    setText('photoModalQuote', '“' + r.quote + '”');
    if (img) {
      img.src = r.image;
      img.alt = r.author;
    }
    if (modal) modal.hidden = false;
  }

  function closePhotoModal() {
    var modal = document.getElementById('photoModal');
    if (modal) modal.hidden = true;
  }

  // Event Delegation & Initialization
  document.addEventListener('click', function (e) {
    var langBtn = e.target.closest('[data-lang]');
    if (langBtn) {
      state.lang = langBtn.getAttribute('data-lang');
      renderAll();
      return;
    }

    var payBtn = e.target.closest('[data-pay]');
    if (payBtn) {
      state.paymentMode = payBtn.getAttribute('data-pay');
      renderProducts();
      return;
    }

    var qtyBtn = e.target.closest('[data-qty-id]');
    if (qtyBtn) {
      var id = qtyBtn.getAttribute('data-qty-id');
      var delta = parseInt(qtyBtn.getAttribute('data-delta'), 10);
      var next = (state.qty[id] || 1) + delta;
      state.qty[id] = Math.max(1, Math.min(10, next));
      renderProducts();
      return;
    }

    var videoCard = e.target.closest('[data-video-idx]');
    if (videoCard) {
      openVideoModal(parseInt(videoCard.getAttribute('data-video-idx'), 10));
      return;
    }

    var photoBtn = e.target.closest('[data-photo-idx]');
    if (photoBtn) {
      openPhotoModal(parseInt(photoBtn.getAttribute('data-photo-idx'), 10));
      return;
    }

    var orderFormLink = e.target.closest('a[href="#quickOrderForm"]');
    if (orderFormLink) {
      var formEl = document.getElementById('quickOrderForm');
      if (formEl) {
        e.preventDefault();
        formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        var nameInput = document.getElementById('orderUserName');
        if (nameInput) {
          window.setTimeout(function () {
            nameInput.focus({ preventScroll: true });
          }, 450);
        }
      }
      return;
    }

    var faqBtn = e.target.closest('[data-faq-idx]');
    if (faqBtn) {
      var fIdx = parseInt(faqBtn.getAttribute('data-faq-idx'), 10);
      state.openFaqIdx = state.openFaqIdx === fIdx ? -1 : fIdx;
      renderFaqs();
      return;
    }

    if (e.target.id === 'videoModal') closeVideoModal();
    if (e.target.id === 'photoModal') closePhotoModal();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeVideoModal();
      closePhotoModal();
    }
  });

  function wireStaticControls() {
    var menuToggle = document.getElementById('menuToggleBtn');
    var mobileMenu = document.getElementById('mobileMenu');
    if (menuToggle && mobileMenu) {
      menuToggle.addEventListener('click', function () {
        var nextHidden = !mobileMenu.hidden;
        mobileMenu.hidden = nextHidden;
        menuToggle.setAttribute('aria-expanded', String(!nextHidden));
      });
      mobileMenu.addEventListener('click', function (e) {
        if (e.target.closest('a')) {
          mobileMenu.hidden = true;
          menuToggle.setAttribute('aria-expanded', 'false');
        }
      });
    }

    var vClose = document.getElementById('videoModalClose');
    var vPrev = document.getElementById('videoModalPrev');
    var vNext = document.getElementById('videoModalNext');
    if (vClose) vClose.addEventListener('click', closeVideoModal);
    if (vPrev) {
      vPrev.addEventListener('click', function () {
        if (state.activeVideoIdx === null) return;
        var len = VIDEO_ITEMS[state.lang].length;
        openVideoModal((state.activeVideoIdx - 1 + len) % len);
      });
    }
    if (vNext) {
      vNext.addEventListener('click', function () {
        if (state.activeVideoIdx === null) return;
        var len = VIDEO_ITEMS[state.lang].length;
        openVideoModal((state.activeVideoIdx + 1) % len);
      });
    }

    var pClose = document.getElementById('photoModalClose');
    if (pClose) pClose.addEventListener('click', closePhotoModal);

    // Video Carousel Arrows
    var vTrack = document.getElementById('videoTrack');
    var vPrevBtn = document.getElementById('videoPrevBtn');
    var vNextBtn = document.getElementById('videoNextBtn');
    if (vTrack && vPrevBtn && vNextBtn) {
      vPrevBtn.addEventListener('click', function () {
        if (vTrack.scrollLeft <= 8) vTrack.scrollLeft = vTrack.scrollWidth;
        else vTrack.scrollBy({ left: -290, behavior: 'smooth' });
      });
      vNextBtn.addEventListener('click', function () {
        if (vTrack.scrollLeft + vTrack.clientWidth >= vTrack.scrollWidth - 8) {
          vTrack.scrollLeft = 0;
        } else {
          vTrack.scrollBy({ left: 290, behavior: 'smooth' });
        }
      });
    }

    // Photo Carousel Arrows & Pause/Resume
    var pTrack = document.getElementById('photoTrack');
    var pPrevBtn = document.getElementById('photoPrevBtn');
    var pNextBtn = document.getElementById('photoNextBtn');
    if (pTrack) {
      pTrack.addEventListener('mouseenter', function () {
        photoHoverPaused = true;
      });
      pTrack.addEventListener('mouseleave', function () {
        photoScrollFloat = pTrack.scrollLeft;
        photoHoverPaused = false;
      });
      pTrack.addEventListener('touchstart', function () {
        if (photoResumeTimer) window.clearTimeout(photoResumeTimer);
        photoHoverPaused = true;
      }, { passive: true });
      pTrack.addEventListener('touchend', function () {
        photoHoverPaused = false;
        pausePhotoBriefly(1200);
      }, { passive: true });
    }
    if (pTrack && pPrevBtn && pNextBtn) {
      pPrevBtn.addEventListener('click', function () {
        pausePhotoBriefly(900);
        var lw = getPhotoLoopWidth();
        if (pTrack.scrollLeft <= 8 && lw > 0) pTrack.scrollLeft = lw;
        pTrack.scrollBy({ left: -330, behavior: 'smooth' });
      });
      pNextBtn.addEventListener('click', function () {
        pausePhotoBriefly(900);
        pTrack.scrollBy({ left: 330, behavior: 'smooth' });
      });
    }

    // Products Horizontal Auto-Scroll Pause/Resume on Hover & Touch
    var prodTrack = document.getElementById('productsGrid');
    if (prodTrack) {
      prodTrack.addEventListener('mouseenter', function () {
        productHoverPaused = true;
      });
      prodTrack.addEventListener('mouseleave', function () {
        productScrollFloat = prodTrack.scrollLeft;
        productHoverPaused = false;
      });
      prodTrack.addEventListener('touchstart', function () {
        if (productResumeTimer) window.clearTimeout(productResumeTimer);
        productHoverPaused = true;
      }, { passive: true });
      prodTrack.addEventListener('touchend', function () {
        productHoverPaused = false;
        pauseProductBriefly(1200);
      }, { passive: true });
    }

    // Quick Order Form (Name, Phone Number, Product Only -> WhatsApp)
    var quickForm = document.getElementById('quickOrderForm');
    if (quickForm) {
      var clearFormErr = function () {
        var err = document.getElementById('quickFormError');
        if (err) {
          err.hidden = true;
          err.textContent = '';
        }
      };

      ['orderUserName', 'orderUserPhone', 'orderUserAddress', 'orderProductSelect'].forEach(function (fieldId) {
        var el = document.getElementById(fieldId);
        if (el) {
          el.addEventListener('input', clearFormErr);
          el.addEventListener('change', clearFormErr);
        }
      });

      quickForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var c = COPY[state.lang];
        var nameInput = document.getElementById('orderUserName');
        var phoneInput = document.getElementById('orderUserPhone');
        var addressInput = document.getElementById('orderUserAddress');
        var productSelect = document.getElementById('orderProductSelect');
        var errEl = document.getElementById('quickFormError');
        var waAnchor = document.getElementById('quickFormWaLink');

        var nameVal = nameInput ? nameInput.value.trim() : '';
        var phoneRaw = phoneInput ? phoneInput.value.trim() : '';
        var phoneDigits = phoneRaw.replace(/\D/g, '');
        var addressVal = addressInput ? addressInput.value.trim() : '';
        var productId = productSelect ? productSelect.value : '';

        var showErr = function (msg, focusEl) {
          if (errEl) {
            errEl.textContent = msg;
            errEl.hidden = false;
          }
          if (focusEl && typeof focusEl.focus === 'function') focusEl.focus();
        };

        if (nameVal.length < 2) {
          showErr(c.quickFormErrName, nameInput);
          return;
        }
        if (phoneDigits.length < 10 || phoneDigits.length > 15) {
          showErr(c.quickFormErrPhone, phoneInput);
          return;
        }
        if (addressVal.length < 5) {
          showErr(c.quickFormErrAddress, addressInput);
          return;
        }
        var selectedProduct = null;
        for (var i = 0; i < c.products.length; i++) {
          if (c.products[i].id === productId) {
            selectedProduct = c.products[i];
            break;
          }
        }
        if (!selectedProduct) {
          showErr(c.quickFormErrProduct, productSelect);
          return;
        }

        clearFormErr();
        if (waAnchor) {
          waAnchor.href = waUrl(c.quickFormMsg(nameVal, phoneRaw, addressVal, selectedProduct.title));
          waAnchor.click();
        }
      });
    }
  }

  function startOfferTimer() {
    var DURATION_MS = 60 * 60 * 1000;
    var STORAGE_KEY = 'offer_timer_end_ts';
    var hEl = document.getElementById('offerTimerHours');
    var mEl = document.getElementById('offerTimerMinutes');
    var sEl = document.getElementById('offerTimerSeconds');
    if (!hEl || !mEl || !sEl) return;

    function readEndTime() {
      try {
        var raw = window.localStorage.getItem(STORAGE_KEY);
        var parsed = raw ? parseInt(raw, 10) : NaN;
        if (!isNaN(parsed) && parsed > Date.now() && parsed <= Date.now() + DURATION_MS) {
          return parsed;
        }
      } catch (err) {
        // ignore storage restrictions
      }
      return null;
    }

    function saveEndTime(ts) {
      try {
        window.localStorage.setItem(STORAGE_KEY, String(ts));
      } catch (err) {
        // ignore storage restrictions
      }
    }

    function pad(n) {
      return n < 10 ? '0' + n : String(n);
    }

    var endTime = readEndTime();
    if (!endTime) {
      endTime = Date.now() + DURATION_MS;
      saveEndTime(endTime);
    }

    function tick() {
      var remainingMs = endTime - Date.now();
      if (remainingMs <= 0) {
        endTime = Date.now() + DURATION_MS;
        saveEndTime(endTime);
        remainingMs = DURATION_MS;
      }
      var totalSec = Math.ceil(remainingMs / 1000);
      if (totalSec > 3600) totalSec = 3600;
      var hrs = Math.floor(totalSec / 3600);
      var mins = Math.floor((totalSec % 3600) / 60);
      var secs = totalSec % 60;
      hEl.textContent = pad(hrs);
      mEl.textContent = pad(mins);
      sEl.textContent = pad(secs);
    }

    tick();
    window.setInterval(tick, 1000);
  }

  function startHeroBannerSlider() {
    var slider = document.getElementById('heroBannerSlider');
    var track = document.getElementById('heroBannerTrack');
    var dotsWrap = document.getElementById('heroBannerDots');
    if (!slider || !track) return;

    var slides = track.querySelectorAll('.hero-banner-slide');
    var total = slides.length;
    if (total <= 1) return;

    var current = 0;
    var timerId = null;
    var touchStartX = null;

    function goTo(idx) {
      current = ((idx % total) + total) % total;
      track.style.transform = 'translateX(-' + current * 100 + '%)';
      if (dotsWrap) {
        var dots = dotsWrap.querySelectorAll('.hero-banner-dot');
        for (var i = 0; i < dots.length; i++) {
          if (i === current) dots[i].classList.add('active');
          else dots[i].classList.remove('active');
        }
      }
    }

    function stopTimer() {
      if (timerId) {
        window.clearInterval(timerId);
        timerId = null;
      }
    }

    function startTimer() {
      stopTimer();
      timerId = window.setInterval(function () {
        if (!isAnyModalOpen()) {
          goTo(current + 1);
        }
      }, 5000);
    }

    if (dotsWrap) {
      dotsWrap.addEventListener('click', function (e) {
        var dot = e.target.closest('[data-banner-idx]');
        if (!dot) return;
        e.preventDefault();
        var nextIdx = parseInt(dot.getAttribute('data-banner-idx'), 10);
        if (!isNaN(nextIdx)) {
          goTo(nextIdx);
          startTimer();
        }
      });
    }

    slider.addEventListener('mouseenter', stopTimer);
    slider.addEventListener('mouseleave', startTimer);

    slider.addEventListener(
      'touchstart',
      function (e) {
        stopTimer();
        if (e.touches && e.touches.length) {
          touchStartX = e.touches[0].clientX;
        }
      },
      { passive: true }
    );

    slider.addEventListener(
      'touchend',
      function (e) {
        if (touchStartX !== null && e.changedTouches && e.changedTouches.length) {
          var dx = e.changedTouches[0].clientX - touchStartX;
          if (Math.abs(dx) > 40) {
            goTo(dx < 0 ? current + 1 : current - 1);
          }
        }
        touchStartX = null;
        startTimer();
      },
      { passive: true }
    );

    goTo(0);
    startTimer();
  }

  initIcons();
  wireStaticControls();
  renderAll();
  startHeroBannerSlider();
  startOfferTimer();
  startPhotoAutoScroll();
  startProductAutoScroll();
})();
