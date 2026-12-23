import { AlertTriangle, BookOpen, Check, CheckCircle2, Copy, Edit, Plus, Search, Sliders, Sparkles, Trash2 } from "lucide-react";
import { READY_CATEGORIES } from "../dados";
import type { Mediador } from "../useMediador";

// Biblioteca de textos com {SKU} e {VALOR}.
export function TextosProntos({ m }: { m: Mediador }) {
  const { readyTexts, newReadyTitle, setNewReadyTitle, newReadyCategory, setNewReadyCategory,
    newReadyText, setNewReadyText, editingReadyId, setEditingReadyId, searchReadyQuery,
    setSearchReadyQuery, categoryReadyFilter, setCategoryReadyFilter, copiedReadyId,
    readySkuInput, setReadySkuInput, readyValueInput, setReadyValueInput, handleSaveReadyText,
    handleEditReadyText, handleDeleteReadyText, handleCopyReadyText } = m;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left side: Add/Edit Form & Variable Fillers */}
      <div className="lg:col-span-5 flex flex-col gap-6">
        
        {/* Add/Edit Template Form */}
        <form id="ready-text-form" onSubmit={handleSaveReadyText} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex flex-col gap-5">
          <div className="border-b border-gray-100 pb-3">
            <h3 className="font-bold text-lg text-gray-800 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-blue-600" />
              {editingReadyId ? "Editar Texto Pronto" : "Adicionar Novo Texto Pronto"}
            </h3>
            <p className="text-xs text-gray-500 mt-0.5">Defina argumentos padrões com limite rígido de 320 caracteres.</p>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1.5">
              Título do Texto Pronto *
            </label>
            <input
              type="text"
              required
              value={newReadyTitle}
              onChange={(e) => setNewReadyTitle(e.target.value)}
              placeholder="Ex: Fraude de Madeira na Devolução"
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1.5">
              Categoria do Argumento
            </label>
            <select
              value={newReadyCategory}
              onChange={(e) => setNewReadyCategory(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white text-gray-700 transition"
            >
              {READY_CATEGORIES.filter(c => c !== "Todos").map((cat, idx) => (
                <option key={idx} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest">
                Texto do Argumento *
              </label>
              <span className="text-[10px] text-gray-400 font-mono">Use {"{SKU}"} e {"{VALOR}"} para preenchimento dinâmico</span>
            </div>
            <textarea
              required
              rows={5}
              value={newReadyText}
              onChange={(e) => setNewReadyText(e.target.value)}
              placeholder="Ex: Contestamos a devolução do SKU {SKU}. Recebemos um pedaço de madeira de peso totalmente incompatível com o produto. Solicitamos reembolso de {VALOR}..."
              className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition resize-y font-normal text-gray-700 leading-relaxed"
            ></textarea>
            <div className="flex justify-between items-center mt-1 text-[11px]">
              <span className="text-gray-500">Pressione para auto-revisar a contagem</span>
              <span className={`font-mono font-bold ${newReadyText.length > 320 ? "text-rose-600" : "text-emerald-700"}`}>
                {newReadyText.length} / 320 caracteres
              </span>
            </div>
          </div>

          <div className="flex gap-2 pt-1">
            <button
              type="submit"
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-4 rounded-xl shadow-md transition flex items-center justify-center gap-1.5 cursor-pointer text-sm"
            >
              <Plus className="w-4 h-4" />
              {editingReadyId ? "Salvar Alterações" : "Adicionar ao Banco"}
            </button>
            {editingReadyId && (
              <button
                type="button"
                onClick={() => {
                  setEditingReadyId(null);
                  setNewReadyTitle("");
                  setNewReadyText("");
                }}
                className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-2.5 px-3 rounded-xl transition text-sm"
              >
                Cancelar
              </button>
            )}
          </div>
        </form>

        {/* Dynamic Placeholders Filler Widget */}
        <div className="bg-gradient-to-br from-indigo-50 to-blue-50 border border-indigo-100 p-5 rounded-2xl shadow-sm">
          <h4 className="font-bold text-sm text-indigo-950 flex items-center gap-1.5 mb-2">
            <Sliders className="w-4.5 h-4.5 text-blue-600 animate-pulse" />
            Preenchimento de Variáveis em Tempo Real
          </h4>
          <p className="text-xs text-indigo-900 leading-relaxed mb-4">
            Insira o SKU e Valor abaixo para preencher automaticamente as tags <code className="font-mono bg-indigo-100 text-indigo-800 px-1 rounded">{"{SKU}"}</code> e <code className="font-mono bg-indigo-100 text-indigo-800 px-1 rounded">{"{VALOR}"}</code> nos textos prontos antes de copiar.
          </p>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-bold text-indigo-800 uppercase tracking-wider mb-1">SKU para Aplicar</label>
              <input
                type="text"
                value={readySkuInput}
                onChange={(e) => setReadySkuInput(e.target.value)}
                placeholder="Ex: EX-001"
                className="w-full bg-white border border-indigo-200 rounded-lg px-2.5 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-blue-600 text-gray-800"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-indigo-800 uppercase tracking-wider mb-1">Valor para Aplicar</label>
              <input
                type="text"
                value={readyValueInput}
                onChange={(e) => setReadyValueInput(e.target.value)}
                placeholder="Ex: R$ 500,00"
                className="w-full bg-white border border-indigo-200 rounded-lg px-2.5 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-blue-600 text-gray-800"
              />
            </div>
          </div>
        </div>

      </div>

      {/* Right side: Search, Filters & Templates List */}
      <div className="lg:col-span-7 flex flex-col gap-6">
        
        {/* Filters Header */}
        <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Buscar nos textos prontos..."
              value={searchReadyQuery}
              onChange={(e) => setSearchReadyQuery(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-9 pr-4 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-blue-600 focus:bg-white"
            />
          </div>
          <div className="flex items-center gap-1 shrink-0 overflow-x-auto py-1">
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider hidden md:inline">Filtro:</span>
            <select
              value={categoryReadyFilter}
              onChange={(e) => setCategoryReadyFilter(e.target.value)}
              className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 text-xs font-semibold text-gray-700 focus:outline-none cursor-pointer"
            >
              {READY_CATEGORIES.map((cat, idx) => (
                <option key={idx} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Ready Texts Cards List */}
        <div className="flex flex-col gap-4">
          {readyTexts
            .filter(item => {
              const matchesSearch = item.title.toLowerCase().includes(searchReadyQuery.toLowerCase()) || 
                                    item.text.toLowerCase().includes(searchReadyQuery.toLowerCase());
              const matchesCategory = categoryReadyFilter === "Todos" || item.category === categoryReadyFilter;
              return matchesSearch && matchesCategory;
            })
            .map((item) => {
              // Preview text with dynamic replacements
              let previewText = item.text;
              previewText = previewText.replace(/{SKU}/g, readySkuInput || "{SKU}");
              previewText = previewText.replace(/{VALOR}/g, readyValueInput || "{VALOR}");
              const isLong = previewText.length > 320;

              return (
                <div key={item.id} className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow transition-shadow flex flex-col gap-4">
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <span className="text-[10px] bg-blue-50 text-blue-700 font-extrabold px-2.5 py-0.5 rounded-full border border-blue-100 uppercase font-mono">
                        {item.category}
                      </span>
                      <h4 className="font-bold text-gray-900 text-sm sm:text-base mt-1">{item.title}</h4>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleEditReadyText(item)}
                        className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition"
                        title="Editar Texto Pronto"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteReadyText(item.id)}
                        className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                        title="Excluir Texto Pronto"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Text template display */}
                  <div className="relative">
                    <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-200 font-mono text-xs text-gray-800 leading-relaxed whitespace-pre-wrap select-all">
                      {/* Visual highlighting of variables */}
                      {item.text.split(/({SKU}|{VALOR})/g).map((part, pIdx) => {
                        if (part === "{SKU}") {
                          return <span key={pIdx} className="bg-amber-100 text-amber-900 font-extrabold px-1 rounded border border-amber-200">{readySkuInput || "{SKU}"}</span>;
                        }
                        if (part === "{VALOR}") {
                          return <span key={pIdx} className="bg-indigo-100 text-indigo-900 font-extrabold px-1 rounded border border-indigo-200">{readyValueInput || "{VALOR}"}</span>;
                        }
                        return part;
                      })}
                    </div>
                    
                    <div className="flex justify-between items-center mt-1.5 text-[11px] text-gray-500">
                      <span>
                        Contagem final: <strong className={isLong ? "text-rose-600 font-extrabold" : "text-emerald-700 font-bold"}>{previewText.length}</strong> / 320 caracteres
                      </span>
                      {isLong ? (
                        <span className="text-rose-600 font-bold flex items-center gap-0.5">
                          <AlertTriangle className="w-3 h-3" /> Excede Limite ML!
                        </span>
                      ) : (
                        <span className="text-emerald-700 font-bold flex items-center gap-0.5">
                          <CheckCircle2 className="w-3 h-3" /> Dentro do limite técnico
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Copy trigger button */}
                  <button
                    type="button"
                    onClick={() => handleCopyReadyText(item)}
                    className={`w-full py-2 rounded-xl text-xs font-bold transition duration-200 flex items-center justify-center gap-1.5 cursor-pointer ${
                      copiedReadyId === item.id 
                        ? "bg-emerald-600 text-white shadow-inner" 
                        : "bg-gray-900 border border-gray-800 text-white hover:bg-gray-800"
                    }`}
                  >
                    {copiedReadyId === item.id ? (
                      <>
                        <Check className="w-4 h-4" /> Copiado com Sucesso!
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" /> Copiar Texto Personalizado
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          
          {readyTexts.filter(item => {
            const matchesSearch = item.title.toLowerCase().includes(searchReadyQuery.toLowerCase()) || 
                                  item.text.toLowerCase().includes(searchReadyQuery.toLowerCase());
            const matchesCategory = categoryReadyFilter === "Todos" || item.category === categoryReadyFilter;
            return matchesSearch && matchesCategory;
          }).length === 0 && (
            <div className="py-16 flex flex-col items-center justify-center text-center px-4 border border-dashed border-gray-200 rounded-2xl bg-gray-50">
              <BookOpen className="w-12 h-12 text-gray-300 mb-3" />
              <h4 className="font-bold text-gray-800 text-sm mb-1">Nenhum Texto Pronto Encontrado</h4>
              <p className="text-xs text-gray-500 max-w-sm">Crie seu próprio argumento técnico utilizando o formulário esquerdo ou ajuste os filtros.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
