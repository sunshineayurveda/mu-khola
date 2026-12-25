(function () {
  'use strict';

  var WHATSAPP_NUMBER = '919537531791';

  var WA_ICON_SVG =
    '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12.04 2a9.94 9.94 0 0 0-8.5 15.1L2 22l5.05-1.48A9.95 9.95 0 1 0 12.04 2Zm5.8 14.07c-.24.68-1.42 1.3-1.97 1.38-.5.07-1.15.1-1.85-.12-.43-.14-.98-.32-1.69-.62-2.98-1.29-4.92-4.3-5.07-4.5-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.6-.37.8-.37h.57c.18 0 .43-.07.67.51.24.58.83 2.02.9 2.17.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.18-.31.4-.45.54-.15.15-.3.31-.13.6.17.3.78 1.28 1.67 2.07 1.15 1.02 2.11 1.34 2.41 1.49.3.15.47.12.65-.07.18-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.75.82 2.05.97.3.15.5.22.57.35.08.13.08.72-.16 1.4Z"></path></svg>';

  var VIDEO_ITEMS = {
    hi: [
      {
        id: 'v1',
        name: 'जयंतीभाई पटेल',
        videoUrl: './assets/aistudio/WhatsApp_Video_2026-12-23_at_5.14.54_PM_5c48da74.mp4',
        thumbnail: './assets/reviews/vid-1-new-thumb.jpg',
        quote:
          'पहले मेरा मुँह बिल्कुल नहीं खुलता था, मुश्किल से एक-दो उँगली ही जाती थी। MU-KHOLA लेने के बाद अब तीन उँगलियाँ आराम से जाती हैं और मुँह खोलने में काफी सुधार हुआ है।',
      },
      {
        id: 'v2',
        name: 'रमेशभाई परमार',
        videoUrl: './assets/aistudio/WhatsApp_Video_2026-12-22_at_12.01.18_PM_db51b9f9.mp4',
        thumbnail: './assets/reviews/vid-2-new-thumb.jpg',
        quote:
          'मैंने MU-KHOLA और Addict Beat दोनों प्रोडक्ट का उपयोग किया है। इससे मेरी व्यसन की आदत बंद हो गई और मुँह भी आसानी से खुलने लगा है। यह बहुत फायदेमंद प्रोडक्ट है।',
      },
      {
        id: 'v3',
        name: 'प्रकाशन शुक्ला',
        videoUrl: './assets/aistudio/1798093395513944_b6725b5b.mp4',
        thumbnail: './assets/reviews/vid-3-new-thumb.jpg',
        quote:
          'पहले मैं गुटखा बहुत खाता था और मेरा मुँह नहीं खुलता था। MU-KHOLA और Addict Beat लेने से अब मुँह पहले से ज़्यादा खुलने लगा है और खाने-पीने में भी काफी आराम है।',
      },
      {
        id: 'v4',
        name: 'सतपाल सिंह',
        videoUrl: './assets/aistudio/Untitled_design_a6a8826c.mp4',
        thumbnail: './assets/reviews/vid-4-new-thumb.jpg',
        quote:
          'पहले पान मसाला और गुटखा खाने से मेरा मुँह नहीं खुलता था। MU-KHOLA और Addict Beat से मुझे पूरा रिज़ल्ट मिल गया है और अब पूरा मुँह खुल रहा है।',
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
          'पहले मेरा मुँह बहुत कम खुलता था और रोटी चबाने में भी दर्द होता था। MU-KHOLA लेने के बाद अब मुँह आसानी से खुलता है और खाने में कोई दिक्कत नहीं होती।',
      },
      {
        id: 'r2',
        author: 'Jayantibhai patel',
        image: './assets/aistudio/WhatsAjpp_Image_2026-12-22_at_11.55.33_AM_e260128d.jpeg',
        quote:
          'मुँह न खुलने की वजह से मैं अपनी मनपसंद चीज़ें भी नहीं खा पाता था। MU-KHOLA के नियमित उपयोग से अब जकड़न कम हुई है और सब आराम से खा पा रहा हूँ।',
      },
      {
        id: 'r3',
        author: 'प्रशांत देशमुख',
        image: './assets/aistudio/WhatsApp_Image_2026-12-22_at_12.32.54_PM_ea50a7ea.jpeg',
        quote:
          'खाना खाते समय गालों में बहुत खिंचाव और तकलीफ़ रहती थी। MU-KHOLA शुरू करने के बाद अब बिना दर्द के आराम से खाना खा पा रहा हूँ।',
      },
      {
        id: 'r4',
        author: 'सुरेश रेड्डी',
        image: './assets/aistudio/WhatsApp_Image_2026-12-22_at_12.32.53_PM_a2b87859.jpeg',
        quote:
          'मुँह कम खुलने से बात करने और खाना चबाने में हमेशा दिक्कत होती थी। अब मुँह खुलने में काफी सुधार है और काफी आराम महसूस हो रहा है।',
      },
      {
        id: 'r5',
        author: 'राहुल कुलकर्णी',
        image: './assets/aistudio/IMG_0860_b34691a7.jpeg',
        quote:
          'जबड़े में जकड़न की वजह से पसंदीदा खाना भी छोड़ना पड़ता था। MU-KHOLA के उपयोग के बाद अब जकड़न में बहुत राहत मिली है।',
      },
      {
        id: 'r6',
        author: 'मनीष अग्रवाल',
        image: './assets/aistudio/IMG_0861_ed434ea6.jpeg',
        quote:
          'पहले मुश्किल से दो उँगली मुँह खुलता था, जिससे खाना खाना भी कठिन था। MU-KHOLA लेने के बाद अब मुँह खुलने में अच्छा फर्क महसूस हो रहा है।',
      },
      {
        id: 'r7',
        author: 'संदीप नायर',
        image: './assets/aistudio/IMG_0862_3f7eae39.jpeg',
        quote:
          'गुटखा-तंबाकू की आदत और मुँह न खुलने की समस्या से बहुत परेशान था। MU-KHOLA और Addict Beat से अब दोनों समस्याओं में बड़ा आराम मिला है।',
      },
      {
        id: 'r8',
        author: 'प्रकाशन शुक्ला',
        image: './assets/aistudio/IMG_3885.JPG_77c4fca4.jpeg',
        quote:
          'पहले मैं गुटखा बहुत खाता था और मेरा मुँह नहीं खुलता था। MU-KHOLA और Addict Beat लेने से अब मुँह पहले से ज़्यादा खुलने लगा है और खाने-पीने में भी काफी आराम है।',
      },
    ],
  };

  var COPY = {
    hi: {
      pageTitle: 'MU-KHOLA और Addict Beat | 100% आयुर्वेदिक',
      brandName: 'MU-KHOLA & Addict Beat',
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
        { badge: 'स्टेप 1', title: 'MU-KHOLA कैप्सूल', desc: 'सुबह और शाम भोजन से पहले 1-1 कैप्सूल गुनगुने पानी के साथ लें।' },
        { badge: 'स्टेप 2', title: 'Addict Beat स्प्रे', desc: 'जब भी व्यसन की तलब लगे, मुँह में 2-3 बार स्प्रे करें।' },
        { badge: 'स्टेप 3', title: 'नियमित उपयोग करें', desc: 'अच्छे अनुभव के लिए रोज़ाना समय पर लें और पर्याप्त पानी पिएँ।' },
      ],
      faqHeading: 'अक्सर पूछे जाने वाले सवाल',
      faqs: [
        { q: 'क्या कैश ऑन डिलीवरी (COD) मिलेगी?', a: 'हाँ, पूरे भारत में कैश ऑन डिलीवरी उपलब्ध है। एडवांस पेमेंट करने पर आपको सीधा ₹100 से ₹150 तक का डिस्काउंट मिलता है।' },
        { q: 'ऑर्डर कितने दिन में घर पहुँच जाएगा?', a: 'आमतौर पर 4 से 7 दिनों में सुरक्षित पैकेजिंग के साथ आपके पते पर डिलीवरी हो जाती है।' },
        { q: 'क्या यह पूरी तरह शाकाहारी और सुरक्षित है?', a: 'जी हाँ, यह 100% प्लांट-बेस्ड (शाकाहारी) और GMP व ISO प्रमाणित प्रोडक्ट है।' },
        { q: 'ऑर्डर कैसे करना है?', a: 'ऊपर दिए गए फॉर्म में अपना नाम, मोबाइल नंबर, पूरा पता भरें, प्रोडक्ट चुनें और हरे "WhatsApp पर भेजें" बटन पर क्लिक करें — मैसेज अपने आप बन जाएगा, बस Send कर दें।' },
      ],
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
        '" class="product-photo" loading="lazy" decoding="async" />' +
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
          '" class="video-thumb" loading="lazy" decoding="async" />' +
          '</div>' +
          '<div class="video-card-body">' +
          '<p class="review-quote">' +
          escapeHtml(v.quote) +
          '</p>' +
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
            '" class="photo-card-img" loading="lazy" decoding="async" />' +
            '</button>' +
            '<div class="photo-card-body">' +
            '<blockquote class="review-quote">' +
            escapeHtml(r.quote) +
            '</blockquote>' +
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

    setText('headerBrandName', c.brandName);
    setText('headerOrderText', c.orderNowBtn);
    setText('floatingOrderText', c.orderNowBtn);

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

    // Reviews CTA
    setText('reviewsOrderBtn', c.orderNowBtn);

    renderProducts();
    renderVideoReviews();
    renderPhotoReviews();
    renderFaqs();
  }

  var modalHistoryPushed = false;

  function pushModalHistory(modalType) {
    if (
      !modalHistoryPushed &&
      window.history &&
      typeof window.history.pushState === 'function'
    ) {
      window.history.pushState({ modal: modalType }, '', window.location.href);
      modalHistoryPushed = true;
    }
  }

  function popModalHistory(fromPopState) {
    if (!modalHistoryPushed) return;
    modalHistoryPushed = false;
    if (
      fromPopState !== true &&
      window.history &&
      typeof window.history.back === 'function'
    ) {
      window.history.back();
    }
  }

  // Video Modal Controls
  function openVideoModal(idx) {
    var list = VIDEO_ITEMS[state.lang];
    var v = list[idx];
    if (!v) return;
    state.activeVideoIdx = idx;

    var modal = document.getElementById('videoModal');
    var player = document.getElementById('modalVideoPlayer');
    var wasOpen = Boolean(modal && !modal.hidden);
    setText('videoModalName', v.name);
    setText('videoModalQuote', v.quote);
    if (player) {
      player.poster = v.thumbnail;
      player.src = v.videoUrl;
      player.load();
      player.play().catch(function () {});
    }
    if (modal) modal.hidden = false;
    if (!wasOpen) {
      pushModalHistory('video');
    }
  }

  function closeVideoModal(fromPopState) {
    var modal = document.getElementById('videoModal');
    var wasOpen = Boolean(modal && !modal.hidden);
    var player = document.getElementById('modalVideoPlayer');
    if (player) {
      player.pause();
      player.removeAttribute('src');
      player.load();
    }
    if (modal) modal.hidden = true;
    state.activeVideoIdx = null;
    if (wasOpen) {
      popModalHistory(fromPopState);
    }
  }

  // Photo Modal Controls
  function openPhotoModal(idx) {
    var r = PHOTO_REVIEWS[state.lang][idx];
    if (!r) return;
    var modal = document.getElementById('photoModal');
    var img = document.getElementById('modalPhotoImg');
    var wasOpen = Boolean(modal && !modal.hidden);
    setText('photoModalName', r.author);
    setText('photoModalQuote', r.quote);
    if (img) {
      img.src = r.image;
      img.alt = r.author;
    }
    if (modal) modal.hidden = false;
    if (!wasOpen) {
      pushModalHistory('photo');
    }
  }

  function closePhotoModal(fromPopState) {
    var modal = document.getElementById('photoModal');
    var wasOpen = Boolean(modal && !modal.hidden);
    if (modal) modal.hidden = true;
    if (wasOpen) {
      popModalHistory(fromPopState);
    }
  }

  // Event Delegation & Initialization
  document.addEventListener('click', function (e) {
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

  window.addEventListener('popstate', function () {
    var vm = document.getElementById('videoModal');
    var pm = document.getElementById('photoModal');
    if ((vm && !vm.hidden) || (pm && !pm.hidden)) {
      modalHistoryPushed = false;
      if (vm && !vm.hidden) closeVideoModal(true);
      if (pm && !pm.hidden) closePhotoModal(true);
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

  function initMediaPreloader() {
    var conn =
      navigator.connection ||
      navigator.mozConnection ||
      navigator.webkitConnection;
    var saveData = Boolean(
      conn &&
        (conn.saveData ||
          conn.effectiveType === '2g' ||
          conn.effectiveType === 'slow-2g')
    );

    var prefetchedVideos = {};

    function prefetchVideo(url) {
      if (!url || saveData || prefetchedVideos[url]) return;
      prefetchedVideos[url] = true;
      var link = document.createElement('link');
      link.rel = 'prefetch';
      link.as = 'video';
      link.href = url;
      document.head.appendChild(link);
    }

    var vTrack = document.getElementById('videoTrack');
    if (vTrack) {
      var onVideoIntent = function (e) {
        var card = e.target.closest('[data-video-idx]');
        if (!card) return;
        var idx = parseInt(card.getAttribute('data-video-idx'), 10);
        var item = VIDEO_ITEMS[state.lang][idx];
        if (item) prefetchVideo(item.videoUrl);
      };
      vTrack.addEventListener('pointerenter', onVideoIntent, true);
      vTrack.addEventListener('touchstart', onVideoIntent, {
        passive: true,
        capture: true,
      });
    }

    if (saveData) return;

    function runIdle(fn) {
      if (typeof window.requestIdleCallback === 'function') {
        window.requestIdleCallback(fn, { timeout: 2500 });
      } else {
        window.setTimeout(fn, 600);
      }
    }

    function queueImages() {
      var c = COPY[state.lang];
      var urls = [
        './assets/aistudio/file_00000000a3948208b096449f0680ed39_ae54d29d.png',
      ];
      VIDEO_ITEMS[state.lang].forEach(function (v) {
        urls.push(v.thumbnail);
      });
      c.products.forEach(function (p) {
        urls.push(p.image);
      });
      PHOTO_REVIEWS[state.lang].forEach(function (r) {
        urls.push(r.image);
      });

      var seen = {};
      var queue = urls.filter(function (u) {
        if (!u || seen[u]) return false;
        seen[u] = true;
        return true;
      });

      var idx = 0;
      function loadNext() {
        if (idx >= queue.length) return;
        var img = new Image();
        img.decoding = 'async';
        var done = function () {
          window.setTimeout(loadNext, 140);
        };
        img.onload = done;
        img.onerror = done;
        img.src = queue[idx++];
      }

      runIdle(loadNext);
    }

    if (document.readyState === 'complete') {
      queueImages();
    } else {
      window.addEventListener('load', queueImages, { once: true });
    }
  }

  initIcons();
  wireStaticControls();
  renderAll();
  startHeroBannerSlider();
  startOfferTimer();
  startPhotoAutoScroll();
  startProductAutoScroll();
  initMediaPreloader();
})();
