// quiz JavaScript
// Estrutura dos dados (quizData):
//   - pergunta: string com o enunciado
//   - options: array de strings com as alternativas (já prefixadas com 'a) b) c) d)')
//   - resposta: índice (0-based) da alternativa correta
const quizData = [
	{
		pergunta: 'O que é HTML?',
		options: [
			'a) É uma linguagem de estilização',
			'b) É uma linguagem de marcação',
			'c) É uma linguagem de programação',
			'd) N.D.A (Nenhuma das anteriores)'
		],
		resposta: 1
	},
	{
		pergunta: 'Para que serve a tag <title>?',
		options: [
			'a) É a raiz do documento',
			'b) É a descrição da página',
			'c) É responsável pelo vínculo de estilos ao documento',
			'd) É o título do documento'
		],
		resposta: 3
	},
	{
		pergunta: 'Quais as principais estruturas do HTML?',
		options: [
			'a) <!DOCTYPE>, <html>, <head> e <body>',
			'b) <header> e <body>',
			'c) <title>, <html> e <body>',
			'd) <!DOCTYPE>, <html>, <header> e <body>'
		],
		resposta: 0
	},
	{
		pergunta: 'Quais dessas tags não é uma tag obsoleta?',
		options: ['a) <font>', 'b) <image>', 'c) <center>', 'd) N.D.A (Nenhuma das anteriores)'],
		resposta: 3
	},
	{
		pergunta: 'Como representar o container principal de uma tabela?',
		options: ['a) Utilizando a tag <thead>', 'b) Utilizando a tag <tr>', 'c) Utilizando a tag <table>', 'd) Utilizando a tag <th>'],
		resposta: 2
	},
	{
		pergunta: 'O que é CSS?',
		options: ['a) É uma linguagem de programação', 'b) É uma linguagem de marcação de texto', 'c) É uma linguagem de estilo', 'd) É uma tag'],
		resposta: 2
	},
	{
		pergunta: 'Como aplicar estilos em HTML usando CSS externo?',
		options: [
			'a) Utilizando a tag <link> ou @import dentro da tag <head>',
			'b) Utilizando a tag <style> dentro da seção <head>',
			'c) Usando a tag <p> para receber os elementos que fazem parte da <div>',
			'd) Usando apenas a tag <link>'
		],
		resposta: 0
	},
	{
		pergunta: 'Qual a função da propriedade background?',
		options: ['a) Estilizar a cor de um texto', 'b) Controlar as bordas de um elemento', 'c) Controlar a margem de um elemento para outro', 'd) Estilizar o fundo de elementos'],
		resposta: 3
	},
	{
		pergunta: 'Quais as principais propriedades relacionadas à cor do CSS?',
		options: [
			'a) color, background-color',
			'b) color, background-color, border-color e outline-color',
			'c) color, background-color e border-color',
			'd) color, background-color, margin-color, border-color e outline-color'
		],
		resposta: 1
	},
	{
		pergunta: 'Qual a função da propriedade font-size?',
		options: ['a) Definir o tamanho do texto', 'b) Alterar o espaçamento vertical entre as linhas', 'c) Definir a família da fonte', 'd) Alterar o espaçamento entre as letras'],
		resposta: 0
	},
	{
		pergunta: 'Qual a função da linguagem de JavaScript?',
		options: ['a) É responsável pela apresentação das páginas', 'b) Cuidar do comportamento e das interatividades das páginas', 'c) Cuidar do conteúdo e da estrutura das páginas', 'd) T.D.A (Todas as anteriores)'],
		resposta: 1
	},
	{
		pergunta: 'Como comentar várias linhas de código em JavaScript?',
		options: ['a) /* e */', 'b) //', 'c) //* e *//', 'd) /*'],
		resposta: 0
	},
	{
		pergunta: 'Quais das seguintes alternativas não é um tipo primitivo?',
		options: ['a) string', 'b) null', 'c) undefined', 'd) while'],
		resposta: 3
	},
	{
		pergunta: 'Qual a função da instrução if?',
		options: [
			'a) Caso a condição seja verdadeira a instrução será executada',
			'b) O “if” indica se alguma instrução deve ser executada caso a verificação feita com o “else” não seja atendida.',
			'c) Verificar condições adicionais sem ter que agrupá-las dentro de um único else',
			'd) É usado quando há uma série de valores a serem verificados'
		],
		resposta: 0
	},
	{
		pergunta: 'Quais as estruturas de repetição do JavaScript?',
		options: ['a) for, do while, else if, for/in', 'b) while, do while, if e else', 'c) for, while, do while e for/in', 'd) for, switch, while e do while'],
		resposta: 2
	}
];
// Estado do quiz e referências ao DOM
// Variáveis abaixo mantêm o estado atual do quiz e guardam ponteiros para
// elementos HTML usados para atualizar a interface.
let currentQuestion = 0; // índice da pergunta atual

let score = 0; // contador de acertos

let answered = false; // indica se a pergunta atual já foi respondida
let userName = ''; // nome do participante (capturado no start screen)

// Referências para elementos HTML usados pelo script
const questionEl = document.getElementById('question');
const answersEl = document.getElementById('answers');
const nextBtn = document.getElementById('next-btn');
const resultSection = document.getElementById('result');
const scoreText = document.getElementById('score-text');
const restartBtn = document.getElementById('restart-btn');
const feedbackEl = document.getElementById('feedback');
const startScreen = document.getElementById('start-screen');
const usernameInput = document.getElementById('username');
const scoreCanvas = document.getElementById('score-chart');

const startForm = document.getElementById('start-form');

// - Lê o nome digitado no input `username` e inicia o quiz.
// - Evita iniciar sem nome (foca o input quando vazio).
if (startForm) {
	startForm.addEventListener('submit', (ev) => {
		ev.preventDefault();
		const name = usernameInput?.value?.trim();
		if (!name) {
			usernameInput.focus();
			return;
		}
		userName = name;
		startScreen.classList.add('hidden');
		document.getElementById('quiz').classList.remove('hidden');
		startQuiz();
	});
}

// Inicializa o estado do quiz e exibe a primeira pergunta.
function startQuiz() {
	currentQuestion = 0;
	score = 0;
	answered = false;
	resultSection?.classList.add('hidden');
	document.getElementById('quiz').classList.remove('hidden');
	nextBtn.disabled = true;
	showQuestion();
}

// mostra a pergunta atual e cria botões para cada alternativa.
// bloqueia o botão "Próxima" até responder a quastão.
function showQuestion() {
	const q = quizData[currentQuestion];
	questionEl.textContent = q.pergunta;
	answersEl.innerHTML = '';
	if (feedbackEl) {
		feedbackEl.textContent = '';
		feedbackEl.classList.remove('correct', 'wrong');
	}
	answered = false;
	nextBtn.disabled = true;

	q.options.forEach((ans, idx) => {
		const btn = document.createElement('button');
		btn.className = 'answer-btn';
		btn.type = 'button';
		btn.dataset.index = idx;
		btn.textContent = ans;
		btn.addEventListener('click', handleAnswer);
		answersEl.appendChild(btn);
	});
}

// Trata a resposta do usuário: marca a resposta certo e errado, mostra a pontuação e habilita "Próxima".
function handleAnswer(e) {
	if (answered) return;
	answered = true;

	const selected = Number(e.currentTarget.dataset.index);
	const q = quizData[currentQuestion];
	const buttons = answersEl.querySelectorAll('.answer-btn');

	// Desabilita todas as alternativas e aplica classes visuais
	buttons.forEach((b) => {
		b.disabled = true;
		const idx = Number(b.dataset.index);
		if (idx === q.resposta) {
			b.classList.add('correct');
		} else if (idx === selected) {
			b.classList.add('wrong');
		}
	});

	// Atualiza pontuação e feedback textual
	if (selected === q.resposta) {
		score++;
		if (feedbackEl) {
			feedbackEl.textContent = 'Resposta correta!';
			feedbackEl.classList.remove('wrong');
			feedbackEl.classList.add('correct');
		}
	} else {
		if (feedbackEl) {
			const correctText = q.options[q.resposta];
			feedbackEl.textContent = `Resposta correta: ${correctText}`;
			feedbackEl.classList.remove('correct');
			feedbackEl.classList.add('wrong');
		}
	}

	nextBtn.disabled = false;
	if (currentQuestion === quizData.length - 1) {
		nextBtn.textContent = 'Finalizar';
	} else {
		nextBtn.textContent = 'Próxima';
	}
}

// Avança para a próxima pergunta ou exibe o resultado quando acabar.
nextBtn?.addEventListener('click', () => {
	if (!answered) return;
	currentQuestion++;
	if (currentQuestion >= quizData.length) {
		showResult();
	} else {
		showQuestion();
	}
});

// Calcula e exibe o resultado final: pontuação, mensagem de desempenho e gráfico.
function showResult() {
	document.getElementById('quiz').classList.add('hidden');
	resultSection.classList.remove('hidden');
	const total = quizData.length || 0;
	const percent = total > 0 ? Math.round((score / total) * 100) : 0;
	scoreText.textContent = `${userName} Você acertou ${score} de ${total} perguntas. (${percent}%)`;

	let performanceMsg = '';
	if (total === 0) {
		performanceMsg = 'Nenhuma pergunta no quiz.';
	} else if (percent >= 80) {
		performanceMsg = 'Excelente';
	} else if (percent >= 50) {
		performanceMsg = 'Bom desempenho';
	} else {
		performanceMsg = 'Precisa melhorar';
	}

	let perfEl = document.getElementById('performance-text');
	if (!perfEl) {
		perfEl = document.createElement('p');
		perfEl.id = 'performance-text';
		perfEl.className = 'performance';
		resultSection.appendChild(perfEl);
	}
	perfEl.classList.remove('excellent', 'good', 'needs-improvement');
	if (percent >= 80) perfEl.classList.add('excellent');
	else if (percent >= 50) perfEl.classList.add('good');
	else perfEl.classList.add('needs-improvement');
	perfEl.textContent = performanceMsg;

	drawChart(score, total - score);
}

// Desenha um gráfico simples de barras no canvas mostrando acertos e erros.
// acertos e erros são números inteiros.
function drawChart(acertos, erros) {
	if (!scoreCanvas) return;
	const ctx = scoreCanvas.getContext('2d');
	ctx.clearRect(0, 0, scoreCanvas.width, scoreCanvas.height);

	const total = acertos + erros;
	const pad = 20;
	const barWidth = 100;
	const maxHeight = scoreCanvas.height - pad * 2;

	const acertosHeight = (acertos / total) * maxHeight || 0;
	const errosHeight = (erros / total) * maxHeight || 0;

	const acertosX = pad + 20;
	const errosX = acertosX + barWidth + 40;

	ctx.font = '14px Arial';
	ctx.fillStyle = '#333';
	ctx.fillText('Acertos', acertosX, scoreCanvas.height - 4);
	ctx.fillText('Erros', errosX, scoreCanvas.height - 4);

	ctx.fillStyle = 'rgba(76,175,80,0.9)';
	ctx.fillRect(acertosX, scoreCanvas.height - pad - acertosHeight, barWidth, acertosHeight);
	ctx.fillStyle = 'rgba(229,57,53,0.9)';
	ctx.fillRect(errosX, scoreCanvas.height - pad - errosHeight, barWidth, errosHeight);

	ctx.fillStyle = '#000';
	ctx.fillText(String(acertos), acertosX + barWidth / 2 - 6, scoreCanvas.height - pad - acertosHeight - 6);
	ctx.fillText(String(erros), errosX + barWidth / 2 - 6, scoreCanvas.height - pad - errosHeight - 6);
}

// Reinicia o quiz usando a mesma lógica de inicialização.
restartBtn?.addEventListener('click', startQuiz);


