/* =========================================================
   CONTEÚDO EDITORIAL — frases, lugares, avisos, emergência.

   Diferente de data.js, este arquivo é livre para editar.
   Regra do projeto: NENHUM horário de funcionamento, preço,
   data de evento ou duração de passeio é escrito aqui.
   Essa informação vem do botão "site oficial".
   ========================================================= */

/* ---------------------------------------------------------
   FRASES
   As duas línguas não têm o mesmo peso. Em Amsterdam o inglês
   resolve tudo e o holandês é cortesia; em Paris o francês tem
   peso funcional. O bloco francês é maior de propósito.
   Pronúncia escrita para ouvido brasileiro, não alfabeto fonético.
   --------------------------------------------------------- */

const PHRASES = {
  nl: {
    lang: "Holandês",
    flag: "🇳🇱",
    accent: "nl",
    intro:
      "Em Amsterdam praticamente todo mundo fala inglês muito bem — você <b>não vai precisar</b> de holandês. Essas frases são cortesia: abrem sorriso e mudam o tom do atendimento. Use as três primeiras e já está ótimo.",
    groups: [
      {
        title: "O básico que vale a pena",
        items: [
          { pt: "Obrigado", xx: "Dank je wel", say: "dánk ye vél" },
          { pt: "Por favor / aqui está", xx: "Alsjeblieft", say: "áls-ye-blíft" },
          { pt: "Olá / bom dia", xx: "Hallo / Goedemorgen", say: "ralô / rúde-mórrên" },
          { pt: "Tchau", xx: "Doei", say: "dúi" },
          { pt: "Desculpa", xx: "Sorry", say: "sórri" },
          { pt: "Com licença (para passar)", xx: "Pardon", say: "pardón" },
        ],
      },
      {
        title: "Na estação",
        items: [
          { pt: "Você fala inglês?", xx: "Spreekt u Engels?", say: "sprêkt u êngêls" },
          { pt: "Onde fica a plataforma?", xx: "Waar is het perron?", say: "vár is ret perrón" },
          { pt: "Este trem vai para…?", xx: "Gaat deze trein naar…?", say: "rát dêze tráin nár" },
          { pt: "Saída", xx: "Uitgang", say: "áut-rang" },
          { pt: "Entrada", xx: "Ingang", say: "ín-rang" },
        ],
      },
      {
        title: "Comendo e comprando",
        items: [
          { pt: "A conta, por favor", xx: "De rekening, alsjeblieft", say: "de rékêning, áls-ye-blíft" },
          { pt: "Posso pagar com cartão?", xx: "Kan ik met creditcard betalen?", say: "kan ik met crédit-cart betálên" },
          { pt: "Sem carne", xx: "Geen vlees", say: "rêin vlês" },
          { pt: "Água da torneira", xx: "Kraanwater", say: "krán-váter" },
        ],
      },
      {
        title: "Se der problema",
        items: [
          { pt: "Pode me ajudar?", xx: "Kunt u mij helpen?", say: "kunt u mái rélpên" },
          { pt: "Estou perdido", xx: "Ik ben verdwaald", say: "ik ben ferdváuld" },
          { pt: "Chame a polícia", xx: "Bel de politie", say: "bel de polítsi" },
          { pt: "Preciso de um médico", xx: "Ik heb een dokter nodig", say: "ik rep ên dóktêr nôdêr" },
        ],
      },
    ],
  },

  fr: {
    lang: "Francês",
    flag: "🇫🇷",
    accent: "fr",
    intro:
      "Em Paris o francês tem <b>peso real</b>: muda a qualidade do atendimento e você vai encontrar gente que não fala inglês. Comece toda interação com <b>Bonjour</b> — pular isso é considerado grosseria, e é o erro número um de turista.",
    groups: [
      {
        title: "A regra de ouro",
        items: [
          { pt: "Bom dia (sempre comece por aqui)", xx: "Bonjour", say: "bonjúr" },
          { pt: "Boa noite (a partir do fim da tarde)", xx: "Bonsoir", say: "bonsuár" },
          { pt: "Por favor", xx: "S'il vous plaît", say: "si vu plé" },
          { pt: "Obrigado", xx: "Merci", say: "mercí" },
          { pt: "Com licença / desculpe", xx: "Excusez-moi", say: "ekskúze-muá" },
          { pt: "Tchau", xx: "Au revoir", say: "ô revuár" },
        ],
      },
      {
        title: "Quando não entende",
        items: [
          { pt: "Você fala inglês?", xx: "Parlez-vous anglais ?", say: "parlê-vu anglé" },
          { pt: "Não falo francês", xx: "Je ne parle pas français", say: "jê nê parl pá fransé" },
          { pt: "Não entendi", xx: "Je ne comprends pas", say: "jê nê comprán pá" },
          { pt: "Mais devagar, por favor", xx: "Plus lentement, s'il vous plaît", say: "plü lantmán, si vu plé" },
          { pt: "Pode escrever?", xx: "Pouvez-vous l'écrire ?", say: "puvê-vu lekrír" },
        ],
      },
      {
        title: "Metrô e RER",
        items: [
          { pt: "Um bilhete, por favor", xx: "Un ticket, s'il vous plaît", say: "ãn tiquê, si vu plé" },
          { pt: "Este trem vai para Saint-Michel?", xx: "Ce train va à Saint-Michel ?", say: "sê trãn va a sãn-mi-xél" },
          { pt: "Qual direção?", xx: "Quelle direction ?", say: "kél direksión" },
          { pt: "Onde fica a saída?", xx: "Où est la sortie ?", say: "u é la sortí" },
          { pt: "Preciso trocar de trem?", xx: "Je dois changer ?", say: "jê duá chanjê" },
          { pt: "O bilhete não funciona", xx: "Mon ticket ne marche pas", say: "mon tiquê nê marsh pá" },
        ],
      },
      {
        title: "Restaurante e café",
        items: [
          { pt: "Uma mesa para dois", xx: "Une table pour deux", say: "ün tabl pur dê" },
          { pt: "O cardápio, por favor", xx: "La carte, s'il vous plaît", say: "la kart, si vu plé" },
          { pt: "A conta, por favor", xx: "L'addition, s'il vous plaît", say: "ladisión, si vu plé" },
          { pt: "Uma água da torneira", xx: "Une carafe d'eau", say: "ün karáf dô" },
          { pt: "Sem carne / sou vegetariano", xx: "Sans viande / je suis végétarien", say: "sãn viánd / jê sui vejetariãn" },
          { pt: "Tenho alergia a…", xx: "Je suis allergique à…", say: "jê sui alerjík a" },
          { pt: "Estava ótimo", xx: "C'était très bon", say: "sêté tré bón" },
        ],
      },
      {
        title: "Comprando",
        items: [
          { pt: "Quanto custa?", xx: "C'est combien ?", say: "sé combiãn" },
          { pt: "Aceita cartão?", xx: "Vous acceptez la carte ?", say: "vuz aksêptê la kart" },
          { pt: "Só estou olhando", xx: "Je regarde seulement", say: "jê regárd sêlmán" },
          { pt: "Onde fica o banheiro?", xx: "Où sont les toilettes ?", say: "u son lê tualét" },
        ],
      },
      {
        title: "Se der problema",
        items: [
          { pt: "Pode me ajudar?", xx: "Pouvez-vous m'aider ?", say: "puvê-vu medê" },
          { pt: "Estou perdido", xx: "Je suis perdu", say: "jê sui perdü" },
          { pt: "Perdi minha bagagem", xx: "J'ai perdu mes bagages", say: "jê perdü mê bagáj" },
          { pt: "Roubaram minha carteira", xx: "On m'a volé mon portefeuille", say: "on ma volê mon portfói" },
          { pt: "Chame a polícia", xx: "Appelez la police", say: "aplê la polís" },
          { pt: "Preciso de um médico", xx: "J'ai besoin d'un médecin", say: "jê bezuãn dãn medsãn" },
        ],
      },
    ],
  },
};

/* ---------------------------------------------------------
   LUGARES
   Nome, bairro e uma linha do que é. Sem horário, sem preço.
   `official` é null quando o link não pôde ser verificado ao vivo.
   `pending` marca domínio que existe mas bloqueia verificação automática.
   --------------------------------------------------------- */

const PLACES = [
  // ---------------- Amsterdam ----------------
  {
    city: "ams",
    group: "Perto do alojamento — Oost e De Pijp",
    items: [
      { name: "Oosterpark", area: "Oost", what: "Parque logo ao lado do Volkshotel.", official: null, note: "Espaço público, sem site de visitação." },
      { name: "Tropenmuseum", area: "Oosterpark", what: "Culturas do mundo, num prédio monumental dentro do parque.", official: "https://www.tropenmuseum.nl/en" },
      { name: "Albert Cuyp Markt", area: "De Pijp", what: "Mercado de rua, o maior da cidade.", official: "https://albertcuyp-markt.amsterdam/" },
      { name: "Brouwerij 't IJ", area: "Oost", what: "Cervejaria instalada dentro de um moinho de vento.", official: "https://www.brouwerijhetij.nl/en" },
    ],
  },
  {
    city: "ams",
    group: "Museumplein",
    items: [
      { name: "Rijksmuseum", area: "Museumplein", what: "Arte e história holandesa, de Rembrandt a Vermeer.", official: "https://www.rijksmuseum.nl/en" },
      { name: "Van Gogh Museum", area: "Museumplein", what: "O maior acervo do pintor no mundo.", official: "https://www.vangoghmuseum.nl/en" },
      { name: "Stedelijk Museum", area: "Museumplein", what: "Arte moderna e design.", official: "https://www.stedelijk.nl/en" },
      { name: "Moco Museum", area: "Museumplein", what: "Arte urbana e contemporânea, Banksy incluso.", official: "https://www.mocomuseum.com/", pending: true },
    ],
  },
  {
    city: "ams",
    group: "Centro e canais",
    items: [
      { name: "Anne Frank Huis", area: "Jordaan", what: "A casa do anexo secreto.", official: "https://www.annefrank.org/en/museum/" },
      { name: "Museum Het Rembrandthuis", area: "Centro", what: "Casa e ateliê onde Rembrandt viveu e trabalhou.", official: "https://www.rembrandthuis.nl/en/" },
      { name: "Paleis op de Dam", area: "Praça Dam", what: "Palácio real do século XVII.", official: "https://www.paleisamsterdam.nl/en/" },
      { name: "Het Scheepvaartmuseum", area: "Centro", what: "Museu marítimo, com réplica de navio da Companhia das Índias.", official: "https://www.hetscheepvaartmuseum.com/" },
    ],
  },
  {
    city: "ams",
    group: "Do outro lado do IJ — balsa gratuita atrás da Centraal",
    items: [
      { name: "Eye Filmmuseum", area: "Noord", what: "Cinema e arquitetura, com vista para a água.", official: "https://www.eyefilm.nl/en" },
      { name: "A'DAM Lookout", area: "Noord", what: "Mirante sobre a cidade inteira.", official: "https://www.adamlookout.com/" },
    ],
  },
  {
    city: "ams",
    group: "Outros",
    items: [
      { name: "Artis", area: "Plantage", what: "Zoológico, um dos mais antigos da Europa.", official: "https://www.artis.nl/en" },
      { name: "Micropia", area: "Plantage", what: "Museu de micro-organismos, no mesmo complexo do Artis.", official: "https://www.micropia.nl/en/" },
      { name: "NEMO Science Museum", area: "Centro", what: "Ciência para mexer, com terraço de vista livre.", official: "https://www.nemosciencemuseum.nl/en/" },
      { name: "Heineken Experience", area: "De Pijp", what: "A antiga cervejaria, hoje visitação.", official: "https://www.heinekenexperience.com/en/", pending: true },
      { name: "Zaanse Schans", area: "Bate-volta de trem", what: "Moinhos de vento e casas de madeira à beira do rio.", official: "https://www.zaanseschans.nl/en/" },
    ],
  },
  {
    city: "ams",
    group: "Específico de dezembro",
    items: [
      {
        name: "Amsterdam Light Festival",
        area: "Pelos canais",
        what: "Percurso de arte em luz pelos canais, na temporada de inverno. O item mais característico da sua janela de viagem.",
        official: "https://amsterdamlightfestival.com/en",
        note: "Datas e percurso mudam a cada edição — confirme no site oficial.",
      },
    ],
  },

  // ---------------- Paris ----------------
  {
    city: "par",
    group: "A pé do alojamento — Quartier Latin",
    items: [
      { name: "Notre-Dame e Île de la Cité", area: "4ᵉ — ~10 min a pé", what: "A catedral reaberta e a ilha onde Paris começou.", official: "https://www.notredamedeparis.fr/en/", pending: true },
      { name: "Jardin des Plantes", area: "5ᵉ — ~10 min a pé", what: "Jardim botânico. Os jardins são gratuitos; estufas e galerias são pagas.", official: "https://www.jardindesplantesdeparis.fr/" },
      { name: "Panthéon", area: "5ᵉ — ~5 min a pé", what: "O mausoléu dos grandes nomes da França, com a cúpula e o Pêndulo de Foucault. Grátis no 1º domingo do mês (dom 06/12). A Rue Soufflot, com a Torre Eiffel ao fundo, é foto clássica.", official: "https://www.paris-pantheon.fr/en/" },
      { name: "Arènes de Lutèce", area: "5ᵉ — ~5 min a pé", what: "Ruínas de uma arena romana escondida entre prédios.", official: null, note: "Espaço público, sem site de visitação." },
      { name: "Rue Mouffetard", area: "5ᵉ — ~10 min a pé", what: "Rua de feira, padarias e queijarias, ótima de manhã.", official: null, note: "Rua pública, sem site de visitação." },
      { name: "Institut du monde arabe", area: "5ᵉ — ~5 min a pé", what: "Fachada famosa e terraço com vista para o Sena.", official: "https://www.imarabe.org/en" },
      { name: "Jardin du Luxembourg", area: "6ᵉ — ~15 min a pé", what: "O jardim do Senado.", official: "https://www.senat.fr/visite/jardin/" },
      {
        name: "Catacombes de Paris",
        area: "Denfert-Rochereau",
        what: "Os ossários sob a cidade.",
        official: "https://www.catacombes.paris.fr/en",
        note: "Ingresso pago e com horário — reserve antes. RER B sentido sul a partir de Saint-Michel.",
      },
    ],
  },
  {
    city: "par",
    group: "Museus",
    items: [
      { name: "Musée d'Orsay", area: "7ᵉ, beira-Sena", what: "Impressionistas, numa antiga estação de trem.", official: "https://www.musee-orsay.fr/en" },
      { name: "Musée de l'Orangerie", area: "Tuileries", what: "As Ninfeias de Monet, em salas ovais feitas para elas.", official: "https://www.musee-orangerie.fr/en" },
      { name: "Louvre", area: "1ᵉʳ", what: "Não precisa de apresentação.", official: "https://www.louvre.fr/en" },
      { name: "Centre Pompidou", area: "Beaubourg", what: "Arte moderna, no prédio do avesso.", official: "https://www.centrepompidou.fr/en/", warn: "Há reforma de longa duração anunciada — confirme se está aberto antes de ir." },
    ],
  },
  {
    city: "par",
    group: "Monumentos",
    items: [
      { name: "Sainte-Chapelle", area: "Île de la Cité", what: "Vitrais do século XIII do chão ao teto.", official: "https://www.sainte-chapelle.fr/en" },
      { name: "Sacré-Cœur e Montmartre", area: "18ᵉ", what: "A basílica branca e o bairro em ladeira.", official: "https://www.sacre-coeur-montmartre.com/english/" },
      { name: "Tour Eiffel", area: "7ᵉ", what: "A torre.", official: "https://www.toureiffel.paris/en", pending: true },
      { name: "Notre-Dame de Paris", area: "Île de la Cité", what: "A catedral, reaberta após o incêndio.", official: "https://www.notredamedeparis.fr/en/", pending: true },
    ],
  },
  {
    city: "par",
    group: "📸 Torre Eiffel — percurso a pé do vídeo (10 pontos, nesta ordem)",
    items: [
      { name: "1. Pont de Bir-Hakeim", area: "Metrô 6 Bir-Hakeim — início", what: "Colunas de ferro com lampião e a torre entre elas. Foto andando no passeio do meio. (No vídeo está escrito \"Pont d'Iéna\", mas é a Bir-Hakeim.)", official: null, note: "Espaço público." },
      { name: "2. Avenue de Camoëns", area: "16ᵉ — ~8 min a pé, subindo", what: "Mirante com balaustrada e lampião, prédios clássicos e a torre ao lado.", official: null, note: "Espaço público." },
      { name: "3. Trocadéro", area: "16ᵉ — ~5 min a pé", what: "A esplanada de frente para a torre. Vazia só bem cedo.", official: null, note: "Espaço público." },
      { name: "4. Avenue de New York", area: "16ᵉ — desça os jardins do Trocadéro", what: "Muro de pedra na beira do Sena, com árvores emoldurando a torre. Foto sentado no muro.", official: null, note: "Avenida com carros: cuidado." },
      { name: "5. Port Debilly", area: "16ᵉ — escada até o cais", what: "O cais na beira do rio, com chorões e calçamento de pedra.", official: null, note: "Espaço público." },
      { name: "6. Passerelle Debilly", area: "Passarela de pedestres sobre o Sena", what: "Passarela de madeira com cadeados, a torre de lado e o rio atrás.", official: null, note: "Espaço público." },
      { name: "7. Rue de l'Université", area: "7ᵉ — perto da Av. Rapp", what: "Rua de paralelepípedo com a torre gigante no fim. A foto mais 'cartão-postal' de todas.", official: null, note: "Rua pública: fique de olho nos carros." },
      { name: "8. Rue de Monttessuy", area: "7ᵉ — a 2 quadras", what: "Rua de prédios parisienses com a torre ao fundo, foto atravessando a faixa.", official: null, note: "Rua pública: fique de olho nos carros." },
      { name: "9. Pont d'Iéna", area: "Aos pés da torre", what: "A ponte que leva direto à torre; ao amanhecer ou ao pôr do sol fica dourada.", official: null, note: "Espaço público." },
      { name: "10. Rue de Buenos Aires", area: "7ᵉ — lado oeste da torre", what: "Rua curta de paralelepípedo com prédios cor de creme emoldurando a torre. Fim do percurso; RER C Champ de Mars fica perto.", official: null, note: "Rua pública." },
    ],
  },
  {
    city: "par",
    group: "📸 Torre Eiffel — outros ângulos",
    items: [
      { name: "Champ de Mars", area: "7ᵉ — RER C Champ de Mars", what: "O gramado aos pés da torre, foto de baixo para cima. À noite, a torre pisca nos 5 primeiros minutos de cada hora.", official: null, note: "Espaço público." },
      { name: "Pont Alexandre III", area: "8ᵉ — Metrô Invalides", what: "A ponte mais bonita de Paris, com a torre ao fundo. Ótima ao pôr do sol.", official: null, note: "Espaço público." },
      { name: "Rooftop das Galeries Lafayette", area: "9ᵉ — Haussmann", what: "Terraço grátis com a torre e a Ópera. No Natal tem pista de patinação no telhado.", official: "https://haussmann.galerieslafayette.com/en/the-terrace-at-galeries-lafayette" },
      { name: "Arc de Triomphe (topo)", area: "8ᵉ — Étoile", what: "Vista de cima para a Champs-Élysées iluminada e para a torre. Subir é pago.", official: "https://www.paris-arc-de-triomphe.fr/en/" },
      { name: "Tour Montparnasse — 56ᵉ", area: "15ᵉ — Metrô Montparnasse", what: "O mirante mais alto, com a torre inteira na foto.", official: "https://www.tourmontparnasse56.com/en/", pending: true },
      { name: "Rue Soufflot (Panthéon)", area: "5ᵉ — ao lado do alojamento", what: "Da escadaria do Panthéon, a torre aparece ao fundo, depois do Jardin du Luxembourg.", official: null, note: "Rua pública." },
    ],
  },
  {
    city: "par",
    group: "📸 Fotos a dois (fora a torre)",
    items: [
      { name: "Pirâmide do Louvre à noite", area: "1ᵉʳ — Metrô 7 Palais Royal", what: "Iluminada, com reflexo na água. Depois das 21h fica bem mais vazia.", official: null, note: "Pátio público." },
      { name: "Place Dauphine e Pont Neuf", area: "Île de la Cité", what: "Pracinha escondida e a ponte mais antiga de Paris.", official: null, note: "Espaço público." },
      { name: "Shakespeare and Company", area: "5ᵉ — em frente a Notre-Dame", what: "A livraria famosa, com fachada verde.", official: "https://shakespeareandcompany.com/" },
      { name: "Galerie Vivienne", area: "2ᵉ — perto do Palais Royal", what: "Galeria coberta do séc. XIX, com piso de mosaico.", official: null, note: "Passagem pública." },
      { name: "Colunas de Buren (Palais Royal)", area: "1ᵉʳ", what: "Colunas listradas em preto e branco, ótimas para foto de casal.", official: null, note: "Pátio público." },
      { name: "Montmartre — Rue de l'Abreuvoir e Le Consulat", area: "18ᵉ", what: "Ruas de ladeira e o café de esquina mais fotografado de Paris.", official: null, note: "Ruas públicas." },
    ],
  },
  {
    city: "par",
    group: "🛍️ Compras",
    items: [
      { name: "Galeries Lafayette Haussmann", area: "9ᵉ", what: "A loja de departamento mais famosa, com cúpula de vitral e vitrines de Natal.", official: "https://haussmann.galerieslafayette.com/en/" },
      { name: "Printemps Haussmann", area: "9ᵉ — ao lado das Galeries", what: "Outra grande loja de departamento, também com terraço e vitrines de Natal.", official: "https://www.printemps.com/fr/fr/printemps-paris-haussmann" },
      { name: "Le Bon Marché", area: "7ᵉ — Rive Gauche", what: "A loja de departamento mais chique, e a mais perto do alojamento. A Grande Épicerie fica ao lado.", official: "https://www.lebonmarche.com/en/" },
      { name: "Le Marais", area: "3ᵉ/4ᵉ", what: "O melhor bairro para roupa: marcas francesas, lojas conceito e brechós. Muitas lojas abrem no domingo.", official: null, note: "Bairro: ande pela Rue des Francs-Bourgeois e arredores." },
      { name: "Westfield Forum des Halles", area: "1ᵉʳ — RER B Châtelet", what: "Shopping grande e subterrâneo, com marcas como Zara, Nike e Uniqlo. Fica no RER B, a 1 parada de Saint-Michel.", official: "https://www.westfield.com/en/france/forumdeshalles" },
      { name: "Rue de Rivoli", area: "1ᵉʳ/4ᵉ", what: "A rua das lojas de rede, do Louvre até o Marais.", official: null, note: "Rua pública." },
    ],
  },
];

/* ---------------------------------------------------------
   ROTEIRO GRÁTIS E RESERVAS
   Gratuidades nos dias da viagem, levantadas em 01/12/2026 em fontes de
   turismo (não oficiais) — por isso cada item manda reservar e confirmar
   no site oficial. `book` = onde reservar; `pending` = domínio real que
   bloqueia verificação automática (403).
   --------------------------------------------------------- */

const FREE_PLAN = [
  {
    city: "par", day: "Sex 04/12", title: "Chegada + Louvre à noite",
    items: [
      { id: "louvre", when: "18:00–21:00", name: "Louvre", tag: "free", cond: "Grátis na 1ª sexta do mês, só no horário noturno. Reserva obrigatória — os horários esgotam rápido.", book: "https://ticket.louvre.fr/", pending: true, info: "https://www.louvre.fr/en/visit/hours-admission" },
    ],
  },
  {
    city: "par", day: "Sáb 05/12", title: "Île de la Cité, Orsay e barco",
    items: [
      { id: "notredame", when: "Manhã", name: "Notre-Dame de Paris", tag: "free", cond: "Entrada gratuita. A reserva de horário (também grátis) evita a fila.", book: "https://www.notredamedeparis.fr/en/", pending: true },
      { id: "saintechapelle", when: "Manhã", name: "Sainte-Chapelle", tag: "paid", cond: "Paga. Reserve horário — fica ao lado de Notre-Dame.", book: "https://www.sainte-chapelle.fr/en" },
      { id: "orsay", when: "Tarde", name: "Musée d'Orsay", tag: "free", cond: "Grátis no fim de semana de 40 anos do museu (05 e 06/12), com reserva obrigatória. Gratuidade vista em fonte não oficial — confirme na bilheteria.", book: "https://billetterie.musee-orsay.fr/", pending: true },
      { id: "barco", when: "21:30", name: "Passeio de barco no Sena", tag: "booked", cond: "Já reservado. Confira no bilhete o ponto de embarque e chegue 15–20 min antes." },
    ],
  },
  {
    city: "par", day: "Dom 06/12", title: "1º domingo do mês",
    items: [
      { id: "fotostorre", when: "07:40–11:00", name: "Percurso de fotos da Torre Eiffel (10 pontos do vídeo)", tag: "free", cond: "Grátis. Sair de casa ~07:40: Metrô 10 (Cardinal Lemoine) → La Motte-Picquet–Grenelle → Metrô 6 → Bir-Hakeim. Amanhecer por volta de 08:35, com tudo vazio. Ordem dos pontos na aba de lugares." },
      { id: "pantheon", when: "Tarde (até 17:15)", name: "Panthéon", tag: "free", cond: "Grátis no 1º domingo (nov–mar), sem reserva segundo guias de turismo. Fica a ~5 min a pé do alojamento — confirme no site oficial.", book: "https://www.paris-pantheon.fr/en/", bookLabel: "Site oficial" },
      { id: "orangerie", when: "Manhã", name: "Musée de l'Orangerie", tag: "free", cond: "Grátis no 1º domingo, com reserva. As Ninfeias de Monet; visita curta.", book: "https://billetterie.musee-orangerie.fr/" },
      { id: "rodin", when: "Tarde (opção A)", name: "Musée Rodin", tag: "free", cond: "Grátis no 1º domingo de outubro a março. Reserve no site.", book: "https://www.musee-rodin.fr/en" },
      { id: "picasso", when: "Tarde (opção B)", name: "Musée Picasso", tag: "free", cond: "Grátis no 1º domingo, com reserva. Fica no Marais, perto da Place des Vosges.", book: "https://billetterie.museepicassoparis.fr/" },
      { id: "orsay2", when: "Alternativa", name: "Musée d'Orsay (de novo)", tag: "free", cond: "Se não conseguir horário no sábado, o domingo também é grátis com reserva.", book: "https://billetterie.musee-orsay.fr/", pending: true },
      { id: "champs", when: "Fim de tarde", name: "Luzes de Natal da Champs-Élysées", tag: "free", cond: "Grátis, sem reserva. Caminhada até o Arco do Triunfo (subir é pago)." },
    ],
  },
  {
    city: "par", day: "Qualquer dia", title: "Sempre grátis, sem depender de data",
    items: [
      { id: "petitpalais", when: "Livre", name: "Petit Palais", tag: "free", cond: "Coleção permanente gratuita. Exposições temporárias podem ser pagas.", book: "https://www.petitpalais.paris.fr/en", pending: true, bookLabel: "Site oficial" },
      { id: "mam", when: "Livre", name: "Musée d'Art Moderne de Paris", tag: "free", cond: "Coleção permanente gratuita.", book: "https://www.mam.paris.fr/en", pending: true, bookLabel: "Site oficial" },
      { id: "sacrecoeur", when: "Livre", name: "Sacré-Cœur", tag: "free", cond: "Basílica gratuita; a cúpula é paga.", book: "https://www.sacre-coeur-montmartre.com/english/", bookLabel: "Site oficial" },
    ],
  },
  {
    city: "ams", day: "Qua 02/12 · noite", title: "Primeira noite",
    items: [
      { id: "light", when: "Noite", name: "Amsterdam Light Festival", tag: "free", cond: "Grátis a pé, sem ingresso. Os barcos oficiais são pagos.", book: "https://amsterdamlightfestival.com/en", bookLabel: "Site oficial" },
    ],
  },
  {
    city: "ams", day: "Qui 03/12", title: "Cidade a pé e o IJ",
    items: [
      { id: "begijnhof", when: "Manhã", name: "Begijnhof", tag: "free", cond: "Pátio histórico escondido no centro. Grátis, silêncio pedido.", book: "https://www.begijnhofamsterdam.nl/", bookLabel: "Site oficial" },
      { id: "rijksgardens", when: "Manhã", name: "Jardins do Rijksmuseum", tag: "free", cond: "Os jardins são grátis; o museu é pago.", book: "https://www.rijksmuseum.nl/en", bookLabel: "Site oficial" },
      { id: "ferry", when: "Pôr do sol", name: "Balsa grátis + NDSM", tag: "free", cond: "Balsa gratuita atrás da Centraal até Noord; o NDSM é um antigo estaleiro cheio de arte urbana." , book: "https://www.ndsm.nl/en", bookLabel: "Site oficial" },
    ],
  },
];

/* ---------------------------------------------------------
   AVISOS PRÁTICOS
   Nada aqui é auditado. Todos marcados para confirmar.
   --------------------------------------------------------- */

const TIPS = [
  {
    icon: "🎫",
    title: "Compre ingresso só pelo site oficial",
    body:
      "O próprio site do Musée d'Orsay alerta que existem revendas falsas se passando por bilheteria oficial. Vale como princípio para os dois países: use o botão <b>Site oficial</b> deste guia e compre a partir dali — nunca por link de busca patrocinada.",
  },
  {
    icon: "💳",
    title: "Cartão na Holanda pode recusar",
    body:
      "Muito estabelecimento holandês historicamente aceita só débito (Maestro), não crédito internacional — supermercado e comércio pequeno especialmente. Leve alternativa e <b>confirme antes de pedir a conta</b>. Não é informação auditada.",
  },
  {
    icon: "🚰",
    title: "Água da torneira",
    body:
      "Potável nos dois países. Na França, pedir <i>une carafe d'eau</i> é normal e gratuito — garrafa vem cobrada. Na Holanda, <i>kraanwater</i>.",
  },
  {
    icon: "🚻",
    title: "Banheiro costuma ser pago",
    body:
      "Em estação, rodoviária e parte dos cafés, cobra-se alguns centavos. Vale manter moeda pequena no bolso em vez de depender de cartão.",
  },
  {
    icon: "🗣️",
    title: "Comece sempre com Bonjour",
    body:
      "Na França, entrar numa loja ou abordar alguém sem dizer <b>Bonjour</b> antes é lido como grosseria, e muda o atendimento. É o erro mais comum de turista e o mais fácil de evitar.",
  },
  {
    icon: "🌇",
    title: "Em dezembro escurece cedo",
    body:
      "Nos dois países o dia é curto nesta época e anoitece bem antes do jantar. Passeio ao ar livre e foto de rua rendem muito mais na <b>primeira metade do dia</b> — vale inverter a ordem do que você planejaria no Brasil.",
  },
];

/* ---------------------------------------------------------
   EMERGÊNCIA
   `null` em valor = pendente, o Miguel preenche.
   --------------------------------------------------------- */

const EMERGENCY = {
  primary: {
    label: "Emergência — polícia, ambulância, bombeiro",
    value: "112",
    sub: "Funciona na Holanda e na França. Atende em inglês.",
    tel: "112",
  },
  blocks: [
    {
      title: "Consulado do Brasil",
      items: [
        { k: "Amsterdam / Haia", v: null, hint: "Preencher com o contato atual do consulado" },
        { k: "Paris", v: null, hint: "Preencher com o contato atual do consulado" },
      ],
    },
    {
      title: "Seguro viagem",
      items: [
        { k: "Seguradora", v: null, hint: "Preencher" },
        { k: "Número da apólice", v: null, hint: "Preencher" },
        { k: "Telefone de assistência", v: null, hint: "Preencher" },
      ],
    },
    {
      title: "Onde eu estou hospedado",
      items: [
        { k: "Amsterdam", v: "Volkshotel — Wibautstraat 150" },
        { k: "Paris", v: "5 Cité du Cardinal Lemoine, 75005 (térreo / RDC)" },
      ],
      note: "Mostre esta tela ao taxista se precisar voltar e não conseguir explicar.",
    },
  ],
  procedures: [
    {
      title: "Perdeu o passaporte",
      steps: [
        "Registre boletim de ocorrência na polícia local — o consulado vai pedir.",
        "Contate o consulado brasileiro para emissão de autorização de retorno.",
        "Avise a companhia aérea: pode haver exigência adicional no embarque.",
      ],
    },
    {
      title: "Perdeu o bilhete do Eurostar",
      steps: [
        "O bilhete é nominal e vinculado ao passaporte — o balcão da Eurostar consegue reemitir.",
        "Chegue com ainda mais folga: resolver isso leva tempo e há controle de passaporte depois.",
      ],
    },
    {
      title: "Perdeu ou roubaram o cartão",
      steps: [
        "Bloqueie pelo app do banco antes de qualquer outra coisa.",
        "Registre ocorrência se houve roubo.",
        "Tenha um segundo meio de pagamento guardado em lugar separado da carteira.",
      ],
    },
    {
      title: "Embarcou no trem errado",
      steps: [
        "Desça na próxima parada e volte — as linhas rodam nos dois sentidos com frequência alta.",
        "Confirme LINHA, DIREÇÃO e DESTINO antes de entrar no próximo.",
      ],
    },
  ],
};

/* ---------------------------------------------------------
   GASTOS — categorias iniciais.
   Os dois valores pré-carregados vêm do dado auditado.
   --------------------------------------------------------- */

const EXPENSE_CATEGORIES = [
  { id: "transporte", label: "Transporte", icon: "🚇" },
  { id: "comida", label: "Comida", icon: "🍽️" },
  { id: "passeio", label: "Passeios e ingressos", icon: "🎟️" },
  { id: "compras", label: "Compras", icon: "🛍️" },
  { id: "hospedagem", label: "Hospedagem", icon: "🏨" },
  { id: "outros", label: "Outros", icon: "•" },
];

/* Tarifas que já estão no dado auditado, oferecidas como atalho de lançamento. */
const KNOWN_FARES = [
  { label: "Metrô GVB 1h (Amsterdam)", eur: 3.4, cat: "transporte", src: "auditado" },
  { label: "RER B (Paris)", eur: 2.55, cat: "transporte", src: "auditado" },
];
