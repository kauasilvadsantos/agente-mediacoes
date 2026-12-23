import { AlertTriangle, BookOpen, Check, CheckCircle2, Clock, Copy, FileText, History, Package, Scale, ShieldCheck, Sparkles, Trash2, TrendingUp, Truck } from "lucide-react";
import { TEMPLATES } from "../dados";
import type { Mediador } from "../useMediador";

// Formulário, opções geradas e histórico.
export function Casos({ m }: { m: Mediador }) {
  const { logisticsType, setLogisticsType, sku, setSku, productName, setProductName,
    refundValue, setRefundValue, mlClaim, setMlClaim, sellerDefenses, setSellerDefenses,
    loading, loadingStep, options, history, selectedDisputeId, copiedIndex, searchQuery,
    setSearchQuery, statusFilter, setStatusFilter, applyTemplate, handleGenerate, handleCopy,
    handleCreateNewDispute, handleLoadDisputeFromHistory, handleDeleteDispute,
    handleUpdateStatus, filteredHistory, loadingSteps } = m;

  return (
    <>
      {/* Rapid access templates */}
      <div id="templates-selector" className="mb-8">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-bold tracking-wider text-gray-400 uppercase flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" /> Modelos Rápidos de Adulteração e Devolução
          </h3>
          <span className="text-xs text-gray-500">Selecione para preencher instantaneamente</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {TEMPLATES.map((tpl, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => applyTemplate(tpl)}
              className="bg-white hover:bg-blue-50 border border-gray-200 hover:border-blue-300 p-3 rounded-xl text-left transition cursor-pointer group flex flex-col justify-between h-24 hover:shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-semibold font-mono text-gray-500">#{tpl.sku}</span>
                  <span className={`text-[10px] uppercase px-1.5 py-0.5 rounded font-extrabold font-mono ${
                    tpl.logisticsType === "COLETA" ? "bg-amber-100 text-amber-800" : "bg-emerald-100 text-emerald-800"
                  }`}>
                    {tpl.logisticsType}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-gray-800 group-hover:text-blue-700 transition line-clamp-1">{tpl.name}</h4>
                <p className="text-[11px] text-gray-500 line-clamp-1 mt-1">{tpl.productName}</p>
              </div>
              <div className="text-[10px] text-blue-600 font-semibold group-hover:translate-x-1 transition-transform self-end flex items-center gap-0.5">
                Preencher dados &rarr;
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Form and Results columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Main Edit Form */}
        <form onSubmit={handleGenerate} className="lg:col-span-5 bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex flex-col gap-6">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <h3 className="font-bold text-lg text-gray-800 flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-600" /> Detalhes do Caso
            </h3>
            {selectedDisputeId && (
              <span className="text-xs bg-blue-100 text-blue-800 px-2.5 py-1 rounded-full font-semibold font-mono">
                Editando Salvo
              </span>
            )}
          </div>

          {/* Logistics Toggle */}
          <div>
            <label id="lbl-logistic-type" className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
              Tipo de Logística do Envio
            </label>
            <div className="grid grid-cols-2 gap-3 bg-gray-50 p-1.5 rounded-xl border border-gray-100">
              <button
                type="button"
                onClick={() => setLogisticsType("COLETA")}
                className={`py-2.5 rounded-lg text-sm font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                  logisticsType === "COLETA" 
                    ? "bg-white text-blue-700 shadow-sm border border-gray-100" 
                    : "text-gray-500 hover:text-gray-900"
                }`}
              >
                <Truck className="w-4 h-4 text-amber-500" /> COLETA (Saída Parceira)
              </button>
              <button
                type="button"
                onClick={() => setLogisticsType("FULL")}
                className={`py-2.5 rounded-lg text-sm font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                  logisticsType === "FULL" 
                    ? "bg-white text-blue-700 shadow-sm border border-gray-100" 
                    : "text-gray-500 hover:text-gray-900"
                }`}
              >
                <Package className="w-4 h-4 text-emerald-500" /> FULL (CD Mercado Livre)
              </button>
            </div>
          </div>

          {/* SKU and Value */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1.5">
                SKU / ID Técnico *
              </label>
              <input
                type="text"
                required
                value={sku}
                onChange={(e) => setSku(e.target.value)}
                placeholder="Ex: EX-001"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1.5 text-gray-400">
                Valor Solicitado Reembolso
              </label>
              <input
                type="text"
                value={refundValue}
                onChange={(e) => setRefundValue(e.target.value)}
                placeholder="Ex: R$ 500,00 + R$ 100,00"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition"
              />
            </div>
          </div>

          {/* Product Name */}
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-1.5">
              Nome do Produto do Anúncio *
            </label>
            <input
              type="text"
              required
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              placeholder="Ex: Grade Radiador Honda Civic G10 2017 2018 2019"
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition"
            />
          </div>

          {/* Mercado Livre Claim */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest">
                Alegação do Comprador / ML *
              </label>
              <span className="text-[10px] text-gray-400 font-mono">Motivo original</span>
            </div>
            <textarea
              required
              rows={2}
              value={mlClaim}
              onChange={(e) => setMlClaim(e.target.value)}
              placeholder="Ex: 'O comprador disse que a embalagem chegou bem, mas faltam partes ou acessórios.'"
              className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition resize-y"
            ></textarea>
          </div>

          {/* Seller Defenses */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest">
                Fatos Reais da Fraude / Defesa *
              </label>
              <span className="text-[10px] text-gray-400 font-mono">Seus argumentos</span>
            </div>
            <textarea
              required
              rows={4}
              value={sellerDefenses}
              onChange={(e) => setSellerDefenses(e.target.value)}
              placeholder="Ex: informamos que ao inves de recebermos a grade, recebemos um pedaço de madeira dentro da embalagem..."
              className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition resize-y font-normal text-gray-700 leading-relaxed"
            ></textarea>
            <div className="flex justify-between items-center mt-1 text-[11px] text-gray-500">
              <span>Escreva o relato realista (peso, fotos tiradas, etc)</span>
              <span>Caracteres: {sellerDefenses.length}</span>
            </div>
          </div>

          {/* CTA Generate Buttons */}
          <div className="flex flex-col gap-2 pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-bold py-3 px-4 rounded-xl shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                  <span>Gerando IA Estratégica...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  <span>Gerar Defesa Anti-Fraude</span>
                </>
              )}
            </button>
            {selectedDisputeId && (
              <button
                type="button"
                onClick={handleCreateNewDispute}
                className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-2 px-4 rounded-xl transition text-sm"
              >
                Criar Nova Disputa Limpa
              </button>
            )}
          </div>
        </form>

        {/* Results Side */}
        <div className="lg:col-span-7 flex flex-col gap-6">

          {/* Policy Reference Box */}
          <div className="bg-gradient-to-br from-amber-50 to-amber-100 border border-amber-200 p-4 rounded-2xl text-amber-900 text-xs flex gap-3 h-auto items-start">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold mb-1">O que uma boa contestação tem</p>
              <p className="leading-relaxed">
                Descreva o que chegou, compare com o que foi enviado e diga que prova existe. No <span className="font-bold">FULL</span>, cite a etiqueta amarela; na <span className="font-bold">COLETA</span>, o transporte. O campo da plataforma aceita até <strong>320 caracteres</strong>.
              </p>
            </div>
          </div>

          {/* Generated results cards */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-4">
              <div>
                <h3 className="font-bold text-lg text-gray-800 flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-500" /> Respostas Geradas
                </h3>
                <p className="text-xs text-gray-500 mt-0.5 font-mono">Copie uma opção abaixo para o painel de mediação do ML</p>
              </div>
              <div className="flex items-center gap-1 bg-gray-50 px-2.5 py-1 rounded-full border border-gray-200 max-w-[150px]">
                <Clock className="w-3.5 h-3.5 text-gray-400" />
                <span className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">3 Opções Ativas</span>
              </div>
            </div>

            {/* Loader with Steps */}
            {loading && (
              <div className="py-20 flex flex-col items-center justify-center text-center px-4">
                <div className="relative mb-6">
                  <div className="w-16 h-16 rounded-full border-4 border-blue-100 border-t-blue-600 animate-spin"></div>
                  <Sparkles className="w-6 h-6 text-amber-500 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-pulse" />
                </div>
                <h4 className="font-bold text-gray-800 text-base mb-2">Redigindo Defesa Especializada...</h4>
                <p className="text-xs text-blue-600 font-mono font-medium max-w-sm animate-pulse">
                  {loadingSteps[loadingStep]}
                </p>
              </div>
            )}

            {/* No Content state */}
            {!loading && options.length === 0 && (
              <div className="py-16 flex flex-col items-center justify-center text-center px-4 border border-dashed border-gray-200 rounded-xl bg-gray-50">
                <Scale className="w-12 h-12 text-gray-300 mb-3 animate-bounce" />
                <h4 className="font-bold text-gray-800 text-sm mb-1">Aguardando Parâmetros</h4>
                <p className="text-xs text-gray-500 max-w-sm leading-relaxed">
                  Clique no botão <strong className="text-blue-600">"Gerar Defesa Anti-Fraude"</strong> na coluna esquerda para obter defesas baseadas nas diretrizes de logística.
                </p>
                <p className="text-[10px] bg-amber-50 border border-amber-200 text-amber-800 px-3 py-1.5 rounded-lg mt-4 max-w-xs font-mono">
                  Utilize o caso default do radiador ou selecione outro modelo rápido no topo.
                </p>
              </div>
            )}

            {/* Options list */}
            {!loading && options.length > 0 && (
              <div className="flex flex-col gap-6">
                {options.map((option, idx) => {
                  const isLong = option.text.length > 320;
                  return (
                    <div 
                      key={idx} 
                      className={`p-4 rounded-xl border transition flex flex-col gap-3 relative ${
                        idx === 0 
                          ? "bg-blue-50/50 border-blue-200" 
                          : idx === 1 
                            ? "bg-emerald-50/20 border-emerald-200" 
                            : "bg-gray-50/50 border-gray-200"
                      }`}
                    >
                      {/* Option header badge */}
                      <div className="flex justify-between items-start gap-2">
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-widest text-blue-600 font-mono">Abordagem Técnica</span>
                          <h4 className="font-bold text-gray-900 text-sm sm:text-base flex items-center gap-1.5">
                            {option.title}
                            <span className="text-xs bg-white text-gray-600 border border-gray-200 font-medium px-2 py-0.5 rounded-full">
                              {option.strategy}
                            </span>
                          </h4>
                        </div>
                        
                        {/* Risk Indicator badge */}
                        <div className="text-right">
                          <span className="text-[9px] text-gray-400 font-bold block uppercase tracking-wider">Risco de Perda</span>
                          <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full inline-block mt-0.5 ${
                            option.risk === "Baixo" 
                              ? "bg-emerald-100 text-emerald-800" 
                              : option.risk === "Médio" 
                                ? "bg-amber-100 text-amber-800" 
                                : "bg-rose-100 text-rose-800"
                          }`}>
                            {option.risk}
                          </span>
                        </div>
                      </div>

                      {/* Defense text block */}
                      <div>
                        <div className="bg-white p-3.5 rounded-lg border border-gray-100 shadow-inner font-mono text-xs text-gray-800 whitespace-pre-wrap leading-relaxed select-all">
                          {option.text}
                        </div>
                        <div className="flex justify-between items-center mt-1.5 text-[11px]">
                          <span className="text-gray-500">
                            Contagem: <strong className={isLong ? "text-rose-600 font-extrabold" : "text-emerald-700 font-bold"}>{option.charCount}</strong> / 320 caracteres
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

                      {/* Interactive Explanation accordion */}
                      <div className="text-xs bg-white/60 p-3 rounded-lg border border-gray-100 text-gray-700 leading-relaxed font-normal">
                        <p className="font-semibold text-gray-800 flex items-center gap-1 mb-1">
                          <BookOpen className="w-3.5 h-3.5 text-blue-600" /> Gatilhos Algorítmicos Aplicados:
                        </p>
                        {option.explanation}
                      </div>

                      {/* Copy Action Button */}
                      <button
                        type="button"
                        onClick={() => handleCopy(option.text, idx)}
                        className={`w-full py-2 rounded-lg text-xs font-bold transition duration-200 flex items-center justify-center gap-1.5 cursor-pointer ${
                          copiedIndex === idx 
                            ? "bg-emerald-600 text-white shadow-inner" 
                            : "bg-gray-900 border border-gray-800 text-white hover:bg-gray-800"
                        }`}
                      >
                        {copiedIndex === idx ? (
                          <>
                            <Check className="w-3.5 h-3.5" /> Copiado!
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" /> Copiar Defesa Estratégica
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Algorithmic Keywords advice board */}
          <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm">
            <h4 className="font-bold text-sm text-gray-800 flex items-center gap-1.5 mb-3 border-b border-gray-100 pb-2">
              <TrendingUp className="w-4 h-4 text-blue-600" /> Termos da política de Compra Garantida
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="bg-gray-50 p-2.5 rounded-lg border border-gray-100">
                <span className="font-bold text-gray-900">"adulteração pós-entrega"</span>
                <p className="text-gray-500 mt-0.5">Direciona suspeita para violação pós-porte pelo comprador ou triador.</p>
              </div>
              <div className="bg-gray-50 p-2.5 rounded-lg border border-gray-100">
                <span className="font-bold text-gray-900">"divergência física de conteúdo"</span>
                <p className="text-gray-500 mt-0.5">Expressão civil que resguarda estorno do frete caso devolvam madeira ou pedras.</p>
              </div>
              <div className="bg-gray-50 p-2.5 rounded-lg border border-gray-100">
                <span className="font-bold text-gray-900">"triagem em trânsito oficial"</span>
                <p className="text-gray-500 mt-0.5">Coloca a culpa em transportadores oficiais nas remessas via Coleta e Full.</p>
              </div>
              <div className="bg-gray-50 p-2.5 rounded-lg border border-gray-100">
                <span className="font-bold text-gray-900">"violação de termos de devolução"</span>
                <p className="text-gray-500 mt-0.5">Sinaliza para a IA a quebra da obrigação legal de integridade do Compra Garantida.</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* History Tracker Section */}
      <section className="mt-12 bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-100 pb-4 mb-5 gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-50 rounded-xl text-indigo-700">
              <History className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-gray-900">Histórico de Disputas & Casos Salvos</h3>
              <p className="text-xs text-gray-500">Histórico de monitoramento local persistente</p>
            </div>
          </div>
          
          {/* Filter and Search actions */}
          <div className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              placeholder="Buscar SKU, produto..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-blue-600 focus:bg-white"
            />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 text-xs focus:outline-none text-gray-700 font-medium"
            >
              <option value="TODOS">Todos Status</option>
              <option value="Aguardando">Aguardando</option>
              <option value="Ganho">Ganho (Indenizado)</option>
              <option value="Perdido">Perdido</option>
            </select>
          </div>
        </div>

        {/* No disputes saved */}
        {history.length === 0 ? (
          <div className="py-12 text-center text-gray-400 text-sm">
            <History className="w-10 h-10 mx-auto text-gray-200 mb-2" />
            <p>Nenhuma disputa salva localmente ainda.</p>
            <p className="text-xs mt-1 text-gray-400">Gere uma defesa para cadastrar o caso de forma automática no rastreador.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-gray-50 text-gray-500 text-[10px] uppercase tracking-wider border-b border-gray-200">
                  <th className="py-3 px-4">Data</th>
                  <th className="py-3 px-4">Logística</th>
                  <th className="py-3 px-4">SKU / Produto</th>
                  <th className="py-3 px-4">Valor em Disputa</th>
                  <th className="py-3 px-4">Alegação / Comentários</th>
                  <th className="py-3 px-4">Status no ML</th>
                  <th className="py-3 px-4 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredHistory.map((item) => (
                  <tr 
                    key={item.id} 
                    onClick={() => handleLoadDisputeFromHistory(item)}
                    className={`hover:bg-blue-50/40 cursor-pointer transition ${
                      selectedDisputeId === item.id ? "bg-blue-50/70 font-semibold" : ""
                    }`}
                  >
                    <td className="py-3.5 px-4 font-mono text-gray-500 whitespace-nowrap">{item.date}</td>
                    <td className="py-3.5 px-4">
                      <span className={`px-2 py-0.5 rounded font-bold font-mono text-[9px] ${
                        item.logisticsType === "COLETA" ? "bg-amber-100 text-amber-800" : "bg-emerald-100 text-emerald-800"
                      }`}>
                        {item.logisticsType}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="font-mono text-gray-900 font-bold block">{item.sku}</span>
                      <span className="text-gray-500 line-clamp-1 text-[11px] max-w-[180px]">{item.productName}</span>
                    </td>
                    <td className="py-3.5 px-4 font-mono font-bold text-gray-800">{item.refundValue || 'S/V'}</td>
                    <td className="py-3.5 px-4 max-w-[200px]">
                      <p className="text-gray-600 truncate">{item.mlClaim}</p>
                    </td>
                    <td className="py-3.5 px-4" onClick={(e) => e.stopPropagation()}>
                      <select
                        value={item.status}
                        onChange={(e) => handleUpdateStatus(item.id, e.target.value as any, e)}
                        className={`font-semibold text-[11px] rounded-lg border py-1 px-2.5 focus:outline-none transition ${
                          item.status === "Aguardando" 
                            ? "bg-amber-100 text-amber-800 border-amber-300" 
                            : item.status === "Ganho" 
                              ? "bg-emerald-100 text-emerald-800 border-emerald-300" 
                              : "bg-rose-100 text-rose-800 border-rose-300"
                        }`}
                      >
                        <option value="Aguardando">🕒 Pendente</option>
                        <option value="Ganho">✓ Reembolsado</option>
                        <option value="Perdido">✗ Recusado</option>
                      </select>
                    </td>
                    <td className="py-3.5 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => handleLoadDisputeFromHistory(item)}
                          title="Carregar para Edição"
                          className="p-1 px-2.5 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-md font-semibold text-[10px] transition"
                        >
                          Editar
                        </button>
                        <button
                          type="button"
                          onClick={(e) => handleDeleteDispute(item.id, e)}
                          title="Excluir do Histórico"
                          className="p-1 bg-red-50 text-red-600 hover:bg-red-100 rounded-md transition"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filteredHistory.length === 0 && searchQuery && (
                  <tr>
                    <td colSpan={7} className="text-center py-6 text-gray-400 bg-gray-50">
                      Nenhum resultado corresponde à busca "{searchQuery}"
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
