/*
 * ==========================================================
 *  WEDDING DATA — EDIT ALL YOUR WEDDING DETAILS HERE
 * ==========================================================
 *
 *  This is the MAIN configuration file.
 *  All text, dates, names, and details live here.
 *  Simply change the values below to customize your invitation.
 *
 * ==========================================================
 */

export const weddingData = {
  /*
   * -----------------------------------------
   *  COUPLE NAMES
   *  Change the bride and groom names here
   * -----------------------------------------
   */
  bride: {
    name: "هاله",
    image: "/images/bride.jpg",       // Replace: public/images/bride.jpg
  },
  groom: {
    name: "عمر",
    image: "/images/groom.jpg",       // Replace: public/images/groom.jpg
  },

  /*
   * -----------------------------------------
   *  WEDDING DATE & TIME
   *  Used for the live countdown timer
   *  Format: "YYYY-MM-DDTHH:MM:SS"
   * -----------------------------------------
   */
  weddingDate: "2026-06-22T19:00:00",

  /*
   * -----------------------------------------
   *  INVITATION TEXT
   * -----------------------------------------
   */
  invitationText: "أنتم مدعوون لحضور حفل زفافنا",
  openButtonText: "افتح الدعوة",

  /*
   * -----------------------------------------
   *  EVENT DETAILS
   *  Edit the two event cards here
   * -----------------------------------------
   */
  events: [
    {
      title: "اليوم الأول",
      subtitle: "حفل الخطوبة",
      date: "٢١ يونيو ٢٠٢٦",
      time: "الساعة ٧:٠٠ مساءً",
      details: "حفل الخطوبة والعقد الشرعي",
      venue: "قاعة النجوم — القاهرة",
      mapsLink: "https://maps.google.com/?q=Cairo+Egypt", // Replace with your Google Maps link
    },
    {
      title: "اليوم الثاني",
      subtitle: "حفل الزفاف",
      date: "٢٢ يونيو ٢٠٢٦",
      time: "الساعة ٧:٠٠ مساءً",
      details: "حفل الزفاف والعشاء",
      venue: "فندق الماسة — القاهرة",
      mapsLink: "https://maps.google.com/?q=Cairo+Egypt", // Replace with your Google Maps link
    },
  ],

  /*
   * -----------------------------------------
   *  OUR STORY
   * -----------------------------------------
   */
  story: {
    title: "قصتنا",
    lines: [
      "في لحظة لم نخطط لها، التقت أرواحنا وعرفنا أن القدر كان يكتب لنا قصة حب أبدية",
      "من نظرة أولى إلى وعد أبدي، نبدأ معًا رحلة العمر بقلوب مليئة بالحب والأمل",
    ],
  },

  /*
   * -----------------------------------------
   *  GALLERY IMAGES
   *  Edit filenames if you rename your images
   * -----------------------------------------
   */
  gallery: [
    "/images/gallery-1.jpg",
    "/images/gallery-2.jpg",
    "/images/gallery-3.jpg",
    "/images/gallery-4.jpg",
  ],

  /*
   * -----------------------------------------
   *  QR CODE
   *  Replace: public/qr/wedding-qr.png
   * -----------------------------------------
   */
  qrCode: "/qr/wedding-qr.png",

  /*
   * -----------------------------------------
   *  MUSIC
   *  Replace: public/music/wedding-song.mp3
   * -----------------------------------------
   */
  musicFile: "/music/wedding-song.mp3",

  /*
   * -----------------------------------------
   *  BACKGROUND IMAGE
   *  Replace: public/images/background.jpg
   * -----------------------------------------
   */
  backgroundImage: "/images/background.jpg",

  /*
   * -----------------------------------------
   *  NOTIFICATION SETTINGS
   * -----------------------------------------
   */
  notification: {
    title: "💍 دعوة زفاف",
    bodyTemplate: "متبقي على فرح هاله وعمر",
  },

  /*
   * -----------------------------------------
   *  GUEST WISHES FORM LABELS
   * -----------------------------------------
   */
  wishesForm: {
    title: "اترك لنا كلمة",
    namePlaceholder: "الاسم",
    messagePlaceholder: "الرسالة",
    submitButton: "إرسال",
    successMessage: "شكراً لكلماتك الجميلة! 💕",
    errorMessage: "حدث خطأ، حاول مرة أخرى",
  },

  /*
   * -----------------------------------------
   *  FOOTER
   * -----------------------------------------
   */
  footer: {
    text: "بكل الحب والفرح، ننتظركم",
    copyright: "هاله & عمر — ٢٠٢٦",
  },
};
