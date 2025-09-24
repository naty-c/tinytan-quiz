const questions = [
    { question: "1) Qual é seu estilo favorito?", 
        options: [
        { text: "Clássico e elegante", value: "Jin" },
        { text: "Casual e descontraído", value: "Jimin" },
        { text: "Criativo e ousado", value: "V" },
        { text: "Confortável e prático", value: "Suga" }
        ]
    },
    { question: "2) Em um dia livre, você prefere:", 
        options: [
            { text: "Cozinhar para os amigos", value: "Jin" }, 
            { text: "Dançar até cansar", value: "J-Hope" }, 
            { text: "Maratonar séries", value: "Jungkook" }, 
            { text: "Compor ou escrever", value: "RM" }
        ] 
    },
    { question: "3) O que não pode faltar na sua vida?", 
        options: [
            { text: "Comida boa", value: "Jin" }, 
            { text: "Música em alto volume", value: "J-Hope" }, 
            { text: "Momentos de reflexão", value: "RM" }, 
            { text: "Energia positiva", value: "Jimin" }
        ] 
    },
  { question: "4) Se fosse escolher um destino de viagem:", 
        options: [
            { text: "Um lugar calmo e cheio de natureza", value: "Suga" }, 
            { text: "Uma metrópole agitada", value: "RM" }, 
            { text: "Uma cidade histórica", value: "V" }, 
            { text: "Uma praia tropical", value: "Jungkook" }
        ] 
    },
  { question: "5) Qual seria seu superpoder?", 
        options: [
            { text: "Viajar no tempo", value: "V" }, 
            { text: "Superinteligência", value: "RM" }, 
            { text: "Espalhar alegria", value: "J-Hope" }, 
            { text: "Invisibilidade", value: "Suga" }
        ] 
    },
  { question: "6) Qual dessas comidas você escolheria?", 
        options: [
            { text: "Prato gourmet bem elaborado", value: "Jin" }, 
            { text: "Sobremesa docinha", value: "Jimin" }, 
            { text: "Nada melhor que fast food", value: "Jungkook" }, 
            { text: "Tempero caseiro é o melhor", value: "Suga" }
        ] 
    },
  { question: "7) Que estilo musical mais representa você?", 
        options: [
            { text: "Uma faixa animada e dançante", value: "J-Hope" }, 
            { text: "Uma letra reflexiva", value: "RM" }, 
            { text: "Uma balada romântica", value: "Jimin" }, 
            { text: "Uma playlist versátil", value: "Jungkook" }
        ] 
    },
  { question: "8) O que você mais valoriza em uma amizade?", 
        options: [
            { text: "Lealdade", value: "Jin" }, 
            { text: "Criatividade compartilhada", value: "V" }, 
            { text: "Conversas profundas", value: "RM" }, 
            { text: "Energia positiva", value: "J-Hope" }
        ] 
    },
  { question: "9) Qual dessas atividades você escolheria para relaxar?", 
        options: [
            { text: "Dormir ou descansar em silêncio", value: "Suga" }, 
            { text: "Meditar ou alongar", value: "Jimin" }, 
            { text: "Jogar videogame", value: "Jungkook" }, 
            { text: "Ler um bom livro", value: "RM" }
        ] 
    },
  { question: "10) Se fosse uma cor, qual seria?", 
        options: [
            { text: "Roxo intenso", value: "V" }, 
            { text: "Amarelo brilhante", value: "J-Hope" }, 
            { text: "Branco minimalistae", value: "Jin" }, 
            { text: "Pretinho básico", value: "Suga" }
        ] 
    },
  { question: "11) Como você lida com desafios?", 
        options: [
            { text: "Analiso e planejo", value: "RM" }, 
            { text: "Encaro de frente", value: "Jungkook" }, 
            { text: "Peço apoio dos amigos", value: "Jimin" }, 
            { text: "Dou um tempo e volto depois", value: "Suga" }
        ] 
    },
  { question: "12) Qual é seu gênero de filme favorito?", 
        options: [
            { text: "Romance", value: "Jin" }, 
            { text: "Arte/Independente", value: "V" }, 
            { text: "Ação/Aventura", value: "Jungkook" }, 
            { text: "Documentário", value: "RM" }
        ] 
    },
  { question: "13) Qual presente faria você mais feliz?", 
        options: [
            { text: "Ingressos para um show", value: "J-Hope" }, 
            { text: "Uma carta escrita à mão", value: "Jimin" }, 
            { text: "Um jantar especial", value: "Jin" }, 
            { text: "Um gadget prático", value: "Suga" }
        ] 
    },
  { question: "14) Qual é o seu lema de vida?", 
        options: [
            { text: "Conhecimento é poder", value: "RM" }, 
            { text: "Espalhar alegria sempre", value: "J-Hope" }, 
            { text: "Dar o meu melhor em tudo", value: "Jungkook" }, 
            { text: "Ser diferente é ser único", value: "V" }
        ] 
    },
];

const resultImages = {
  "RM": "img/bts-tinytan-rm.jpg",
  "Jin": "img/bts-tinytan-jin.jpg",
  "Suga": "img/bts-tinytan-suga.jpg",
  "J-Hope": "img/bts-tinytan-jhope.jpg",
  "Jimin": "img/bts-tinytan-jimin.jpg",
  "V": "img/bts-tinytan-v.jpg",
  "Jungkook": "img/bts-tinytan-jungkook.jpg"
};

let currentBlock = 0;
const questionsPerBlock = 2;
let answers = {};

// Inicializa quiz
showQuestions();

function showQuestions() {
  const quizContainer = document.getElementById("quiz");
  quizContainer.innerHTML = "";

  const start = currentBlock * questionsPerBlock;
  const end = start + questionsPerBlock;

  questions.slice(start, end).forEach((q, index) => {
    const questionElement = document.createElement("div");
    questionElement.classList.add("question-block");

    const questionText = document.createElement("h3");
    questionText.textContent = q.question;
    questionElement.appendChild(questionText);

    q.options.forEach(option => {
      const button = document.createElement("button");
      button.textContent = option.text;

      // aplica seleção se já houver resposta
      if (answers[start + index] === option.value) {
        button.classList.add("selected");
      }

      button.onclick = () => {
        // atualiza a resposta
        answers[start + index] = option.value;

        // remove seleção de outros botões da mesma pergunta
        questionElement.querySelectorAll("button").forEach(btn => btn.classList.remove("selected"));
        button.classList.add("selected");

        updateNav();
        updateProgress();
      };

      questionElement.appendChild(button);
    });

    quizContainer.appendChild(questionElement);
  });

  // Atualiza navegação e barra de progresso
  updateNav();
  updateProgress();
}

function nextBlock() {
  if ((currentBlock + 1) * questionsPerBlock < questions.length) {
    currentBlock++;
    showQuestions();
  }
}

function prevBlock() {
  if (currentBlock > 0) {
    currentBlock--;
    showQuestions();
  }
}

function updateNav() {
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const quizContainer = document.getElementById("quiz");

  // Botão voltar desaparece no primeiro bloco
  prevBtn.style.display = currentBlock === 0 ? "none" : "inline-block";
  
  // Botão avançar aparece se todas perguntas do bloco atual tiverem resposta
  const start = currentBlock * questionsPerBlock;
  const end = start + questionsPerBlock;
  const allAnsweredInBlock = questions.slice(start, end).every((_, i) => answers[start + i]);

  // Último bloco
  const isLastBlock = (currentBlock + 1) * questionsPerBlock >= questions.length;

  if (isLastBlock && allAnsweredInBlock) {
    // Esconde botões padrão
    prevBtn.style.display = "none";
    nextBtn.style.display = "none";

    // Cria botão central "Ver Resultado"
    if (!document.getElementById("resultBtn")) {
      const resultBtn = document.createElement("button");
      resultBtn.id = "resultBtn";
      resultBtn.textContent = "✨ Ver Resultado ✨";
      resultBtn.classList.add("center-btn"); 
      resultBtn.onclick = showResult;
      quizContainer.appendChild(resultBtn);
    }
  } else {
    // Remove botão resultado se não for o último bloco
    const existingResultBtn = document.getElementById("resultBtn");
    if (existingResultBtn) existingResultBtn.remove();

    // Atualiza botões padrão
    prevBtn.style.display = currentBlock === 0 ? "none" : "inline-block"
    nextBtn.style.display = allAnsweredInBlock ? "inline-block" : "none";
  }
}

function updateProgress() {
  const answered = Object.keys(answers).length;
  const percent = Math.round((answered / questions.length) * 100);
  document.getElementById("progress-fill").style.width = percent + "%";
}

function showResult() {
  const quizContainer = document.getElementById("quiz");
  quizContainer.innerHTML = "";

  const count = {};
  Object.values(answers).forEach(a => count[a] = (count[a] || 0) + 1);
  const result = Object.entries(count).sort((a, b) => b[1] - a[1])[0][0];

  quizContainer.innerHTML = `
    <div class="result">
      <h2>💜 O TinyTAN que mais combina com você é: <strong>${result}</strong>!</h2>
      <img src="${resultImages[result]}" alt="${result}">

      <div class="result-buttons">
        <button id="restartBtn"><i class="fa fa-repeat" aria-hidden="true"></i> Refazer Quiz</button>
        <button id="shareBtn"><i class="fa fa-share-alt" aria-hidden="true"></i> Compartilhar</button>
      </div>
    </div>

    <div class="share-menu" id="shareMenu" style="display:none;">
        <button onclick="share('twitter')"><i class="fa fa-twitter" aria-hidden="true"></i></button>
        <button onclick="downloadResultImage()"><i class="fa fa-instagram" aria-hidden="true"></i></button>
        <button onclick="share('copy')"><i class="fa fa-clipboard" aria-hidden="true"></i></button>
      </div>
    </div>
  `;

  document.querySelector(".nav").style.display = "none";

  // Botão Refazer
  document.getElementById("restartBtn").onclick = () => {
    answers = {};
    currentBlock = 0;
    document.querySelector(".nav").style.display = "flex";
    showQuestions();
  };

  // Botão Compartilhar
  document.getElementById("shareBtn").onclick = () => {
    const menu = document.getElementById("shareMenu");
    menu.style.display = menu.style.display === "none" ? "flex" : "none";
  };

  // Compartilhar via link
  window.share = function(platform) {
    const text = `✨ Meu TinyTAN é ${result}! Descubra o seu também!`;
    const url = encodeURIComponent(window.location.href);
    let shareUrl = "";

    switch(platform) {
      case "twitter":
        shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${url}`;
        window.open(shareUrl, "_blank");
        break;
      case "copy":
        navigator.clipboard.writeText(text + " " + window.location.href);
        alert("Resultado copiado para a área de transferência!");
        break;
    }
  };
}

// Baixar imagem do resultado (para Instagram)
function downloadResultImage() {
  const resultDiv = document.querySelector(".result");
  html2canvas(resultDiv).then(canvas => {
    const link = document.createElement("a");
    link.download = "meu_tinytan.png";
    link.href = canvas.toDataURL();
    link.click();
  });
}