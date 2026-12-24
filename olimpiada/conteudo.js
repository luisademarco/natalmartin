// =========================================================
// Olimpíada dos Martin: conteúdo dos jogos
// Este é o arquivo pra editar perguntas, palavras e missões.
// Depois de editar, é só subir de novo no GitHub.
// =========================================================

window.CONTEUDO = {
  participantes: ["Opa", "Oma", "Tina", "Alessandro", "Lua", "Juan", "Teteu", "Débora", "Daniel", "Babi", "Luli", "Manu", "Dé"],

  times: [
    { nome: "Time Rena", emoji: "🦌", cor: "#D0623F" },
    { nome: "Time Duende", emoji: "🧝", cor: "#3FA36B" },
    { nome: "Time Estrela", emoji: "⭐", cor: "#E9B95A" }
  ],

  pontos: {
    colocacao: [3, 2, 1],   // 1º, 2º e 3º lugar nas provas por colocação
    dorminhoco: 2,          // por partida vencida
    torta: 1,               // por pergunta certa
    quizColocacao: [6, 4, 2], // quiz estilo Kahoot: 1º, 2º e 3º lugar no placar do quiz
    mimica: 2,              // por palavra adivinhada
    objeto: 1,              // por objeto encontrado primeiro
    missao: 1,              // por missão surpresa confirmada
    grito: 1,               // grito de guerra
    chocolate: 3            // time de quem abrir o chocolate (e come a sobremesa do almoço primeiro)
  },

  tempos: {
    quiz: 30,      // segundos pra responder cada pergunta
    mimica: 60,    // segundos por rodada de mímica
    missao: 300    // 5 minutos pra cumprir a missão
  },

  // Provas físicas
  provas: [
    { id: "criquete", nome: "Críquete", tipo: "colocacao" },
    { id: "tesouro", nome: "Caça ao tesouro natalina", tipo: "colocacao" },
    { id: "chocolate", nome: "Jogo do chocolate da Oma", tipo: "vencedor" },
    { id: "copos", nome: "Bolinha nos copos", tipo: "copos", copos: [1, 2, 3, 4, 5, 6] },
    { id: "dorminhoco", nome: "Dorminhoco", tipo: "dorminhoco" },
    { id: "torta", nome: "Torta na cara", tipo: "torta" }
  ],

  // CRONOGRAMA DO DIA 25 (aparece na tela inicial, no placar e no telão)
  cronograma: [
    { hora: "08:00", fim: "09:30", titulo: "Café da manhã", desc: "Servido até as 9h" },
    { hora: "09:30", fim: "10:00", titulo: "Abertura", desc: "Sorteio dos times e grito de guerra", destaque: true },
    { hora: "10:00", fim: "11:30", titulo: "Críquete", desc: "Pra aquecer" },
    { hora: "11:30", fim: "12:30", titulo: "Livre e preparo do almoço", desc: "Fiquem de olho nas missões surpresa" },
    { hora: "12:30", fim: "13:30", titulo: "Almoço", refeicao: true },
    { hora: "13:30", fim: "14:30", titulo: "Jogo do chocolate da Oma", desc: "Quem abrir o chocolate, o time come a sobremesa do almoço primeiro" },
    { hora: "14:30", fim: "15:30", titulo: "Bolinha nos copos", desc: "Quicando 1, 2 e 3 vezes. Dá pra jogar sentado" },
    { hora: "15:30", fim: "16:30", titulo: "Caça ao tesouro natalina" },
    { hora: "16:30", fim: "17:30", titulo: "Torta na cara", desc: "Com mangueirada no final" },
    { hora: "17:30", fim: "18:30", titulo: "Banho e descanso" },
    { hora: "18:30", fim: "19:30", titulo: "Dorminhoco" },
    { hora: "19:30", fim: "20:45", titulo: "Na sala: quiz, mímica, caça ao objeto e Quem é mais...?", desc: "Todo mundo arrumado e sentado" },
    { hora: "20:45", fim: "21:00", titulo: "Pódio e Troféu dos Martin", destaque: true },
    { hora: "21:00", fim: "23:00", titulo: "Ceia", desc: "O time campeão serve a sobremesa primeiro", refeicao: true },
    { hora: "23:00", fim: "23:59", titulo: "Troca do amigo secreto" }
  ],

  // QUIZ DA FAMÍLIA
  // Troque estas perguntas de exemplo pelas perguntas da família.
  // "correta" é a posição da alternativa certa: 0 = a, 1 = b, 2 = c, 3 = d, 4 = e.
  quiz: [
    { pergunta: "Qual é o endereço correto?", opcoes: ["Pirata Léo Schneider, 580", "Flautista Léo Schneider, 580", "Maestro Léo Schneider, 580", "Pastor Léo Schneider, 580"], correta: 0 },
    { pergunta: "Qual era o nome da irmã do Mel?", opcoes: ["Furacão", "Ventania", "Brisa", "Geleia"], correta: 2 },
    { pergunta: "Qual era a praia de veraneio da família?", opcoes: ["Praia dos Ingleses, em Florianópolis", "Praia do Leme, no Rio de Janeiro", "Praia de Caraguatatuba, em Pindamonhangaba", "Praia de Nova Tramandaí, em Tramandaí"], correta: 3 },
    { pergunta: "Em que ano o Opa foi para os EUA pela primeira vez?", opcoes: ["1985", "1895", "1986", "Nenhuma das alternativas acima"], correta: 0 },
    { pergunta: "A Oma era professora de:", opcoes: ["Matemática", "Português", "Religião", "Química Quântica"], correta: 2 },
    { pergunta: "André nasceu em:", opcoes: ["Santo Ângelo", "Frederico Westphalen", "Ijuí", "Don't Touch Me"], correta: 2 },
    { pergunta: "Em que ano a Susi comemorou seu aniversário de 15 anos?", opcoes: ["1982", "1992", "1994", "2002"], correta: 1 },
    { pergunta: "Qual refeição deliciosa a Oma fazia constantemente quando éramos crianças?", opcoes: ["Aspargos com espinafre", "Goulash com spätzle", "Restô d'onté", "Polenta ao molho de Neuschwanstein"], correta: 1 },
    { pergunta: "Dézão iniciou a faculdade de:", opcoes: ["Farmácia", "Arquitetura", "Literatura", "Hotelaria"], correta: 3 },
    { pergunta: "Antes de ser diretora administrativo-financeira no Prolabi, qual função a Tina desempenhou?", opcoes: ["Revelação de fotos em preto e branco", "Impressão de duratrans", "Confecção de slides", "Operadora de minilab"], correta: 2 },
    { pergunta: "Qual era o mascote do Photoshop?", opcoes: ["Panda", "Urso", "Cachorro", "Gato"], correta: 1 },
    { pergunta: "Qual o nome dos vizinhos da casa do Alpino?", opcoes: ["Luís e Maria", "João e Maria", "Luís e Lindalva", "João e Lindalva"], correta: 0 },
    { pergunta: "Cite 3 características do Opa que mais chamam a atenção:", opcoes: ["Charme", "Pigarro antes de falar", "Ronco em tenor grave, de sacudir o telhado", "Remelexo", "Todas as alternativas acima"], correta: 4 },
    { pergunta: "Quando o Danny morou nos EUA?", opcoes: ["1992", "1994", "1996", "1999"], correta: 2 },
    { pergunta: "Por quantos anos a Susi usou aparelho?", opcoes: ["3 anos", "4 anos", "5 anos", "6 anos"], correta: 3 },
    { pergunta: "Quantos membros da família já foram modelos?", opcoes: ["1", "2", "3", "4", "Todos"], correta: 0 },
    { pergunta: "Qual o nome do encontro de casais do Opa e da Oma?", opcoes: ["Encontro com Jesus", "Vale Night", "Encontro de Casais", "Célula de Casais"], correta: 2 },
    { pergunta: "Qual dos filhos quebrou mais ossos?", opcoes: ["Dé", "Susi", "Danny", "Tina"], correta: 2 },
    { pergunta: "Quem já levou um tiro?", opcoes: ["Danny", "Opa", "Dé", "Nenhum"], correta: 0 },
    { pergunta: "Em qual destes endereços todos os filhos moraram juntos?", opcoes: ["Madepinho", "Alpino", "Petrópolis", "Viamão"], correta: 0 },
    { pergunta: "Antes do Natal, os netos se juntavam com a Oma para:", opcoes: ["cantar canções do Papai Noel", "fazer biscoitinhos", "embrulhar presentes", "dar banho no Sun"], correta: 1 },
    { pergunta: "Qual construção o Opa fez no quintal da Grapia?", opcoes: ["Uma fonte de água", "Um abrigo para os gambás", "Uma casa na árvore", "Uma fogueira"], correta: 2 },
    { pergunta: "Para avisar que o Papai Noel passou, o Opa:", opcoes: ["toca o sino", "toca uma corneta", "toca o terror", "toca uma música"], correta: 0 },
    { pergunta: "Antes de fazer trekking em Campinas, em qual esporte a Débora se destacou?", opcoes: ["Punhobol", "Atletismo", "Handebol", "Pingue-pongue"], correta: 3 },
    { pergunta: "A Débora foi a São Paulo assistir a um show de qual artista?", opcoes: ["Fábio Júnior", "Wando", "Bon Jovi", "Katy Perry"], correta: 2 },
    { pergunta: "O que aconteceu com a Babi no dia do casamento dos pais, e que só poderia ser contado a eles quando ela fizesse 15 anos?", opcoes: ["Ela levou as alianças", "Ela saiu de casa, andou 2 quadras e um vizinho a trouxe de volta", "Ela caiu no chão", "Ela comeu o bolo antes da hora"], correta: 1 },
    { pergunta: "Quando a Lua perguntou à mãe, a Tina, onde ficava a alma, qual foi a explicação do Teteu? (Eles tinham 3 anos.)", opcoes: ["Que a alma fica no coração e faz \"tum-tum\" para avisar que está lá", "Que a alma fica na barriga e ronca quando está com fome", "Que a alma é como o cérebro: a gente não enxerga, mas é uma parte muito importante da pessoa", "Que a alma fica no dedão do pé e só sai para passear quando a gente dorme"], correta: 2 },
    { pergunta: "Qual era o nome do coleguinha especial da Luli, de quem ela cuidava muito?", opcoes: ["Matheus", "Gabriel", "Nicolas", "Pedro"], correta: 2 },
    { pergunta: "Qual música fazia a Manu chorar quando ela era menorzinha?", opcoes: ["Gatinha Manhosa", "Como É Grande o Meu Amor por Você", "Castelo Rá-Tim-Bum", "Pelados em Santos"], correta: 0 }
  ],

  // TORTA NA CARA
  // Perguntas gerais. A resposta aparece só no celular da juíza.
  torta: [
    { pergunta: "Qual é o nome da rena de nariz vermelho do Papai Noel?", resposta: "Rudolph" },
    { pergunta: "Quantas patas tem uma aranha?", resposta: "8" },
    { pergunta: "Qual é a capital do Rio Grande do Sul?", resposta: "Porto Alegre" },
    { pergunta: "Quantos meses do ano têm 28 dias?", resposta: "Todos (pegadinha!)" },
    { pergunta: "Qual é o maior planeta do Sistema Solar?", resposta: "Júpiter" },
    { pergunta: "Que cor se forma misturando azul com amarelo?", resposta: "Verde" },
    { pergunta: "Em que país fica a Torre Eiffel?", resposta: "França" },
    { pergunta: "Quantos minutos tem uma hora e meia?", resposta: "90" },
    { pergunta: "Quantos jogadores de cada time ficam em quadra no vôlei?", resposta: "6" },
    { pergunta: "Qual é o maior oceano do mundo?", resposta: "Oceano Pacífico" },
    { pergunta: "Segundo a Bíblia, em que cidade Jesus nasceu?", resposta: "Belém" },
    { pergunta: "Quem pintou a Mona Lisa?", resposta: "Leonardo da Vinci" },
    { pergunta: "Quantos lados tem um hexágono?", resposta: "6" },
    { pergunta: "Qual é o maior mamífero do mundo?", resposta: "Baleia-azul" },
    { pergunta: "Qual fruta é a base do guacamole?", resposta: "Abacate" },
    { pergunta: "Em que mês se comemora o Dia das Crianças no Brasil?", resposta: "Outubro" },
    { pergunta: "Qual é o planeta mais perto do Sol?", resposta: "Mercúrio" },
    { pergunta: "Qual é a montanha mais alta do mundo?", resposta: "Monte Everest" },
    { pergunta: "Em que ano o Brasil ganhou a última Copa do Mundo?", resposta: "2002" },
    { pergunta: "Quantas cores tem o arco-íris?", resposta: "7" },
    { pergunta: "Um avião cai bem na fronteira entre o Brasil e a Argentina. Onde enterram os sobreviventes?", resposta: "Em lugar nenhum: sobrevivente não se enterra (pegadinha!)" },
    { pergunta: "Quantos ossos tem o corpo humano adulto?", resposta: "206" }
  ],

  // QUEM É MAIS...? (sem pontos)
  quemMais: [
    "Quem é mais provável de chegar atrasado na ceia?",
    "Quem é mais provável de dormir no sofá depois do almoço?",
    "Quem é mais provável de repetir a sobremesa?",
    "Quem é mais provável de chorar abrindo o presente?",
    "Quem é mais provável de esquecer onde deixou o celular?",
    "Quem é mais provável de puxar a cantoria?",
    "Quem é mais provável de tirar mais fotos hoje?",
    "Quem é mais provável de ganhar a Olimpíada sozinho?"
  ],

  // MÍMICA
  mimica: [
    "Papai Noel", "Rena", "Trenó", "Presente", "Árvore de Natal", "Boneco de neve", "Panetone",
    "Chaminé", "Pisca-pisca", "Amigo secreto", "Estrela", "Sino", "Anjo", "Presépio", "Rabanada",
    "Fogos de artifício", "Embrulhar presente", "Cantar no coral", "Abrir presente", "Ceia de Natal",
    "Pendurar enfeite", "Dormir esperando o Papai Noel", "Tirar foto em família", "Brinde"
  ],

  // CAÇA AO OBJETO (dá pra digitar mais na hora, pelo painel da juíza)
  objetos: ["Tesoura", "Fita durex", "Travesseiro", "Chave de carro", "Papel de presente", "Coleira do Mel"],

  // MISSÕES SURPRESA
  missoes: [
    "Dar um abraço de 10 segundos no Opa",
    "Dar um abraço de 10 segundos na Oma",
    "Ajudar o Opa em alguma tarefa (ele confirma pra juíza)",
    "Ajudar a Oma em alguma tarefa na cozinha",
    "Pedir pro Opa ou pra Oma contar a história de um Natal antigo e ouvir até o fim",
    "Tirar uma selfie do time inteiro com o Opa e a Oma",
    "Descobrir 3 coisas sobre o Juan que ninguém do time sabia",
    "Descobrir 3 coisas sobre o Alessandro que ninguém do time sabia",
    "Tirar uma foto fazendo careta com alguém de outro time",
    "Cantar o refrão de uma música de Natal pra alguém de outro time",
    "Fazer um elogio sincero pra cada pessoa de outro time",
    "Ensinar o grito de guerra do time pra alguém de outro time",
    "Ajudar a pôr a mesa ou a lavar a louça",
    "Ajudar a arrumar depois de uma prova"
  ]
};
