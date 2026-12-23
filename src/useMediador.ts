import React, { useEffect, useState } from "react";
import { DEFAULT_READY_TEXTS, TEMPLATES } from "./dados";
import { CHAVE_HISTORICO, CHAVE_TEXTOS, guardar, lerGuardado } from "./guardado";
import type { DefenseOption, SavedDispute, ReadyText } from "./tipos";

// Estado e ações da tela. Os componentes só desenham.
export function useMediador() {
  const [activeTab, setActiveTab] = useState<"mediator" | "ready_texts">("mediator");
  const [logisticsType, setLogisticsType] = useState<"COLETA" | "FULL">("COLETA");
  const [sku, setSku] = useState("");
  const [productName, setProductName] = useState("");
  const [refundValue, setRefundValue] = useState("");
  const [mlClaim, setMlClaim] = useState("");
  const [sellerDefenses, setSellerDefenses] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [options, setOptions] = useState<DefenseOption[]>([]);
  const [history, setHistory] = useState<SavedDispute[]>([]);
  const [selectedDisputeId, setSelectedDisputeId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("TODOS");

  // Ready Texts states
  const [readyTexts, setReadyTexts] = useState<ReadyText[]>([]);
  const [newReadyTitle, setNewReadyTitle] = useState("");
  const [newReadyCategory, setNewReadyCategory] = useState("Fraude de Conteúdo");
  const [newReadyText, setNewReadyText] = useState("");
  const [editingReadyId, setEditingReadyId] = useState<string | null>(null);
  const [searchReadyQuery, setSearchReadyQuery] = useState("");
  const [categoryReadyFilter, setCategoryReadyFilter] = useState("Todos");
  const [copiedReadyId, setCopiedReadyId] = useState<string | null>(null);

  // Dynamic values to apply into ready text placeholders
  const [readySkuInput, setReadySkuInput] = useState("EX-001");
  const [readyValueInput, setReadyValueInput] = useState("R$ 500,00");


  // Histórico e textos ficam só neste navegador
  useEffect(() => {
    applyTemplate(TEMPLATES[0]);
    setHistory(lerGuardado<SavedDispute[]>(CHAVE_HISTORICO, []));
    setReadyTexts(lerGuardado<ReadyText[]>(CHAVE_TEXTOS, DEFAULT_READY_TEXTS));
  }, []);

  const saveHistoryToStorage = (newHistory: SavedDispute[]) => {
    setHistory(newHistory);
    guardar(CHAVE_HISTORICO, newHistory);
  };

  const saveReadyTextsToStorage = (newReady: ReadyText[]) => {
    setReadyTexts(newReady);
    guardar(CHAVE_TEXTOS, newReady);
  };

  const handleSaveReadyText = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReadyTitle.trim() || !newReadyText.trim()) {
      showToast("Por favor, preencha todos os campos do texto pronto.");
      return;
    }

    if (newReadyText.length > 320) {
      showToast("O texto pronto deve conter no máximo 320 caracteres.");
      return;
    }

    if (editingReadyId) {
      // Edit mode
      const updated = readyTexts.map(item => {
        if (item.id === editingReadyId) {
          const updatedItem = {
            ...item,
            title: newReadyTitle.trim(),
            category: newReadyCategory,
            text: newReadyText.trim(),
            charCount: newReadyText.trim().length
          };
          return updatedItem;
        }
        return item;
      });
      saveReadyTextsToStorage(updated);
      showToast("✓ Texto pronto editado com sucesso!");
      setEditingReadyId(null);
    } else {
      // Create mode
      const newItem: ReadyText = {
        id: Date.now().toString(),
        title: newReadyTitle.trim(),
        category: newReadyCategory,
        text: newReadyText.trim(),
        charCount: newReadyText.trim().length
      };
      saveReadyTextsToStorage([...readyTexts, newItem]);
      showToast("✓ Novo texto pronto adicionado!");
    }

    // Reset inputs
    setNewReadyTitle("");
    setNewReadyText("");
  };

  const handleEditReadyText = (item: ReadyText) => {
    setEditingReadyId(item.id);
    setNewReadyTitle(item.title);
    setNewReadyCategory(item.category);
    setNewReadyText(item.text);
    // Scroll smoothly to form
    const formElement = document.getElementById("ready-text-form");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleDeleteReadyText = (id: string) => {
    const updated = readyTexts.filter(item => item.id !== id);
    saveReadyTextsToStorage(updated);
    

    if (editingReadyId === id) {
      setEditingReadyId(null);
      setNewReadyTitle("");
      setNewReadyText("");
    }
    showToast("Texto pronto excluído.");
  };

  const handleCopyReadyText = (item: ReadyText) => {
    // Replace placeholder variables
    let finalText = item.text;
    finalText = finalText.replace(/{SKU}/g, readySkuInput || "EX-001");
    finalText = finalText.replace(/{VALOR}/g, readyValueInput || "R$ 500,00");

    navigator.clipboard.writeText(finalText);
    setCopiedReadyId(item.id);
    showToast("✓ Texto pronto (com variáveis) copiado com sucesso!");
    setTimeout(() => setCopiedReadyId(null), 2500);
  };

  const applyTemplate = (tpl: typeof TEMPLATES[0]) => {
    setLogisticsType(tpl.logisticsType);
    setSku(tpl.sku);
    setProductName(tpl.productName);
    setRefundValue(tpl.refundValue);
    setMlClaim(tpl.mlClaim);
    setSellerDefenses(tpl.sellerDefenses);
    setOptions([]);
    setSelectedDisputeId(null);
    showToast("Modelo de exemplo carregado!");
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Loading animations steps
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (loading) {
      interval = setInterval(() => {
        setLoadingStep((prev) => (prev + 1) % 4);
      }, 1500);
    } else {
      setLoadingStep(0);
    }
    return () => clearInterval(interval);
  }, [loading]);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sku.trim() || !productName.trim() || !mlClaim.trim() || !sellerDefenses.trim()) {
      showToast("Por favor, preencha todos os campos obrigatórios.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/generate-defense", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          logisticsType,
          sku,
          productName,
          refundValue,
          mlClaim,
          sellerDefenses
        })
      });

      if (!response.ok) {
        throw new Error("Erro na solicitação com o servidor.");
      }

      const data = await response.json();
      if (data && data.options && Array.isArray(data.options)) {
        setOptions(data.options);
        showToast("✓ Defesas estratégicas geradas com sucesso!");
        
        // Auto add to history if not viewing a saved one or modify existing
        if (!selectedDisputeId) {
          const newDispute: SavedDispute = {
            id: Date.now().toString(),
            date: new Date().toLocaleDateString("pt-BR"),
            logisticsType,
            sku,
            productName,
            refundValue,
            mlClaim,
            sellerDefenses,
            status: "Aguardando",
            options: data.options
          };
          saveHistoryToStorage([newDispute, ...history]);
          setSelectedDisputeId(newDispute.id);
        } else {
          // Update existing with new options
          const updated = history.map(h => {
            if (h.id === selectedDisputeId) {
              const updatedItem = {
                ...h,
                logisticsType,
                sku,
                productName,
                refundValue,
                mlClaim,
                sellerDefenses,
                options: data.options
              };
              return updatedItem;
            }
            return h;
          });
          saveHistoryToStorage(updated);
        }
      } else {
        throw new Error("Formato inválido retornado pela IA.");
      }
    } catch (err: any) {
      console.error(err);
      showToast("❌ Falha na geração das defesas: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    showToast("✓ Texto de defesa copiado para a área de transferência!");
    setTimeout(() => setCopiedIndex(null), 2500);
  };

  const handleCreateNewDispute = () => {
    setSku("");
    setProductName("");
    setRefundValue("");
    setMlClaim("");
    setSellerDefenses("");
    setOptions([]);
    setSelectedDisputeId(null);
    showToast("Campos limpos. Escreva sua nova disputa!");
  };

  const handleLoadDisputeFromHistory = (item: SavedDispute) => {
    setLogisticsType(item.logisticsType);
    setSku(item.sku);
    setProductName(item.productName);
    setRefundValue(item.refundValue);
    setMlClaim(item.mlClaim);
    setSellerDefenses(item.sellerDefenses);
    setOptions(item.options || []);
    setSelectedDisputeId(item.id);
    showToast(`✓ Caso do SKU ${item.sku} carregado!`);
  };

  const handleDeleteDispute = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = history.filter(h => h.id !== id);
    saveHistoryToStorage(updated);


    if (selectedDisputeId === id) {
      handleCreateNewDispute();
    }
    showToast("Disputa excluída do histórico.");
  };

  const handleUpdateStatus = (id: string, newStatus: "Aguardando" | "Ganho" | "Perdido", e: React.ChangeEvent<HTMLSelectElement>) => {
    e.stopPropagation();
    const updated = history.map(h => {
      if (h.id === id) {
        const updatedItem = { ...h, status: newStatus };
        return updatedItem;
      }
      return h;
    });
    saveHistoryToStorage(updated);
    showToast(`Status atualizado para: ${newStatus}`);
  };

  const filteredHistory = history.filter(item => {
    const query = searchQuery.toLowerCase();
    const matchesSearch = 
      item.sku.toLowerCase().includes(query) || 
      item.productName.toLowerCase().includes(query) ||
      item.sellerDefenses.toLowerCase().includes(query);
    
    if (statusFilter === "TODOS") return matchesSearch;
    return matchesSearch && item.status === statusFilter;
  });

  const loadingSteps = [
    "Lendo o relato do vendedor...",
    "Relacionando o caso com as regras da Compra Garantida...",
    "Organizando os fatos e as provas de cada opção...",
    "Conferindo o limite de 320 caracteres..."
  ];

  return {
    activeTab,
    setActiveTab,
    logisticsType,
    setLogisticsType,
    sku,
    setSku,
    productName,
    setProductName,
    refundValue,
    setRefundValue,
    mlClaim,
    setMlClaim,
    sellerDefenses,
    setSellerDefenses,
    loading,
    setLoading,
    loadingStep,
    setLoadingStep,
    options,
    setOptions,
    history,
    setHistory,
    selectedDisputeId,
    setSelectedDisputeId,
    toastMessage,
    setToastMessage,
    copiedIndex,
    setCopiedIndex,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    readyTexts,
    setReadyTexts,
    newReadyTitle,
    setNewReadyTitle,
    newReadyCategory,
    setNewReadyCategory,
    newReadyText,
    setNewReadyText,
    editingReadyId,
    setEditingReadyId,
    searchReadyQuery,
    setSearchReadyQuery,
    categoryReadyFilter,
    setCategoryReadyFilter,
    copiedReadyId,
    setCopiedReadyId,
    readySkuInput,
    setReadySkuInput,
    readyValueInput,
    setReadyValueInput,
    saveHistoryToStorage,
    saveReadyTextsToStorage,
    handleSaveReadyText,
    handleEditReadyText,
    handleDeleteReadyText,
    handleCopyReadyText,
    applyTemplate,
    showToast,
    handleGenerate,
    handleCopy,
    handleCreateNewDispute,
    handleLoadDisputeFromHistory,
    handleDeleteDispute,
    handleUpdateStatus,
    filteredHistory,
    loadingSteps,
  };
}

export type Mediador = ReturnType<typeof useMediador>;
