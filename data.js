// Dados do protótipo InovaCAR · Desafio 1
// ATENÇÃO: o caso, o imóvel, as pessoas, os códigos e os números de painel são SINTÉTICOS (inventados para demonstração).
// Os artigos de lei citados são públicos: Lei nº 12.651/2012 (Código Florestal), https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12651.htm
// Os números de contexto vêm do Briefing InovaCAR Ciclo 1 (MGI/Enap):
// https://repositorio.enap.gov.br/server/api/core/bitstreams/61b61be7-bdfd-4ab6-b982-3c6661319b30/content

const LEI = "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12651.htm";
const BRIEFING = "https://repositorio.enap.gov.br/server/api/core/bitstreams/61b61be7-bdfd-4ab6-b982-3c6661319b30/content";

window.CASO = {
  sintetico: true,
  protocolo: "SINT-2027-000417",
  recibo: "MG-0000000-SINTETICO-0001",
  imovel: "Sítio Boa Esperança (fictício)",
  produtor: "Seu Raimundo (persona do briefing)",
  municipio: "Município fictício · MG",
  area_ha: 38.4,
  modulos_fiscais: 1.9,
  emitida: "16/01/2027",
  prazo: "16/03/2027",
  pendencias: [
    {
      id: "p1",
      icone: "◈",
      titulo: "Seu mapa invade o terreno do vizinho",
      tipo: "Sobreposição com outro imóvel",
      gravidade: "Precisa de resposta",
      tecnico: "Identificada sobreposição de 2,14 ha (5,57% da área declarada) entre o perímetro do imóvel e o imóvel CAR MG-0000000-SINTETICO-0002. Necessária retificação do perímetro ou apresentação de documentação que comprove a divisa declarada, com planta e memorial descritivo.",
      simples: "Uma parte do desenho do seu sítio no mapa, de 2,1 hectares (mais ou menos 3 campos de futebol), está em cima do terreno do vizinho. Pode ser só um erro no desenho da divisa.",
      fazer: ["Converse com o vizinho e confira onde fica a cerca ou o marco da divisa.", "Se o seu desenho estiver errado, aceite o ajuste do mapa.", "Se o seu desenho estiver certo, conteste e junte o documento que mostra a divisa."],
      documentos: ["Escritura, contrato de compra ou documento de posse", "Planta ou croqui com a divisa (o técnico do sindicato ou da Emater pode ajudar)"],
      base: { ref: "Lei 12.651/2012, art. 29, § 1º, II e III", texto: "A inscrição no CAR exige comprovação da propriedade ou posse e identificação do imóvel por meio de planta e memorial descritivo.", url: LEI },
      humano: true
    },
    {
      id: "p2",
      icone: "≈",
      titulo: "Falta mata na beira do córrego",
      tipo: "Área de Preservação Permanente (APP)",
      gravidade: "Precisa de resposta",
      tecnico: "Detectado uso alternativo do solo (lavoura) em 0,92 ha de APP de curso d'água natural com largura inferior a 10 m. Área rural consolidada declarada anterior a 22/07/2008. Imóvel entre 1 e 2 módulos fiscais: recomposição obrigatória da faixa marginal de 8 m contados da borda da calha do leito regular.",
      simples: "Na beira do córrego a lei pede uma faixa de mata. Como a sua roça já estava ali antes de 22 de julho de 2008 e o seu sítio tem entre 1 e 2 módulos fiscais, você não precisa recompor 30 metros: precisa recompor 8 metros a partir da beira do córrego.",
      fazer: ["Confirme se a roça na beira do córrego já existia antes de 22/07/2008.", "Se sim, aceite a faixa de 8 metros proposta.", "Se a roça é mais nova ou o córrego está no lugar errado do mapa, fale com o atendimento."],
      documentos: ["Não precisa de documento novo se você concordar.", "Para contestar: foto antiga, imagem de satélite ou declaração do técnico"],
      base: { ref: "Lei 12.651/2012, art. 61-A, § 2º", texto: "Imóveis com mais de 1 e até 2 módulos fiscais com área consolidada em APP ao longo de cursos d'água naturais: recomposição obrigatória de 8 metros, contados da borda da calha do leito regular.", url: LEI },
      humano: false
    },
    {
      id: "p3",
      icone: "❦",
      titulo: "A reserva de mata parece menor que 20%",
      tipo: "Reserva Legal",
      gravidade: "Confirmar informação",
      tecnico: "Reserva Legal declarada de 5,9 ha (15,4% da área do imóvel), inferior ao percentual mínimo de 20% (art. 12, II). Imóvel com até 4 módulos fiscais: verificar se a Reserva Legal corresponde à vegetação nativa existente em 22/07/2008 (art. 67).",
      simples: "A lei pede que 20% do sítio fique com mata nativa. No seu mapa aparecem 15%. Mas, para sítios pequenos como o seu (até 4 módulos fiscais), vale a mata que existia em 22 de julho de 2008. Se é essa mesma mata, você não precisa plantar mais.",
      fazer: ["Confirme se a mata desenhada é a mesma que existia em 2008.", "Se sim, marque “é a mesma mata” na resposta.", "Se você desmatou depois de 2008, fale com o atendimento sobre o PRA."],
      documentos: ["Nenhum documento obrigatório nesta etapa"],
      base: { ref: "Lei 12.651/2012, art. 12, II, e art. 67", texto: "Fora da Amazônia Legal, a Reserva Legal mínima é de 20%. Nos imóveis de até 4 módulos fiscais com vegetação nativa inferior a esse percentual em 22/07/2008, a Reserva Legal é a vegetação nativa existente naquela data.", url: LEI },
      humano: false
    },
    {
      id: "p4",
      icone: "▤",
      titulo: "O documento da terra não deu para ler",
      tipo: "Documentação complementar",
      gravidade: "Enviar documento",
      tecnico: "Documento comprobatório de posse anexado em resolução insuficiente para análise. Reapresentar documento legível.",
      simples: "A foto do documento da sua terra ficou borrada. É só mandar de novo, com boa luz e o papel inteiro aparecendo.",
      fazer: ["Tire a foto de dia, perto da janela, sem flash.", "Mostre o papel inteiro, sem cortar as bordas.", "Mande aqui mesmo, pelo WhatsApp."],
      documentos: ["Documento de posse ou escritura (foto nítida)"],
      base: { ref: "Lei 12.651/2012, art. 29, § 1º, II", texto: "A inscrição no CAR exige comprovação da propriedade ou posse.", url: LEI },
      humano: false
    }
  ]
};

// Base de respostas do assistente (regras locais, funciona offline). Cada resposta cita a fonte.
window.KB = [
  { chaves: ["app", "beira", "corrego", "córrego", "rio", "mata ciliar", "8 metros", "30 metros"], pend: "p2",
    resp: "APP é a faixa de mata que a lei manda manter na beira de córrego, nascente e morro. No seu caso, como a roça já existia antes de 22/07/2008 e o sítio tem 1,9 módulo fiscal, a faixa a recompor é de 8 metros, não de 30.",
    fonte: "Lei 12.651/2012, art. 4º, I, a, e art. 61-A, § 2º", url: LEI },
  { chaves: ["reserva", "20%", "20 por cento", "plantar"], pend: "p3",
    resp: "Reserva Legal é a parte do sítio que fica com mata nativa. Fora da Amazônia são 20%. Para sítio de até 4 módulos fiscais, vale a mata que existia em 22/07/2008. Se a sua mata é a mesma de 2008, você não precisa plantar mais.",
    fonte: "Lei 12.651/2012, art. 12, II, e art. 67", url: LEI },
  { chaves: ["vizinho", "sobrepos", "divisa", "cerca", "invade", "invadindo"], pend: "p1",
    resp: "O sistema achou 2,1 ha do seu desenho em cima do terreno vizinho. Isso costuma ser erro de desenho da divisa. Confira a cerca com o vizinho. Se o seu desenho estiver certo, conteste e mande o documento que mostra a divisa.",
    fonte: "Lei 12.651/2012, art. 29, § 1º, III", url: LEI },
  { chaves: ["perder", "tomar", "minha terra", "dono", "titulo", "título", "escritura vale"],
    resp: "Fique tranquilo: o CAR não dá nem tira a terra de ninguém. Ele é um cadastro ambiental, e a lei diz que ele não serve como título de propriedade ou posse. Responder a notificação só deixa o seu cadastro em dia.",
    fonte: "Lei 12.651/2012, art. 29, § 2º", url: LEI },
  { chaves: ["credito", "crédito", "pronaf", "banco", "financiamento", "emprestimo", "empréstimo", "seguro"],
    resp: "Para pegar crédito rural, como o Pronaf, o banco confere se o imóvel está inscrito no CAR. Manter o cadastro em dia evita surpresa na hora de pedir o financiamento.",
    fonte: "Lei 12.651/2012, art. 78-A", url: LEI },
  { chaves: ["prazo", "até quando", "ate quando", "data", "quando"],
    resp: "Você tem até 16/03/2027 para responder (data fictícia deste exemplo). Vou te lembrar 15 dias antes, 7 dias antes e na véspera, aqui no WhatsApp.",
    fonte: "Notificação SINT-2027-000417 (exemplo sintético)", url: "#notificacao" },
  { chaves: ["modulo", "módulo", "fiscal", "tamanho"],
    resp: "Módulo fiscal é uma medida de tamanho de terra que muda de município para município. O seu sítio tem 38,4 ha, que dá 1,9 módulo fiscal neste exemplo. Até 4 módulos, a lei tem regras mais leves.",
    fonte: "Lei 6.746/1979 (módulo fiscal) e Lei 12.651/2012, art. 61-A", url: "https://www.planalto.gov.br/ccivil_03/leis/l6746.htm" },
  { chaves: ["documento", "papel", "foto", "borrad", "anexar", "mandar"], pend: "p4",
    resp: "A foto do documento da terra ficou borrada. Tire outra de dia, perto da janela, sem flash, com o papel inteiro aparecendo, e mande aqui mesmo.",
    fonte: "Lei 12.651/2012, art. 29, § 1º, II", url: LEI },
  { chaves: ["concordar", "aceitar", "aceito", "concordo"],
    resp: "Concordar quer dizer aceitar o ajuste que o sistema propôs no seu mapa. Eu te mostro cada ajuste antes, e você confirma um por um na aba “Responder”.",
    fonte: "Fluxo de retificação automática (briefing InovaCAR, Desafio 1)", url: BRIEFING },
  { chaves: ["contestar", "discordo", "errado", "não concordo", "nao concordo"],
    resp: "Contestar é dizer que o ajuste está errado e mostrar por quê. Eu monto o pedido com você e digo que documento juntar. Se o caso for complicado, passo para um analista humano com o resumo pronto.",
    fonte: "Fluxo de retificação automática (briefing InovaCAR, Desafio 1)", url: BRIEFING },
  { chaves: ["multa", "embargo", "punição", "punicao"],
    resp: "Responder a notificação dentro do prazo é o melhor caminho para evitar problema. Sobre multa ou embargo específico, quem responde é o órgão ambiental: posso te passar para um atendente agora.",
    fonte: "Encaminhamento ao atendimento humano", url: "#orgao", humano: true }
];

// Painel do órgão: NÚMEROS SINTÉTICOS, apenas para demonstrar o recurso.
window.PAINEL = {
  aviso: "Números sintéticos, gerados para demonstração. Não representam dados reais do Sicar.",
  duvidas: [
    { tipo: "APP em beira de córrego", n: 412 },
    { tipo: "Sobreposição com vizinho", n: 351 },
    { tipo: "Reserva Legal", n: 268 },
    { tipo: "Documento ilegível", n: 147 },
    { tipo: "Medo de perder a terra", n: 96 }
  ],
  frases: [
    "“Esse tal de APP é o quê?”",
    "“Meu vizinho vai poder tomar a minha terra?”",
    "“Eu tenho que plantar mata onde é a minha roça?”"
  ]
};

window.CONTEXTO = {
  fonte: BRIEFING,
  itens: [
    { n: "+8 mi", t: "imóveis rurais registrados no CAR", f: "SFB / Boletim do Sicar, citado no Briefing InovaCAR" },
    { n: "80%+", t: "da base são pequenas propriedades ou posses de até 4 módulos fiscais", f: "SFB / dados abertos do CAR, citado no Briefing InovaCAR" },
    { n: "~600 mil", t: "cadastros analisados aguardando resposta às notificações", f: "Briefing InovaCAR, Desafio 1" }
  ]
};
