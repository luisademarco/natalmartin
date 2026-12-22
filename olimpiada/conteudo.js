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
    quizAcerto: 2,          // por acerto no quiz
    quizRapido: 1,          // bônus pro time mais rápido que acertou
    mimica: 2,              // por palavra adivinhada
    objeto: 1,              // por objeto encontrado primeiro
    missao: 1,              // por missão surpresa confirmada
    grito: 1,               // grito de guerra
    chocolate: 3            // time de quem abrir o chocolate (e come a sobremesa do almoço primeiro)
  },

  tempos: {
    quiz: 20,      // segundos pra responder cada pergunta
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
  // "correta" é a posição da alternativa certa: 0 = primeira, 1 = segunda, 2 = terceira, 3 = quarta.
  quiz: [
    { pergunta: "EXEMPLO: Quantas renas puxam o trenó do Papai Noel, contando o Rudolph?", opcoes: ["6", "8", "9", "12"], correta: 2 },
    { pergunta: "EXEMPLO: Em que dia se comemora o Natal?", opcoes: ["24 de dezembro", "25 de dezembro", "31 de dezembro", "6 de janeiro"], correta: 1 },
    { pergunta: "EXEMPLO: Qual destes NÃO é um doce típico de Natal?", opcoes: ["Panetone", "Rabanada", "Pé de moleque", "Tender"], correta: 3 }
  ],

  // TORTA NA CARA
  // Troque pelas perguntas da família. A resposta aparece só no celular da juíza.
  torta: [
    { pergunta: "EXEMPLO: Qual a cor da roupa do Papai Noel?", resposta: "Vermelha" },
    { pergunta: "EXEMPLO: O que o Papai Noel desce pra entregar os presentes?", resposta: "A chaminé" }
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
    "Dar um abraço no Opa",
    "Dar um abraço na Oma",
    "Ajudar o Opa em alguma tarefa",
    "Ajudar a Oma em alguma tarefa",
    "Ouvir uma história do Opa ou da Oma",
    "Tirar uma foto do time com o Opa e a Oma",
    "Descobrir algo novo sobre o Juan ou o Alessandro",
    "Tirar uma foto com alguém da família que vocês conhecem menos",
    "Ajudar na preparação da ceia",
    "Ajudar a arrumar depois de uma prova"
  ]
};
