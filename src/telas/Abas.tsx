import { FileText, Scale } from "lucide-react";
import type { Mediador } from "../useMediador";

// Troca entre os casos e os textos prontos.
export function Abas({ m }: { m: Mediador }) {
  const { activeTab, setActiveTab } = m;

  return (
    <div className="flex border-b border-gray-200 mb-8 bg-white rounded-2xl p-1.5 shadow-sm max-w-lg mx-auto">
      <button
        type="button"
        onClick={() => setActiveTab("mediator")}
        className={`flex-1 py-3 px-4 rounded-xl text-sm font-bold transition flex items-center justify-center gap-2 cursor-pointer ${
          activeTab === "mediator"
            ? "bg-blue-600 text-white shadow-sm"
            : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
        }`}
      >
        <Scale className="w-4 h-4" /> Mediador de Disputas
      </button>
      <button
        type="button"
        onClick={() => setActiveTab("ready_texts")}
        className={`flex-1 py-3 px-4 rounded-xl text-sm font-bold transition flex items-center justify-center gap-2 cursor-pointer ${
          activeTab === "ready_texts"
            ? "bg-blue-600 text-white shadow-sm"
            : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
        }`}
      >
        <FileText className="w-4 h-4" /> Textos Prontos
      </button>
    </div>
  );
}
