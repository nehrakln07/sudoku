/**
 * Páginas jurídicas e de contato, mais as seções de publicidade e consentimento da política de privacidade.
 * `{email}` e `{site}` são preenchidos pelas views a partir de src/config.ts.
 */
export const legal = {
  /** Seções acrescentadas à política de privacidade depois das seções sobre o dispositivo. */
  privacy: {
    sections: [
      {
        heading: 'Publicidade (Google AdSense)',
        paragraphs: [
          'Para manter o site gratuito, mostramos anúncios do Google AdSense. Fornecedores terceirizados, incluindo o Google, usam cookies para exibir anúncios com base nas suas visitas anteriores a este site e a outros sites.',
          'O uso de cookies de publicidade pelo Google, incluindo o cookie DoubleClick DART, permite que ele e seus parceiros exibam anúncios para você com base na sua visita a este site e a outros sites da internet. Outras redes de anúncios e fornecedores terceirizados que exibem anúncios pelo AdSense também podem instalar cookies ou ler identificadores do seu navegador. Não temos controle sobre eles, e valem as políticas de privacidade de cada um.',
          'Você pode desativar a publicidade personalizada nas Configurações de anúncios do Google (adssettings.google.com) ou em www.aboutads.info. Para saber como o Google usa dados de sites que utilizam seus serviços, acesse policies.google.com/technologies/partner-sites.',
        ],
      },
      {
        heading: 'Publicidade (Adsterra)',
        paragraphs: [
          'Em algumas páginas, também exibimos anúncios da Adsterra, uma rede de publicidade. A Adsterra e seus parceiros podem definir cookies ou ler identificadores do seu navegador para exibir e medir os anúncios. Não os controlamos, e as políticas de privacidade deles se aplicam (veja adsterra.com/privacy-policy).',
          'Os anúncios da Adsterra só são carregados para visitantes de fora da Europa; na Europa, somente se as configurações de consentimento do seu navegador permitirem. A seção infantil nunca os carrega. Algumas páginas também têm um link marcado como “Link patrocinado”; ele só abre a página de um anunciante em uma nova guia se você clicar nele.',
        ],
      },
      {
        heading: 'Análise de uso (Google Tag Manager)',
        paragraphs: [
          'Usamos o Google Tag Manager para carregar tags de medição. Elas registram o uso de forma agregada, como as páginas visitadas, o tipo de dispositivo e a região aproximada. Esses dados são processados pelo Google de acordo com a política de privacidade dele e servem apenas para melhorar o site.',
        ],
      },
      {
        heading: 'Suas escolhas de consentimento',
        paragraphs: [
          'Se você estiver no Espaço Econômico Europeu, no Reino Unido ou na Suíça, uma mensagem de consentimento pede a sua permissão antes de usar anúncios personalizados ou cookies não essenciais. Você pode mudar a sua escolha quando quiser, pela opção de configurações de privacidade que acompanha essa mensagem, ou limpando os cookies deste site.',
        ],
      },
      {
        heading: 'Crianças',
        paragraphs: [
          'A seção Crianças do site não exibe publicidade nem carrega tags de rastreamento. Não coletamos intencionalmente dados pessoais de crianças menores de 13 anos.',
        ],
      },
      {
        heading: 'Seus direitos e contato',
        paragraphs: [
          'Dependendo de onde você mora, você pode ter o direito de saber quais dados existem sobre você, de corrigi-los ou excluí-los e de se opor ao uso deles. Como não guardamos dados pessoais, o melhor é enviar ao Google, pelos links acima, os pedidos sobre dados de publicidade. Para qualquer outro assunto, escreva para {email}.',
          'Se esta política mudar, a nova versão será publicada nesta página com uma nova data de “Última atualização”.',
        ],
      },
    ],
  },

  terms: {
    title: 'Termos e Condições | Sudoku Toki',
    description: 'As regras para usar o Sudoku Toki: uso pessoal, propriedade intelectual, publicidade, ausência de garantia e como falar com a gente.',
    h1: 'Termos e Condições',
    updated: 'Última atualização: 1 de dezembro de 2026',
    sections: [
      {
        heading: 'Aceitação dos termos',
        paragraphs: ['Ao usar o {site}, você concorda com estes termos. Se não concordar, por favor não use o site.'],
      },
      {
        heading: 'Como usar o site',
        paragraphs: [
          'O site é gratuito para uso pessoal e não comercial. Pedimos que você não copie a biblioteca de jogos em massa, não a revenda, não sobrecarregue os servidores nem tente interferir no funcionamento do site. O widget incorporável pode ser usado em outros sites, como descrito na página do widget.',
        ],
      },
      {
        heading: 'Propriedade intelectual',
        paragraphs: [
          'Os textos, guias, diagramas, o código e a coleção de jogos deste site pertencem ao {site}. Você pode linkar para qualquer página e citar trechos curtos com um link de volta. Qualquer uso além disso precisa da nossa autorização por escrito.',
        ],
      },
      {
        heading: 'Publicidade e terceiros',
        paragraphs: [
          'O site exibe anúncios do Google AdSense e da Adsterra e pode ter links para outros sites. Não controlamos o conteúdo de terceiros, e um link ou anúncio não significa que o recomendamos. Veja na Política de Privacidade como funcionam os anúncios e os cookies.',
        ],
      },
      {
        heading: 'Sem garantia',
        paragraphs: [
          'O site é oferecido “como está”. Procuramos mantê-lo correto e no ar, mas não prometemos que funcione sem interrupções ou sem erros. Seus jogos salvos e suas estatísticas ficam no seu próprio navegador e podem ser perdidos se você limpar os dados dele.',
        ],
      },
      {
        heading: 'Limitação de responsabilidade',
        paragraphs: [
          'Na medida permitida por lei, o {site} não se responsabiliza por perdas ou danos decorrentes do uso do site ou da impossibilidade de usá-lo.',
        ],
      },
      {
        heading: 'Alterações e contato',
        paragraphs: [
          'Podemos atualizar estes termos de tempos em tempos. A data acima indica a versão mais recente, e continuar usando o site significa que você a aceita. Dúvidas sobre estes termos podem ser enviadas para {email}.',
        ],
      },
    ],
  },

  disclaimer: {
    title: 'Aviso Legal | Sudoku Toki',
    description: 'Avisos importantes sobre o Sudoku Toki: níveis de dificuldade, precisão do resolvedor e das dicas, links externos e publicidade.',
    h1: 'Aviso Legal',
    updated: 'Última atualização: 1 de dezembro de 2026',
    sections: [
      {
        heading: 'Para diversão e aprendizado',
        paragraphs: ['O {site} foi feito para se divertir e aprender sudoku. Não é aconselhamento profissional de nenhum tipo.'],
      },
      {
        heading: 'Níveis de dificuldade, dicas e resolvedor',
        paragraphs: [
          'O nível de um jogo reflete as técnicas de resolução que ele exige, e não o quanto ele vai parecer difícil para você. As dicas, as explicações e os resultados do resolvedor são gerados automaticamente. Conferimos tudo com cuidado, mas não podemos prometer que não haja erros.',
        ],
      },
      {
        heading: 'Links externos',
        paragraphs: [
          'Algumas páginas têm links para outros sites. Não nos responsabilizamos pelo conteúdo deles nem pela forma como tratam os seus dados, e um link não significa que os recomendamos.',
        ],
      },
      {
        heading: 'Publicidade',
        paragraphs: [
          'Os anúncios deste site são exibidos pelo Google, pela Adsterra e seus parceiros. A presença deles não é um endosso a nenhum produto ou serviço, e nós não escolhemos quais anúncios você vê.',
        ],
      },
      {
        heading: 'Dúvidas',
        paragraphs: ['Se algo aqui não ficou claro, escreva para {email}.'],
      },
    ],
  },

  contact: {
    title: 'Fale com o Sudoku Toki | Dúvidas e Sugestões',
    description: 'Fale com o Sudoku Toki: envie por e-mail dúvidas, correções, comentários sobre jogos ou pedidos relacionados à privacidade.',
    h1: 'Fale com a gente',
    lead: 'Dúvidas, correções, ideias e pedidos de privacidade são sempre bem-vindos. O {site} é feito por uma pequena equipe independente, e todas as mensagens são lidas.',
    emailLabel: 'E-mail',
    sections: [
      {
        heading: 'Sobre o que escrever',
        paragraphs: [
          'Conte para a gente se um jogo parece errado, se uma dica não faz sentido, se uma tradução pode melhorar ou se você quer sugerir um recurso. Em caso de problemas com o site, o nome do seu navegador e do seu dispositivo ajuda a achar a causa.',
        ],
      },
      {
        heading: 'Em quanto tempo respondemos',
        paragraphs: ['Nossa meta é responder em até três dias úteis.'],
      },
      {
        heading: 'Pedidos sobre privacidade e publicidade',
        paragraphs: [
          'Não mantemos contas nem perfis pessoais. Para dúvidas sobre os seus dados ou sobre os anúncios que você vê, leia primeiro a Política de Privacidade e, se ainda precisar de ajuda, escreva para a gente.',
        ],
      },
    ],
    issues: 'Prefere relatar um problema publicamente? Você pode {link} na página do nosso projeto.',
    issuesLink: 'abrir uma issue',
  },
};
