/**
 * Every word of the story, in one place.
 *
 * What happened: Dirceu walked into the woods after the dog in August 2004. Neide went after him.
 * Their child, now grown, got a phone call last night in her voice. Whoever stays in there long
 * enough forgets who they were and turns into one of those things. The call was bait. The two
 * without eyes are the parents, and the only thing they still know is a tune Neide made up.
 *
 * Rules for the notes: written by hand by someone scared, and each one tells something true
 * about how to stay alive. The player is never given a gender or a name.
 */

export const INTRO = [
  'Meu pai sumiu em agosto de 2004. Saiu atrás do cachorro e não voltou. Eu tinha sete anos.',
  'Minha mãe foi atrás dele. Também não voltou.',
  'Ontem de madrugada o telefone tocou. Era a voz dela, igualzinha. Pediu pra eu vir até o poste do fim da estrada.',
  'Eu vim.',
];

export const CABIN_NOTE = {
  title: 'pra quem acordar aqui',
  body:
    'Não foi sonho não. Eu também achei.\n' +
    'Deixei a lanterna e o facão em cima da mesa. O facão aguenta uns cinco golpes, depois tem que passar na pedra.\n' +
    'Atrás da casa tem um arco. Faltam dez pedaços nele. Eu achei quatro.\n' +
    'Aqui a gente morre e acorda no poste de novo. Só que volta faltando alguma coisa na cabeça.\nDirceu',
  aside: 'A letra do meu pai.',
};

/** One note per landmark, by landmark index. */
export const NOTES = [
  {
    title: 'primeira coisa',
    body:
      'Repara nos grilos. Quando eles param é porque tem coisa perto. Toda vez.\n' +
      'Apaga a luz, abaixa e fica atrás de um tronco grosso. Eles não enxergam através de pau.\nDirceu',
  },
  {
    title: 'dia 6 ou 7',
    body:
      'O do sorriso anda quando eu ando. Eu paro, ele para. Fica lá, olhando.\n' +
      'Se correr ele vem. Joguei uma garrafa longe e ele foi atrás do barulho. Funciona com quase todos.\nDirceu',
  },
  {
    title: '',
    body:
      'Lembrei de onde eu conheço o do sorriso. É o Adilson do caminhão. O cartaz dele ficou anos no posto, ele ria daquele jeito na foto.\n' +
      'Então é isso. Quem fica aqui muito tempo vira um deles.\nDirceu',
    aside: 'Há quanto tempo meu pai está aqui?',
  },
  {
    title: 'não responde',
    body:
      'O alto, das cornetas, hoje me chamou com a voz do meu irmão. Meu irmão morreu em 98.\n' +
      'Ele usa a voz de quem a gente ama. Quando ele grita, os outros vêm. Sai de perto antes.\nDirceu',
    aside: 'O telefone. Ontem. Não era ela.',
  },
  {
    title: 'Dirceu, achei sua letra na mesa',
    body:
      'Eu vim te buscar. O comprido não anda enquanto eu olho pra ele. Só que olhar dói, e uma hora a gente pisca.\n' +
      'Olha, vai andando de costas e põe uma árvore no meio.\nNeide',
    aside: 'Ela chegou até aqui.',
  },
  {
    title: 'sobre aquela batida',
    body:
      'Dá pra ver eles atrás das árvores quando a gente solta. Só que cada vez vai embora uma coisa.\n' +
      'Hoje foi o nome da nossa rua. Ontem eu fiquei uma hora tentando lembrar o rosto da criança.\n' +
      'Se for usar, usa pouco.\nD.',
  },
  {
    title: 'achei ele',
    body:
      'Ele não tem mais os olhos. Não me conheceu. Veio pra cima de mim com a faca.\n' +
      'Aí eu cantei a música da criança, aquela que eu inventei. Ele parou e ficou ouvindo com a cabeça de lado.\n' +
      'A caixinha toca a mesma música. Tem que deixar tocar até o fim.\nNeide',
    aside: 'Os sem olhos. Um deles é o meu pai.',
  },
  {
    title: 'o magro, que anda de quatro',
    body:
      'Não adianta esconder dele se você veio correndo. Ele segue o pé da gente na folha.\n' +
      'Luz na cara ele não aguenta. Fogo vermelho nenhum deles aguenta.\n' +
      'Quando juntar os dez vem tudo de uma vez. Não para pra nada. Corre.\nNeide',
  },
  {
    title: 'faz quanto tempo?',
    body:
      'Não lembro mais a rua nem o seu nome, meu bem. Lembro que tem sete anos e lembro da música.\n' +
      'Se um dia você vier, toca pra mim também. Se eu estiver sem os olhos, não precisa ter medo de mim.\nMãe',
    aside: 'Os dois. São os dois.',
  },
  {
    title: '',
    body:
      'se não olha o comprido não acha\neu resolvi isso\n\nescutar precisa. olho não precisa\n\nneide não vem\nnão deixa a criança vir',
  },
];

/** People who went in before. Each became one of the things out there. */
export const POSTERS = {
  dirceu: {
    name: 'DIRCEU, 41 ANOS', face: 'man', scratched: true, seed: 98,
    lines: ['Saiu atrás do cachorro e não', 'voltou. Visto no poste do fim', 'da estrada, 3 de agosto de 2004.', '', 'Qualquer notícia, falar com Neide.'],
    title: 'Desaparecido', aside: 'É o meu pai. Fui eu que tirei essa foto. Alguém riscou os olhos.',
  },
  neide: {
    name: 'NEIDE, 38 ANOS', face: 'woman', scratched: true, seed: 131, head: 'DESAPARECIDA',
    lines: ['Entrou na mata procurando o', 'marido, 19 de agosto de 2004.', 'Levou uma caixinha de música.', '', 'A criança está com a avó.'],
    title: 'Desaparecida', aside: 'Minha avó nunca me mostrou esse cartaz.',
  },
  adilson: {
    name: 'ADILSON, 52 ANOS', face: 'smile', seed: 77,
    lines: ['Caminhoneiro. Parou pra ver um', 'barulho no mato e largou o', 'caminhão ligado. Março de 1999.', '', 'Muito querido, sempre sorrindo.'],
    title: 'Desaparecido', aside: 'Esse sorriso.',
  },
  jonas: {
    name: 'JONAS, 24 ANOS', face: 'thin', seed: 45,
    lines: ['Entrou pra caçar no feriado e', 'não levou comida. A mochila foi', 'achada vazia. Junho de 2001.', '', 'Recompensa pra quem achar.'],
    title: 'Desaparecido', aside: 'Quanto tempo ele passou fome aqui?',
  },
  valdir: {
    name: 'SEU VALDIR, 61', face: 'old', seed: 19,
    lines: ['Do carro de som. O carro ainda', 'estava falando quando acharam,', 'na beira da mata. Outubro de 1987.', '', 'Todo mundo conhecia a voz dele.'],
    title: 'Desaparecido', aside: 'Um homem que era só voz.',
  },
};

/** What goes missing, in order, each time memory drops. */
export const FORGOTTEN = [
  'Como era mesmo o nome da nossa rua?',
  'O cachorro. Ele tinha um nome.',
  'Não consigo lembrar do rosto da minha mãe.',
  'Por que eu vim aqui?',
  'Meu nome. Eu tenho um nome.',
];
export const FORGOTTEN_SHORT = ['o nome da sua rua', 'o nome do cachorro', 'o rosto da sua mãe', 'por que veio', 'o seu nome'];

/** First time something happens, the character says so. Anything not listed stays silent. */
export const FIRST = {
  bandage: 'Atadura. Tecla 1 pra usar.',
  pills: 'Calmante. Tecla 2, se a cabeça começar a ir embora.',
  bottle: 'Garrafa vazia. Tecla 3 joga longe. Eles vão no barulho.',
  flare: 'Sinalizador. Tecla 4 acende no chão.',
  music: 'É a minha caixinha. Ela levou com ela. Tecla 5 dá corda.',
  bark: 'Um latido. Parece que é pra eu ir pra lá.',
  bark2: 'É o Fumaça. Não pode ser. Já faz mais de vinte anos.',
  siren: 'Não responde. Não é ela.',
  knock: 'Tem alguém batendo na parede.',
  smile: 'Ele parou quando eu parei.',
};

export const REMEMBER = {
  pai: 'Pai?',
  mae: 'Mãe. Sou eu.',
};
export const REMEMBER_AFTER = { pai: 'Ele não me vê, mas veio atrás.', mae: 'Ela está cantando baixinho.' };

/** @returns {{ title: string, text: string }} */
export function ending({ remembered, memory }) {
  const pai = remembered.includes('pai');
  const mae = remembered.includes('mae');
  if (pai && mae)
    return {
      title: 'Os três na estrada',
      text: 'Eles não passaram do arco. Ficaram um de cada lado, segurando o resto, até eu sair.\nCinco da manhã, um caminhão passando. No banco, do meu lado, a caixinha tocou sozinha. Eu deixei tocar até o fim.',
    };
  if (memory <= 1)
    return {
      title: 'Alguém saiu',
      text: 'Do outro lado era estrada. Cinco da manhã, um caminhão parou. O motorista perguntou meu nome.\nEu disse que já ia lembrar.',
    };
  if (pai || mae)
    return {
      title: 'Você saiu',
      text: `${pai ? 'Meu pai' : 'Minha mãe'} parou no arco e não quis passar. Virou o rosto pro lado da mata, como quem espera alguém.\nHoje fui até o poste de novo. De dia. Deixei a caixinha no chão, tocando.`,
    };
  return {
    title: 'Você saiu',
    text: 'Do outro lado era estrada. Cinco da manhã, um caminhão passando. O motorista jurou que não tem mata nenhuma ali.\nHoje o telefone tocou. Era a voz dela. Eu não atendi.',
  };
}
