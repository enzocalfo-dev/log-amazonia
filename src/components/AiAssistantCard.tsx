"use client";

import { useState } from "react";
import { BrainCircuit, Send } from "lucide-react";
import { CollapsibleCard } from "./CollapsibleCard";

interface ChatMessage {
  autor: "ia" | "usuario";
  texto: string;
}

const RESPOSTAS: { palavras: string[]; resposta: string }[] = [
  {
    palavras: ["rota", "caminho", "trajeto"],
    resposta:
      "A Rota 1 (Tefé → Coari → Parintins) é a mais indicada hoje, com 92% de confiança e 287 km.",
  },
  {
    palavras: ["clima", "tempo", "chuva"],
    resposta:
      "Previsão de 10% de chance de chuva em Tefé agora, com possibilidade de chuva à noite. Sem impacto crítico nas rotas ativas.",
  },
  {
    palavras: ["rio", "nível", "nivel"],
    resposta:
      "O Rio Negro está 8 cm abaixo do normal em Barcelos. Recomendo evitar a Rota 2 até a próxima atualização.",
  },
  {
    palavras: ["atraso", "entrega", "eta"],
    resposta:
      "A embarcação AGF-02 está em trânsito e deve chegar a Coari às 14:20, dentro do previsto.",
  },
];

function gerarResposta(pergunta: string): string {
  const normalizado = pergunta.toLowerCase();
  const encontrada = RESPOSTAS.find((r) =>
    r.palavras.some((p) => normalizado.includes(p)),
  );
  return (
    encontrada?.resposta ??
    "Ainda estou aprendendo sobre esse tópico. Posso ajudar com rotas, clima, nível dos rios ou status de entregas."
  );
}

export function AiAssistantCard() {
  const [mensagens, setMensagens] = useState<ChatMessage[]>([
    {
      autor: "ia",
      texto:
        "Olá! Sou o assistente inteligente dos Correios. Posso ajudar com informações, otimização de rotas ou qualquer dúvida operacional.",
    },
  ]);
  const [input, setInput] = useState("");

  function enviar() {
    const texto = input.trim();
    if (!texto) return;
    const resposta = gerarResposta(texto);
    setMensagens((prev) => [
      ...prev,
      { autor: "usuario", texto },
      { autor: "ia", texto: resposta },
    ]);
    setInput("");
  }

  return (
    <CollapsibleCard
      icon={<BrainCircuit className="h-4 w-4 shrink-0 text-emerald-400" />}
      title="Assistente de IA"
    >
      <div className="flex max-h-48 flex-col gap-2 overflow-y-auto pr-1">
        {mensagens.map((msg, i) => (
          <div
            key={i}
            className={
              msg.autor === "ia"
                ? "mr-auto max-w-[85%] rounded-lg rounded-tl-none bg-white/[0.05] px-3 py-2 text-[11px] text-white/80"
                : "ml-auto max-w-[85%] rounded-lg rounded-tr-none bg-emerald-500/15 px-3 py-2 text-[11px] text-emerald-100"
            }
          >
            {msg.texto}
          </div>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          enviar();
        }}
        className="mt-3 flex items-center gap-2"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Digite sua pergunta..."
          className="flex-1 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-white placeholder:text-white/30 focus:border-emerald-400/50 focus:outline-none"
        />
        <button
          type="submit"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500 text-white transition-colors hover:bg-emerald-400"
        >
          <Send className="h-3.5 w-3.5" />
        </button>
      </form>
    </CollapsibleCard>
  );
}
