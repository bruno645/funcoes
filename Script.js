const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "Depois de chegar em casa, você percebe que precisa organizar sua rotina para conseguir estudar, descansar e ainda ter tempo para seus hobbies. O que você decide fazer?",
        alternativas: [
            {
                texto: "Criar um planejamento com horários para cada atividade.",
                afirmacao: "Percebeu que organizar seus horários ajudou a aproveitar melhor o tempo e passou a planejar sua rotina com mais frequência."
            },
            {
                texto: "Continuar fazendo as atividades conforme elas forem aparecendo.",
                afirmacao: "Preferiu manter uma rotina mais flexível e percebeu que consegue se adaptar melhor quando não precisa seguir horários definidos."
            }
        ]
    },
    {
        enunciado: "Com a descoberta desta tecnologia, chamada Inteligência Artificial, uma professora de tecnologia da escola decidiu fazer uma sequência de aulas sobre esta tecnologia. No fim de uma aula ela pede que você escreva um trabalho sobre o uso de IA em sala de aula. Qual atitude você toma?",
        alternativas: [
            {
                texto: "Utiliza uma ferramenta de busca na internet que utiliza IA para que ela ajude a encontrar informações relevantes para o trabalho e explique numa linguagem que facilite o entendimento.",
                afirmacao: "Conseguiu utilizar a IA para buscar informações úteis."
            },
            {
                texto: "Escreve o trabalho com base nas conversas que teve com colegas, algumas pesquisas na internet e conhecimentos próprios sobre o tema.",
                afirmacao: "Sentiu mais facilidade em utilizar seus próprios recursos para escrever seu trabalho."
            }
        ]
    },
    {
        enunciado: "Na escola, sua professora anuncia que a turma poderá participar de um projeto sobre sustentabilidade. Cada aluno deverá apresentar uma ideia para ajudar o meio ambiente. Qual proposta você escolheria?",
        alternativas: [
            {
                texto: "Criar uma campanha para reduzir o desperdício de água e energia na escola.",
                afirmacao: "Percebeu que pequenas mudanças de comportamento podem contribuir para preservar os recursos naturais."
            },
            {
                texto: "Criar um projeto de reciclagem para incentivar a separação correta dos resíduos.",
                afirmacao: "Descobriu novas formas de reaproveitar materiais e passou a incentivar outras pessoas a praticarem a reciclagem."
            }
        ]
    },
    {
        enunciado: "Durante uma atividade em grupo, vocês precisam resolver um problema difícil e cada integrante apresenta uma opinião diferente. Como você age?",
        alternativas: [
            {
                texto: "Escuta todas as ideias e tenta encontrar uma solução que combine as melhores sugestões.",
                afirmacao: "Percebeu que ouvir diferentes pontos de vista pode ajudar o grupo a encontrar soluções melhores."
            },
            {
                texto: "Defende sua própria ideia e tenta convencer os outros integrantes de que ela é a melhor.",
                afirmacao: "Aprendeu a defender suas opiniões com argumentos e passou a prestar mais atenção na forma como apresenta suas ideias."
            }
        ]
    },
    {
        enunciado: "Nas férias, você descobre que existe um curso gratuito sobre um assunto que sempre teve curiosidade de aprender. O que você faz? ",
        alternativas: [
            {
                texto: "Se inscreve no curso e começa a estudar o novo assunto.",
                afirmacao: "Descobriu que aprender algo novo pode ser uma experiência divertida e passou a procurar outros conteúdos para desenvolver seus conhecimentos."
            },
            {
                texto: "Prefere aproveitar o tempo livre para descansar e fazer atividades de que já gosta.",
                afirmacao: "Percebeu que momentos de descanso também são importantes e passou a equilibrar melhor aprendizado e lazer."
            }
        ]
    },
];


let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas(){
    for(const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    const afirmacoes = opcaoSelecionada.afirmacao;
    historiaFinal += afirmacoes + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    caixaPerguntas.textContent = "Em 2049...";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
}

mostraPergunta();










