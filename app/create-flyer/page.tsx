"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { flyerTemplates, FlyerTemplate } from "../config/flyer-templates";

type StyleType = "modern" | "minimal" | "vibrant" | "professional" | "creative" | "elegant";
type AspectRatio = "1:1" | "3:4" | "4:3" | "9:16" | "16:9";

export default function CreateFlyer() {
  const [formData, setFormData] = useState({
    title: "",
    keywords: "",
    eventDetails: "",
  });

  const [selectedStyle, setSelectedStyle] = useState<StyleType>("modern");
  const [selectedRatio, setSelectedRatio] = useState<AspectRatio>("9:16");
  const [contentImages, setContentImages] = useState<File[]>([]);
  const [styleImages, setStyleImages] = useState<File[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedFlyer, setGeneratedFlyer] = useState<string | null>(null);
  const [showTemplates, setShowTemplates] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<FlyerTemplate | null>(null);

  const styles = [
    { id: "modern", name: "Modern", icon: "⚡" },
    { id: "minimal", name: "Minimal", icon: "○" },
    { id: "vibrant", name: "Vibrant", icon: "🎨" },
    { id: "professional", name: "Professional", icon: "💼" },
    { id: "creative", name: "Creative", icon: "✨" },
    { id: "elegant", name: "Elegant", icon: "👑" },
  ];

  const aspectRatios = [
    { id: "1:1", name: "Carré", icon: "⬜" },
    { id: "3:4", name: "Portrait", icon: "📱" },
    { id: "4:3", name: "Paysage", icon: "🖼️" },
    { id: "9:16", name: "Story", icon: "📲" },
    { id: "16:9", name: "Wide", icon: "🖥️" },
  ];

  const handleContentImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files).slice(0, 5);
      setContentImages(files);
    }
  };

  const handleStyleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files).slice(0, 3);
      setStyleImages(files);
    }
  };

  const applyTemplate = (template: FlyerTemplate) => {
    setSelectedTemplate(template);
    setFormData({
      title: template.prefilledData.title,
      keywords: template.prefilledData.keywords,
      eventDetails: template.prefilledData.eventDetails,
    });
    setSelectedStyle(template.prefilledData.style as StyleType);
    setSelectedRatio(template.prefilledData.aspectRatio as AspectRatio);
    setShowTemplates(false);
  };

  const handleGenerate = async () => {
    setIsGenerating(true);

    try {
      const response = await fetch("/api/generate-flyer", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: formData.title,
          keywords: formData.keywords,
          eventDetails: formData.eventDetails,
          style: selectedStyle,
          aspectRatio: selectedRatio,
          templateId: selectedTemplate?.id, // Send template ID for optimized prompting
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate flyer");
      }

      setGeneratedFlyer(data.imageUrl);
    } catch (error: any) {
      console.error("Error generating flyer:", error);
      alert(`Erreur: ${error.message}\n\nAssurez-vous d'avoir configuré votre clé API Gemini dans .env.local`);
    } finally {
      setIsGenerating(false);
    }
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
            Créez Votre Flyer
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Décrivez votre flyer et laissez l'IA faire le reste
          </p>
        </div>

        {/* Template Selection */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
              {showTemplates ? "Choisir un Template" : "Démarrage Rapide"}
            </h2>
            <button
              onClick={() => setShowTemplates(!showTemplates)}
              className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-2 text-sm font-semibold text-white shadow-md transition-transform hover:scale-105"
            >
              {showTemplates ? (
                <>
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  Fermer
                </>
              ) : (
                <>
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1H5a1 1 0 01-1-1v-3zM14 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1h-4a1 1 0 01-1-1v-3z" />
                  </svg>
                  Templates Pré-remplis
                </>
              )}
            </button>
          </div>

          {showTemplates ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {flyerTemplates.map((template) => (
                <button
                  key={template.id}
                  onClick={() => applyTemplate(template)}
                  className={`group rounded-xl border-2 bg-white p-4 text-left transition-all hover:scale-105 hover:shadow-xl dark:bg-gray-800 ${
                    selectedTemplate?.id === template.id
                      ? "border-purple-600 shadow-lg dark:border-purple-500"
                      : "border-gray-200 hover:border-purple-400 dark:border-gray-700 dark:hover:border-purple-600"
                  }`}
                >
                  <div className="mb-3 text-4xl">{template.icon}</div>
                  <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
                    {template.name}
                  </h3>
                  <p className="mb-3 text-xs text-gray-600 dark:text-gray-400">
                    {template.description}
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-purple-100 px-2 py-1 text-xs font-medium text-purple-700 dark:bg-purple-900/30 dark:text-purple-300">
                      {template.category}
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-500">
                      {template.prefilledData.aspectRatio}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          ) : selectedTemplate ? (
            <div className="rounded-xl border border-purple-200 bg-purple-50 p-4 dark:border-purple-800 dark:bg-purple-900/20">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{selectedTemplate.icon}</span>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    {selectedTemplate.name}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Template appliqué - Modifiez les champs ci-dessous pour personnaliser
                  </p>
                </div>
                <button
                  onClick={() => {
                    setSelectedTemplate(null);
                    setFormData({ title: "", keywords: "", eventDetails: "" });
                  }}
                  className="rounded-lg p-2 text-gray-600 transition-colors hover:bg-white hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white"
                >
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-8 text-center dark:border-gray-700 dark:bg-gray-900">
              <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1H5a1 1 0 01-1-1v-3zM14 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1h-4a1 1 0 01-1-1v-3z" />
              </svg>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                Aucun template sélectionné
              </p>
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-500">
                Cliquez sur "Templates Pré-remplis" pour choisir un modèle ou remplissez manuellement
              </p>
            </div>
          )}
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Form Section */}
          <div className="space-y-6">
            {/* Flyer Title */}
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-800">
              <label className="mb-2 block text-sm font-semibold text-gray-900 dark:text-white">
                Titre du Flyer
              </label>
              <input
                type="text"
                placeholder="e.g., Summer Sale Event, Music Festival, Grand Opening"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder-gray-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-white dark:placeholder-gray-500"
              />
            </div>

            {/* Topics & Keywords */}
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-800">
              <label className="mb-2 block text-sm font-semibold text-gray-900 dark:text-white">
                Topics & Keywords
              </label>
              <input
                type="text"
                placeholder="Add topics like 'sale', 'music', 'food'..."
                value={formData.keywords}
                onChange={(e) => setFormData({ ...formData, keywords: e.target.value })}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder-gray-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-white dark:placeholder-gray-500"
              />
              <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                Ajoutez des mots-clés séparés par des virgules
              </p>
            </div>

            {/* Event Details */}
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-800">
              <label className="mb-2 block text-sm font-semibold text-gray-900 dark:text-white">
                Détails de l'Événement
              </label>
              <textarea
                placeholder="e.g., Date: December 25th, 2025 at 8 PM&#10;Location: Central Park&#10;Guest speaker: John Doe&#10;Entry: Free"
                value={formData.eventDetails}
                onChange={(e) => setFormData({ ...formData, eventDetails: e.target.value })}
                rows={6}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder-gray-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-white dark:placeholder-gray-500"
              />
            </div>

            {/* Content Images */}
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-800">
              <label className="mb-2 block text-sm font-semibold text-gray-900 dark:text-white">
                Images de Contenu (Photos pour Flyer)
              </label>
              <p className="mb-3 text-xs text-gray-500 dark:text-gray-400">
                Upload photos that should appear ON the flyer (portraits, products, logos)
              </p>
              <div className="rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 p-8 text-center transition-colors hover:border-purple-400 dark:border-gray-700 dark:bg-gray-900">
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleContentImageUpload}
                  className="hidden"
                  id="content-images"
                />
                <label htmlFor="content-images" className="cursor-pointer">
                  <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                    Cliquez pour upload ou glissez-déposez
                  </p>
                  <p className="mt-1 text-xs text-gray-500">Max 5 fichiers • 5MB chacun</p>
                </label>
              </div>
              {contentImages.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {contentImages.map((file, idx) => (
                    <div key={idx} className="rounded-lg bg-purple-100 px-3 py-1 text-xs text-purple-700 dark:bg-purple-900/30 dark:text-purple-300">
                      {file.name}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Style Reference Images */}
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-800">
              <label className="mb-2 block text-sm font-semibold text-gray-900 dark:text-white">
                Images de Référence de Style
              </label>
              <p className="mb-3 text-xs text-gray-500 dark:text-gray-400">
                Upload images to inspire the visual style and aesthetic (colors, mood, layout)
              </p>
              <div className="rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 p-8 text-center transition-colors hover:border-pink-400 dark:border-gray-700 dark:bg-gray-900">
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleStyleImageUpload}
                  className="hidden"
                  id="style-images"
                />
                <label htmlFor="style-images" className="cursor-pointer">
                  <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                  </svg>
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                    Cliquez pour upload ou glissez-déposez
                  </p>
                  <p className="mt-1 text-xs text-gray-500">Max 3 fichiers • 5MB chacun</p>
                </label>
              </div>
              {styleImages.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {styleImages.map((file, idx) => (
                    <div key={idx} className="rounded-lg bg-pink-100 px-3 py-1 text-xs text-pink-700 dark:bg-pink-900/30 dark:text-pink-300">
                      {file.name}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Select Style */}
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-800">
              <label className="mb-4 block text-sm font-semibold text-gray-900 dark:text-white">
                Sélectionnez le Style
              </label>
              <div className="grid grid-cols-3 gap-3">
                {styles.map((style) => (
                  <button
                    key={style.id}
                    onClick={() => setSelectedStyle(style.id as StyleType)}
                    className={`rounded-lg border-2 p-4 text-center transition-all ${
                      selectedStyle === style.id
                        ? "border-purple-600 bg-purple-50 dark:border-purple-500 dark:bg-purple-900/30"
                        : "border-gray-200 bg-white hover:border-purple-300 dark:border-gray-700 dark:bg-gray-900 dark:hover:border-purple-700"
                    }`}
                  >
                    <div className="mb-2 text-2xl">{style.icon}</div>
                    <div className={`text-sm font-medium ${
                      selectedStyle === style.id
                        ? "text-purple-700 dark:text-purple-300"
                        : "text-gray-700 dark:text-gray-300"
                    }`}>
                      {style.name}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Aspect Ratio */}
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-800">
              <label className="mb-4 block text-sm font-semibold text-gray-900 dark:text-white">
                Ratio d'Aspect
              </label>
              <div className="grid grid-cols-5 gap-3">
                {aspectRatios.map((ratio) => (
                  <button
                    key={ratio.id}
                    onClick={() => setSelectedRatio(ratio.id as AspectRatio)}
                    className={`rounded-lg border-2 p-3 text-center transition-all ${
                      selectedRatio === ratio.id
                        ? "border-purple-600 bg-purple-50 dark:border-purple-500 dark:bg-purple-900/30"
                        : "border-gray-200 bg-white hover:border-purple-300 dark:border-gray-700 dark:bg-gray-900 dark:hover:border-purple-700"
                    }`}
                  >
                    <div className="mb-1 text-xl">{ratio.icon}</div>
                    <div className={`text-xs font-medium ${
                      selectedRatio === ratio.id
                        ? "text-purple-700 dark:text-purple-300"
                        : "text-gray-700 dark:text-gray-300"
                    }`}>
                      {ratio.id}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Generate Button */}
            <button
              onClick={handleGenerate}
              disabled={isGenerating || !formData.title}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-8 py-4 text-lg font-semibold text-white shadow-lg transition-transform hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
            >
              {isGenerating ? (
                <>
                  <svg className="h-5 w-5 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Génération en cours...
                </>
              ) : (
                <>
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  Générer le Flyer avec AI
                </>
              )}
            </button>
          </div>

          {/* Preview Section */}
          <div className="lg:sticky lg:top-8 lg:h-fit">
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-lg dark:border-gray-800 dark:bg-gray-800">
              <h2 className="mb-4 text-xl font-semibold text-gray-900 dark:text-white">
                Prévisualisation
              </h2>
              <div className="flex items-center justify-center rounded-lg bg-gradient-to-br from-purple-100 to-pink-100 p-12 dark:from-purple-900/30 dark:to-pink-900/30">
                {generatedFlyer ? (
                  <div className="text-center">
                    <img
                      src={generatedFlyer}
                      alt="Generated Flyer"
                      className="mb-4 max-h-96 rounded-lg shadow-2xl"
                    />
                    <button
                      onClick={() => {
                        const link = document.createElement('a');
                        link.href = generatedFlyer;
                        link.download = 'flyer.png';
                        link.click();
                      }}
                      className="rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-2 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105"
                    >
                      Télécharger
                    </button>
                  </div>
                ) : (
                  <div className="text-center">
                    <svg className="mx-auto h-24 w-24 text-gray-400 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <p className="mt-4 text-gray-500 dark:text-gray-400">
                      Remplissez le formulaire et cliquez sur générer<br />pour voir votre flyer
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
