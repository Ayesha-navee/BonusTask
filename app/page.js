"use client";

import { useCallback, useEffect, useState } from "react";
import Header from "@/components/Header";
import TheLine from "@/components/TheLine";
import NegativeInput from "@/components/NegativeInput";
import ModeToggle from "@/components/ModeToggle";
import DevelopButton from "@/components/DevelopButton";
import ControlDial from "@/components/ControlDial";
import CollapsibleTray from "@/components/CollapsibleTray";
import ExposuresGrid from "@/components/ExposuresGrid";
import NoteCard from "@/components/NoteCard";
import AspectRatioPicker from "@/components/AspectRatioPicker";
import InterpretationControl from "@/components/InterpretationControl";
import ReferencePrints from "@/components/ReferencePrints";
import InspirationTray from "@/components/InspirationTray";
import { develop, fetchLine, assistPrompt } from "@/lib/api";
import { getRotationFromId } from "@/lib/utils";
import grainStyles from "@/styles/grain.module.css";
import vignetteStyles from "@/styles/vignette.module.css";

const COUNT_OPTIONS = [
  { value: "1", label: "1 exposure" },
  { value: "2", label: "2 exposures" },
  { value: "3", label: "3 exposures" },
  { value: "4", label: "4 exposures" },
];

const MODEL_OPTIONS = [
  { value: "auto", label: "Auto — best process" },
  { value: "safelight-v1", label: "Safelight v1" },
  { value: "amber-process", label: "Amber Process" },
  { value: "darkroom-xl", label: "Darkroom XL" },
];

const STYLE_PRESETS = [
  "Warm tungsten",
  "High contrast B&W",
  "Soft portrait",
  "Documentary grain",
];

/**
 * Main darkroom workspace — prompt, tray controls, exposures, and history.
 */
export default function DarkroomPage() {
  const [prompt, setPrompt] = useState("");
  const [negativePrompt, setNegativePrompt] = useState("");
  const [type, setType] = useState("image");
  const [count, setCount] = useState("1");
  const [aspectRatio, setAspectRatio] = useState("1:1");
  const [model, setModel] = useState("auto");
  const [interpretation, setInterpretation] = useState("balanced");
  const [stylePreset, setStylePreset] = useState(STYLE_PRESETS[0]);
  const [references, setReferences] = useState([]);

  const [exposures, setExposures] = useState([]);
  const [lineItems, setLineItems] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [assistLoading, setAssistLoading] = useState(false);
  const [hasGenerated, setHasGenerated] = useState(false);
  const [error, setError] = useState("");
  const [lastNote, setLastNote] = useState(null);
  const [mobileTrayOpen, setMobileTrayOpen] = useState(true);

  useEffect(() => {
    fetchLine()
      .then((res) => setLineItems(res.data))
      .catch(() => {});
  }, []);

  const runDevelop = useCallback(
    async (overrides = {}) => {
      const activePrompt = overrides.prompt ?? prompt;
      if (!activePrompt.trim() || isLoading) return;

      setError("");
      setIsLoading(true);
      setHasGenerated(false);
      setExposures([]);

      try {
        const result = await develop({
          prompt: activePrompt.trim(),
          negativePrompt: overrides.negativePrompt ?? negativePrompt,
          type: overrides.type ?? type,
          count: overrides.count ?? Number(count),
          aspectRatio: overrides.aspectRatio ?? aspectRatio,
          model: overrides.model ?? model,
          interpretation: overrides.interpretation ?? interpretation,
          stylePreset,
          referenceCount: references.length,
          variationOf: overrides.variationOf ?? null,
        });

        setExposures(result.data);
        setHasGenerated(true);
        setLastNote({
          prompt: activePrompt.trim(),
          negativePrompt: overrides.negativePrompt ?? negativePrompt,
          model: result.data[0]?.model ?? model,
          type: overrides.type ?? type,
          interpretation: overrides.interpretation ?? interpretation,
        });

        const newLineItems = result.data.map((item) => ({
          id: item.id,
          thumbnailUrl: item.thumbnailUrl,
          type: item.type,
          prompt: item.prompt,
          rotation: getRotationFromId(item.id),
        }));
        setLineItems((prev) => [...newLineItems, ...prev].slice(0, 16));
      } catch (err) {
        setError(err.message || "Development failed. Check your negative and try again.");
        setExposures([]);
      } finally {
        setIsLoading(false);
      }
    },
    [
      prompt,
      negativePrompt,
      type,
      count,
      aspectRatio,
      model,
      interpretation,
      stylePreset,
      references.length,
      isLoading,
    ]
  );

  const handleDevelop = useCallback(() => runDevelop(), [runDevelop]);

  const handleAssist = useCallback(async () => {
    if (!prompt.trim() || assistLoading) return;
    setAssistLoading(true);
    setError("");
    try {
      const result = await assistPrompt(prompt);
      setPrompt(result.data.prompt);
    } catch (err) {
      setError(err.message || "Safelight assist unavailable.");
    } finally {
      setAssistLoading(false);
    }
  }, [prompt, assistLoading]);

  const handleVariation = useCallback(
    (exposure) => {
      runDevelop({
        prompt: exposure.prompt,
        aspectRatio: exposure.aspectRatio,
        model: exposure.model,
        interpretation: exposure.interpretation || interpretation,
        variationOf: exposure.id,
        count: 1,
        type: "image",
      });
    },
    [runDevelop, interpretation]
  );

  const handleMotion = useCallback(
    (exposure) => {
      runDevelop({
        prompt: exposure.prompt,
        aspectRatio: exposure.aspectRatio,
        model: exposure.model,
        interpretation: exposure.interpretation || interpretation,
        count: 1,
        type: "video",
      });
    },
    [runDevelop, interpretation]
  );

  const trayControls = (
    <>
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <ModeToggle value={type} onChange={setType} disabled={isLoading} />
      </div>

      <div className="mb-4">
        <AspectRatioPicker
          value={aspectRatio}
          onChange={setAspectRatio}
          disabled={isLoading}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
        <ControlDial
          id="exposure-count"
          label="Exposures"
          value={count}
          options={COUNT_OPTIONS}
          onChange={setCount}
          disabled={isLoading}
        />
        <ControlDial
          id="model-select"
          label="Process"
          value={model}
          options={MODEL_OPTIONS}
          onChange={setModel}
          disabled={isLoading}
        />
      </div>

      <div className="mb-4">
        <InterpretationControl
          value={interpretation}
          onChange={setInterpretation}
          disabled={isLoading}
        />
      </div>

      <CollapsibleTray title="Advanced — style presets">
        <div className="flex flex-wrap gap-2 pt-2">
          {STYLE_PRESETS.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setStylePreset(preset)}
              className={`min-h-11 px-3 py-1.5 rounded-full border font-sans text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-accent ${
                stylePreset === preset
                  ? "border-amber-accent bg-amber-accent/15 text-cream-text"
                  : "border-warm text-muted-warm hover:text-cream-text"
              }`}
            >
              {preset}
            </button>
          ))}
        </div>
      </CollapsibleTray>

      <CollapsibleTray title="Exposure guides — inspiration">
        <InspirationTray
          onSelect={setPrompt}
          disabled={isLoading}
        />
      </CollapsibleTray>

      <div className="mt-5">
        <DevelopButton
          onClick={handleDevelop}
          disabled={!prompt.trim()}
          isLoading={isLoading}
        />
      </div>
    </>
  );

  const negativeBlock = (
    <>
      <NegativeInput
        value={prompt}
        onChange={setPrompt}
        negativePrompt={negativePrompt}
        onNegativeChange={setNegativePrompt}
        onAssist={handleAssist}
        assistLoading={assistLoading}
        disabled={isLoading}
      />
      <ReferencePrints
        references={references}
        onChange={setReferences}
        disabled={isLoading}
      />
    </>
  );

  return (
    <div className="relative min-h-screen flex flex-col overflow-x-hidden">
      <div className={grainStyles.grainOverlay} aria-hidden="true" />
      <div className={vignetteStyles.vignette} aria-hidden="true" />

      <Header isDeveloping={isLoading} />
      <TheLine items={lineItems} />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6 min-w-0">
        <div className="lg:grid lg:grid-cols-[minmax(0,340px)_1fr] lg:gap-8 lg:items-start">
          <aside className="hidden lg:block min-w-0 sticky top-20">
            <section aria-label="The Negative" className="mb-6">
              <h2 className="font-serif text-lg text-cream-text mb-3">The Negative</h2>
              {negativeBlock}
            </section>

            <section aria-label="The Tray">
              <h2 className="font-serif text-lg text-cream-text mb-3">The Tray</h2>
              <div className="rounded-lg border border-warm bg-darkroom-surface/60 p-4 shadow-tray">
                {trayControls}
              </div>
            </section>
          </aside>

          <div className="min-w-0">
            {error && (
              <div
                role="alert"
                className="mb-4 rounded-md border border-safelight/40 bg-safelight/10 px-4 py-3 font-sans text-sm text-cream-text"
              >
                <span className="text-safelight font-medium">Chemical warning — </span>
                {error}
              </div>
            )}

            {lastNote && (
              <NoteCard
                prompt={lastNote.prompt}
                negativePrompt={lastNote.negativePrompt}
                model={lastNote.model}
                type={lastNote.type}
                interpretation={lastNote.interpretation}
              />
            )}

            <ExposuresGrid
              exposures={exposures}
              isLoading={isLoading}
              hasGenerated={hasGenerated}
              placeholderCount={Number(count)}
              onVariation={handleVariation}
              onMotion={handleMotion}
            />
          </div>
        </div>
      </main>

      <div className="lg:hidden fixed inset-x-0 bottom-0 z-40 min-w-0">
        <button
          type="button"
          onClick={() => setMobileTrayOpen((v) => !v)}
          className="w-full min-h-11 flex items-center justify-center gap-2 bg-darkroom-surface border-t border-warm font-sans text-sm text-cream-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-accent"
          aria-expanded={mobileTrayOpen}
          aria-controls="mobile-tray-panel"
        >
          <span className="font-serif">{mobileTrayOpen ? "Hide" : "Load film"}</span>
          <span className="text-amber-accent" aria-hidden="true">
            {mobileTrayOpen ? "▾" : "▴"}
          </span>
        </button>

        {mobileTrayOpen && (
          <div
            id="mobile-tray-panel"
            className="max-h-[70vh] overflow-y-auto border-t border-warm bg-darkroom-bg/95 backdrop-blur-md px-4 py-4"
          >
            <section aria-label="The Negative" className="mb-4">
              <h2 className="font-serif text-base text-cream-text mb-2">The Negative</h2>
              {negativeBlock}
            </section>
            <section aria-label="The Tray">
              <h2 className="font-serif text-base text-cream-text mb-2">The Tray</h2>
              {trayControls}
            </section>
          </div>
        )}
      </div>

      <div className="lg:hidden h-14 shrink-0" aria-hidden="true" />
      {mobileTrayOpen && <div className="lg:hidden h-[40vh] max-h-[50vh] shrink-0" aria-hidden="true" />}
    </div>
  );
}
