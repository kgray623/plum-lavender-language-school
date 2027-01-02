// Legal and compliance copy for US English Teachers. Inline markup: **bold** and [label](href).
import { contact } from "./content";

export type LegalPath = "/privacy" | "/terms" | "/refund-policy" | "/cancellation-policy" | "/cookie-policy" | "/data-rights" | "/accessibility" | "/review" | "/enroll" | "/contact" | "/free-trial";
export type LegalBlock = string | { list: string[] };
export type LegalDoc = {
  path: LegalPath;
  title: string;
  accent: string;
  metaTitle: string;
  description: string;
  sections: { heading: string; blocks: LegalBlock[] }[];
  es: string[];
};

export const legalUpdated = "Last updated: January 2027";
export const legalSummaryHeading = "Resumen en Español";
export const skipLink = { en: "Skip to main content", es: "Saltar al contenido principal" };

export const legalLinks: { to: LegalPath; en: string; es: string }[] = [
  { to: "/review", en: "Leave a Review", es: "Reseñas" },
  { to: "/privacy", en: "Privacy Policy", es: "Privacidad" },
  { to: "/terms", en: "Terms of Service", es: "Términos" },
  { to: "/refund-policy", en: "Refund Policy", es: "Reembolsos" },
  { to: "/cancellation-policy", en: "Cancellation Policy", es: "Cancelaciones" },
  { to: "/cookie-policy", en: "Cookie Policy", es: "Cookies" },
  { to: "/data-rights", en: "Your Data Rights (GDPR)", es: "Sus derechos de datos (RGPD)" },
  { to: "/accessibility", en: "Accessibility", es: "Accesibilidad" },
];

const email = `[${contact.email}](mailto:${contact.email})`;
const phone = `[${contact.phone}](${contact.phoneHref})`;
const hours = `Office Hours: Monday – Friday, 9:00 a.m. – 9:00 p.m. CST (Saturday – Sunday Closed)`;
const horas = `lunes a viernes de 9:00 a.m. a 9:00 p.m. CST (sábado y domingo cerrado)`;
const contactBlock = `Email: ${email}. Phone: ${phone}. ${hours}`;
const stripePrivacy = `[Stripe's Privacy Policy](https://stripe.com/privacy)`;

export const privacyDoc: LegalDoc = {
  path: "/privacy",
  title: "Privacy",
  accent: "Policy",
  metaTitle: "Privacy Policy — US English Teachers",
  description: "Privacy Policy, GDPR rights, Stripe payment processing, and minor protection standards for US English Teachers.",
  sections: [
    {
      heading: "1. Who We Are",
      blocks: [
        `This website is operated by **US English Teachers** ("we", "us", "our"). We are the data controller of the personal information described in this policy, which means we decide why and how it is used.`,
      ],
    },
    {
      heading: "2. Information We Collect",
      blocks: [
        `US English Teachers collects only the information needed to schedule and deliver private 1-on-1 online language lessons—such as parent or student names, email addresses, phone numbers, lesson preferences, and scheduling requests.`,
        `In detail, depending on how you use the site, this includes:`,
        {
          list: [
            `**Lesson inquiries and free trial requests:** your name, email address, phone number (optional), the type of lesson and language you are interested in, and your message.`,
            `**Student accounts:** your email address and sign-in details. If you sign in with Google or Lovable, we receive the basic account details that provider shares to identify you, such as your email address.`,
            `**Class orders:** which classes or packages you bought, the quantity, the amount, the order status and a payment reference.`,
            `**Reviews:** the name, role, rating and comments you choose to give.`,
            `**Site statistics:** pages visited, where visitors came from, country, browser, operating system and device type, time on page, page speed, errors, and clicks. See section 8.`,
          ],
        },
      ],
    },
    {
      heading: "3. How We Use Your Information and Our Legal Basis",
      blocks: [
        {
          list: [
            `**To answer inquiries and arrange trial classes** — steps taken at your request before entering a contract, and our legitimate interest in responding to people who contact us.`,
            `**To create your account, record your orders, schedule and deliver classes** — performance of our contract with you.`,
            `**To keep the site secure and prevent fraud or misuse** — our legitimate interests.`,
            `**To understand how the site is used and improve it** — our legitimate interests.`,
            `**To display a review or testimonial** — your consent, which you can withdraw at any time.`,
            `**To keep business and tax records and respond to lawful requests** — legal obligation.`,
          ],
        },
      ],
    },
    {
      heading: "4. Payment Processing (Stripe)",
      blocks: [
        `Online payments for classes and class packages are processed securely by **Stripe, Inc.** through the checkout on our [Enroll page](/enroll). US English Teachers does not store full credit card numbers or CVV codes on its servers. Please refer to ${stripePrivacy} for details on how Stripe handles billing data.`,
      ],
    },
    {
      heading: "5. Who We Share Information With",
      blocks: [
        `We share personal information only as needed to run the school:`,
        {
          list: [
            `**Service providers** that host this website and its database, provide sign-in, send our notification emails, and provide the video meeting software (Zoom) used for classes.`,
            `**Stripe**, which processes payments for classes and class packages.`,
            `**Teachers** who need your details to schedule and teach your classes.`,
            `**Professional advisers**, such as legal and accounting advisers.`,
            `**Authorities**, where the law requires it.`,
          ],
        },
      ],
    },
    {
      heading: "6. Children's Privacy (COPPA) & Consent",
      blocks: [
        `For students under 18, account registration, enrollment, scheduling, and testimonial consent must be completed by a parent or legal guardian. We never publish a minor's personal contact information or unapproved reviews.`,
        `If you believe a child has given us personal information without a parent or guardian's consent, contact us and we will delete it.`,
      ],
    },
    {
      heading: "7. Unlisted Student Videos & Fictitious Certificate Examples",
      blocks: [
        `Any student showcase videos hosted externally are shared only as **unlisted videos** with parental/student permission. Sample certificates displayed on the website use **fictitious example names** solely to illustrate the format of completion certificates awarded to students.`,
      ],
    },
    {
      heading: "8. Site Statistics and Cookies",
      blocks: [
        `We use Lovable's visitor analytics to understand how the site is used. It uses no cookies, stores nothing on your device, doesn't keep IP addresses and doesn't identify visitors. Lovable collects this data for us. [Lovable's privacy policy](https://lovable.dev/privacy) explains how it handles it.`,
        `It records the pages visited, where visitors came from, their country, browser, operating system and device type, how long they stay, how fast pages load, errors, and clicks on buttons and links. Detailed data is kept for 90 days and daily summaries for a year.`,
        `We record clicks and other actions for every visitor, unless your browser sends a Global Privacy Control signal. We count basic visit statistics for every visitor: pages visited, time on page, page speed and errors. This uses no cookies and doesn't identify you.`,
        `Our [Cookie Policy](/cookie-policy) lists the cookies and similar storage used on this site, including those of the other tools it loads.`,
      ],
    },
    {
      heading: "9. How Long We Keep Information",
      blocks: [
        `We keep personal information only for as long as it is needed for the purposes above: inquiries while we are in contact with you about lessons, and account and order records while you are a student and afterwards for as long as the law requires us to keep business records. When it is no longer needed it is deleted or anonymised. You can ask us to delete your information sooner; see section 12.`,
      ],
    },
    {
      heading: "10. Security",
      blocks: [
        `We use appropriate technical and organisational measures to protect personal information, including encrypted connections to this website and access controls so that inquiries and orders can be seen only by the student who made them and by authorised staff. No website can guarantee absolute security.`,
      ],
    },
    {
      heading: "11. International Transfers",
      blocks: [
        `US English Teachers is based in the United States, and our students live around the world. Your information is processed in the United States and in other countries where our service providers operate. If you are in the UK or the European Economic Area, you can contact us for information about the safeguards that apply to your data.`,
      ],
    },
    {
      heading: "12. Your GDPR & Privacy Rights",
      blocks: [
        `Where applicable under the GDPR and similar privacy laws, you have the right to request access to, correction of, deletion of, or restriction of processing for your personal data, as well as data portability and withdrawal of consent. To submit a privacy request, contact us using the details below.`,
        `Our [Your Data Rights (GDPR)](/data-rights) page explains each right and how to use it.`,
      ],
    },
    {
      heading: "13. Changes to This Policy",
      blocks: [`If we change this policy, we will post the new version on this page and update the date at the top.`],
    },
    { heading: "14. Contact Us", blocks: [contactBlock] },
  ],
  es: [
    `En US English Teachers solo recopilamos la información necesaria para programar y brindar clases privadas 1 a 1 en línea. Los pagos se procesan de forma segura a través de **Stripe**. Para menores de 18 años se requiere el consentimiento del padre, madre o tutor legal. Puede solicitar acceso, corrección o eliminación de sus datos personales escribiendo a ${email}.`,
  ],
};

export const termsDoc: LegalDoc = {
  path: "/terms",
  title: "Terms of",
  accent: "Service",
  metaTitle: "Terms of Service — US English Teachers",
  description: "Terms of Service, cancellation policy, Stripe payment terms, and operating hours for US English Teachers.",
  sections: [
    {
      heading: "1. Classes & Free Trial",
      blocks: [
        `US English Teachers provides private 1-on-1 online language classes held via Zoom. Prospective students may request a **10-minute free trial** class to meet a teacher before enrolling in a paid package.`,
      ],
    },
    {
      heading: "2. Payments & Billing (Stripe)",
      blocks: [
        `All prices are listed in USD. Checkout and recurring or one-time package payments are processed securely by **Stripe**. Once payment is confirmed, our team emails you to schedule your first class and share setup instructions.`,
        `US English Teachers is the seller of the classes. Stripe handles your card details; ${stripePrivacy} explains how.`,
      ],
    },
    {
      heading: "3. Refund Policy",
      blocks: [
        `**All sales are final.** People who cancel with 24 hours' notice can reschedule their class and keep their class credit. Cancellations with less than 24 hours' notice lose that right and lose their class credit.`,
        `Please review your selected package length and schedule carefully before completing payment, or take advantage of the 10-minute free trial first.`,
        `Nothing in these terms removes a right to cancel or to a refund that the law gives you. The full policy is on our [Refund Policy](/refund-policy) page.`,
      ],
    },
    {
      heading: "4. 24-Hour Cancellation & Reschedule Policy",
      blocks: [
        `Students or parents must provide at least **24 hours' notice** to cancel or reschedule a scheduled class. People who cancel with 24 hours' notice can reschedule their class and keep their class credit. Cancellations with less than 24 hours' notice lose that right and lose their class credit. Cancellations made with less than 24 hours' notice or no-shows may be counted as a completed lesson.`,
        `The full policy is on our [Cancellation Policy](/cancellation-policy) page.`,
      ],
    },
    {
      heading: "5. Operating Hours",
      blocks: [`Standard class and support hours are **Monday – Friday, 9:00 a.m. – 9:00 p.m. CST**. Saturday – Sunday: Closed.`],
    },
    {
      heading: "6. Who You Are Contracting With",
      blocks: [
        `This website and the classes are provided by **US English Teachers** ("we", "us", "our"). When you use the site or buy classes, you are contracting with US English Teachers. By continuing to use this website or our classes, you agree to these terms. If you do not agree, please do not use them.`,
        `You must be at least 18 years old to create an account or buy classes. For students under 18, a parent or legal guardian must register, enroll, pay and schedule on the student's behalf.`,
      ],
    },
    {
      heading: "7. Your Account",
      blocks: [
        `Give us accurate information and keep it up to date. Keep your sign-in details confidential; you are responsible for activity under your account. Tell us promptly if you think someone else has used it.`,
      ],
    },
    {
      heading: "8. Acceptable Use",
      blocks: [
        `You must not misuse this website or our classes. In particular, you must not:`,
        {
          list: [
            `use them for anything unlawful, fraudulent or harmful, or send spam;`,
            `infringe anyone's intellectual property or other rights;`,
            `interfere with security, including by introducing malware, probing or testing for vulnerabilities, or scraping the site;`,
            `record, copy or share a class or class materials except for the student's own personal study;`,
            `behave abusively or inappropriately toward a teacher or member of staff.`,
          ],
        },
      ],
    },
    {
      heading: "9. Intellectual Property",
      blocks: [
        `US English Teachers and its licensors own this website and everything on it, including the text, lesson materials, class reports, recordings, videos, images, logo and branding. Class reports and recordings are shared with you for the student's personal study only.`,
      ],
    },
    {
      heading: "10. Availability of the Service",
      blocks: [
        `We work hard to keep the website and classes running smoothly, but we do not guarantee that they will be uninterrupted or error-free. Online classes depend on the student's own device, internet connection and Zoom, which are outside our control.`,
      ],
    },
    {
      heading: "11. Suspension and Termination",
      blocks: [
        `We may suspend or end access to the website or classes if there is a material breach of these terms, non-payment, a security or fraud risk, or repeated or serious violations of our policies.`,
      ],
    },
    {
      heading: "12. Changes to These Terms",
      blocks: [`If we change these terms, we will post the new version on this page and update the date at the top.`],
    },
    {
      heading: "13. Contact",
      blocks: [`Questions about these terms? Email ${email} or call ${phone}.`],
    },
  ],
  es: [
    `**Todas las ventas son finales.** Los pagos se procesan en USD a través de **Stripe**. Quien cancela con 24 horas de aviso puede reprogramar su clase y conserva su crédito de clase. Las cancelaciones con menos de 24 horas de aviso pierden ese derecho y pierden el crédito de clase. Horario de atención: ${horas}.`,
  ],
};

export const refundDoc: LegalDoc = {
  path: "/refund-policy",
  title: "Refund",
  accent: "Policy",
  metaTitle: "Refund Policy — US English Teachers",
  description: "Refund Policy for private online classes and class packages bought from US English Teachers.",
  sections: [
    {
      heading: "1. Our Policy",
      blocks: [
        `**All sales are final.** People who cancel with 24 hours' notice can reschedule their class and keep their class credit. Cancellations with less than 24 hours' notice lose that right and lose their class credit.`,
        `Please review your selected package length and schedule carefully before completing payment, or take advantage of the 10-minute free trial first.`,
        `This policy applies to every class and class package bought from US English Teachers. All prices are listed in USD.`,
      ],
    },
    {
      heading: "2. Try Before You Buy",
      blocks: [
        `New students may request one free 10-minute trial class to meet a teacher before enrolling in a paid package. You can ask for one on our [Free Trial](/free-trial) page.`,
      ],
    },
    {
      heading: "3. Your Legal Rights",
      blocks: [
        `Nothing in this policy removes or limits a right to cancel or to receive a refund that the consumer law of your country gives you. Where the law gives you such a right, it applies in full.`,
      ],
    },
    {
      heading: "4. How Payments Are Processed",
      blocks: [
        `Payments are processed securely by **Stripe** through the checkout on our [Enroll page](/enroll). US English Teachers is the seller of the classes, so questions about a payment come to us, using the contact details below.`,
      ],
    },
    {
      heading: "5. Billing Mistakes",
      blocks: [
        `If you were charged twice, charged the wrong amount, or charged for something you did not order, contact us straight away so it can be corrected.`,
      ],
    },
    {
      heading: "6. Missed or Cancelled Classes",
      blocks: [
        `Rescheduling and cancelling an individual class is covered by our [Cancellation Policy](/cancellation-policy), which asks for at least 24 hours' notice.`,
      ],
    },
    { heading: "7. Questions About a Payment", blocks: [contactBlock] },
  ],
  es: [
    `**Todas las ventas son finales.** Revise con cuidado la duración y el horario del paquete antes de pagar, o aproveche primero la clase de prueba gratuita de 10 minutos. Esta política no limita ningún derecho de cancelación o reembolso que le otorgue la ley de su país. Quien cancela con 24 horas de aviso puede reprogramar su clase y conserva su crédito de clase; con menos de 24 horas de aviso se pierde ese derecho y el crédito de clase. Los pagos se procesan a través de **Stripe**. Si tiene preguntas sobre un pago, escriba a ${email}.`,
  ],
};

export const cancellationDoc: LegalDoc = {
  path: "/cancellation-policy",
  title: "Cancellation",
  accent: "Policy",
  metaTitle: "Cancellation Policy — US English Teachers",
  description: "24-hour cancellation and reschedule policy for private online classes with US English Teachers.",
  sections: [
    {
      heading: "1. 24-Hour Cancellation & Reschedule Policy",
      blocks: [
        `Students or parents must provide at least **24 hours' notice** to cancel or reschedule a scheduled class. People who cancel with 24 hours' notice can reschedule their class and keep their class credit. Cancellations with less than 24 hours' notice lose that right and lose their class credit. Cancellations made with less than 24 hours' notice or no-shows may be counted as a completed lesson.`,
      ],
    },
    {
      heading: "2. How to Cancel or Reschedule a Class",
      blocks: [
        `Contact us by email at ${email} or by phone at ${phone}, and tell us the student's name and the date and time of the class. Notice is counted from the time we receive your message.`,
        `Standard class and support hours are **Monday – Friday, 9:00 a.m. – 9:00 p.m. CST**. Saturday – Sunday: Closed.`,
      ],
    },
    {
      heading: "3. Late Cancellations and No-Shows",
      blocks: [
        `Cancellations with less than 24 hours' notice lose the right to reschedule and lose their class credit. A class cancelled with less than 24 hours' notice, or a class the student does not attend, may be counted as a completed lesson and deducted from the classes you bought.`,
      ],
    },
    {
      heading: "4. Classes Cancelled With Enough Notice",
      blocks: [
        `People who cancel with 24 hours' notice can reschedule their class and keep their class credit. A class cancelled or rescheduled with at least 24 hours' notice is not counted as a completed lesson. We will arrange a new time with you.`,
      ],
    },
    {
      heading: "5. Cancelling an Order or Package",
      blocks: [
        `Cancelling a purchase and refunds are covered by our [Refund Policy](/refund-policy). Nothing in this policy removes a right to cancel that the law gives you.`,
      ],
    },
    { heading: "6. Contact", blocks: [contactBlock] },
  ],
  es: [
    `Se requiere un aviso mínimo de **24 horas** para cancelar o reprogramar una clase. Quien cancela con 24 horas de aviso puede reprogramar su clase y conserva su crédito de clase. Las cancelaciones con menos de 24 horas de aviso pierden ese derecho y pierden el crédito de clase; estas cancelaciones o las ausencias pueden contarse como una clase completada. Para cancelar o reprogramar, escriba a ${email} o llame al ${phone}. Horario de atención: ${horas}.`,
  ],
};

export const cookieDoc: LegalDoc = {
  path: "/cookie-policy",
  title: "Cookie",
  accent: "Policy",
  metaTitle: "Cookie Policy — US English Teachers",
  description: "The cookies and similar browser storage used on the US English Teachers website, and how to control them.",
  sections: [
    {
      heading: "1. What Cookies Are",
      blocks: [
        `Cookies are small files a website saves in your browser. Websites can also save information in your browser's local storage, which works in a similar way. This page explains what this website saves in your browser and which outside services it loads.`,
      ],
    },
    {
      heading: "2. Strictly Necessary",
      blocks: [
        {
          list: [
            `**Hosting.** Our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes from the same version of the site. It holds no information about you and expires within 7 days.`,
            `**Staying signed in.** If you create a student account or sign in, your browser's local storage keeps you signed in until you sign out. Signing in with Google or Lovable takes you to that provider, which uses its own cookies to sign you in.`,
            `**Reviews.** If you submit a review through our on-site review form, a copy of that review is saved in your browser's local storage.`,
          ],
        },
      ],
    },
    {
      heading: "3. Site Statistics",
      blocks: [
        `We use Lovable's visitor analytics. It uses no cookies, stores nothing on your device, doesn't keep IP addresses and doesn't identify visitors. Lovable collects this data for us. [Lovable's privacy policy](https://lovable.dev/privacy) explains how it handles it.`,
        `It records the pages visited, where visitors came from, their country, browser, operating system and device type, how long they stay, how fast pages load, errors, and clicks on buttons and links. Detailed data is kept for 90 days and daily summaries for a year.`,
        `We record clicks and other actions for every visitor, unless your browser sends a Global Privacy Control signal. We count basic visit statistics for every visitor: pages visited, time on page, page speed and errors. This uses no cookies and doesn't identify you.`,
      ],
    },
    {
      heading: "4. Services From Other Companies",
      blocks: [
        `Some parts of this site are provided by other companies. When your browser loads them, it connects to that company, which receives technical details such as your IP address and may set its own cookies or similar storage. Each company's own policy explains what it uses.`,
        {
          list: [
            `**Stripe** pricing tables and checkout load on our [Enroll page](/enroll). See ${stripePrivacy}.`,
            `**YouTube videos.** Video preview pictures are loaded from YouTube, and the video player itself loads only when you press play. See [Google's Privacy Policy](https://policies.google.com/privacy).`,
            `**Google Fonts** supplies the typefaces used on every page. See [Google's Privacy Policy](https://policies.google.com/privacy).`,
            `**Trustpilot.** Our review page links to Trustpilot, which opens on Trustpilot's own website under its own policies.`,
          ],
        },
      ],
    },
    {
      heading: "5. Advertising",
      blocks: [`This website does not load advertising or marketing trackers.`],
    },
    {
      heading: "6. How to Control Cookies",
      blocks: [
        `You can block or delete cookies and local storage in your browser's settings. If you block strictly necessary storage, signing in and buying classes may not work. You can also turn on Global Privacy Control in a browser that supports it, and we will not record your clicks.`,
      ],
    },
    {
      heading: "7. Changes and Contact",
      blocks: [`If the cookies used on this site change, we will update this page. Questions? ${contactBlock}`],
    },
  ],
  es: [
    `Este sitio usa una cookie estrictamente necesaria de nuestro proveedor de alojamiento y el almacenamiento del navegador para mantener su sesión iniciada. Nuestras estadísticas de visitas no usan cookies ni le identifican. El pago (Stripe), los videos de YouTube y Google Fonts son servicios de otras empresas que pueden usar sus propias cookies. Este sitio no carga rastreadores de publicidad. Puede bloquear o eliminar las cookies en la configuración de su navegador.`,
  ],
};

export const dataRightsDoc: LegalDoc = {
  path: "/data-rights",
  title: "Your Data",
  accent: "Rights",
  metaTitle: "Your Data Rights (GDPR) — US English Teachers",
  description: "Your rights over your personal data under the GDPR and similar privacy laws, and how to use them with US English Teachers.",
  sections: [
    {
      heading: "1. Who This Page Is For",
      blocks: [
        `US English Teachers teaches students around the world. This page explains the rights you have over your personal data under the EU and UK General Data Protection Regulation (GDPR) and similar privacy laws, and how to use them. It should be read together with our [Privacy Policy](/privacy).`,
        `**US English Teachers** is the data controller of the personal information collected through this website.`,
      ],
    },
    {
      heading: "2. Your Rights",
      blocks: [
        {
          list: [
            `**Access** — ask for a copy of the personal data we hold about you.`,
            `**Rectification** — ask us to correct information that is wrong or incomplete.`,
            `**Erasure** — ask us to delete your personal data.`,
            `**Restriction** — ask us to limit how we use your data.`,
            `**Portability** — ask for your data in a commonly used format so you can take it elsewhere.`,
            `**Objection** — object to our use of your data where we rely on legitimate interests.`,
            `**Withdrawal of consent** — where we rely on your consent, such as for displaying a review or testimonial, withdraw it at any time.`,
            `**Complaint** — complain to the data protection authority in your country if you think we have handled your data wrongly.`,
          ],
        },
        `We do not make decisions about you by automated means alone.`,
      ],
    },
    {
      heading: "3. How to Make a Request",
      blocks: [
        `Email ${email} or call ${phone} and tell us which right you want to use. There is no charge. We may need to confirm your identity before acting, so that no one else can obtain or change your information.`,
        `We respond to requests within one month. If a request is complex we may need more time, and we will tell you within that month.`,
        `Some information may have to be kept where the law requires it, for example business and tax records of a purchase. If that applies, we will explain it in our reply.`,
      ],
    },
    {
      heading: "4. Children and Students Under 18",
      blocks: [
        `A parent or legal guardian may use these rights on behalf of a student under 18, including asking us to delete the student's information or to remove a review or video.`,
      ],
    },
    {
      heading: "5. Why We Use Your Data",
      blocks: [
        `The legal bases we rely on are contract (to provide the classes you book), legitimate interests (to answer inquiries, keep the site secure and improve it), consent (to display reviews and testimonials) and legal obligation (to keep required records). Section 3 of our [Privacy Policy](/privacy) sets these out in full.`,
      ],
    },
    {
      heading: "6. Transfers Outside the UK and EEA",
      blocks: [
        `US English Teachers is based in the United States. Your information is processed in the United States and in other countries where our service providers operate. You can contact us for information about the safeguards that apply to your data.`,
      ],
    },
    { heading: "7. Contact", blocks: [contactBlock] },
  ],
  es: [
    `Según el RGPD y leyes de privacidad similares, usted tiene derecho a acceder a sus datos personales, corregirlos, eliminarlos, limitar u oponerse a su uso, recibirlos en un formato portátil, retirar su consentimiento y presentar una reclamación ante la autoridad de protección de datos de su país. Para ejercer cualquiera de estos derechos, escriba a ${email} o llame al ${phone}. Respondemos en el plazo de un mes. El padre, la madre o el tutor legal puede ejercer estos derechos en nombre de un estudiante menor de 18 años.`,
  ],
};

export const accessibilityDoc: LegalDoc = {
  path: "/accessibility",
  title: "Accessibility",
  accent: "Statement",
  metaTitle: "Accessibility Statement — US English Teachers",
  description: "How US English Teachers works to make its website and online classes usable by people with disabilities, including visitors who are blind or have low vision.",
  sections: [
    {
      heading: "1. Our Commitment",
      blocks: [
        `US English Teachers wants everyone to be able to use this website and take our classes, including people who are blind or have low vision, people who are deaf or hard of hearing, and people who use a keyboard, screen reader or other assistive technology. We work toward the Web Content Accessibility Guidelines (WCAG) 2.1 at Level AA.`,
      ],
    },
    {
      heading: "2. What We Have Done",
      blocks: [
        {
          list: [
            `Links, buttons, menus and form fields can be reached with a keyboard, with a visible outline showing where you are and a "Skip to main content" link at the top of each page.`,
            `Pages use headings, landmarks and labels so screen readers can announce and move through them.`,
            `Photos have text descriptions; pictures that are only decoration are hidden from screen readers.`,
            `Form fields have labels, and errors and confirmations are announced to screen readers.`,
            `Text and buttons use colors chosen for readable contrast, and text can be enlarged with your browser's zoom.`,
            `Background videos are silent and have a pause button, and they do not play automatically for visitors whose device asks for reduced motion.`,
            `English pages and Spanish pages are each marked with their language so screen readers pronounce them correctly.`,
          ],
        },
      ],
    },
    {
      heading: "3. Known Limitations",
      blocks: [
        {
          list: [
            `**Teacher and parent videos** are played through YouTube. Their captions are YouTube's automatic captions, which may be inaccurate, and they have no audio description.`,
            `**Text over the opening videos** sits on moving footage, so its contrast changes from moment to moment. The same information is repeated as ordinary text further down each page.`,
            `**Stripe checkout, Zoom and Trustpilot** are provided by other companies. We do not control how accessible their windows and websites are.`,
          ],
        },
        `If any of these, or anything else, stops you from using the site, contact us and we will give you the information or complete the step with you another way.`,
      ],
    },
    {
      heading: "4. Accessibility in Our Classes",
      blocks: [
        `Our classes are private and 1-on-1, so a teacher can adapt the pace and materials to each student. If a student needs an accommodation, such as larger text, more spoken description, or extra time, tell us when you enroll or contact us at any time.`,
      ],
    },
    {
      heading: "5. How We Checked",
      blocks: [
        `This website was reviewed in January 2027 with an automated accessibility checker (axe-core, WCAG 2.1 Level A and AA rules) on every page at phone and desktop sizes, and the problems it found were fixed. We also checked by keyboard that the \"Skip to main content\" link works and that links, buttons, menus and form fields on each page can be reached with the Tab key and show a visible outline.`,
        `The site has not yet been tested with screen reader software by a person who relies on it, and it has not been audited by an independent accessibility specialist.`,
      ],
    },
    {
      heading: "6. Feedback and Help",
      blocks: [`If you have trouble using any part of this website, or need information in another format, please tell us. ${contactBlock}`],
    },
  ],
  es: [
    `US English Teachers quiere que todas las personas puedan usar este sitio web y tomar nuestras clases, incluidas las personas ciegas o con baja visión. Trabajamos para cumplir las Pautas de Accesibilidad para el Contenido Web (WCAG) 2.1, nivel AA. Si tiene dificultades para usar cualquier parte del sitio o necesita la información en otro formato, escriba a ${email} o llame al ${phone}. Horario de atención: ${horas}.`,
  ],
};
