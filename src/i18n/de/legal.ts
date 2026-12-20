/**
 * Rechts- und Kontaktseiten sowie die Abschnitte zu Werbung und Einwilligung in der Datenschutzerklärung.
 * `{email}` und `{site}` werden von den Views aus src/config.ts eingesetzt.
 */
export const legal = {
  /** Abschnitte, die nach den Abschnitten zum Gerätespeicher an die Datenschutzerklärung angehängt werden. */
  privacy: {
    sections: [
      {
        heading: 'Werbung (Google AdSense)',
        paragraphs: [
          'Damit die Seite kostenlos bleibt, zeigen wir Werbung von Google AdSense. Drittanbieter, darunter Google, verwenden Cookies, um Anzeigen auszuspielen, die auf deinen früheren Besuchen dieser und anderer Websites beruhen.',
          'Durch die Verwendung von Werbe-Cookies, darunter das DoubleClick-DART-Cookie, können Google und seine Partner dir Anzeigen auf Grundlage deines Besuchs dieser und anderer Websites im Internet anzeigen. Auch andere Werbenetzwerke und Anbieter, die Anzeigen über AdSense ausliefern, können Cookies setzen oder Kennungen aus deinem Browser auslesen. Darauf haben wir keinen Einfluss, es gelten ihre eigenen Datenschutzerklärungen.',
          'Der personalisierten Werbung kannst du in den Anzeigeneinstellungen von Google (adssettings.google.com) oder unter www.aboutads.info widersprechen. Wie Google Daten von Websites nutzt, die seine Dienste einsetzen, erfährst du unter policies.google.com/technologies/partner-sites.',
        ],
      },
      {
        heading: 'Werbung (Adsterra)',
        paragraphs: [
          'Auf einigen Seiten zeigen wir außerdem Anzeigen von Adsterra, einem Werbenetzwerk. Adsterra und seine Partner können Cookies setzen oder Kennungen aus deinem Browser auslesen, um Anzeigen auszuspielen und zu messen. Wir haben darauf keinen Einfluss, und es gelten deren eigene Datenschutzerklärungen (siehe adsterra.com/privacy-policy).',
          'Adsterra-Anzeigen werden nur für Besucher außerhalb Europas geladen; in Europa nur, wenn die Einwilligungseinstellungen deines Browsers es erlauben. Im Kinderbereich werden sie nie geladen. Einige Seiten enthalten außerdem einen Link mit der Kennzeichnung „Gesponserter Link“; er öffnet die Seite eines Werbetreibenden nur dann in einem neuen Tab, wenn du ihn anklickst.',
        ],
      },
      {
        heading: 'Analyse (Google Tag Manager)',
        paragraphs: [
          'Wir verwenden den Google Tag Manager, um Messcodes zu laden. Sie erfassen die Nutzung in zusammengefasster Form, etwa welche Seiten aufgerufen werden, welche Geräteart verwendet wird und aus welcher ungefähren Region der Aufruf kommt. Diese Daten verarbeitet Google nach der eigenen Datenschutzerklärung, und wir nutzen sie nur, um die Seite zu verbessern.',
        ],
      },
      {
        heading: 'Deine Einwilligungsoptionen',
        paragraphs: [
          'Wenn du dich im Europäischen Wirtschaftsraum, im Vereinigten Königreich oder in der Schweiz befindest, fragt ein Einwilligungshinweis nach deiner Erlaubnis, bevor personalisierte Werbung oder nicht notwendige Cookies zum Einsatz kommen. Deine Entscheidung kannst du jederzeit über die Datenschutzeinstellungen ändern, die zu diesem Hinweis gehören, oder indem du die Cookies dieser Seite löschst.',
        ],
      },
      {
        heading: 'Kinder',
        paragraphs: [
          'Im Kinderbereich der Seite wird keine Werbung angezeigt, und es werden keine Tracking-Tags geladen. Wir erheben wissentlich keine personenbezogenen Daten von Kindern unter 13 Jahren.',
        ],
      },
      {
        heading: 'Deine Rechte und Kontakt',
        paragraphs: [
          'Je nach Wohnort hast du das Recht, Auskunft über die zu dir gespeicherten Daten zu verlangen, sie berichtigen oder löschen zu lassen und ihrer Verwendung zu widersprechen. Da wir selbst keine personenbezogenen Daten speichern, richtest du Anfragen zu Werbedaten am besten über die oben genannten Links an Google. Für alles andere schreib an {email}.',
          'Ändert sich diese Erklärung, veröffentlichen wir die neue Fassung auf dieser Seite mit einem neuen Datum bei „Zuletzt aktualisiert“.',
        ],
      },
    ],
  },

  terms: {
    title: 'Nutzungsbedingungen | Sudoku Toki',
    description: 'Die Regeln für die Nutzung von Sudoku Toki: private Nutzung, geistiges Eigentum, Werbung, Haftungsausschluss und Kontakt.',
    h1: 'Nutzungsbedingungen',
    updated: 'Zuletzt aktualisiert: 1. Dezember 2026',
    sections: [
      {
        heading: 'Zustimmung zu diesen Bedingungen',
        paragraphs: ['Mit der Nutzung von {site} stimmst du diesen Bedingungen zu. Wenn du nicht einverstanden bist, nutze die Seite bitte nicht.'],
      },
      {
        heading: 'Nutzung der Seite',
        paragraphs: [
          'Die Seite ist für die private, nicht kommerzielle Nutzung kostenlos. Bitte kopiere die Rätselbibliothek nicht massenhaft, verkaufe sie nicht weiter, überlaste die Server nicht und versuche nicht, die Funktion der Seite zu stören. Das einbettbare Widget darf auf anderen Websites so verwendet werden, wie es auf der Widget-Seite beschrieben ist.',
        ],
      },
      {
        heading: 'Geistiges Eigentum',
        paragraphs: [
          'Die Texte, Anleitungen, Diagramme, der Code und die Rätselsammlung dieser Seite gehören {site}. Du darfst gern auf jede Seite verlinken und kurze Passagen mit einem Link zurück zitieren. Alles darüber hinaus braucht unsere schriftliche Erlaubnis.',
        ],
      },
      {
        heading: 'Werbung und Dritte',
        paragraphs: [
          'Die Seite zeigt Werbung von Google AdSense sowie von Adsterra und kann auf andere Websites verweisen. Wir haben keinen Einfluss auf Inhalte Dritter, und ein Link oder eine Anzeige ist keine Empfehlung. Wie Werbung und Cookies funktionieren, steht in der Datenschutzerklärung.',
        ],
      },
      {
        heading: 'Keine Gewährleistung',
        paragraphs: [
          'Die Seite wird „wie besehen“ bereitgestellt. Wir bemühen uns um Richtigkeit und Verfügbarkeit, versprechen aber nicht, dass sie ununterbrochen oder fehlerfrei läuft. Deine gespeicherten Spiele und Statistiken liegen in deinem eigenen Browser und können verloren gehen, wenn du dessen Daten löschst.',
        ],
      },
      {
        heading: 'Haftungsbeschränkung',
        paragraphs: [
          'Soweit das Gesetz es zulässt, haftet {site} nicht für Verluste oder Schäden, die sich aus der Nutzung der Seite oder daraus ergeben, dass sie nicht genutzt werden kann.',
        ],
      },
      {
        heading: 'Änderungen und Kontakt',
        paragraphs: [
          'Wir können diese Bedingungen von Zeit zu Zeit aktualisieren. Das Datum oben zeigt die jeweils neueste Fassung, und wer die Seite weiter nutzt, akzeptiert sie. Fragen zu diesen Bedingungen kannst du an {email} schicken.',
        ],
      },
    ],
  },

  disclaimer: {
    title: 'Haftungsausschluss | Sudoku Toki',
    description: 'Wichtige Hinweise zu Sudoku Toki: Schwierigkeitsstufen, Genauigkeit von Löser und Tipps, externe Links und Werbung.',
    h1: 'Haftungsausschluss',
    updated: 'Zuletzt aktualisiert: 1. Dezember 2026',
    sections: [
      {
        heading: 'Zur Unterhaltung und zum Lernen',
        paragraphs: ['{site} ist zum Spaß und zum Sudoku-Lernen gemacht. Es ist keine Beratung irgendeiner Art.'],
      },
      {
        heading: 'Schwierigkeitsstufen, Tipps und der Löser',
        paragraphs: [
          'Die Stufe eines Rätsels richtet sich nach den Lösungstechniken, die es verlangt, nicht danach, wie schwer es sich für dich anfühlt. Tipps, Erklärungen und Ergebnisse des Lösers entstehen automatisch. Wir prüfen sie sorgfältig, können aber nicht versprechen, dass sie fehlerfrei sind.',
        ],
      },
      {
        heading: 'Externe Links',
        paragraphs: [
          'Einige Seiten verlinken auf andere Websites. Wir sind nicht verantwortlich für deren Inhalt oder den Umgang mit deinen Daten, und ein Link bedeutet nicht, dass wir diese Seiten empfehlen.',
        ],
      },
      {
        heading: 'Werbung',
        paragraphs: [
          'Die Anzeigen auf dieser Seite werden von Google, Adsterra und deren Partnern ausgespielt. Ihr Erscheinen ist keine Empfehlung für ein Produkt oder eine Dienstleistung, und wir wählen nicht aus, welche Anzeigen du siehst.',
        ],
      },
      {
        heading: 'Fragen',
        paragraphs: ['Wenn hier etwas unklar ist, schreib an {email}.'],
      },
    ],
  },

  contact: {
    title: 'Kontakt zu Sudoku Toki | Fragen und Feedback',
    description: 'Nimm Kontakt zu Sudoku Toki auf: Schick uns Fragen, Korrekturen, Feedback zu Rätseln oder Datenschutzanfragen per E-Mail.',
    h1: 'Kontakt',
    lead: 'Fragen, Korrekturen, Ideen und Datenschutzanfragen sind jederzeit willkommen. {site} wird von einem kleinen unabhängigen Team betrieben, und jede Nachricht wird gelesen.',
    emailLabel: 'E-Mail',
    sections: [
      {
        heading: 'Worüber du schreiben kannst',
        paragraphs: [
          'Erzähl uns von einem Rätsel, das falsch aussieht, einem Tipp, der keinen Sinn ergibt, einer Übersetzung, die besser sein könnte, oder einer Funktion, die du dir wünschst. Bei Problemen mit der Seite hilft uns der Name deines Browsers und Geräts, die Ursache zu finden.',
        ],
      },
      {
        heading: 'Wie schnell wir antworten',
        paragraphs: ['Wir antworten in der Regel innerhalb von drei Werktagen.'],
      },
      {
        heading: 'Anfragen zu Datenschutz und Werbung',
        paragraphs: [
          'Wir führen keine Konten und keine Personenprofile. Bei Fragen zu deinen Daten oder zu den Anzeigen, die du siehst, lies zuerst die Datenschutzerklärung und schreib uns dann, wenn du weiterhin Hilfe brauchst.',
        ],
      },
    ],
    issues: 'Du möchtest ein Problem lieber öffentlich melden? Dann kannst du auf unserer Projektseite ein {link}.',
    issuesLink: 'Issue eröffnen',
  },
};
