/**
 * Páginas legales y de contacto, más las secciones de publicidad y consentimiento de la política de privacidad.
 * `{email}` y `{site}` los rellenan las vistas a partir de src/config.ts.
 */
export const legal = {
  /** Secciones añadidas a la política de privacidad después de las secciones sobre el dispositivo. */
  privacy: {
    sections: [
      {
        heading: 'Publicidad (Google AdSense)',
        paragraphs: [
          'Para mantener la web gratuita mostramos anuncios de Google AdSense. Terceros proveedores, entre ellos Google, usan cookies para mostrar anuncios basados en tus visitas anteriores a esta web y a otros sitios.',
          'El uso de cookies publicitarias por parte de Google, incluida la cookie DoubleClick DART, permite que Google y sus socios te muestren anuncios en función de tu visita a esta web y a otros sitios de internet. Otras redes publicitarias y proveedores que sirven anuncios a través de AdSense también pueden instalar cookies o leer identificadores de tu navegador. No los controlamos, y se aplican sus propias políticas de privacidad.',
          'Puedes desactivar la publicidad personalizada en la Configuración de anuncios de Google (adssettings.google.com) o en www.aboutads.info. Puedes consultar cómo usa Google los datos de los sitios que utilizan sus servicios en policies.google.com/technologies/partner-sites.',
        ],
      },
      {
        heading: 'Publicidad (Adsterra)',
        paragraphs: [
          'En algunas páginas también mostramos anuncios de Adsterra, una red publicitaria. Adsterra y sus socios pueden instalar cookies o leer identificadores de tu navegador para ofrecer y medir los anuncios. No los controlamos, y se aplican sus propias políticas de privacidad (consulta adsterra.com/privacy-policy).',
          'Los anuncios de Adsterra solo se cargan para visitantes de fuera de Europa; en Europa, solo si los ajustes de consentimiento de tu navegador lo permiten. La sección infantil nunca los carga. Algunas páginas incluyen además un enlace marcado como «Enlace patrocinado»; solo abre la página de un anunciante en una pestaña nueva si haces clic en él.',
        ],
      },
      {
        heading: 'Analítica (Google Tag Manager)',
        paragraphs: [
          'Usamos Google Tag Manager para cargar etiquetas de medición. Estas registran el uso de forma agregada, por ejemplo qué páginas se ven, el tipo de dispositivo y la región aproximada. Google trata estos datos conforme a su propia política de privacidad, y los usamos solo para mejorar la web.',
        ],
      },
      {
        heading: 'Tus opciones de consentimiento',
        paragraphs: [
          'Si estás en el Espacio Económico Europeo, el Reino Unido o Suiza, un mensaje de consentimiento te pide permiso antes de usar anuncios personalizados o cookies no esenciales. Puedes cambiar tu elección en cualquier momento desde la opción de ajustes de privacidad que acompaña a ese mensaje, o borrando las cookies de esta web.',
        ],
      },
      {
        heading: 'Menores',
        paragraphs: [
          'La sección Niños de la web no muestra publicidad ni carga etiquetas de seguimiento. No recogemos a sabiendas datos personales de menores de 13 años.',
        ],
      },
      {
        heading: 'Tus derechos y contacto',
        paragraphs: [
          'Según el lugar donde vivas, puedes tener derecho a preguntar qué datos se conservan sobre ti, a que se corrijan o se eliminen y a oponerte a su uso. Como nosotros no conservamos datos personales, lo mejor es dirigir a Google las solicitudes sobre datos publicitarios, a través de los enlaces anteriores. Para cualquier otra cosa, escribe a {email}.',
          'Si esta política cambia, la nueva versión se publica en esta página con una nueva fecha de «Última actualización».',
        ],
      },
    ],
  },

  terms: {
    title: 'Términos y condiciones | Sudoku Toki',
    description: 'Las normas para usar Sudoku Toki: uso personal, propiedad intelectual, publicidad, ausencia de garantías y cómo contactarnos.',
    h1: 'Términos y condiciones',
    updated: 'Última actualización: 1 de diciembre de 2026',
    sections: [
      {
        heading: 'Aceptación de estos términos',
        paragraphs: ['Al usar {site} aceptas estos términos. Si no estás de acuerdo, te pedimos que no uses la web.'],
      },
      {
        heading: 'Uso de la web',
        paragraphs: [
          'La web es gratuita para uso personal y no comercial. Por favor, no copies la biblioteca de sudokus de forma masiva, no la revendas, no sobrecargues los servidores ni intentes interferir en el funcionamiento de la web. El widget para incrustar se puede usar en otras webs tal como se explica en la página del widget.',
        ],
      },
      {
        heading: 'Propiedad intelectual',
        paragraphs: [
          'Los textos, guías, diagramas, código y la colección de sudokus de esta web pertenecen a {site}. Puedes enlazar cualquier página y citar fragmentos breves con un enlace de vuelta. Cualquier otro uso requiere nuestro permiso por escrito.',
        ],
      },
      {
        heading: 'Publicidad y terceros',
        paragraphs: [
          'La web muestra publicidad de Google AdSense y de Adsterra, y puede enlazar a otros sitios. No controlamos el contenido de terceros, y un enlace o un anuncio no implica que lo recomendemos. Consulta la Política de privacidad para saber cómo funcionan los anuncios y las cookies.',
        ],
      },
      {
        heading: 'Sin garantías',
        paragraphs: [
          'La web se ofrece «tal cual». Nos esforzamos por que sea precisa y esté disponible, pero no garantizamos que funcione sin interrupciones ni sin errores. Tus partidas y estadísticas guardadas están en tu propio navegador y se pueden perder si borras sus datos.',
        ],
      },
      {
        heading: 'Limitación de responsabilidad',
        paragraphs: [
          'En la medida en que la ley lo permita, {site} no se hace responsable de ninguna pérdida o daño derivado del uso de la web o de la imposibilidad de usarla.',
        ],
      },
      {
        heading: 'Cambios y contacto',
        paragraphs: [
          'Podemos actualizar estos términos de vez en cuando. La fecha de arriba indica la versión más reciente, y seguir usando la web supone que la aceptas. Puedes enviar tus preguntas sobre estos términos a {email}.',
        ],
      },
    ],
  },

  disclaimer: {
    title: 'Aviso legal | Sudoku Toki',
    description: 'Avisos importantes sobre Sudoku Toki: niveles de dificultad, precisión del resolutor y las pistas, enlaces externos y publicidad.',
    h1: 'Aviso legal',
    updated: 'Última actualización: 1 de diciembre de 2026',
    sections: [
      {
        heading: 'Para divertirse y aprender',
        paragraphs: ['{site} está hecho para disfrutar y aprender sudoku. No constituye asesoramiento profesional de ningún tipo.'],
      },
      {
        heading: 'Niveles de dificultad, pistas y resolutor',
        paragraphs: [
          'El nivel de un sudoku refleja las técnicas que necesita, no lo difícil que te resultará a ti. Las pistas, las explicaciones y los resultados del resolutor se generan automáticamente. Los revisamos con cuidado, pero no podemos garantizar que estén libres de errores.',
        ],
      },
      {
        heading: 'Enlaces externos',
        paragraphs: [
          'Algunas páginas enlazan a otras webs. No nos responsabilizamos de su contenido ni de cómo tratan tus datos, y un enlace no significa que las recomendemos.',
        ],
      },
      {
        heading: 'Publicidad',
        paragraphs: [
          'Los anuncios de esta web los sirven Google, Adsterra y sus socios. Que aparezcan aquí no supone respaldar ningún producto o servicio, y nosotros no elegimos qué anuncios ves.',
        ],
      },
      {
        heading: 'Preguntas',
        paragraphs: ['Si algo de lo anterior no te queda claro, escribe a {email}.'],
      },
    ],
  },

  contact: {
    title: 'Contacto con Sudoku Toki | Preguntas y comentarios',
    description: 'Ponte en contacto con Sudoku Toki: envía por correo preguntas, correcciones, comentarios sobre sudokus o solicitudes de privacidad.',
    h1: 'Contacto',
    lead: 'Las preguntas, correcciones, ideas y solicitudes de privacidad son siempre bienvenidas. {site} lo lleva un pequeño equipo independiente, y leemos todos los mensajes.',
    emailLabel: 'Correo electrónico',
    sections: [
      {
        heading: 'Sobre qué puedes escribirnos',
        paragraphs: [
          'Cuéntanos si un sudoku te parece erróneo, si una pista no tiene sentido, si una traducción se puede mejorar o si echas en falta alguna función. Si es un problema de la web, el nombre de tu navegador y de tu dispositivo nos ayuda a encontrar la causa.',
        ],
      },
      {
        heading: 'Cuánto tardamos en responder',
        paragraphs: ['Intentamos responder en un plazo de tres días laborables.'],
      },
      {
        heading: 'Solicitudes sobre privacidad y publicidad',
        paragraphs: [
          'No tenemos cuentas ni perfiles personales. Si tienes dudas sobre tus datos o sobre los anuncios que ves, lee primero la Política de privacidad y escríbenos si aún necesitas ayuda.',
        ],
      },
    ],
    issues: '¿Prefieres comunicar un problema de forma pública? Puedes {link} en la página de nuestro proyecto.',
    issuesLink: 'abrir una incidencia',
  },
};
