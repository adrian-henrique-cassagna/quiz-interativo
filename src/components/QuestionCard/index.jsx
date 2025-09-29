import questions from "../../data/questions";
import { useState } from "react";
import './index.css';

let pontos = 0;

export default function QuestionCards() {

    const [pergunta, setPergunta] = useState(0);
    const [resposta, setResposta] = useState("");

    function trocaValor(e) {

        const btnId = e.target.textContent;
        const respostaCerta = questions[pergunta].answer;

        if (btnId === respostaCerta) {
            setResposta("correta");
            setTimeout(() => {
                if (pergunta < questions.length - 1) {
                    setPergunta(pergunta + 1);
                    pontos = pontos + 1;
                }
                else{
                    setResposta("Você completou todas as perguntas!");
                    setPergunta(pergunta-9)
                    setResposta("De novo!");
                    pontos = 0;
                }
            }, 100);
        } else {
            setResposta("errado");
        }
    }

    const perguntaAtual = questions[pergunta];

    const listaBotoes = perguntaAtual.options.map((op, i) => (
        <button key={i} onClick={trocaValor}>
            {op}
        </button>
    ));

    return (
        <div className="question-card">
            <h2>Pergunta {pergunta + 1}: {perguntaAtual.question}</h2>

            <div className="options">
                {listaBotoes}
            </div>

            {resposta && <p>{resposta}</p>}

            <span>Pontos: {pontos}</span>
        </div>
    );
}
