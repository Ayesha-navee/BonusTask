"use client";

import { useCallback, useEffect, useState } from "react";
import { IconRail } from "@/components/layout/IconRail";
import { TopBar } from "@/components/layout/TopBar";
import { SettingsPanel } from "@/components/layout/SettingsPanel";
import { PromptBar } from "@/components/layout/PromptBar";
import { ResultViewer } from "@/components/canvas/ResultViewer";
import { LoadingShimmer } from "@/components/canvas/LoadingShimmer";
import { develop, fetchLine, assistPrompt } from "@/lib/api";
import { Sparkles, Brush, Maximize2, Film, Library, AlertCircle, RefreshCw } from "lucide-react";

const MODEL_OPTIONS = [
  { value: "auto", label: "Auto — best process" },
  { value: "safelight-v1", label: "Safelight v1" },
  { value: "amber-process", label: "Amber Process" },
  { value: "darkroom-xl", label: "Darkroom XL" },
];

const STYLE_PRESETS = [
  "Warm Tungsten",
  "High Contrast B&W",
  "Soft Portrait",
  "Documentary Grain",
  "Cinematic Film",
  "Cyberpunk Glow",
  "Minimalist Sage",
];

export default function LumoraWorkspace() {
  // Navigation & layout states
  const [activeTool, setActiveTool] = useState("image"); // image, edit, enhance, video, library
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Configuration States
  const [prompt, setPrompt] = useState("");
  const [negativePrompt, setNegativePrompt] = useState("");
  const [model, setModel] = useState("auto");
  const [aspectRatio, setAspectRatio] = useState("1:1");
  const [stylePreset, setStylePreset] = useState(STYLE_PRESETS[0]);
  const [imageCount, setImageCount] = useState(1);
  const [seed, setSeed] = useState("");
  const [guidance, setGuidance] = useState(7.5);
  const [steps, setSteps] = useState(30);
  
  // Reference Image Base64 String
  const [referenceImage, setReferenceImage] = useState(null);

  // Output States
  const [exposures, setExposures] = useState([]);
  const [activeImage, setActiveImage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [magicLoading, setMagicLoading] = useState(false);
  const [credits, setCredits] = useState(80);
  const [error, setError] = useState("");

  // History & Local storage cache
  const [history, setHistory] = useState([]);

  // Mock brush drawing state for EDIT tool
  const [maskCanvasClearTrigger, setMaskCanvasClearTrigger] = useState(0);

  // Initial fetch of historical items from api/line
  useEffect(() => {
    const cached = localStorage.getItem("lumora-history");
    if (cached) {
      try {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setHistory(parsed);
          return;
        }
      } catch (e) {
        // Fallback to API if JSON parse fails
      }
    }

    fetchLine()
      .then((res) => {
        if (res.success && res.data) {
          setHistory(res.data);
          localStorage.setItem("lumora-history", JSON.stringify(res.data));
        }
      })
      .catch(() => {});
  }, []);

  // Update credits and cache whenever history changes
  const saveToHistory = (newItems) => {
    setHistory((prev) => {
      // Avoid duplicate IDs
      const filteredPrev = prev.filter((item) => !newItems.some((n) => n.id === item.id));
      const next = [...newItems, ...filteredPrev].slice(0, 50); // limit to 50 items
      localStorage.setItem("lumora-history", JSON.stringify(next));
      return next;
    });
  };

  // Generate / Develop function
  const runDevelop = useCallback(
    async (overrides = {}) => {
      const activePrompt = overrides.prompt ?? prompt;
      if (!activePrompt.trim() || isLoading) return;

      if (credits <= 0) {
        setError("Out of credits! Please reset your credits in the top panel to continue generating.");
        return;
      }

      setError("");
      setIsLoading(true);
      setExposures([]);

      const targetType = overrides.type ?? (activeTool === "video" ? "video" : "image");
      const targetCount = overrides.count ?? imageCount;

      try {
        const result = await develop({
          prompt: activePrompt.trim(),
          negativePrompt: overrides.negativePrompt ?? negativePrompt,
          type: targetType,
          count: targetCount,
          aspectRatio: overrides.aspectRatio ?? aspectRatio,
          model: overrides.model ?? model,
          interpretation: "balanced",
          stylePreset: overrides.stylePreset ?? stylePreset,
          referenceCount: referenceImage ? 1 : 0,
          variationOf: overrides.variationOf ?? null,
          seed: overrides.seed ?? seed,
          guidance: overrides.guidance ?? guidance,
          steps: overrides.steps ?? steps,
        });

        if (result.success && result.data && result.data.length > 0) {
          setExposures(result.data);
          setActiveImage(result.data[0]);
          saveToHistory(result.data);
          setCredits((c) => Math.max(0, c - targetCount));
          
          // If we were in another tool like Library/Edit, switch back to view
          if (activeTool === "library" || activeTool === "edit" || activeTool === "enhance") {
            setActiveTool(targetType === "video" ? "video" : "image");
          }
        }
      } catch (err) {
        setError(err.message || "Generation failed. Please refine your inputs and try again.");
      } finally {
        setIsLoading(false);
      }
    },
    [
      prompt,
      negativePrompt,
      activeTool,
      imageCount,
      aspectRatio,
      model,
      stylePreset,
      referenceImage,
      seed,
      guidance,
      steps,
      credits,
      isLoading,
    ]
  );

  const handleGenerate = () => runDevelop();

  // Cycle aspect ratio quick button
  const handleCycleAspectRatio = () => {
    const ratios = ["1:1", "16:9", "9:16", "4:3"];
    const nextIdx = (ratios.indexOf(aspectRatio) + 1) % ratios.length;
    setAspectRatio(ratios[nextIdx]);
  };

  // Magic prompt enhancer
  const handleMagicPrompt = async () => {
    if (!prompt.trim() || magicLoading) return;
    setMagicLoading(true);
    setError("");
    try {
      const result = await assistPrompt(prompt);
      if (result.success && result.data?.prompt) {
        setPrompt(result.data.prompt);
      }
    } catch (err) {
      setError(err.message || "Failed to refine prompt.");
    } finally {
      setMagicLoading(false);
    }
  };

  // Variations trigger
  const handleVariation = (img) => {
    runDevelop({
      prompt: `Variation of: ${img.prompt}`,
      aspectRatio: img.aspectRatio,
      model: img.model,
      stylePreset: img.stylePreset || stylePreset,
      variationOf: img.id,
      count: 1,
      type: "image",
    });
  };

  // Upscale/Enhance transition
  const handleUpscale = (img) => {
    setActiveImage(img);
    setActiveTool("enhance");
  };

  // Delete creation
  const handleDelete = (img) => {
    setHistory((prev) => {
      const next = prev.filter((item) => item.id !== img.id);
      localStorage.setItem("lumora-history", JSON.stringify(next));
      return next;
    });
    if (activeImage?.id === img.id) {
      setActiveImage(null);
      setExposures([]);
    }
  };

  // Download action
  const handleDownload = (img) => {
    // Simulated anchor download
    const link = document.createElement("a");
    link.href = img.url;
    link.download = `lumora-generation-${img.id}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSelectFromLibrary = (img) => {
    setActiveImage(img);
    setExposures([img]);
    setActiveTool(img.type === "video" ? "video" : "image");
  };

  // Reset Credits utility
  const handleResetCredits = () => {
    setCredits(100);
    setError("");
  };

  return (
    <div className="flex h-screen w-screen bg-base overflow-hidden relative">
      {/* Left Icon Rail Nav */}
      <IconRail
        activeTool={activeTool}
        setActiveTool={(tool) => {
          setActiveTool(tool);
          if (tool === "settings") {
            setIsSettingsOpen(true);
          }
        }}
        onToggleSettings={() => setIsSettingsOpen(!isSettingsOpen)}
      />

      {/* Main Column */}
      <div className="flex-1 flex flex-col h-full overflow-hidden lg:pl-[72px] pb-16 md:pb-0">
        {/* Top Header Bar */}
        <TopBar
          model={model}
          setModel={setModel}
          models={MODEL_OPTIONS}
          credits={credits}
          onToggleSettings={() => setIsSettingsOpen(!isSettingsOpen)}
        />

        {/* Mobile Horizontal Tool Bar (hidden on Desktop/Tablet >=768px) */}
        <div className="md:hidden flex gap-2.5 overflow-x-auto px-6 py-2 border-b border-subtle bg-sidebar scrollbar-none whitespace-nowrap">
          {[
            { id: "image", label: "Generate", icon: Sparkles },
            { id: "edit", label: "Edit & Brush", icon: Brush },
            { id: "enhance", label: "Enhance", icon: Maximize2 },
            { id: "video", label: "Video", icon: Film },
            { id: "library", label: "Library", icon: Library },
          ].map((tool) => {
            const Icon = tool.icon;
            const isActive = activeTool === tool.id;
            return (
              <button
                key={tool.id}
                onClick={() => setActiveTool(tool.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold cursor-pointer active:scale-95 transition-all ${
                  isActive
                    ? "border-accent bg-accent/15 text-primary"
                    : "border-subtle bg-surface text-secondary"
                }`}
              >
                <Icon className="w-3.5 h-3.5 text-accent" />
                <span>{tool.label}</span>
              </button>
            );
          })}
        </div>

        {/* Center Panel (Viewer & Canvas) */}
        <main className="flex-1 flex flex-col items-center justify-between p-6 overflow-y-auto bg-base/40 relative">
          
          {/* Error Banner */}
          {error && (
            <div className="w-full max-w-xl mx-auto mb-4 bg-accent/10 border border-accent/20 rounded-xl p-3 flex items-start gap-2.5 text-xs text-primary animate-in fade-in duration-200">
              <AlertCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <span className="font-semibold">Generation warning:</span> {error}
              </div>
              {credits <= 0 && (
                <button
                  onClick={handleResetCredits}
                  className="px-2.5 py-1 bg-accent text-accent-contrast rounded-lg hover:bg-accent-hover font-semibold active:scale-95 cursor-pointer ml-auto"
                >
                  Refill Credits
                </button>
              )}
            </div>
          )}

          {/* Core Viewer Area */}
          <div className="flex-1 w-full flex items-center justify-center py-4">
            {isLoading ? (
              <LoadingShimmer aspectRatio={aspectRatio} />
            ) : (
              <>
                {/* 1. IMAGE & VIDEO MODES */}
                {(activeTool === "image" || activeTool === "video") && (
                  <ResultViewer
                    images={exposures}
                    activeImage={activeImage}
                    setActiveImage={setActiveImage}
                    onDownload={handleDownload}
                    onUpscale={handleUpscale}
                    onVariation={handleVariation}
                    onDelete={handleDelete}
                    aspectRatio={aspectRatio}
                  />
                )}

                {/* 2. BRUSH EDIT MODE */}
                {activeTool === "edit" && (
                  <div className="flex flex-col items-center gap-4 text-center max-w-xl">
                    {activeImage ? (
                      <div className="flex flex-col items-center gap-4">
                        <div className="flex flex-col items-center">
                          <h3 className="text-sm font-semibold text-primary">Inpaint Canvas</h3>
                          <p className="text-[10px] text-secondary">Brush over regions to add or alter elements</p>
                        </div>
                        
                        <div className="relative border border-default rounded-2xl overflow-hidden shadow-md max-w-md bg-canvas-bg">
                          <img
                            src={activeImage.url}
                            alt="Edit target"
                            className="max-h-[45vh] object-contain pointer-events-none select-none"
                          />
                          <CanvasDrawOverlay key={maskCanvasClearTrigger} />
                        </div>
                        
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => setMaskCanvasClearTrigger(prev => prev + 1)}
                            className="px-4 py-1.5 rounded-full border border-subtle bg-surface hover:bg-elevated text-secondary hover:text-primary transition-all text-xs font-semibold cursor-pointer active:scale-95"
                          >
                            Clear Mask
                          </button>
                          <button
                            type="button"
                            onClick={() => runDevelop({ prompt: `Edit: ${prompt}`, variationOf: activeImage.id })}
                            disabled={!prompt.trim()}
                            className="px-4 py-1.5 rounded-full bg-accent text-accent-contrast hover:bg-accent-hover transition-all text-xs font-semibold cursor-pointer active:scale-95 disabled:opacity-40 disabled:pointer-events-none"
                          >
                            Modify Masked Area
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="p-8 border border-dashed border-default rounded-2xl bg-surface/30">
                        <Brush className="w-10 h-10 text-muted mx-auto mb-3" />
                        <h4 className="text-sm font-semibold text-primary">No Image Loaded</h4>
                        <p className="text-xs text-secondary mt-1 max-w-xs">
                          Generate an image first, then open Edit mode to draw mask layers.
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* 3. ENHANCE / COMPARISON MODE */}
                {activeTool === "enhance" && (
                  <div className="flex flex-col items-center gap-4 text-center max-w-xl">
                    {activeImage ? (
                      <div className="flex flex-col items-center gap-4">
                        <div className="flex flex-col items-center">
                          <h3 className="text-sm font-semibold text-primary">Enhance & Details</h3>
                          <p className="text-[10px] text-secondary">Compare original & enhanced resolution details</p>
                        </div>
                        
                        <CompareSlider imageSrc={activeImage.url} />

                        <div className="flex items-center gap-3">
                          <div className="text-xs font-semibold text-secondary">
                            Level: <span className="text-accent">2.0x upscale</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => runDevelop({ prompt: `${activeImage.prompt}, hyper-detailed, 8k resolution`, variationOf: activeImage.id })}
                            className="px-4 py-1.5 rounded-full bg-accent text-accent-contrast hover:bg-accent-hover transition-all text-xs font-semibold cursor-pointer active:scale-95"
                          >
                            Re-Enhance Output
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="p-8 border border-dashed border-default rounded-2xl bg-surface/30">
                        <Maximize2 className="w-10 h-10 text-muted mx-auto mb-3" />
                        <h4 className="text-sm font-semibold text-primary">No Image to Enhance</h4>
                        <p className="text-xs text-secondary mt-1 max-w-xs">
                          Generate or select a generated asset first to load the enhancer canvas.
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* 4. LIBRARY GALLERY VIEW */}
                {activeTool === "library" && (
                  <LibraryView
                    history={history}
                    onSelect={handleSelectFromLibrary}
                    onDelete={handleDelete}
                  />
                )}
              </>
            )}
          </div>

          {/* Sticky Bottom Prompt Input Bar (only visible when prompt is relevant) */}
          {activeTool !== "library" && (
            <PromptBar
              value={prompt}
              onChange={setPrompt}
              onGenerate={handleGenerate}
              isLoading={isLoading}
              magicLoading={magicLoading}
              onMagicPrompt={handleMagicPrompt}
              referenceImage={referenceImage}
              onAttachImage={setReferenceImage}
              onClearReference={() => setReferenceImage(null)}
              aspectRatio={aspectRatio}
              onCycleAspectRatio={handleCycleAspectRatio}
              className="mt-auto mb-2"
            />
          )}
        </main>
      </div>

      {/* Right side settings configure drawer/panel */}
      <SettingsPanel
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        aspectRatio={aspectRatio}
        setAspectRatio={setAspectRatio}
        stylePreset={stylePreset}
        setStylePreset={setStylePreset}
        stylePresets={STYLE_PRESETS}
        imageCount={imageCount}
        setImageCount={setImageCount}
        seed={seed}
        setSeed={setSeed}
        guidance={guidance}
        setGuidance={setGuidance}
        steps={steps}
        setSteps={setSteps}
      />
    </div>
  );
}

// Interactive Drawing Canvas helper component for Edit tool
function CanvasDrawOverlay() {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [ctx, setCtx] = useState(null);

  useEffect(() => {
    if (canvasRef.current) {
      const canvas = canvasRef.current;
      const context = canvas.getContext("2d");
      context.lineCap = "round";
      context.lineJoin = "round";
      context.strokeStyle = "rgba(155, 181, 133, 0.65)"; // translucent sage green accent
      context.lineWidth = 14;
      setCtx(context);
    }
  }, []);

  const handleStartDraw = (e) => {
    const canvas = canvasRef.current;
    if (!canvas || !ctx) return;
    setIsDrawing(true);
    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX || e.touches?.[0]?.clientX) - rect.left;
    const y = (e.clientY || e.touches?.[0]?.clientY) - rect.top;
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const handleDraw = (e) => {
    if (!isDrawing || !ctx || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX || e.touches?.[0]?.clientX) - rect.left;
    const y = (e.clientY || e.touches?.[0]?.clientY) - rect.top;
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const handleStopDraw = () => {
    setIsDrawing(false);
  };

  return (
    <canvas
      ref={canvasRef}
      width={500}
      height={500}
      onMouseDown={handleStartDraw}
      onMouseMove={handleDraw}
      onMouseUp={handleStopDraw}
      onMouseLeave={handleStopDraw}
      onTouchStart={handleStartDraw}
      onTouchMove={handleDraw}
      onTouchEnd={handleStopDraw}
      className="absolute inset-0 w-full h-full cursor-crosshair touch-none select-none z-10"
    />
  );
}

// Before/After comparison slider helper component for Enhance tool
function CompareSlider({ imageSrc }) {
  const [position, setPosition] = useState(50);
  const [isSliding, setIsSliding] = useState(false);
  const containerRef = useRef(null);

  const handleMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const pct = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setPosition(pct);
  };

  const handleMouseMove = (e) => {
    if (!isSliding) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e) => {
    if (!isSliding) return;
    handleMove(e.touches[0].clientX);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
      onMouseUp={() => setIsSliding(false)}
      onTouchEnd={() => setIsSliding(false)}
      className="relative w-full max-w-sm aspect-square border border-default rounded-2xl overflow-hidden shadow-sm select-none cursor-ew-resize bg-canvas-bg"
    >
      {/* After image (Enhanced/Filtered) */}
      <img
        src={imageSrc}
        alt="Enhanced"
        className="absolute inset-0 w-full h-full object-cover filter brightness-[1.08] contrast-[1.05] saturate-[1.05]"
      />
      <div className="absolute top-3 right-3 bg-accent text-accent-contrast px-2 py-0.5 rounded text-[10px] font-bold z-10 shadow-sm">
        ENHANCED
      </div>

      {/* Before image (Original/Filtered slightly) */}
      <div
        className="absolute inset-0 w-full h-full overflow-hidden"
        style={{ width: `${position}%` }}
      >
        <img
          src={imageSrc}
          alt="Original"
          className="absolute inset-0 w-full h-full object-cover filter blur-[0.6px] brightness-[0.97]"
          style={{ width: containerRef.current?.getBoundingClientRect().width }}
        />
        <div className="absolute top-3 left-3 bg-base/80 border border-subtle text-primary px-2 py-0.5 rounded text-[10px] font-bold z-10 shadow-sm">
          ORIGINAL
        </div>
      </div>

      {/* Divider sliding line */}
      <div
        className="absolute inset-y-0 w-0.5 bg-white cursor-ew-resize"
        style={{ left: `${position}%` }}
        onMouseDown={(e) => {
          e.preventDefault();
          setIsSliding(true);
        }}
        onTouchStart={() => setIsSliding(true)}
      >
        {/* Sliding circular handle thumb */}
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-accent border-2 border-white flex items-center justify-center shadow-lg">
          <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
        </div>
      </div>
    </div>
  );
}

// LibraryView helper component for Gallery grid
function LibraryView({ history = [], onSelect, onDelete }) {
  if (history.length === 0) {
    return (
      <div className="text-center py-12 max-w-sm mx-auto">
        <p className="text-sm font-semibold text-secondary">No items in your library yet</p>
        <p className="text-xs text-muted mt-1">
          Generate some images or video clips first to start collecting assets in your library.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-3xl mx-auto px-4 animate-in fade-in duration-200">
      <div className="flex items-center justify-between mb-4 border-b border-subtle pb-2">
        <h3 className="text-xs font-semibold text-secondary uppercase tracking-wider">Workspace Library</h3>
        <span className="text-[10px] text-muted">{history.length} Saved Generations</span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pb-12">
        {history.map((item) => (
          <div
            key={item.id}
            className="group relative rounded-xl border border-subtle overflow-hidden bg-surface shadow-sm cursor-pointer hover:border-accent transition-all duration-150 flex flex-col justify-between"
            onClick={() => onSelect && onSelect(item)}
          >
            {/* Gallery Thumbnail */}
            <div className="aspect-square w-full overflow-hidden bg-canvas-bg flex items-center justify-center relative">
              <img
                src={item.thumbnailUrl || item.url}
                alt={item.prompt}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              {item.type === "video" && (
                <div className="absolute top-2 left-2 bg-base/80 backdrop-blur-md border border-subtle text-primary p-1 rounded-lg">
                  <Film className="w-3.5 h-3.5 text-accent" />
                </div>
              )}
            </div>

            {/* Gallery Details */}
            <div className="p-3 bg-elevated/40 border-t border-subtle/50">
              <p className="text-[11px] font-medium text-primary line-clamp-1">
                {item.prompt}
              </p>
              <div className="flex items-center justify-between mt-1.5">
                <span className="text-[8px] text-muted uppercase font-bold">{item.model}</span>
                <span className="text-[8px] text-muted font-semibold">{item.aspectRatio}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
