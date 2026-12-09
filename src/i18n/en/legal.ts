/**
 * Legal and contact pages, plus the advertising and consent sections of the privacy policy.
 * `{email}` and `{site}` are filled in by the views from src/config.ts.
 */
export const legal = {
  /** Sections added to the privacy policy after the on-device sections. */
  privacy: {
    sections: [
      {
        heading: 'Advertising (Google AdSense)',
        paragraphs: [
          'To keep the site free we show ads served by Google AdSense. Third-party vendors, including Google, use cookies to serve ads based on your previous visits to this site and to other websites.',
          'Google’s use of advertising cookies, including the DoubleClick DART cookie, enables it and its partners to serve ads to you based on your visit to this site and to other sites on the internet. Other third-party ad networks and vendors that serve ads through AdSense may also place cookies or read identifiers from your browser. We do not control them, and their own privacy policies apply.',
          'You can opt out of personalised advertising at Google’s Ads Settings (adssettings.google.com) or at www.aboutads.info. You can read how Google uses data from sites that use its services at policies.google.com/technologies/partner-sites.',
        ],
      },
      {
        heading: 'Advertising (Adsterra)',
        paragraphs: [
          'We also show ads from Adsterra, an advertising network, on some pages. Adsterra and its partners may set cookies or read identifiers from your browser to deliver and measure ads. We do not control them, and their own privacy policies apply (see adsterra.com/privacy-policy).',
          'Adsterra ads are loaded only for visitors outside Europe, or in Europe only when your browser’s consent settings allow it. The Kids section never loads them. Some pages also contain a link marked “Sponsored link”; it opens an advertiser’s page in a new tab only if you click it.',
        ],
      },
      {
        heading: 'Analytics (Google Tag Manager)',
        paragraphs: [
          'We use Google Tag Manager to load measurement tags. They record aggregated usage such as which pages are viewed, the type of device and the approximate region. This data is processed by Google under its own privacy policy and is used only to improve the site.',
        ],
      },
      {
        heading: 'Your consent choices',
        paragraphs: [
          'If you are in the European Economic Area, the United Kingdom or Switzerland, a consent message asks for your permission before personalised ads or non-essential cookies are used. You can change your choice at any time through the privacy settings option that comes with that message, or by clearing the cookies for this site.',
        ],
      },
      {
        heading: 'Children',
        paragraphs: [
          'The Kids section of the site shows no advertising and loads no tracking tags. We do not knowingly collect personal data from children under 13.',
        ],
      },
      {
        heading: 'Your rights and contact',
        paragraphs: [
          'Depending on where you live, you may have the right to ask what data is held about you, to have it corrected or deleted, and to object to its use. Because we hold no personal data ourselves, requests about advertising data are best sent to Google through the links above. For anything else, write to {email}.',
          'If this policy changes, the new version is published on this page with a new “Last updated” date.',
        ],
      },
    ],
  },

  terms: {
    title: 'Terms and Conditions | Sudoku Toki',
    description: 'The rules for using Sudoku Toki: personal use, intellectual property, advertising, no warranty and how to contact us.',
    h1: 'Terms and Conditions',
    updated: 'Last updated: 1 December 2026',
    sections: [
      {
        heading: 'Accepting these terms',
        paragraphs: ['By using {site} you agree to these terms. If you do not agree, please do not use the site.'],
      },
      {
        heading: 'Using the site',
        paragraphs: [
          'The site is free for personal, non-commercial use. Please do not copy the puzzle library in bulk, resell it, overload the servers or try to interfere with how the site works. The embeddable widget may be used on other websites as described on the widget page.',
        ],
      },
      {
        heading: 'Intellectual property',
        paragraphs: [
          'The text, guides, diagrams, code and puzzle collection on this site belong to {site}. You are welcome to link to any page and to quote short passages with a link back. Anything beyond that needs our written permission.',
        ],
      },
      {
        heading: 'Advertising and third parties',
        paragraphs: [
          'The site shows advertising from Google AdSense and Adsterra, and may link to other websites. We do not control third-party content, and a link or an advertisement is not an endorsement. See the Privacy Policy for how ads and cookies work.',
        ],
      },
      {
        heading: 'No warranty',
        paragraphs: [
          'The site is provided “as is”. We try to keep it accurate and available but do not promise that it will be uninterrupted or free of errors. Your saved games and statistics live in your own browser and can be lost if you clear its data.',
        ],
      },
      {
        heading: 'Limit of liability',
        paragraphs: [
          'To the extent the law allows, {site} is not liable for any loss or damage that comes from using the site or from being unable to use it.',
        ],
      },
      {
        heading: 'Changes and contact',
        paragraphs: [
          'We may update these terms from time to time. The date above shows the latest version, and continuing to use the site means you accept it. Questions about these terms can be sent to {email}.',
        ],
      },
    ],
  },

  disclaimer: {
    title: 'Disclaimer | Sudoku Toki',
    description: 'Important notes about Sudoku Toki: difficulty ratings, solver and hint accuracy, external links and advertising.',
    h1: 'Disclaimer',
    updated: 'Last updated: 1 December 2026',
    sections: [
      {
        heading: 'For entertainment and learning',
        paragraphs: ['{site} is made for fun and for learning Sudoku. It is not professional advice of any kind.'],
      },
      {
        heading: 'Difficulty ratings, hints and the solver',
        paragraphs: [
          'A puzzle’s level reflects the solving techniques it needs, not how hard it will feel to you. Hints, explanations and solver results are generated automatically. We check them carefully, but we cannot promise they are error-free.',
        ],
      },
      {
        heading: 'External links',
        paragraphs: [
          'Some pages link to other websites. We are not responsible for what those sites contain or how they handle your data, and a link does not mean we endorse them.',
        ],
      },
      {
        heading: 'Advertising',
        paragraphs: [
          'Advertisements on this site are served by Google, Adsterra and their partners. Their appearance is not an endorsement of any product or service, and we do not choose which ads you see.',
        ],
      },
      {
        heading: 'Questions',
        paragraphs: ['If something here is unclear, write to {email}.'],
      },
    ],
  },

  contact: {
    title: 'Contact Sudoku Toki | Questions and Feedback',
    description: 'Get in touch with Sudoku Toki: send questions, corrections, puzzle feedback or privacy requests by email.',
    h1: 'Contact us',
    lead: 'Questions, corrections, ideas and privacy requests are all welcome. {site} is run by a small independent team, and every message is read.',
    emailLabel: 'Email',
    sections: [
      {
        heading: 'What to write about',
        paragraphs: [
          'Tell us about a puzzle that looks wrong, a hint that does not make sense, a translation that could be better, or a feature you would like. For problems with the site, the name of your browser and device helps us find the cause.',
        ],
      },
      {
        heading: 'How quickly we reply',
        paragraphs: ['We aim to answer within three working days.'],
      },
      {
        heading: 'Privacy and advertising requests',
        paragraphs: [
          'We keep no accounts and no personal profiles. For questions about your data or about the ads you see, read the Privacy Policy first, then write to us if you still need help.',
        ],
      },
    ],
    issues: 'Prefer to report a problem publicly? You can {link} on our project page.',
    issuesLink: 'open an issue',
  },
};
