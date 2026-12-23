import { Plus, Scale } from "lucide-react";
import type { Mediador } from "../useMediador";

// Barra do topo.
export function Cabecalho({ m }: { m: Mediador }) {
  const { history, handleCreateNewDispute } = m;

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2.5 rounded-xl text-white shadow-md flex items-center justify-center">
              <Scale className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-gray-900 flex items-center gap-2">
                Mediador de Disputas <span className="text-xs bg-amber-100 text-amber-800 font-semibold px-2 py-0.5 rounded-full uppercase">IA Ativa</span>
              </h1>
              <p className="text-xs text-gray-500 font-mono">Expert em Logística Reversa & Políticas do Mercado Livre</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleCreateNewDispute}
              className="hidden sm:flex items-center gap-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 px-3.5 py-1.5 rounded-lg text-sm font-semibold transition"
            >
              <Plus className="w-4 h-4" /> Nova Disputa
            </button>
            <div className="text-right hidden md:block">
              <span className="text-xs text-gray-400 font-medium block">Total de Disputas salvas</span>
              <span className="text-sm font-mono font-bold text-gray-700">{history.length} registradas</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
