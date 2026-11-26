"use client";

import { useEffect, useState, type CSSProperties } from "react";
import styles from "./PlaygroundClient.module.css";

const SAMPLE_WORDS = ["KRISH", "DESIGN", "SHADOW", "CRAFT", "MOTION"] as const;
type SampleWord = (typeof SAMPLE_WORDS)[number];

type ThemeKey = "paper" | "ink" | "blue" | "lime";
type PresetKey = "editorial" | "depth" | "experimental" | "minimal" | "motion";

interface PaletteConfig {
  key: ThemeKey;
  label: string;
  background: string;
  color: string;
  colorSoft: string;
  accent: string;
  extrude: string;
  shadowRgb: string;
  gridRgb: string;
}

const PALETTES: Record<ThemeKey, PaletteConfig> = {
  ink: {
    key: "ink",
    label: "Studio Ink",
    background: "#171717",
    color: "#F5F3EE",
    colorSoft: "#B8B4AA",
    accent: "#B8EF72",
    extrude: "#2E3440",
    shadowRgb: "0, 0, 0",
    gridRgb: "255, 255, 255",
  },
  paper: {
    key: "paper",
    label: "Warm Paper",
    background: "#F5F3EE",
    color: "#171717",
    colorSoft: "#545149",
    accent: "#315BFA",
    extrude: "#C7C4BA",
    shadowRgb: "23, 23, 23",
    gridRgb: "23, 23, 23",
  },
  blue: {
    key: "blue",
    label: "Cobalt",
    background: "#315BFA",
    color: "#FFFFFF",
    colorSoft: "#CED8FF",
    accent: "#B8EF72",
    extrude: "#1A37A8",
    shadowRgb: "12, 24, 78",
    gridRgb: "255, 255, 255",
  },
  lime: {
    key: "lime",
    label: "Volt Lime",
    background: "#B8EF72",
    color: "#171717",
    colorSoft: "#384626",
    accent: "#315BFA",
    extrude: "#88BE45",
    shadowRgb: "23, 36, 12",
    gridRgb: "23, 23, 23",
  },
};

interface PresetConfig {
  key: PresetKey;
  label: string;
  tracking: number;
  perspective: number;
  shadowDepth: number;
  tiltX: number;
  note: string;
}

const PRESETS: PresetConfig[] = [
  {
    key: "editorial",
    label: "Editorial",
    tracking: -4,
    perspective: -8,
    shadowDepth: 1.0,
    tiltX: 4,
    note: "Clean proportions with balanced vanishing shadow",
  },
  {
    key: "depth",
    label: "3D Depth",
    tracking: 2,
    perspective: -13,
    shadowDepth: 1.7,
    tiltX: 9,
    note: "Multi-layer extrusion bevel and deep floor cast",
  },
  {
    key: "experimental",
    label: "Experimental",
    tracking: 16,
    perspective: 16,
    shadowDepth: 1.35,
    tiltX: -6,
    note: "Wide air-gap tracking and dramatic angular skew",
  },
  {
    key: "minimal",
    label: "Minimal",
    tracking: -2,
    perspective: 0,
    shadowDepth: 0.25,
    tiltX: 0,
    note: "Zero perspective distortion with restrained depth",
  },
  {
    key: "motion",
    label: "Motion",
    tracking: 5,
    perspective: -9,
    shadowDepth: 1.25,
    tiltX: 5,
    note: "Ambient kinetic drift with subtle shadow breathing",
  },
];

const DEFAULT_STATE = {
  word: "DESIGN" as SampleWord,
  tracking: -4,
  perspective: -8,
  theme: "ink" as ThemeKey,
  preset: "editorial" as PresetKey,
};

export default function PlaygroundClient() {
  const [word, setWord] = useState<SampleWord>(DEFAULT_STATE.word);
  const [tracking, setTracking] = useState<number>(DEFAULT_STATE.tracking);
  const [perspective, setPerspective] = useState<number>(DEFAULT_STATE.perspective);
  const [theme, setTheme] = useState<ThemeKey>(DEFAULT_STATE.theme);
  const [preset, setPreset] = useState<PresetKey>(DEFAULT_STATE.preset);
  const [isCustomAdjusted, setIsCustomAdjusted] = useState(false);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle");

  useEffect(() => {
    if (copyStatus === "idle") return;
    const t = setTimeout(() => setCopyStatus("idle"), 2400);
    return () => clearTimeout(t);
  }, [copyStatus]);

  const activePreset = PRESETS.find((p) => p.key === preset) || PRESETS[0];
  const palette = PALETTES[theme];
  const trackingEm = `${(tracking / 100).toFixed(2)}em`;

  const applyPreset = (p: PresetConfig) => {
    setPreset(p.key);
    setTracking(p.tracking);
    setPerspective(p.perspective);
    setIsCustomAdjusted(false);
  };

  const handleReset = () => {
    setWord(DEFAULT_STATE.word);
    setTracking(DEFAULT_STATE.tracking);
    setPerspective(DEFAULT_STATE.perspective);
    setTheme(DEFAULT_STATE.theme);
    setPreset(DEFAULT_STATE.preset);
    setIsCustomAdjusted(false);
  };

  const handleRandomize = () => {
    const pick = <T,>(arr: readonly T[], exclude?: T): T => {
      const pool = exclude !== undefined ? arr.filter((x) => x !== exclude) : arr;
      return pool[Math.floor(Math.random() * pool.length)];
    };

    const nextWord = pick(SAMPLE_WORDS, word);
    const nextTheme = pick(["ink", "paper", "blue", "lime"] as const, theme);
    const nextPreset = pick(PRESETS, activePreset);
    const trackingChoices = [-7, -3, 1, 6, 11, 16];
    const skewChoices = [-16, -12, -7, -3, 4, 9, 14, 18];

    setWord(nextWord);
    setTheme(nextTheme);
    setPreset(nextPreset.key);
    setTracking(pick(trackingChoices, tracking));
    setPerspective(pick(skewChoices, perspective));
    setIsCustomAdjusted(true);
  };

  const handleCopyCss = async () => {
    const cssSnippet = [
      `.typography-experiment {`,
      `  --tracking: ${trackingEm};`,
      `  --perspective: ${perspective}deg;`,
      `  --shadow-depth: ${activePreset.shadowDepth};`,
      `  --experiment-color: ${palette.color};`,
      `  --canvas-background: ${palette.background};`,
      ``,
      `  background-color: var(--canvas-background);`,
      `  color: var(--experiment-color);`,
      `  letter-spacing: var(--tracking);`,
      `  transform: perspective(900px) rotateY(calc(var(--perspective) * 0.72)) rotateX(${activePreset.tiltX}deg) skewX(var(--perspective));`,
      `}`,
    ].join("\n");

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(cssSnippet);
      } else {
        throw new Error("Clipboard API unavailable");
      }
      setCopyStatus("copied");
    } catch {
      try {
        const ta = document.createElement("textarea");
        ta.value = cssSnippet;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        setCopyStatus("copied");
      } catch {
        setCopyStatus("error");
      }
    }
  };

  const stageVars = {
    "--tracking": trackingEm,
    "--perspective": `${perspective}deg`,
    "--perspective-num": perspective,
    "--shadow-depth": activePreset.shadowDepth,
    "--tilt-x": `${activePreset.tiltX}deg`,
    "--experiment-color": palette.color,
    "--experiment-soft": palette.colorSoft,
    "--experiment-accent": palette.accent,
    "--experiment-extrude": palette.extrude,
    "--canvas-background": palette.background,
    "--shadow-rgb": palette.shadowRgb,
    "--grid-rgb": palette.gridRgb,
  } as CSSProperties;

  return (
    <div className={`${styles.labBox} reveal-on-scroll`} style={stageVars}>
      {/* Top Tier: Creative Presets + Functional Studio Actions */}
      <div className={styles.utilityBar}>
        <div className={styles.presetsGroup} role="group" aria-label="Creative Presets">
          <span className={styles.controlLabel}>Preset</span>
          <div className={styles.presetPills}>
            {PRESETS.map((p) => {
              const active = preset === p.key;
              return (
                <button
                  key={p.key}
                  type="button"
                  onClick={() => applyPreset(p)}
                  aria-pressed={active}
                  className={`${styles.presetBtn} ${active ? styles.presetBtnActive : ""}`}
                >
                  {p.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className={styles.actionsGroup} role="group" aria-label="Playground Actions">
          <button type="button" onClick={handleReset} className={styles.actionBtn}>
            Reset
          </button>
          <button type="button" onClick={handleRandomize} className={styles.actionBtn}>
            Randomize
          </button>
          <button
            type="button"
            onClick={handleCopyCss}
            className={`${styles.actionBtn} ${styles.actionBtnPrimary}`}
          >
            {copyStatus === "copied" ? "CSS Copied ✓" : "Copy CSS"}
          </button>
          {copyStatus === "copied" && (
            <span className={styles.copyToast} role="status" aria-live="polite">
              Copied live CSS tokens
            </span>
          )}
        </div>
      </div>

      {/* Main Tier: 4 Interactive Parameters */}
      <div className={styles.controlsBar}>
        <div className={styles.controlGroup}>
          <span className={styles.controlLabel}>Wordmark</span>
          <div className={styles.wordPills} role="group" aria-label="Select wordmark">
            {SAMPLE_WORDS.map((w) => (
              <button
                key={w}
                type="button"
                onClick={() => setWord(w)}
                aria-pressed={word === w}
                className={`${styles.pill} ${word === w ? styles.pillActive : ""}`}
              >
                {w}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.controlGroup}>
          <div className={styles.labelRow}>
            <label htmlFor="pg-tracking" className={styles.controlLabel}>
              Tracking
            </label>
            <span className={styles.valueBadge}>
              {tracking > 0 ? `+${trackingEm}` : trackingEm}
            </span>
          </div>
          <input
            id="pg-tracking"
            type="range"
            min={-10}
            max={24}
            value={tracking}
            onChange={(e) => {
              setTracking(Number(e.target.value));
              setIsCustomAdjusted(true);
            }}
            className={styles.rangeInput}
          />
        </div>

        <div className={styles.controlGroup}>
          <div className={styles.labelRow}>
            <label htmlFor="pg-skew" className={styles.controlLabel}>
              Perspective Skew
            </label>
            <span className={styles.valueBadge}>
              {perspective > 0 ? `+${perspective}deg` : `${perspective}deg`}
            </span>
          </div>
          <input
            id="pg-skew"
            type="range"
            min={-20}
            max={20}
            value={perspective}
            onChange={(e) => {
              setPerspective(Number(e.target.value));
              setIsCustomAdjusted(true);
            }}
            className={styles.rangeInput}
          />
        </div>

        <div className={styles.controlGroup}>
          <div className={styles.labelRow}>
            <span className={styles.controlLabel}>Palette Token</span>
            <span className={styles.valueMuted}>{palette.label}</span>
          </div>
          <div className={styles.swatches} role="group" aria-label="Select color palette">
            {(["paper", "ink", "blue", "lime"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTheme(t)}
                aria-label={`Switch palette to ${PALETTES[t].label}`}
                aria-pressed={theme === t}
                title={PALETTES[t].label}
                className={`${styles.swatch} ${styles[`swatch_${t}`]} ${
                  theme === t ? styles.swatchActive : ""
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Black / Theme-Driven Typography Experiment Canvas */}
      <div
        className={`${styles.stage} ${styles[`stage_${theme}`]}`}
        data-preset={preset}
      >
        <div className={styles.canvasGridOverlay} aria-hidden="true" />
        <div className={styles.canvasSpotlight} aria-hidden="true" />

        {/* Subtle Studio Top HUD */}
        <div className={styles.stageTopHud}>
          <span className={styles.stageMeta}>
            CSS-FIRST TYPOGRAPHY SANDBOX · {word}
          </span>
          <span className={styles.stageTelemetry}>
            {trackingEm} · {perspective}deg · DEPTH {activePreset.shadowDepth.toFixed(2)}×
          </span>
        </div>

        {/* Central 3D Extruded Wordmark + Dynamic Perspective Floor Projection */}
        <div className={styles.typographyStage}>
          <div className={styles.kineticText} key={word}>
            <span className={styles.kineticTop} data-word={word}>
              {word}
            </span>
            <span className={styles.kineticShadow} aria-hidden="true">
              {word}
            </span>
          </div>
        </div>

        {/* Bottom Studio Attribution & Active Preset Status */}
        <div className={styles.stageBottomHud}>
          <p className={styles.stageHint}>
            Inspired by Krish Patel&apos;s Photoshop &apos;DESIGN&apos; slice &amp; &apos;SHADOW&apos; projection studies.
          </p>
          <div className={styles.activeModeBadge}>
            <span className={styles.modeDot} aria-hidden="true" />
            <span>
              Mode: <strong>{activePreset.label}</strong>
              {isCustomAdjusted ? " (Custom)" : ""}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
