import type { Language } from "@/types";

export const translations: Record<
  Language,
  {
    nav: {
      home: string;
      about: string;
      initiatives: string;
      impact: string;
      getInvolved: string;
      media: string;
      contact: string;
      donateNow: string;
      volunteer: string;
      supportMission: string;
    };
    hero: {
      pause: string;
      play: string;
      prev: string;
      next: string;
    };
    common: {
      learnMore: string;
      exploreMore: string;
      readMore: string;
      submit: string;
      searchPlaceholder: string;
      demoNotice: string;
      growingJourney: string;
    };
    welcome: {
      eyebrow: string;
      heading: string;
      ctaStory: string;
      ctaVision: string;
    };
    donate: {
      title: string;
      oneTime: string;
      monthly: string;
      testModeNotice: string;
    };
  }
> = {
  en: {
    nav: {
      home: "Home",
      about: "About Us",
      initiatives: "Our Initiatives",
      impact: "Our Impact",
      getInvolved: "Get Involved",
      media: "Media",
      contact: "Contact Us",
      donateNow: "Donate Now",
      volunteer: "Become a Volunteer",
      supportMission: "Support Our Mission",
    },
    hero: {
      pause: "Pause slideshow",
      play: "Play slideshow",
      prev: "Previous slide",
      next: "Next slide",
    },
    common: {
      learnMore: "Learn More",
      exploreMore: "Explore More",
      readMore: "Read More",
      submit: "Submit",
      searchPlaceholder: "Search initiatives, articles, causes, or pages...",
      demoNotice: "Illustrative preview — Configurable via Admin CMS",
      growingJourney: "Our journey is growing",
    },
    welcome: {
      eyebrow: "Welcome to ORYVETH",
      heading: "Small Acts of Kindness Can Create Extraordinary Change.",
      ctaStory: "Discover Our Story",
      ctaVision: "Our Vision",
    },
    donate: {
      title: "Support Our Mission",
      oneTime: "One-Time Contribution",
      monthly: "Monthly Giving",
      testModeNotice:
        "Payment gateway is currently in Test Mode until organization KYC, banking, and regulatory approvals are finalized.",
    },
  },
  hi: {
    nav: {
      home: "मुख्य पृष्ठ",
      about: "हमारे बारे में",
      initiatives: "हमारी पहल",
      impact: "हमारा प्रभाव",
      getInvolved: "जुड़ें",
      media: "मीडिया",
      contact: "संपर्क करें",
      donateNow: "सहयोग करें",
      volunteer: "स्वयंसेवक बनें",
      supportMission: "मिशन का समर्थन करें",
    },
    hero: {
      pause: "स्लाइडशो रोकें",
      play: "स्लाइडशो चलाएं",
      prev: "पिछली स्लाइड",
      next: "अगली स्लाइड",
    },
    common: {
      learnMore: "अधिक जानें",
      exploreMore: "विस्तार से देखें",
      readMore: "पूरा पढ़ें",
      submit: "जमा करें",
      searchPlaceholder: "पहल, लेख, अभियान या पृष्ठ खोजें...",
      demoNotice: "प्रदर्शनात्मक पूर्वावलोकन — एडमिन पैनल से संपादनीय",
      growingJourney: "हमारी यात्रा निरंतर बढ़ रही है",
    },
    welcome: {
      eyebrow: "ORYVETH में आपका स्वागत है",
      heading: "करुणा के छोटे कदम असाधारण बदलाव ला सकते हैं।",
      ctaStory: "हमारी कहानी जानें",
      ctaVision: "हमारा दृष्टिकोण",
    },
    donate: {
      title: "मिशन का समर्थन करें",
      oneTime: "एकमुश्त सहयोग",
      monthly: "मासिक सहयोग",
      testModeNotice:
        "संगठन के केवाईसी, बैंकिंग और नियामक अनुमोदन पूर्ण होने तक भुगतान प्रणाली परीक्षण (Test) मोड में है।",
    },
  },
};

export function getDictionary(lang: Language) {
  return translations[lang] || translations.en;
}
