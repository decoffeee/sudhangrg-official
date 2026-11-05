/**
 * Nepali (नेपाली) copy for the home page. Mirrors the English exports in
 * ./content.ts field for field; ids, map positions, links and sources are
 * shared, only the words change. Assembled with the English set in ./i18n.ts.
 *
 * Machine-drafted: have a native speaker (ideally the office) review the
 * wording, especially official titles, before this goes live.
 */
import { manifesto as enManifesto, site as enSite, type Card, type ManifestoProject, type ProjectKind, type ProjectStatus } from "./content";

const digits = "०१२३४५६७८९";
/** Western digits → Devanagari digits. */
export const neNum = (v: string | number) => String(v).replace(/[0-9]/g, (d) => digits[+d]);

export const site = {
  ...enSite,
  name: "सुधन गुरुङ",
  title: "सुधन गुरुङ — गृहमन्त्री, नेपाल | आधिकारिक पोर्टफोलियो",
  description:
    "नेपालका गृहमन्त्री तथा गोरखाबाट निर्वाचित सांसद सुधन गुरुङको आधिकारिक पोर्टफोलियो। सुरक्षित नेपालका लागि उहाँको दृष्टि, जारी कामहरू, गोरखाको प्रत्यक्ष घोषणापत्र र पछिल्ला अपडेटहरू।",
  locale: "ne_NP",
  keywords: ["सुधन गुरुङ", "गृहमन्त्री", "गृह मन्त्रालय", "गोरखा", "गोरखा-१ सांसद", ...enSite.keywords],
};

export const nav = [
  { label: "गृहपृष्ठ", href: "#home" },
  { label: "परिचय", href: "#about" },
  { label: "यात्रा", href: "#journey" },
  { label: "मन्त्रालय", href: "#ministry" },
  { label: "गोरखा घुम्नुहोस्", href: "/visit-gorkha" },
];

export const hero = {
  first: "सुधन",
  last: "गुरुङ",
  // The giant name stays in Latin (it is the brand mark); the full Nepali name sits beside it.
  mark: { big: "SUDHAN", small: "सुधन गुरुङ" },
  roles: ["गृह", "मन्त्री", "नेपाल"],
  roleNote: ["/ प्रतिनिधिसभा", "सदस्य", "गोरखा"],
  imageAlt: "ढाका टोपी र खादा लगाएका सुधन गुरुङ गोरखाका बुढापाका र स्थानीयसँग उभिएका",
  front: "/images/hero-front.webp",
};

export const martyrs = {
  lines: ["राम्रो नेपालका लागि जीवन", "उत्सर्ग गर्ने वीर शहीदहरू सधैँ स्मरणमा रहनेछन्"],
  date: "०६-२६",
};

const beliefs = [
  "सार्वजनिक सेवा निडर, इमानदार र जनताको नजिक हुनुपर्छ भन्ने मेरो विश्वास छ। नेपालको गृहमन्त्रीका रूपमा म नागरिकको सुरक्षा गर्न, सार्वजनिक विश्वास बलियो बनाउन र सरकारी संस्थाले अनुशासन, निष्ठा र करुणासाथ सेवा गरून् भन्ने सुनिश्चित गर्न प्रतिबद्ध छु। मेरो काम एउटा सरल विश्वासमा आधारित छ: हरेक नेपालीले आफूलाई सुरक्षित, सुनिएको र सम्मानित महसुस गर्न पाउनुपर्छ।",
  "म एउटा बलियो नेपालको परिकल्पना गर्छु—आफ्ना समुदायमा सुरक्षित, संकटको घडीमा तयार, र कानुनी राज्यप्रतिको भरोसाले एकजुट। म यस्ता आधुनिक र जवाफदेही सार्वजनिक सुरक्षा संस्था बनाउन चाहन्छु, जसले निर्णायक रूपमा काम गरून् र आफूले सेवा गर्ने जनताको पहुँचमा पनि रहून्। सँगै मिलेर हामी यस्तो नेपाल बनाउन सक्छौँ, जहाँ सुरक्षा विशेषाधिकार होइन, हरेक नागरिकप्रतिको वाचा होस्।",
];

export const about = {
  personLabel: ["सुधन गुरुङ", "पछाडिको", "व्यक्ति"],
  personCopy: beliefs,
  personAlt: "ढाका टोपी लगाएका सुधन गुरुङ हिमालतर्फ हेर्दै",
  visionLabel: ["नेपालका लागि", "मेरो दृष्टि"],
  visionCopy: beliefs,
  visionAlt: "सुरक्षाकर्मीबीच पत्रकार सम्मेलनमा बोल्दै सुधन गुरुङ",
};

const standalone = "गृह मन्त्रालयको एकल परियोजना";
const collaboration = "सडक तथा पूर्वाधार मन्त्रालय, परराष्ट्र मन्त्रालय, स्वास्थ्य मन्त्रालय र कानुन मन्त्रालयसँगको सहकार्यमा";
const date = { label: "मे २३, २०२६", iso: "2026-05-23" };

export const works = {
  eyebrow: ["सिधै", "कामतर्फ"],
  heading: "काममा निर्णायक। जनतामा आधारित। नेपालका लागि समर्पित।",
  cards: [
    {
      id: "police-apf-ammunition",
      title: ["नेपाल प्रहरी र सशस्त्र प्रहरीको", "खरखजाना नीतिमा सुधार"],
      href: "#journey",
      date,
      description: standalone,
      image: "/images/work-1.webp",
      alt: "नीलो छद्मभेषी पोसाकमा पङ्क्तिबद्ध भई मार्च गर्दै सशस्त्र प्रहरी बलका जवान",
    },
    {
      id: "disaster-preparation",
      title: ["विपद्‌विरुद्ध", "अझ राम्रो पूर्वतयारी"],
      href: "#journey",
      date,
      description: collaboration,
      image: "/images/work-2.webp",
      alt: "पहाडी सडकछेउ पहिरो खस्दै गर्दा भाग्दै गरेका एक व्यक्ति",
    },
    {
      id: "drones-security",
      title: ["सुरक्षा, निगरानी र विपद्‌का", "लागि ड्रोन"],
      href: "#journey",
      date,
      description: collaboration,
      image: "/images/work-3.webp",
      alt: "खैरो आकाशमा राहत सामग्री बोकेर उडिरहेको ठूलो ड्रोन",
    },
    {
      id: "prison-system",
      title: ["नेपालका लागि अझ व्यवस्थित", "कारागार प्रणाली"],
      href: "#journey",
      date,
      description: standalone,
      image: "/images/work-4.webp",
      alt: "खिया लागेका जस्ताका छाना भएको पुरानो कारागार परिसरको हवाई दृश्य",
    },
    {
      id: "all-works",
      title: ["थप काम", "आउँदै छन्"],
      href: "#journey",
      date,
      description: "गृह मन्त्रालयका हरेक परियोजना, नीति र प्रगति प्रतिवेदन।",
      variant: "cta",
      cta: "सबै काम",
    },
  ] satisfies Card[],
};

/** Per-project Nepali text; everything else comes from the English entry. */
const projectText: Record<string, Pick<ManifestoProject, "name" | "place" | "note" | "by" | "asOf">> = {
  "arughat-bridge": {
    name: "आरुघाट पुल",
    place: "आरुघाट-९ · गोरखा–धादिङ नाका",
    note: "२०२६ अक्टोबर ११ को बाढीले गोरखातर्फको कंक्रिट खण्ड बगायो। नेपाली सेनाले अक्टोबर १७–१८ मा अस्थायी नाकाका रूपमा २७ मिटरको बेली ब्रिज जडान गर्‍यो; स्थायी पुनर्निर्माणको घोषणा भएको छैन।",
    by: "नेपाली सेना · गोरखा सडक आयोजना",
    asOf: "अक्टोबर २०२६",
  },
  "soti-khola-bridge": {
    name: "सोतीखोला पुल",
    place: "आरुघाट-२ – आरुघाट-३",
    note: "आरुघाटका वडा २ र ३ जोड्ने ट्रस पुल २०२६ अक्टोबर ११ को बाढीले पूर्ण रूपमा बगायो। पुनर्निर्माणको समयसीमा अझै सार्वजनिक भएको छैन।",
    by: "सडक विभाग",
    asOf: "अक्टोबर २०२६",
  },
  "benighat-arughat-larke-road": {
    name: "बेनीघाट–आरुघाट–लार्के सडक",
    place: "बूढीगण्डकी किनार, आरुघाटदेखि चुम नुब्रीसम्म",
    note: "बूढीगण्डकी उपत्यका हुँदै लार्केतर्फ ट्र्याक खोलिँदै छ। २०२६ अक्टोबरको बाढीले थुपारेको गेग्रान हटाइएपछि सोती खण्डमा सवारी फेरि चल्न थालेका छन्।",
    by: "नेपाली सेना · गोरखा सडक आयोजना",
    asOf: "अक्टोबर २०२६",
  },
  "machha-khola-hydropower": {
    name: "माछाखोला जलविद्युत्",
    place: "धार्चे-५ · १६ मेगावाट",
    note: "निर्माण २०२६ जुनमा औपचारिक रूपमा सुरु भयो। यसको पहुँच सडक २०२६ अक्टोबरको बाढीले क्षतिग्रस्त भयो।",
    by: "निजी प्रवर्द्धक",
    asOf: "अक्टोबर २०२६",
  },
  "dobhan-khola-hydropower": {
    name: "दोभानखोला जलविद्युत्",
    place: "धार्चे-१ · २४.५ मेगावाट",
    note: "प्रारम्भिक चरण: सिभिल, हाइड्रो-मेकानिकल काम र प्रसारण लाइन सुरु भएका छैनन्। २०२६ अक्टोबरको बाढीले आयोजनाको क्याम्प र बेली ब्रिज क्षतिग्रस्त भए।",
    by: "दोभानखोला हाइड्रोपावर लि.",
    asOf: "२०२६",
  },
  "budhi-gandaki-hydroelectric": {
    name: "बूढीगण्डकी जलविद्युत्",
    place: "गोरखा–धादिङ सिमाना, बेनीघाट नजिक · १,२०० मेगावाट",
    note: "त्रिशूली दोभानभन्दा करिब २ किमि माथि बूढीगण्डकीमा प्रस्तावित नेपालको जलाशययुक्त आयोजना। मुख्य निर्माण अघि बढ्न बाँकी छ, र २०२६ अक्टोबरको बाढीले अनिश्चितता थपेको छ।",
    by: "नेपाल सरकार",
    asOf: "अक्टोबर २०२६",
  },
};

export const manifesto = {
  ...enManifesto,
  labels: [
    ["गोरखाको प्रत्यक्ष", "घोषणापत्र"],
    ["गोरखा-१ मा", "विकासको प्रगति"],
  ],
  heading: ["गोरखा घोषणापत्र", "कार्यान्वयनमा"],
  sub: "गोरखा-१ का परियोजनाहरू",
  hint: {
    mouse: "सार्न तान्नुहोस् · घुमाउन SHIFT थिचेर तान्नुहोस् · जुम गर्न पिन्च वा ⌘ + स्क्रोल",
    touch: "सार्न दायाँबायाँ तान्नुहोस् · साइट हेर्न ट्याप गर्नुहोस् · जुम गर्न + − थिच्नुहोस्",
  },
  projects: enManifesto.projects.map((p) => ({ ...p, ...projectText[p.id] })) as ManifestoProject[],
};

export const projectKinds: Record<ProjectKind, string> = {
  bridge: "पुल निर्माण",
  road: "सडक निर्माण",
  school: "विद्यालय भवन",
  health: "स्वास्थ्य चौकी",
  water: "खानेपानी",
  power: "विद्युतीकरण",
  hydro: "जलविद्युत्",
};

export const projectStatuses: Record<ProjectStatus, string> = {
  completed: "सम्पन्न",
  ongoing: "निर्माणाधीन",
  planned: "सुरु भएको छैन",
};

export const news = {
  eyebrow: ["समाचार", "तथा अपडेट"],
  heading: ["विभिन्न सञ्चारमाध्यमबाट", "पछिल्ला सबै अपडेट"],
  cards: [
    {
      id: "archive",
      title: ["पहिलेका", "अपडेटहरू"],
      href: "#news",
      date,
      description: "प्रेस कभरेज र आधिकारिक वक्तव्यहरूको पूरा संग्रह हेर्नुहोस्।",
      variant: "cta",
      cta: "संग्रह हेर्नुहोस्",
    },
    {
      id: "news-police-apf",
      title: ["नेपाल प्रहरी र सशस्त्र प्रहरीको", "खरखजाना नीतिमा सुधार"],
      href: "#news",
      date,
      description: standalone,
      image: "/images/work-1.webp",
      alt: "नीलो छद्मभेषी पोसाकमा पङ्क्तिबद्ध भई मार्च गर्दै सशस्त्र प्रहरी बलका जवान",
    },
    {
      id: "news-disaster",
      title: ["विपद्‌विरुद्ध", "अझ राम्रो पूर्वतयारी"],
      href: "#news",
      date,
      description: collaboration,
      image: "/images/work-2.webp",
      alt: "पहाडी सडकछेउ खस्दै गरेको पहिरो",
    },
    {
      id: "news-drones",
      title: ["सुरक्षा, निगरानी र विपद्‌का", "लागि ड्रोन"],
      href: "#news",
      date,
      description: "",
      variant: "quote",
      quote: collaboration,
    },
    {
      id: "news-prison",
      title: ["नेपालका लागि अझ व्यवस्थित", "कारागार प्रणाली"],
      href: "#news",
      date,
      description: standalone,
      image: "/images/work-4.webp",
      alt: "खिया लागेका जस्ताका छाना भएको पुरानो कारागार परिसरको हवाई दृश्य",
    },
  ] satisfies Card[],
};

export const contact = {
  heading: "मलाई र मेरो कामबारे आफ्नो राय पठाउनुहोस्, ताकि म अझ प्रभावकारी र दक्ष बन्न सकूँ",
  imageAlt: "गोरखाको पहाडमा रातो पहिरनमा रहेकी वृद्धालाई अभिवादन गर्दै सुधन गुरुङ",
  fields: {
    name: "तपाईंको नाम",
    email: "इमेल ठेगाना",
    subject: "विषय",
    message: "तपाईंको राय, सुझाव वा चिन्ता",
  },
  submit: "पठाउनुहोस्",
  thanks: "धन्यवाद। तपाईंको सन्देश प्राप्त भयो, कार्यालयले यसलाई पढ्नेछ।",
};

export const footer = {
  office: ["गृह मन्त्रालय", "सिंहदरबार, काठमाडौं", "नेपाल"],
  constituency: ["प्रतिनिधिसभा सदस्य", "गोरखा-१"],
  social: [
    { label: "फेसबुक", href: "#" },
    { label: "इन्स्टाग्राम", href: "#" },
    { label: "X / ट्विटर", href: "#" },
    { label: "युट्युब", href: "#" },
  ],
  links: [...nav, { label: "समाचार", href: "#news" }, { label: "सम्पर्क", href: "#contact" }],
  copyright: `© ${neNum(new Date().getFullYear())} सुधन गुरुङ। सर्वाधिकार सुरक्षित।`,
};

export const ui = {
  brand: "सुधन गुरुङ",
  accent: "आधिकारिक पोर्टफोलियो",
  center: "पोर्टफोलियो",
  menuFoot: ["गृहमन्त्री · नेपाल", "प्रतिनिधिसभा सदस्य · गोरखा"] as [string, string],
  openMenu: "मेनु खोल्नुहोस्",
  closeMenu: "मेनु बन्द गर्नुहोस्",
  intro: "परिचय",
  worksTrack: "जारी कामहरू",
  newsTrack: "समाचार तथा अपडेट",
  office: "कार्यालय",
  constituency: "निर्वाचन क्षेत्र",
  follow: "फलो गर्नुहोस्",
  write: "कार्यालयलाई लेख्नुहोस् →",
  backTop: "माथि जानुहोस् ↑",
  loader: {
    label: "ध्वनि",
    portfolio: "पोर्टफोलियो",
    start: "पूर्ण ध्वनि अनुभवसहित सुरु गर्नुहोस्",
    skip: "ध्वनिबिना अघि बढ्नुहोस्",
  },
  map: {
    loading: "नक्सा लोड हुँदै",
    view: "नक्सा दृश्य",
    zoomIn: "जुम इन",
    zoomOut: "जुम आउट",
    left: "बायाँ घुमाउनुहोस्",
    right: "दायाँ घुमाउनुहोस्",
    reset: "रिसेट",
    complete: (n: number) => `${neNum(n)}% सम्पन्न`,
    source: "स्रोत",
    reported: "प्रतिवेदित",
    close: "बन्द गर्न ESC थिच्नुहोस्",
  },
};
