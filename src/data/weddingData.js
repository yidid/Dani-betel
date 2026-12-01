

export const weddingData = {
  meta: {
    title: "ዳንኤል ወ/ሰንበት እና ቤቴል ጥበቡ — የሰርግ ጥሪ",
    geezTitle: "የሰርግ ጥሪ",

  },

  groom: {
    name: "ዳንኤል ወ/ሰንበት",
    firstName: "ዳንኤል",
    initial: "ዳ",
    roleLabel: "ሙሽራው",
  },

  bride: {
    name: "ቤቴል ጥበቡ",
    firstName: "ቤቴል",
    initial: "ቤ",
    roleLabel: "ሙሽራይቱ",
  },

  hero: {
    eyebrow: "በልዑል እግዚአብሔር ፈቃድ",
    conjunction: "እና",
    scrollLabel: "",
    sideNote: "ሁለት ልቦች\nአንድ ጉዞ\nለዘላለም",
    image: "/images/heri.png",
    imageAlt: "ዳንኤል ወ/ሰንበት እና ቤቴል ጥበቡ በባህላዊ የኢትዮጵያ ልብስ",
  },

  welcome: {
    eyebrow: "እንኳን ደህና መጡ",
    heading: "በመገኘትዎ እጅግ ደስ ብሎናል።",
    body: "የጋብቻ ሥነ-ሥርዓት የሚፈፀመው ጥር 09/2019 ዓ.ም",
    signature: "ዳንኤል እና ቤቴል",
    cardNote: "መልካም\nዘመን\nከፊታችን",
    quote: "«አንድ እምነት፣\nአዲስ ጅማሬ»",
    photo: "/images/story-1.jpg",
  },

  schedule: {
    eyebrow: "የበዓሉ አከባበር · ምሥጢረ ቁርባን",
    heading: "የሰርጉ ዕለት መርሐ ግብር",
    ctaLabel: "ዝርዝር መረጃ ይመልከቱ",
    leftPhoto: "/images/story-2.jpg",
    leftNote: "መልካም\nወዳጆች\nብሩህ\nቀናት",
    rightPhoto: "/images/gallery-1.jpg",
    rightNote: "የተባረከ\nአዲስ\nጅማሬ",
    items: [
      {
        step: "01",
        title: "የቤተ ክርስቲያን አቀባበል",
        time: "ከሌሊቱ 10፡00 እስከ ጠዋቱ 4:00",
        place: "የቤተ ክርስቲያን አጸድ",
        venue: "[የቤተ ክርስቲያኑ ስም]",
      },

      {
        step: "02",
        title: "የቤተሰብ ፎቶ",
        time: "ከጠዋቱ 5:00",
        place: "በቤተ ክርስቲያን ደጃፍ",
        venue: "ቤተሰባዊ ቆይታ",
      },
      {
        step: "04",
        title: "የምሳ ግብዣ",
        time: "ከቀኑ 7:00",
        place: "የግብዣ አዳራሽ",
        venue: "[የአዳራሹ ስም]",
      },


    ],
  },

  wedding: {
    date: "እሁድ ጥር 09 ቀን 2019 ዓ.ም",
    displayDate: "እሁድ ጥር 09 ቀን 2019 ዓ.ም (Jan 17, 2027)",
    isoDateTime: "2027-01-17T08:30:00+03:00",
    countdownCompletedMessage: "እነሆ ሰዓቱ ደረሰ ",

    time: "ከጠዋቱ 1:30 (7:30 AM)",
    churchProgramSummary: "አቀባበል ከጠዋቱ 1:00",
    church: "4ኪሎ መንበረ ጸባኦት ቅድስት ሥላሴ ቤተ ክርስቲያን",
    churchAddress: "አዲስ አበባ ፣ 4ኪሎ",
    churchMapUrl: "https://maps.app.goo.gl/GyFUYvb13YARaehm6?g_st=atm",
    churchPhoto: "/images/church.jpg",

    receptionVenue: "መካነ ቅዱሳን ኢያቄም ወሐና ቤ/ክ ምስራቀ ጸሐይ አዳራሽ",
    receptionAddress: "አዲስ አበባ ፣ ኮተቤ",
    receptionTime: "ከቀኑ 7:00 (1:00 PM)",
    receptionMapUrl: "https://maps.app.goo.gl/vxBkYHGnoqXsoZXw9?g_st=ac",

    dressCode: "ባህላዊ የሀበሻ ልብስ / ሙሉ ልብስ",
    melsNote: "የመልስ ሥነ ሥርዓት፡ በማግሥቱ ሰኞ ጥር 10 ቀን 2019 ዓ.ም ከቀኑ 8:00 በቤተሰብ ቤት",
    contactInfo: "[ለተጨማሪ መረጃ ስልክ ቁጥር ያስገቡ]",
  },

  programPlans: {
    eyebrow: "የዕለቱ መርሐ ግብር · ምሥጢረ ቁርባን",
    heading: "የሰርጉ ፕሮግራሞች",
    subheading:
      "የዕለቱን መርሐ ግብር በክፍል ይምረጡ ወይም በእያንዳንዱ ፕሮግራም ላይ በመጫን ዝርዝር መረጃውንና ካርታውን ይመልከቱ።",
    categories: [
      { id: "all", label: "ሁሉም ፕሮግራሞች" },
      { id: "church", label: "የቤተ ክርስቲያን ሥነ ሥርዓት" },
      { id: "reception", label: "የሰርግ ግብዣ" },
    ],
    items: [
      {
        id: "arrival",
        step: "01",
        category: "church",
        categoryLabel: "የቤተ ክርስቲያን ሥነ ሥርዓት",
        time: "ከሌሊቱ 10:00 እስከ ጠዋት 4፡00",
        title: "የቤተ ክርስቲያን አቀባበል",
        venue: "4ኪሎ መንበረ ጸባኦት ቅድስት ሥላሴ ቤተ ክርስቲያን",
        address: "አዲስ አበባ ፣ 4ኪሎ",
        details:
          "እንግዶችና ቤተሰቦች በቅድስት ሥላሴ ቤተ ክርስቲያን አጸድ ተገኝተው ሙሽሮቹን የሚቀበሉበት ሰዓት።",
        note: "ነጭ ባህላዊ የሀበሻ ልብስ ወይም ነጠላ ይመከራል።",
        hasMap: true,
        mapType: "church",
      },

      {
        id: "photos",
        step: "02",
        category: "church",
        categoryLabel: "የቤተ ክርስቲያን ሥነ ሥርዓት",
        time: "ከጠዋቱ 5:00 (11:00 AM)",
        title: "የቤተሰብ ፎቶ መርሃ ግብር",
        venue: "በቅድስት ሥላሴ ቤተ ክርስቲያን አጸድ",
        address: "አዲስ አበባ ፣ 4ኪሎ",
        details:
          "ከቤተ ክርሲቲያን መርሃግብር በኋላ ከቤተሰብ፣ ከሚዜዎችና ከወዳጅ ዘመድ ጋር ፎቶ መነሻ ጊዜ።",
        note: "በመቀጠል ወደ ግብዣው አዳራሽ ጉዞ ይደረጋል።",
        hasMap: true,
        mapType: "church",
      },
      {
        id: "reception-welcome",
        step: "03",
        category: "reception",
        categoryLabel: "የሰርግ ግብዣ",
        time: "ከቀኑ 7:00 (1:00 PM)",
        title: " አዳራሽ አቀባበል",
        venue: "መካነ ቅዱሳን ኢያቄም ወሐና ቤ/ክ ምስራቀ ጸሐይ አዳራሽ",
        address: "አዲስ አበባ ፣ ኮተቤ",
        details:
          "የተከበሩ እንግዶች በኮተቤ ምስራቀ ጸሐይ አዳራሽ ተገኝተው ቦታቸውን የሚይዙበትና ሞቅ ያለ አቀባበል የሚደረግበት ሰዓት።",
        note: "በአዳራሹ በቂ የመኪና ማቆሚያ ይገኛል።",
        hasMap: true,
        mapType: "reception",
      },
      {
        id: "reception-banquet",
        step: "04",
        category: "reception",
        categoryLabel: "የሰርግ ግብዣ",
        time: "ከቀኑ 7:30 (1:30 PM)",
        title: "የአዳራሽ መርሃ ግብራት",
        venue: "መካነ ቅዱሳን ኢያቄም ወሐና ቤ/ክ ምስራቀ ጸሐይ አዳራሽ",
        address: "አዲስ አበባ ፣ ኮተቤ",
        details:
          "የሙሽሮቹ መግቢያ፣ የጸሎትና የትምህርት፣ የማዕድ ፣ የመዝሙር የሚያካትት መርሃ ግብር ነው።",
        note: "መገኘትዎ ለደስታችን ልዩ ውበት ይሰጣል።",
        hasMap: true,
        mapType: "reception",
      },

    ],
  },

  invitationCard: {
    blessingLine: "በልዑል እግዚአብሔር ፈቃድና በረከት",
    subtitle: "ምሥጢረ ቁርባን · የሰርግ ጥሪ",
    message:
      "በልዑል እግዚአብሔር በረከት እንዲሁም በቤተሰቦቻችን ፍቅርና ጸሎት፣ የቅዱስ ጋብቻችንን ዕለት አብረውን እንዲያከብሩ በአክብሮት ተጋብዘዋል።",
    closingBlessing: "ስለሚገኙልን እናመሰግናለን!",
  },

  details: {
    eyebrow: "ዝርዝር መረጃ",
    heading: "የሥነ ሥርዓቱና የቦታው መረጃ",
    summary:
      "ለቅዱሱ የምሥጢረ ቁርባን ጋብቻ በኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን ተሰባስበን እንጸልያለን፤ በመቀጠልም ከቤተሰብና ከወዳጆች ጋር በደስታ እንገናኛለን።",
    ctaLabel: "አቅጣጫ ይመልከቱ",
    rightPhoto: "/images/gallery-2.jpg",
    rightNote: "በየዘመኑ\nጸጋና ሰላም",
  },



  navigation: [
    { label: "መግቢያ", href: "#home" },
    { label: "የሰርጉ ቆጠራ", href: "#countdown" },
    { label: "የጥሪ ካርድ", href: "#invitation" },
    { label: "የዕለቱ መርሐ ግብር", href: "#program" },
  ],
};
