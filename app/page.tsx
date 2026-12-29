"use client";

import { useEffect, useState, type FormEvent } from "react";

type Locale = "en" | "mr" | "hi";

const copy = {
  en: {
    eyebrow: "A little more clarity. A lot more care.",
    navCare: "Our care", navDoctor: "Our doctor", navFees: "Fees & rights", navVisit: "Visit us",
    heroTitle: "Good health starts with a",
    heroAccent: "good conversation.",
    heroBody: "Thoughtful family medicine, a familiar face, and every important detail made easy to find.",
    book: "Request an appointment", explore: "Explore the clinic", open: "Open today · 9:00 am – 1:00 pm",
    cardNote: "Your neighbourhood clinic", cardTitle: "Here for every chapter.", cardBody: "Everyday care, explained with patience and without the guesswork.",
    statOne: "Personal, unhurried visits", statTwo: "Clear fees before your visit", statThree: "Care in your language",
    careKicker: "CARE, MADE PERSONAL", careTitle: "Small things matter. We make room for them.", careBody: "From a first check-up to ongoing support, your plan starts with listening.",
    services: [
      ["01", "Everyday health", "Check-ups, common illnesses and practical guidance for the whole family."],
      ["02", "Long-term wellness", "Steady follow-up for blood pressure, diabetes and other ongoing needs."],
      ["03", "Preventive visits", "Age-appropriate health reviews, vaccinations and prevention planning."],
      ["04", "Women & children", "Considerate primary care for women, children and growing families."],
    ],
    doctorKicker: "A DOCTOR WHO KNOWS YOUR NAME", doctorTitle: "Meet your family doctor.",
    doctorBody: "Care should feel like a conversation, never a checklist. Dr Aditi brings a calm, practical approach to every visit.",
    qualification: "Qualification", registration: "Medical registration no.", experience: "Years in practice", doctorSample: "Demo profile · replace with verified clinic details",
    doctorFocus: "Family medicine · preventive care · chronic conditions",
    feesKicker: "NO SURPRISES AT THE DESK", feesTitle: "Our fees, out in the open.",
    feesBody: "The same rate list is available here and at the clinic in Marathi, Hindi and English. Ordinary charges stay within the displayed rates, and you’ll receive an itemised bill.",
    service: "Service", fee: "Fee", rateNote: "If an additional procedure or facility becomes necessary, we’ll share a written estimate and ask for your consent first, except in an emergency.",
    sampleFees: "Illustrative demo rates", rightsKicker: "YOUR CARE. YOUR RIGHTS.", rightsTitle: "You deserve to know, choose and be heard.",
    rightsBody: "Your rights are displayed at the clinic in Marathi, Hindi and English. Ask our reception team for help or a copy of your records.",
    rights: [
      "Receive information about your illness, provisional diagnosis, proposed investigation and treatment plan, and estimated cost (which may change as care progresses).",
      "Access your medical records and case papers, and request copies.",
      "Give or refuse informed consent before an investigation or procedure, except when urgent life-saving care cannot wait.",
      "Seek a second opinion from an expert medical practitioner.",
      "Have your privacy, confidentiality and dignity respected.",
      "Receive equal care without discrimination based on religion, race, caste, sex, birthplace, language, disability, gender identity or health status, including HIV status.",
      "Know the rates and receive an itemised bill.",
      "Receive a discharge card, where applicable.",
      "Record a complaint in the clinic complaint register.",
      "Choose an alternative system of medicine.",
      "Choose where to obtain diagnostics and medicines.",
    ],
    emergencyLabel: "IF YOU NEED URGENT HELP", emergencyTitle: "We’ll help you take the next right step.",
    emergencyBody: "Within the staff, facilities and expertise available, we provide immediate examination, first aid and basic life support to stabilise an emergency, regardless of ability to pay. If higher care is needed, we’ll advise referral and provide a medical referral note.",
    emergencySmall: "For a life-threatening emergency, call 112 or go to the nearest emergency hospital. This clinic is not an emergency department.",
    visitKicker: "COME SAY HELLO", visitTitle: "A good visit begins before you arrive.", visitBody: "Call the clinic to request a time. We’ll confirm availability and help you prepare for your visit.",
    appointmentKicker: "LET’S MAKE TIME FOR YOUR HEALTH", footerRights: "Patient rights", footerFees: "Transparent fees", doctorAlt: "Illustration of a family doctor", doctorName: "Dr Aditi Deshmukh", years: "11 years",
    openMap: "Open map", conceptLine: "Sample website concept", backTop: "Back to top ↑", establishmentType: "Outpatient family medicine clinic", recordsNote: "Clinical records and required reporting are maintained under applicable standards.", langLabel: "Choose language", openMenu: "Open menu", closeMenu: "Close menu",
    addressLabel: "Find us", hoursLabel: "Clinic hours", phoneLabel: "Call the clinic", address: "2nd Floor, Aster Plaza, Baner Road, Pune, Maharashtra 411045", phone: "+91 20 0000 0000",
    weekdays: "Mon – Sat", weekdayHours: "9:00 am – 1:00 pm · 4:00 pm – 8:00 pm", sunday: "Sunday", sundayHours: "Closed",
    appointmentTitle: "Request a visit", name: "Your name", mobile: "Mobile number", reason: "What would you like help with?", reasonPlaceholder: "A short note (optional)", submit: "Send appointment request", requestNote: "Demo interaction only. No patient information is stored or sent.",
    success: "Thanks — your demo request is ready. In a live clinic site, the team would confirm your time by phone.",
    legalTitle: "Made with the proposed Maharashtra framework in mind.", legalBody: "This sample website presents the public-facing information described in the Maharashtra Clinical Establishments (Registration and Regulation) Bill, 2026, as passed by both Houses. The Bill’s commencement is subject to a date notified in the Official Gazette; prescribed standards and rules may add requirements.",
    legalLink: "Read the Bill as passed", demoBadge: "Demo details · not a registered clinic", registrationStatus: "Registration display", regValue: "SAMPLE ONLY · NO VALID CERTIFICATE", complaint: "Complaint register available at reception", footerLine: "Care with clarity. Care with kindness.",
    toastRequired: "Please enter your name and a valid mobile number.",
  },
  mr: {
    eyebrow: "थोडी अधिक स्पष्टता. खूप अधिक काळजी.",
    navCare: "आमची सेवा", navDoctor: "आमचे डॉक्टर", navFees: "शुल्क व हक्क", navVisit: "भेट द्या",
    heroTitle: "चांगल्या आरोग्याची सुरुवात",
    heroAccent: "चांगल्या संवादातून.",
    heroBody: "कुटुंबासाठी विचारपूर्वक वैद्यकीय सेवा, ओळखीचा डॉक्टर आणि आवश्यक माहिती सहज उपलब्ध.",
    book: "भेटीची विनंती करा", explore: "क्लिनिक पहा", open: "आज सुरू · सकाळी ९:०० – दुपारी १:००",
    cardNote: "तुमच्या परिसरातील क्लिनिक", cardTitle: "प्रत्येक टप्प्यावर सोबत.", cardBody: "रोजच्या आरोग्यसेवेची माहिती संयमाने आणि स्पष्टपणे.",
    statOne: "वैयक्तिक आणि निवांत भेट", statTwo: "भेटीपूर्वी स्पष्ट शुल्क", statThree: "तुमच्या भाषेत सेवा",
    careKicker: "वैयक्तिक काळजी", careTitle: "छोट्या गोष्टी महत्त्वाच्या. आम्ही त्यांना वेळ देतो.", careBody: "पहिल्या तपासणीपासून नियमित काळजीपर्यंत, तुमची योजना आधी ऐकून घेण्यापासून सुरू होते.",
    services: [
      ["०१", "रोजची आरोग्यसेवा", "तपासणी, सामान्य आजार आणि संपूर्ण कुटुंबासाठी उपयुक्त मार्गदर्शन."],
      ["०२", "दीर्घकालीन आरोग्य", "रक्तदाब, मधुमेह आणि इतर नियमित गरजांसाठी सातत्यपूर्ण पाठपुरावा."],
      ["०३", "प्रतिबंधात्मक भेटी", "वयानुसार आरोग्य तपासणी, लसीकरण आणि प्रतिबंधाचे नियोजन."],
      ["०४", "महिला व बाल आरोग्य", "महिला, मुले आणि वाढत्या कुटुंबांसाठी संवेदनशील प्राथमिक सेवा."],
    ],
    doctorKicker: "तुमचे नाव लक्षात ठेवणारे डॉक्टर", doctorTitle: "तुमच्या कुटुंबाच्या डॉक्टरांना भेटा.",
    doctorBody: "काळजी ही संवादासारखी वाटली पाहिजे, केवळ यादीसारखी नाही. डॉ. अदिती प्रत्येक भेटीत शांत आणि व्यावहारिक दृष्टिकोन आणतात.",
    qualification: "शैक्षणिक पात्रता", registration: "वैद्यकीय नोंदणी क्रमांक", experience: "व्यवसायातील वर्षे", doctorSample: "डेमो प्रोफाइल · पडताळलेली क्लिनिक माहिती भरा",
    doctorFocus: "कौटुंबिक वैद्यक · प्रतिबंधात्मक सेवा · दीर्घकालीन आजार",
    feesKicker: "काउंटरवर आश्चर्यकारक शुल्क नाही", feesTitle: "आमचे शुल्क स्पष्टपणे.",
    feesBody: "हीच दरसूची येथे आणि क्लिनिकमध्ये मराठी, हिंदी व इंग्रजीत उपलब्ध आहे. सामान्य शुल्क प्रकाशित दरांपेक्षा जास्त नसते आणि प्रत्येक भेटीसाठी तपशीलवार बिल दिले जाईल.",
    service: "सेवा", fee: "शुल्क", rateNote: "अतिरिक्त प्रक्रिया किंवा सुविधा आवश्यक झाल्यास, आपत्कालीन परिस्थिती वगळता, आधी लेखी अंदाज देऊन तुमची संमती घेतली जाईल.",
    sampleFees: "उदाहरणार्थ डेमो दर", rightsKicker: "तुमची काळजी. तुमचे हक्क.", rightsTitle: "माहिती, निवड आणि ऐकून घेण्याचा हक्क तुमचा.",
    rightsBody: "तुमचे हक्क क्लिनिकमध्ये मराठी, हिंदी व इंग्रजीत लावले आहेत. वैद्यकीय नोंदींची प्रत किंवा मदतीसाठी रिसेप्शनशी बोला.",
    rights: [
      "आजार, संभाव्य निदान, सुचवलेली तपासणी व उपचार योजना आणि अंदाजित खर्चाची माहिती मिळणे (उपचार सुरू असताना अंदाज बदलू शकतो).",
      "वैद्यकीय नोंदी व केस पेपर्स पाहणे आणि प्रती मागणे.",
      "तपासणी किंवा प्रक्रियेपूर्वी माहितीपूर्ण संमती देणे किंवा नाकारणे; जीव वाचवणारी तातडीची सेवा थांबू शकत नसल्यास अपवाद.",
      "तज्ज्ञ वैद्यकीय व्यावसायिकाचे दुसरे मत घेणे.",
      "गोपनीयता, खाजगीपणा आणि प्रतिष्ठेचा आदर मिळणे.",
      "धर्म, वंश, जात, लिंग, जन्मस्थान, भाषा, अपंगत्व, लिंग ओळख किंवा आरोग्यस्थिती/HIV स्थितीवरून भेदभावाविना समान सेवा मिळणे.",
      "दरांची माहिती आणि तपशीलवार बिल मिळणे.",
      "लागू असल्यास डिस्चार्ज कार्ड मिळणे.",
      "क्लिनिकच्या तक्रार नोंदवहीत तक्रार नोंदवणे.",
      "पर्यायी वैद्यकीय पद्धत निवडणे.",
      "तपासण्या आणि औषधे कुठून घ्यायची ते निवडणे.",
    ],
    emergencyLabel: "तातडीची मदत हवी असल्यास", emergencyTitle: "पुढचे योग्य पाऊल उचलायला आम्ही मदत करू.",
    emergencyBody: "उपलब्ध कर्मचारी, सुविधा आणि कौशल्यानुसार, पैसे देण्याची क्षमता न पाहता आपत्कालीन रुग्णाची त्वरित तपासणी, प्रथमोपचार आणि मूलभूत जीवनरक्षक मदत देऊन स्थिती स्थिर करण्याचा प्रयत्न केला जातो. अधिक उपचार आवश्यक असल्यास रेफरलचा सल्ला आणि वैद्यकीय रेफरल नोट दिली जाईल.",
    emergencySmall: "जीवघेण्या आपत्कालीन स्थितीत ११२ वर कॉल करा किंवा जवळच्या आपत्कालीन रुग्णालयात जा. हे क्लिनिक आपत्कालीन विभाग नाही.",
    visitKicker: "भेटायला या", visitTitle: "तुम्ही येण्यापूर्वीच चांगली भेट सुरू होते.", visitBody: "वेळ मागण्यासाठी क्लिनिकला फोन करा. उपलब्ध वेळ निश्चित करून भेटीची तयारी सांगू.",
    appointmentKicker: "तुमच्या आरोग्यासाठी वेळ काढूया", footerRights: "रुग्णांचे हक्क", footerFees: "स्पष्ट शुल्क", doctorAlt: "कौटुंबिक डॉक्टरांचे चित्र", doctorName: "डॉ. अदिती देशमुख", years: "११ वर्षे",
    openMap: "नकाशा उघडा", conceptLine: "नमुना वेबसाइट संकल्पना", backTop: "वर जा ↑", establishmentType: "बाह्यरुग्ण कौटुंबिक वैद्यक क्लिनिक", recordsNote: "लागू मानकांनुसार वैद्यकीय नोंदी व आवश्यक अहवाल ठेवले जातील.", langLabel: "भाषा निवडा", openMenu: "मेनू उघडा", closeMenu: "मेनू बंद करा",
    addressLabel: "पत्ता", hoursLabel: "क्लिनिकची वेळ", phoneLabel: "क्लिनिकला फोन करा", address: "दुसरा मजला, ॲस्टर प्लाझा, बाणेर रोड, पुणे, महाराष्ट्र ४११०४५", phone: "+९१ २० ०००० ००००",
    weekdays: "सोम – शनि", weekdayHours: "सकाळी ९ – दुपारी १ · संध्याकाळी ४ – रात्री ८", sunday: "रविवार", sundayHours: "बंद",
    appointmentTitle: "भेटीची विनंती", name: "तुमचे नाव", mobile: "मोबाइल क्रमांक", reason: "कशासाठी मदत हवी आहे?", reasonPlaceholder: "थोडक्यात लिहा (ऐच्छिक)", submit: "भेटीची विनंती पाठवा", requestNote: "फक्त डेमो. रुग्णांची माहिती साठवली किंवा पाठवली जात नाही.",
    success: "धन्यवाद — डेमो विनंती तयार आहे. प्रत्यक्ष वेबसाइटवर टीम फोन करून वेळ निश्चित करेल.",
    legalTitle: "महाराष्ट्रातील प्रस्तावित चौकटीचा विचार करून तयार.", legalBody: "ही नमुना वेबसाइट महाराष्ट्र क्लिनिकल एस्टॅब्लिशमेंट्स (नोंदणी आणि विनियमन) विधेयक, २०२६ मध्ये नमूद केलेली सार्वजनिक माहिती दाखवते. हे विधेयक दोन्ही सभागृहांत मंजूर झाले आहे. अंमलबजावणी राजपत्रात अधिसूचित तारखेपासून होईल; विहित मानके व नियमांमुळे अतिरिक्त अटी लागू होऊ शकतात.",
    legalLink: "मंजूर विधेयक वाचा", demoBadge: "डेमो माहिती · नोंदणीकृत क्लिनिक नाही", registrationStatus: "नोंदणी दाखला", regValue: "फक्त नमुना · वैध प्रमाणपत्र नाही", complaint: "तक्रार नोंदवही रिसेप्शनवर उपलब्ध", footerLine: "स्पष्टतेने काळजी. आपुलकीने सेवा.",
    toastRequired: "कृपया नाव आणि वैध मोबाइल क्रमांक भरा.",
  },
  hi: {
    eyebrow: "थोड़ी और स्पष्टता। बहुत ज़्यादा देखभाल।",
    navCare: "हमारी सेवाएँ", navDoctor: "हमारे डॉक्टर", navFees: "शुल्क और अधिकार", navVisit: "मिलें",
    heroTitle: "अच्छे स्वास्थ्य की शुरुआत",
    heroAccent: "अच्छी बातचीत से।",
    heroBody: "परिवार के लिए सोच समझकर चिकित्सा, एक परिचित डॉक्टर और ज़रूरी जानकारी आसानी से उपलब्ध।",
    book: "अपॉइंटमेंट का अनुरोध करें", explore: "क्लिनिक देखें", open: "आज खुला · सुबह ९:०० – दोपहर १:००",
    cardNote: "आपके पड़ोस का क्लिनिक", cardTitle: "हर पड़ाव पर साथ।", cardBody: "रोज़मर्रा की देखभाल, धैर्य और साफ़ जानकारी के साथ।",
    statOne: "निजी और आराम से मुलाक़ात", statTwo: "मुलाक़ात से पहले साफ़ शुल्क", statThree: "आपकी भाषा में देखभाल",
    careKicker: "देखभाल, आपके लिए", careTitle: "छोटी बातें मायने रखती हैं। हम उन्हें समय देते हैं।", careBody: "पहली जाँच से नियमित सहायता तक, आपकी योजना पहले आपको सुनने से शुरू होती है।",
    services: [
      ["०१", "रोज़मर्रा का स्वास्थ्य", "जाँच, आम बीमारियाँ और पूरे परिवार के लिए उपयोगी सलाह।"],
      ["०२", "लंबे समय की सेहत", "ब्लड प्रेशर, मधुमेह और अन्य ज़रूरतों के लिए नियमित फ़ॉलो-अप।"],
      ["०३", "बचाव के लिए मुलाक़ात", "उम्र के अनुसार स्वास्थ्य समीक्षा, टीकाकरण और बचाव की योजना।"],
      ["०४", "महिला और बाल स्वास्थ्य", "महिलाओं, बच्चों और बढ़ते परिवारों के लिए संवेदनशील प्राथमिक देखभाल।"],
    ],
    doctorKicker: "एक डॉक्टर जो आपका नाम याद रखे", doctorTitle: "अपने पारिवारिक डॉक्टर से मिलें।",
    doctorBody: "देखभाल बातचीत जैसी होनी चाहिए, सिर्फ़ सूची जैसी नहीं। डॉ. अदिति हर मुलाक़ात में शांत और व्यावहारिक नज़रिया लाती हैं।",
    qualification: "योग्यता", registration: "मेडिकल पंजीकरण नं.", experience: "अभ्यास के वर्ष", doctorSample: "डेमो प्रोफ़ाइल · सत्यापित क्लिनिक विवरण भरें",
    doctorFocus: "पारिवारिक चिकित्सा · बचाव · पुरानी बीमारियाँ",
    feesKicker: "काउंटर पर कोई छिपा शुल्क नहीं", feesTitle: "हमारे शुल्क, साफ़ तौर पर।",
    feesBody: "यही शुल्क सूची यहाँ और क्लिनिक में मराठी, हिंदी और अंग्रेज़ी में उपलब्ध है। सामान्य शुल्क प्रकाशित दरों से अधिक नहीं होगा और हर मुलाक़ात का मदवार बिल मिलेगा।",
    service: "सेवा", fee: "शुल्क", rateNote: "अतिरिक्त प्रक्रिया या सुविधा ज़रूरी होने पर, आपातकाल को छोड़कर, पहले लिखित अनुमान साझा कर आपकी सहमति ली जाएगी।",
    sampleFees: "उदाहरण के लिए डेमो शुल्क", rightsKicker: "आपकी देखभाल। आपके अधिकार।", rightsTitle: "जानने, चुनने और सुने जाने का आपका हक़।",
    rightsBody: "आपके अधिकार क्लिनिक में मराठी, हिंदी और अंग्रेज़ी में लगाए गए हैं। मेडिकल रिकॉर्ड की कॉपी या मदद के लिए रिसेप्शन से बात करें।",
    rights: [
      "अपनी बीमारी, संभावित निदान, सुझाई गई जाँच व उपचार योजना और अनुमानित खर्च की जानकारी पाना (इलाज के दौरान अनुमान बदल सकता है)।",
      "मेडिकल रिकॉर्ड और केस पेपर देखना और उनकी कॉपी माँगना।",
      "जाँच या प्रक्रिया से पहले जानकारी के साथ सहमति देना या मना करना; जब तुरंत जीवनरक्षक उपचार के लिए इंतज़ार संभव न हो, तब अपवाद।",
      "किसी विशेषज्ञ मेडिकल प्रैक्टिशनर से दूसरी राय लेना।",
      "गोपनीयता, निजता और गरिमा का सम्मान पाना।",
      "धर्म, नस्ल, जाति, लिंग, जन्म-स्थान, भाषा, दिव्यांगता, लैंगिक पहचान या स्वास्थ्य स्थिति/HIV स्थिति के आधार पर भेदभाव के बिना समान देखभाल पाना।",
      "दरें जानना और मदवार बिल पाना।",
      "जहाँ लागू हो, डिस्चार्ज कार्ड पाना।",
      "क्लिनिक की शिकायत रजिस्टर में शिकायत दर्ज करना।",
      "वैकल्पिक चिकित्सा पद्धति चुनना।",
      "जाँच और दवाएँ कहाँ से लें, यह चुनना।",
    ],
    emergencyLabel: "अगर तुरंत मदद चाहिए", emergencyTitle: "अगला सही कदम उठाने में हम मदद करेंगे।",
    emergencyBody: "उपलब्ध स्टाफ़, सुविधाओं और विशेषज्ञता के भीतर, भुगतान की क्षमता देखे बिना आपात स्थिति में तुरंत जाँच, प्राथमिक उपचार और बेसिक लाइफ़ सपोर्ट देकर स्थिति स्थिर करने में मदद करते हैं। आगे के इलाज की ज़रूरत हो तो रेफ़रल की सलाह और मेडिकल रेफ़रल नोट देंगे।",
    emergencySmall: "जानलेवा आपात स्थिति में ११२ पर कॉल करें या नज़दीकी इमरजेंसी अस्पताल जाएँ। यह क्लिनिक इमरजेंसी विभाग नहीं है।",
    visitKicker: "मिलने आइए", visitTitle: "आपके आने से पहले ही अच्छी मुलाक़ात शुरू होती है।", visitBody: "समय माँगने के लिए क्लिनिक को कॉल करें। हम उपलब्धता की पुष्टि कर आपकी तैयारी में मदद करेंगे।",
    appointmentKicker: "आपकी सेहत के लिए समय निकालें", footerRights: "मरीज़ों के अधिकार", footerFees: "पारदर्शी शुल्क", doctorAlt: "पारिवारिक डॉक्टर का चित्र", doctorName: "डॉ. अदिति देशमुख", years: "११ वर्ष",
    openMap: "नक्शा खोलें", conceptLine: "डेमो वेबसाइट नमूना", backTop: "ऊपर जाएँ ↑", establishmentType: "बाह्य-रोगी पारिवारिक चिकित्सा क्लिनिक", recordsNote: "लागू मानकों के अनुसार मेडिकल रिकॉर्ड और ज़रूरी रिपोर्ट रखी जाती हैं।", langLabel: "भाषा चुनें", openMenu: "मेन्यू खोलें", closeMenu: "मेन्यू बंद करें",
    addressLabel: "पता", hoursLabel: "क्लिनिक का समय", phoneLabel: "क्लिनिक को कॉल करें", address: "दूसरी मंज़िल, एस्टर प्लाज़ा, बानेर रोड, पुणे, महाराष्ट्र ४११०४५", phone: "+९१ २० ०००० ००००",
    weekdays: "सोम – शनि", weekdayHours: "सुबह ९ – दोपहर १ · शाम ४ – रात ८", sunday: "रविवार", sundayHours: "बंद",
    appointmentTitle: "मुलाक़ात का अनुरोध", name: "आपका नाम", mobile: "मोबाइल नंबर", reason: "किस बारे में मदद चाहिए?", reasonPlaceholder: "छोटा सा नोट (ज़रूरी नहीं)", submit: "अपॉइंटमेंट अनुरोध भेजें", requestNote: "सिर्फ़ डेमो। मरीज़ की जानकारी सहेजी या भेजी नहीं जाती।",
    success: "धन्यवाद — आपका डेमो अनुरोध तैयार है। असली वेबसाइट पर टीम फ़ोन से समय की पुष्टि करेगी।",
    legalTitle: "महाराष्ट्र के प्रस्तावित ढाँचे को ध्यान में रखकर बनाया गया।", legalBody: "यह नमूना वेबसाइट महाराष्ट्र क्लिनिकल एस्टैब्लिशमेंट्स (पंजीकरण और विनियमन) विधेयक, २०२६ में बताई गई सार्वजनिक जानकारी दिखाती है। विधेयक दोनों सदनों से पारित हुआ है। लागू होने की तारीख आधिकारिक राजपत्र में अधिसूचित होगी; निर्धारित मानक और नियम अतिरिक्त शर्तें जोड़ सकते हैं।",
    legalLink: "पारित विधेयक पढ़ें", demoBadge: "डेमो विवरण · पंजीकृत क्लिनिक नहीं", registrationStatus: "पंजीकरण प्रदर्शन", regValue: "केवल नमूना · वैध प्रमाणपत्र नहीं", complaint: "शिकायत रजिस्टर रिसेप्शन पर उपलब्ध", footerLine: "स्पष्टता से देखभाल। अपनापन से सेवा।",
    toastRequired: "कृपया नाम और सही मोबाइल नंबर भरें।",
  },
} as const;

const prices = [
  ["consult", "₹600"],
  ["follow", "₹350"],
  ["bp", "₹100"],
  ["sugar", "₹150"],
  ["dressing", "₹250"],
];

const priceNames = {
  en: ["Doctor consultation", "Follow-up visit (within 7 days)", "Blood pressure check", "Blood glucose check", "Basic dressing"],
  mr: ["डॉक्टरांची तपासणी", "पुन्हा भेट (७ दिवसांत)", "रक्तदाब तपासणी", "रक्तातील साखर तपासणी", "साधी ड्रेसिंग"],
  hi: ["डॉक्टर से परामर्श", "फ़ॉलो-अप (७ दिनों के भीतर)", "ब्लड प्रेशर जाँच", "ब्लड शुगर जाँच", "साधी ड्रेसिंग"],
};

function Arrow() {
  return <svg aria-hidden="true" viewBox="0 0 20 20" className="arrow-icon"><path d="M4 10h11M10 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function CrossMark() {
  return <span className="brand-mark" aria-hidden="true"><span /><i /></span>;
}

function DoctorArt({ label }: { label: string }) {
  return (
    <svg className="doctor-art" viewBox="0 0 460 510" role="img" aria-label={label}>
      <defs>
        <linearGradient id="coat" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#fffdf8" /><stop offset="1" stopColor="#e6f0e7" /></linearGradient>
        <linearGradient id="skin" x1="0" x2="1"><stop stopColor="#d99a72" /><stop offset="1" stopColor="#bd7755" /></linearGradient>
        <linearGradient id="scrub" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#277970" /><stop offset="1" stopColor="#164c4c" /></linearGradient>
      </defs>
      <circle cx="239" cy="241" r="214" fill="#d8e8dc" />
      <circle cx="239" cy="241" r="173" fill="#f0f4df" />
      <path d="M73 470c14-97 65-145 163-145s150 49 165 145H73Z" fill="url(#scrub)" />
      <path d="M180 327h114v47c0 38-25 63-57 63s-57-25-57-63v-47Z" fill="url(#skin)" />
      <path d="M153 188c0-72 37-111 91-111 65 0 100 41 100 113v48c0 78-41 132-100 132-56 0-91-53-91-132v-50Z" fill="url(#skin)" />
      <path d="M148 209c-18-90 23-158 103-158 61 0 111 41 105 126-15-12-25-33-32-55-38 28-88 38-159 35-1 19-7 38-17 52Z" fill="#263f3a" />
      <path d="M145 220c-12 12-12 44 3 59l14-3-2-55-15-1Zm207-1c14 8 16 38 2 56l-14-2 1-54h11Z" fill="url(#skin)" />
      <path d="M190 228c10-8 22-8 31-1M274 227c10-7 22-6 31 1" fill="none" stroke="#44312c" strokeWidth="6" strokeLinecap="round" />
      <ellipse cx="207" cy="244" rx="5" ry="7" fill="#273c37" /><ellipse cx="289" cy="244" rx="5" ry="7" fill="#273c37" />
      <path d="M245 245c-4 23-7 39-14 47 8 7 18 8 28 2M218 310c17 13 39 12 54-2" fill="none" stroke="#8f4e40" strokeWidth="4" strokeLinecap="round" />
      <path d="M157 357c26 20 49 29 72 31l-28 82-85-1c10-49 20-82 41-112Zm143 0c-19 18-43 27-69 31l26 82h84c-10-54-20-89-41-113Z" fill="url(#coat)" />
      <path d="m223 387 17 22 17-22-17-17-17 17Z" fill="#d9ebe3" />
      <path d="M242 408v58M274 414v36c0 12 9 19 20 17" fill="none" stroke="#719d91" strokeWidth="4" strokeLinecap="round" />
      <circle cx="300" cy="466" r="9" fill="none" stroke="#719d91" strokeWidth="4" />
      <path d="M91 202c-14-21-7-48 12-62 1 25 16 33 25 34m238 99c19-6 32 9 30 28-16-6-28-1-34 10" fill="#c2d8be" />
      <circle cx="116" cy="146" r="8" fill="#e2b458" /><circle cx="379" cy="324" r="7" fill="#e2b458" />
    </svg>
  );
}

export default function Home() {
  const [locale, setLocale] = useState<Locale>("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState(false);
  const t = copy[locale];
  useEffect(() => {
    document.documentElement.lang = locale === "mr" ? "mr-IN" : locale === "hi" ? "hi-IN" : "en-IN";
  }, [locale]);
  const nav = [
    ["#care", t.navCare], ["#doctor", t.navDoctor], ["#fees", t.navFees], ["#visit", t.navVisit],
  ];

  function requestAppointment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const phone = String(data.get("mobile") || "").replace(/\D/g, "");
    if (!String(data.get("name") || "").trim() || phone.length < 10) {
      setFormError(true);
      setSubmitted(false);
      return;
    }
    setFormError(false);
    setSubmitted(true);
  }

  return (
    <main>
      <div className="topline">
        <div className="topline-inner">
          <span><span className="live-dot" /> {t.open}</span>
          <div className="language-switch" role="group" aria-label={t.langLabel}>
            {([["en", "EN"], ["mr", "मराठी"], ["hi", "हिन्दी"]] as const).map(([code, label]) => (
              <button key={code} type="button" className={locale === code ? "lang active" : "lang"} aria-pressed={locale === code} onClick={() => setLocale(code)}>{label}</button>
            ))}
          </div>
        </div>
      </div>

      <header className="site-header">
        <a className="brand" href="#home" aria-label="Saanjh Family Clinic home"><CrossMark /><span><b>Saanjh</b><small>FAMILY CLINIC</small></span></a>
        <nav className={menuOpen ? "main-nav nav-open" : "main-nav"} aria-label="Main navigation">
          {nav.map(([href, label]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
        </nav>
        <a className="header-cta" href="#visit">{t.book}<Arrow /></a>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? t.closeMenu : t.openMenu} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" />{t.eyebrow}</div>
          <h1>{t.heroTitle}<br /><em>{t.heroAccent}</em></h1>
          <p className="hero-body">{t.heroBody}</p>
          <div className="hero-actions"><a className="button button-dark" href="#visit">{t.book}<Arrow /></a><a className="text-link" href="#care">{t.explore}<span>↘</span></a></div>
          <div className="hero-note"><div className="tiny-avatars"><span>A</span><span>♥</span><span>न</span></div><span>{t.cardNote}</span></div>
        </div>
        <div className="hero-visual">
          <div className="art-halo" />
          <DoctorArt label={t.doctorAlt} />
          <div className="float-card care-card"><span className="float-icon">✳</span><div><b>{t.cardTitle}</b><small>{t.cardBody}</small></div></div>
          <div className="float-card language-card"><span className="language-card-icon">अ</span><div><b>तीन भाषा / 3 languages</b><small>मराठी · हिन्दी · English</small></div></div>
          <span className="hero-spark spark-one">✳</span><span className="hero-spark spark-two">✳</span>
        </div>
        <div className="hero-index"><span>01</span><i /><span>04</span></div>
      </section>

      <section className="fees-section section-wrap" id="fees">
        <div className="fees-heading"><div className="eyebrow"><span className="eyebrow-line" />{t.feesKicker}</div><h2>{t.feesTitle}</h2><p>{t.feesBody}</p></div>
        <div className="fees-card"><div className="fees-card-head"><div><span className="mini-label">SAANJH · BANER</span><h3>{t.service} <span>↔</span> {t.fee}</h3></div><span className="fee-stamp">₹</span></div>
          <div className="price-list">{prices.map((price, i) => <div className="price-row" key={price[0]}><span>{priceNames[locale][i]}</span><b>{price[1]}</b></div>)}</div>
          <div className="fee-bottom"><span className="demo-pill">✳ {t.sampleFees}</span><p>{t.rateNote}</p></div>
        </div>
      </section>

      <section className="proof-strip section-wrap" aria-label="What to expect">
        <div><span className="proof-symbol">◌</span>{t.statOne}</div><div><span className="proof-symbol">₹</span>{t.statTwo}</div><div><span className="proof-symbol">अ</span>{t.statThree}</div>
      </section>

      <section className="care-section section-wrap" id="care">
        <div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line" />{t.careKicker}</div><h2>{t.careTitle}</h2></div><p>{t.careBody}</p></div>
        <div className="service-grid">{t.services.map(([number, title, body]) => <article className="service-card" key={number}><div className="service-top"><span>{number}</span><span className="service-arrow">↗</span></div><h3>{title}</h3><p>{body}</p><div className="service-rule" /></article>)}</div>
      </section>

      <section className="doctor-section" id="doctor">
        <div className="doctor-backdrop"><div className="doctor-inner section-wrap">
          <div className="doctor-portrait"><div className="portrait-rings" /><div className="portrait-illustration"><DoctorArt label={t.doctorAlt} /></div><div className="portrait-caption"><span className="portrait-star">✳</span><span>{t.doctorFocus}</span></div></div>
          <div className="doctor-copy"><div className="eyebrow"><span className="eyebrow-line" />{t.doctorKicker}</div><h2>{t.doctorTitle}</h2><p>{t.doctorBody}</p>
            <div className="doctor-name"><span className="doctor-initial">AD</span><div><h3>{t.doctorName}</h3><small>{t.doctorSample}</small></div></div>
            <div className="doctor-facts"><div><small>{t.qualification}</small><b>MBBS · DNB (Family Medicine)</b></div><div><small>{t.registration}</small><b>DEMO-REG-0001</b></div><div><small>{t.experience}</small><b>{t.years}</b></div></div>
          </div>
        </div></div>
      </section>

      <section className="rights-section" id="rights">
        <div className="rights-inner section-wrap">
          <div className="rights-intro"><div className="eyebrow"><span className="eyebrow-line" />{t.rightsKicker}</div><h2>{t.rightsTitle}</h2><p>{t.rightsBody}</p><div className="rights-languages"><span>अ</span><span>अ</span><span>A</span><b>मराठी</b><b>हिन्दी</b><b>English</b></div></div>
          <div className="rights-list">{t.rights.map((right, i) => <div className="right-item" key={i}><span className="right-number">{String(i + 1).padStart(2, "0")}</span><p>{right}</p><span className="right-check">✓</span></div>)}</div>
        </div>
      </section>

      <section className="emergency-section section-wrap">
        <div className="emergency-icon"><span>+</span><i /></div>
        <div className="emergency-copy"><div className="eyebrow"><span className="eyebrow-line" />{t.emergencyLabel}</div><h2>{t.emergencyTitle}</h2><p>{t.emergencyBody}</p><small>{t.emergencySmall}</small></div>
        <div className="emergency-side"><span>24/7</span><small>112<br />INDIA</small></div>
      </section>

      <section className="visit-section section-wrap" id="visit">
        <div className="visit-heading"><div className="eyebrow"><span className="eyebrow-line" />{t.visitKicker}</div><h2>{t.visitTitle}</h2><p>{t.visitBody}</p><div className="visit-contact"><span className="contact-icon">↗</span><div><small>{t.phoneLabel}</small><a href="tel:+912000000000">{t.phone}</a></div></div></div>
        <div className="visit-details">
          <div className="visit-info"><span className="info-index">01 / {t.addressLabel}</span><p>{t.address}</p><a className="map-link" href="https://maps.google.com/?q=Baner+Pune+India" target="_blank" rel="noreferrer">{t.openMap} <Arrow /></a></div>
          <div className="visit-info"><span className="info-index">02 / {t.hoursLabel}</span><div className="hours-row"><span>{t.weekdays}</span><b>{t.weekdayHours}</b></div><div className="hours-row"><span>{t.sunday}</span><b>{t.sundayHours}</b></div></div>
          <div className="visit-info registration-info"><span className="info-index">03 / {t.registrationStatus}</span><p><span className="status-dot" />{t.regValue}</p><small>{t.demoBadge}</small><div className="registration-detail"><b>{t.establishmentType}</b><span>{t.recordsNote}</span></div></div>
        </div>
      </section>

      <section className="appointment-section section-wrap">
        <div className="appointment-copy"><span className="appointment-kicker">{t.appointmentKicker}</span><h2>{t.appointmentTitle}</h2><p>{t.visitBody}</p><div className="appointment-decoration">S<br />+</div></div>
        <form className="appointment-form" onSubmit={requestAppointment}>
          <label>{t.name}<input name="name" autoComplete="name" placeholder={locale === "en" ? "e.g. Kavita Patil" : ""} /></label>
          <label>{t.mobile}<input name="mobile" type="tel" autoComplete="tel" inputMode="tel" placeholder="+91" /></label>
          <label>{t.reason}<textarea name="reason" rows={2} placeholder={t.reasonPlaceholder} /></label>
          <button className="button button-light" type="submit">{t.submit}<Arrow /></button>
          {formError && <p className="form-message error" role="alert">{t.toastRequired}</p>}
          {submitted && <p className="form-message success" role="status">{t.success}</p>}
          <small className="form-note">{t.requestNote}</small>
        </form>
      </section>

      <section className="legal-note section-wrap">
        <span className="legal-mark">§</span><div><h2>{t.legalTitle}</h2><p>{t.legalBody} <a href="https://prsindia.org/files/bills_acts/bills_states/maharashtra/2026/Joint_Committee_Report.pdf" target="_blank" rel="noreferrer">{t.legalLink} <span>↗</span></a></p></div>
      </section>

      <footer className="site-footer"><div className="footer-main section-wrap"><a className="brand footer-brand" href="#home"><CrossMark /><span><b>Saanjh</b><small>FAMILY CLINIC</small></span></a><p>{t.footerLine}</p><div className="footer-links"><a href="#rights">{t.footerRights}</a><a href="#fees">{t.footerFees}</a><a href="#visit">{t.navVisit}</a></div></div><div className="footer-bottom section-wrap"><span>© 2026 Saanjh Family Clinic · {t.conceptLine}</span><span>{t.complaint}</span><a href="#home">{t.backTop}</a></div></footer>
    </main>
  );
}
