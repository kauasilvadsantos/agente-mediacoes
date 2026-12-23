import { ShieldCheck } from "lucide-react";
import type { Mediador } from "../useMediador";

// Para que serve a ferramenta.
export function Apresentacao({ m }: { m: Mediador }) {
  const { } = m;

  return (
    <div className="bg-gradient-to-r from-blue-700 via-blue-800 to-indigo-900 text-white py-10 px-4 shadow-inner mb-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="max-w-2xl">
          <span className="text-xs font-bold font-mono tracking-widest text-blue-200 uppercase bg-blue-600/50 px-2 py-1 rounded inline-block mb-3">Coleta e Full</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Rascunhos de defesa para mediações</h2>
          <p className="mt-2 text-blue-100 text-sm sm:text-base">
            A ferramenta de contra-argumentação que gera textos de até <strong className="text-yellow-300">320 caracteres</strong>, com os fatos do caso, para o time revisar e enviar.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-1 rounded-md">✓ Sem Nome de Produto</span>
            <span className="text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-1 rounded-md">✓ Sem Motivo do Comprador/ML</span>
            <span className="text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2 py-1 rounded-md">✓ Foco no SKU e Danos</span>
          </div>
        </div>
        <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/10 text-xs text-blue-100 flex flex-col gap-1 w-full md:w-auto min-w-[240px]">
          <span className="text-amber-300 font-bold flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5" /> Antes de enviar</span>
          <p>Confira se cada fato do texto tem prova: foto, peso ou etiqueta. A decisão e o envio são de quem atende.</p>
        </div>
      </div>
    </div>
  );
}
