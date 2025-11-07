$('#startButton').on('click', function() {
        $('#splash-container').hide(); 
        $('.quiz-container').show();  
    });


  const questions = [
    "Qual dessas habilidades você gostaria de ter?",
    "Como você age quando alguém precisa de ajuda?",
    "Qual cenário mais combina com você?",
    "Qual dessas frases você mais se identifica?",
    "O que te motiva a continuar lutando?",
    "Como você reagiria diante de um grande perigo?",
    "Qual dessas qualidades mais te define?",
    "Se tivesse um uniforme, como ele seria?",
    "O que o 'poder' significa pra você?",
    "Como você se sente sobre ser um herói?"
  ];

  const answers = [
    ["Super força e agilidade", "Reflexos e coragem", "Velocidade e criatividade", "Tecnologia avançada"],
    ["Ajudo sem pensar duas vezes", "Procuro uma solução inteligente", "Brinco pra aliviar o clima", "Faço o que precisa ser feito"],
    ["Nova York à noite", "Um laboratório futurista", "Um universo colorido e vibrante", "Um beco escuro e misterioso"],
    ["Com grandes poderes vêm grandes responsabilidades", "O importante é acreditar em si mesmo", "Sempre há um jeito divertido de salvar o dia", "A justiça não é sempre preto no branco"],
    ["Ajudar os inocentes", "Superar meus limites", "Fazer o bem com alegria", "Corrigir os erros do passado"],
    ["Enfrento de frente", "Penso rápido e crio um plano", "Faço piadas pra disfarçar o medo", "Luto nas sombras"],
    ["Determinação", "Inteligência", "Carisma", "Misteriosidade"],
    ["Vermelho e azul clássico", "Preto e tecnológico", "Colorido e moderno", "Sombrio e tático"],
    ["Responsabilidade", "Autodescoberta", "Esperança", "Controle"],
    ["Ser herói é um fardo", "Ser herói é inspirar", "Ser herói é divertido", "Ser herói é necessário"]
  ];

  const mapping = [
    [
      ["Peter Parker", "Miles Morales"],
      ["Gwen Stacy", "Peni Parker"],
      ["Porco-Aranha", "Gwen Stacy"],
      ["Peni Parker", "Spider-Man Noir"]
    ],
    [
      ["Peter Parker", "Miles Morales"],
      ["Gwen Stacy", "Peni Parker"],
      ["Porco-Aranha", "Peter Parker"],
      ["Spider-Man Noir", "Peni Parker"]
    ],
    [
      ["Peter Parker", "Miles Morales"],
      ["Peni Parker", "Gwen Stacy"],
      ["Porco-Aranha", "Gwen Stacy"],
      ["Spider-Man Noir", "Peni Parker"]
    ],
    [
      ["Peter Parker", "Miles Morales"],
      ["Gwen Stacy", "Porco-Aranha"],
      ["Porco-Aranha", "Miles Morales"],
      ["Spider-Man Noir", "Peni Parker"]
    ],
    [
      ["Peter Parker", "Miles Morales"],
      ["Gwen Stacy", "Peni Parker"],
      ["Porco-Aranha", "Gwen Stacy"],
      ["Spider-Man Noir", "Peni Parker"]
    ],
    [
      ["Peter Parker", "Miles Morales"],
      ["Gwen Stacy", "Peni Parker"],
      ["Porco-Aranha", "Peter Parker"],
      ["Spider-Man Noir", "Peni Parker"]
    ],
    [
      ["Peter Parker", "Miles Morales"],
      ["Gwen Stacy", "Peni Parker"],
      ["Porco-Aranha", "Gwen Stacy"],
      ["Spider-Man Noir", "Peni Parker"]
    ],
    [
      ["Peter Parker", "Miles Morales"],
      ["Gwen Stacy", "Peni Parker"],
      ["Porco-Aranha", "Gwen Stacy"],
      ["Spider-Man Noir", "Peni Parker"]
    ],
    [
      ["Peter Parker", "Miles Morales"],
      ["Gwen Stacy", "Peni Parker"],
      ["Porco-Aranha", "Gwen Stacy"],
      ["Spider-Man Noir", "Peni Parker"]
    ],
    [
      ["Peter Parker", "Miles Morales"],
      ["Gwen Stacy", "Peni Parker"],
      ["Porco-Aranha", "Gwen Stacy"],
      ["Spider-Man Noir", "Peni Parker"]
    ]
  ];

  const personagens = {
    "Peter Parker": {
      imagens: "imagens/Spider-Man Ganhador.gif",
      desc: "Responsável e determinado, você carrega o peso do mundo com humor e coragem."
    },
    "Miles Morales": {
      imagens: "imagens/Miles Ganhador.gif",
      desc: "Criativo, otimista e cheio de energia. Você acredita que o futuro pode ser melhor."
    },
    "Gwen Stacy": {
      imagens: "imagens/Ganhadora Gwen.gif",
      desc: "Independente e leal, você luta pelo que acredita e inspira quem está ao seu redor."
    },
    "Peni Parker": {
      imagens: "imagens/Ganhadora PeniParker.gif",
      desc: "Focada, fofa e tecnológico. Você busca justiça, usando a sua inteligencia e tecnologia."
    },
    "Spider-Man Noir": {
      imagens: "imagens/Spiderman Noir Ganhador.gif",
      desc: "Sombrio, filosófico e destemido. Enfrenta as trevas com estilo e atitude."
    },
    "Porco-Aranha": {
      imagens: "imagens/Spider-Ham ganhador.gif",
      desc: "Engraçado, caótico e impossível de ignorar. Sua maior força é fazer todos sorrirem."
    }
    
  };

  $(document).ready(function () {
    for (let i = 0; i < questions.length; i++) {
      let qHtml = `<div class='question'><p><strong>${i + 1}.</strong> ${questions[i]}</p><div class='answers'>`;
      for (let j = 0; j < 4; j++) {
        qHtml += `
          <label>
            <input type="radio" name="q${i}" value="${j}" required>
            ${answers[i][j]}
          </label>
        `;
      }
      qHtml += `</div></div>`;
      $("#questions").append(qHtml);
    }

    $("#quizForm").submit(function (e) {
      e.preventDefault();

      const scores = {
        "Peter Parker": 0,
        "Miles Morales": 0,
        "Gwen Stacy": 0,
        "Peni Parker": 0,
        "Spider-Man Noir": 0,
        "Porco-Aranha": 0
      };

      $("input[type=radio]:checked").each(function (i) {
        const val = parseInt($(this).val());
        const persons = mapping[i][val];
        persons.forEach(p => scores[p]++);
      });

      let top = Object.keys(scores).reduce((a, b) => scores[a] > scores[b] ? a : b);
      const personagem = personagens[top];
      $("#result").html(`
        <div class="resultado-card">
          <img src="${personagem.imagens}" alt="${top}">
          <h2>${top}</h2>
          <p>${personagem.desc}</p>
        </div>
      `);
    });
  });
