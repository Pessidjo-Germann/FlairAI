"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";

type Tool = "none" | "crop" | "filter" | "adjust" | "ai-enhance" | "bg-remove" | "object-remove" | "ai-prompt";
type Filter = "none" | "grayscale" | "sepia" | "vintage" | "vivid" | "warm" | "cool";

export default function PhotoEditor() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [selectedTool, setSelectedTool] = useState<Tool>("none");
  const [selectedFilter, setSelectedFilter] = useState<Filter>("none");
  const [aiPrompt, setAiPrompt] = useState("");
  const [adjustments, setAdjustments] = useState({
    brightness: 100,
    contrast: 100,
    saturation: 100,
    blur: 0,
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const tools = [
    { id: "crop", name: "Recadrer", icon: "✂️", description: "Recadrer l'image" },
    { id: "filter", name: "Filtres", icon: "🎨", description: "Appliquer des filtres" },
    { id: "adjust", name: "Ajuster", icon: "🎚️", description: "Luminosité, contraste, etc." },
    { id: "ai-prompt", name: "IA Prompt", icon: "🤖", description: "Modifier avec prompt personnalisé" },
    { id: "ai-enhance", name: "Améliorer IA", icon: "✨", description: "Amélioration automatique" },
    { id: "bg-remove", name: "Retirer Fond", icon: "🖼️", description: "Supprimer l'arrière-plan" },
    { id: "object-remove", name: "Retirer Objet", icon: "🔮", description: "Supprimer des objets" },
  ];

  const filters = [
    { id: "none", name: "Original", preview: "bg-gradient-to-br from-gray-400 to-gray-600" },
    { id: "grayscale", name: "N&B", preview: "bg-gradient-to-br from-gray-300 to-gray-700" },
    { id: "sepia", name: "Sépia", preview: "bg-gradient-to-br from-amber-300 to-amber-700" },
    { id: "vintage", name: "Vintage", preview: "bg-gradient-to-br from-orange-300 to-red-600" },
    { id: "vivid", name: "Vivid", preview: "bg-gradient-to-br from-pink-400 to-purple-600" },
    { id: "warm", name: "Chaud", preview: "bg-gradient-to-br from-yellow-300 to-orange-600" },
    { id: "cool", name: "Froid", preview: "bg-gradient-to-br from-blue-300 to-cyan-600" },
  ];

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setUploadedImage(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleToolSelect = (tool: Tool) => {
    setSelectedTool(tool);
  };

  const handleFilterSelect = (filter: Filter) => {
    setSelectedFilter(filter);
  };

  const handleAdjustmentChange = (key: keyof typeof adjustments, value: number) => {
    setAdjustments({ ...adjustments, [key]: value });
  };

  const handleAIEnhance = async () => {
    setIsProcessing(true);
    // TODO: Intégrer Gemini API pour amélioration
    setTimeout(() => {
      setIsProcessing(false);
    }, 2000);
  };

  const handleBgRemove = async () => {
    setIsProcessing(true);
    // TODO: Intégrer API de suppression d'arrière-plan
    setTimeout(() => {
      setIsProcessing(false);
    }, 2000);
  };

  const handleDownload = () => {
    // TODO: Implémenter le téléchargement de l'image éditée
    alert("Téléchargement à venir!");
  };

  const getFilterStyle = () => {
    const filters: Record<Filter, string> = {
      none: "",
      grayscale: "grayscale(100%)",
      sepia: "sepia(100%)",
      vintage: "sepia(50%) contrast(110%) brightness(95%)",
      vivid: "saturate(150%) contrast(110%)",
      warm: "sepia(30%) saturate(120%) hue-rotate(-10deg)",
      cool: "saturate(110%) hue-rotate(10deg) brightness(105%)",
    };
    return filters[selectedFilter];
  };

  const getAdjustmentStyle = () => {
    return {
      filter: `${getFilterStyle()} brightness(${adjustments.brightness}%) contrast(${adjustments.contrast}%) saturate(${adjustments.saturation}%) blur(${adjustments.blur}px)`,
    };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
      {/* Navigation */}
      <nav className="border-b border-purple-100 bg-white/80 backdrop-blur-sm dark:border-gray-800 dark:bg-gray-900/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-purple-600 to-pink-600">
                <span className="text-xl font-bold text-white">F</span>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                FlairAI
              </span>
            </Link>
            <Link
              href="/"
              className="flex items-center gap-2 text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Retour
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="mb-2 text-4xl font-bold text-gray-900 dark:text-white">
            Éditeur Photo IA
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Retouchez vos photos avec des outils professionnels et l'IA
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[300px_1fr_300px]">
          {/* Left Sidebar - Tools */}
          <div className="space-y-4">
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-800">
              <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
                Outils
              </h2>
              <div className="space-y-2">
                {tools.map((tool) => (
                  <button
                    key={tool.id}
                    onClick={() => handleToolSelect(tool.id as Tool)}
                    className={`flex w-full items-center gap-3 rounded-lg p-3 text-left transition-all ${
                      selectedTool === tool.id
                        ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg"
                        : "bg-gray-50 text-gray-700 hover:bg-gray-100 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-700"
                    }`}
                  >
                    <span className="text-2xl">{tool.icon}</span>
                    <div className="flex-1">
                      <div className="font-medium">{tool.name}</div>
                      <div className={`text-xs ${
                        selectedTool === tool.id ? "text-purple-100" : "text-gray-500 dark:text-gray-400"
                      }`}>
                        {tool.description}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Upload Section */}
            {!uploadedImage && (
              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-800">
                <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
                  Upload Image
                </h2>
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="cursor-pointer rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 p-8 text-center transition-colors hover:border-purple-400 dark:border-gray-700 dark:bg-gray-900"
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                    Cliquez pour upload
                  </p>
                  <p className="mt-1 text-xs text-gray-500">PNG, JPG, WEBP • Max 10MB</p>
                </div>
              </div>
            )}
          </div>

          {/* Center - Image Canvas */}
          <div className="flex items-center justify-center rounded-2xl border border-gray-200 bg-white p-8 shadow-lg dark:border-gray-800 dark:bg-gray-800">
            {uploadedImage ? (
              <div className="relative max-h-[600px] max-w-full">
                <img
                  src={uploadedImage}
                  alt="Uploaded"
                  style={getAdjustmentStyle()}
                  className="max-h-[600px] max-w-full rounded-lg shadow-2xl transition-all duration-300"
                />
                {isProcessing && (
                  <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-black/50 backdrop-blur-sm">
                    <div className="text-center">
                      <svg className="mx-auto h-12 w-12 animate-spin text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <p className="mt-4 text-white">Traitement en cours...</p>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center">
                <svg className="mx-auto h-32 w-32 text-gray-300 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">
                  Uploadez une image pour commencer
                </p>
              </div>
            )}
          </div>

          {/* Right Sidebar - Options */}
          <div className="space-y-4">
            {/* Filters */}
            {selectedTool === "filter" && (
              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-800">
                <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
                  Filtres
                </h2>
                <div className="grid grid-cols-2 gap-3">
                  {filters.map((filter) => (
                    <button
                      key={filter.id}
                      onClick={() => handleFilterSelect(filter.id as Filter)}
                      className={`rounded-lg border-2 p-3 transition-all ${
                        selectedFilter === filter.id
                          ? "border-purple-600 dark:border-purple-500"
                          : "border-gray-200 hover:border-purple-300 dark:border-gray-700 dark:hover:border-purple-700"
                      }`}
                    >
                      <div className={`mb-2 h-16 rounded ${filter.preview}`}></div>
                      <div className={`text-xs font-medium ${
                        selectedFilter === filter.id
                          ? "text-purple-700 dark:text-purple-300"
                          : "text-gray-700 dark:text-gray-300"
                      }`}>
                        {filter.name}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Adjustments */}
            {selectedTool === "adjust" && (
              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-800">
                <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
                  Ajustements
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="mb-2 flex justify-between text-sm text-gray-700 dark:text-gray-300">
                      <span>Luminosité</span>
                      <span>{adjustments.brightness}%</span>
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="200"
                      value={adjustments.brightness}
                      onChange={(e) => handleAdjustmentChange("brightness", Number(e.target.value))}
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label className="mb-2 flex justify-between text-sm text-gray-700 dark:text-gray-300">
                      <span>Contraste</span>
                      <span>{adjustments.contrast}%</span>
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="200"
                      value={adjustments.contrast}
                      onChange={(e) => handleAdjustmentChange("contrast", Number(e.target.value))}
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label className="mb-2 flex justify-between text-sm text-gray-700 dark:text-gray-300">
                      <span>Saturation</span>
                      <span>{adjustments.saturation}%</span>
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="200"
                      value={adjustments.saturation}
                      onChange={(e) => handleAdjustmentChange("saturation", Number(e.target.value))}
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label className="mb-2 flex justify-between text-sm text-gray-700 dark:text-gray-300">
                      <span>Flou</span>
                      <span>{adjustments.blur}px</span>
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="20"
                      value={adjustments.blur}
                      onChange={(e) => handleAdjustmentChange("blur", Number(e.target.value))}
                      className="w-full"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* AI Prompt Tool */}
            {selectedTool === "ai-prompt" && (
              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-800">
                <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
                  IA Prompt Personnalisé
                </h2>
                <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">
                  Décrivez précisément ce que vous voulez que l'IA fasse avec votre image
                </p>
                <textarea
                  placeholder="Ex: Rendre l'image plus lumineuse et ajouter un effet de coucher de soleil, ou changer la couleur du ciel en bleu profond..."
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  rows={6}
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder-gray-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-white dark:placeholder-gray-500"
                />
                <button
                  onClick={async () => {
                    if (!uploadedImage || !aiPrompt.trim()) {
                      alert("Veuillez uploader une image et décrire votre modification");
                      return;
                    }
                    setIsProcessing(true);
                    try {
                      const response = await fetch("/api/enhance-photo", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                          image: uploadedImage,
                          action: "custom",
                          prompt: aiPrompt,
                        }),
                      });
                      const data = await response.json();
                      if (response.ok) {
                        setUploadedImage(data.processedImage);
                      } else {
                        alert(`Erreur: ${data.error}`);
                      }
                    } catch (error: any) {
                      alert(`Erreur: ${error.message}`);
                    } finally {
                      setIsProcessing(false);
                    }
                  }}
                  disabled={!uploadedImage || !aiPrompt.trim()}
                  className="mt-4 w-full rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-3 font-semibold text-white shadow-lg transition-transform hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
                >
                  Appliquer la Modification IA
                </button>
                <div className="mt-4 space-y-2">
                  <p className="text-xs font-semibold text-gray-700 dark:text-gray-300">Exemples de prompts:</p>
                  <div className="space-y-1">
                    <button
                      onClick={() => setAiPrompt("Rendre l'image plus lumineuse et améliorer les couleurs")}
                      className="w-full rounded bg-gray-100 px-3 py-2 text-left text-xs text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
                    >
                      💡 Améliorer luminosité et couleurs
                    </button>
                    <button
                      onClick={() => setAiPrompt("Ajouter un effet de coucher de soleil avec des tons orange et dorés")}
                      className="w-full rounded bg-gray-100 px-3 py-2 text-left text-xs text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
                    >
                      🌅 Effet coucher de soleil
                    </button>
                    <button
                      onClick={() => setAiPrompt("Transformer en style peinture artistique")}
                      className="w-full rounded bg-gray-100 px-3 py-2 text-left text-xs text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
                    >
                      🎨 Style peinture artistique
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* AI Tools */}
            {selectedTool === "ai-enhance" && (
              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-800">
                <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
                  Amélioration IA
                </h2>
                <button
                  onClick={handleAIEnhance}
                  disabled={!uploadedImage}
                  className="w-full rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-3 font-semibold text-white shadow-lg transition-transform hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
                >
                  Améliorer Automatiquement
                </button>
                <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
                  L'IA analysera votre image et l'améliorera automatiquement
                </p>
              </div>
            )}

            {selectedTool === "bg-remove" && (
              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-800">
                <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
                  Retirer le Fond
                </h2>
                <button
                  onClick={handleBgRemove}
                  disabled={!uploadedImage}
                  className="w-full rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-3 font-semibold text-white shadow-lg transition-transform hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
                >
                  Supprimer l'Arrière-plan
                </button>
                <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
                  Supprime automatiquement l'arrière-plan de votre image
                </p>
              </div>
            )}

            {/* Download Section */}
            {uploadedImage && (
              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-800">
                <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
                  Export
                </h2>
                <button
                  onClick={handleDownload}
                  className="w-full rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-3 font-semibold text-white shadow-lg transition-transform hover:scale-105"
                >
                  Télécharger l'Image
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
