import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { defaultHeroFeature } from '@/config/heroFeatures';
import { pendulumFontOptions } from '@/config/theme';
import { useHeroFeature } from '@/hooks/useHeroFeature';
import { pickWipeQuestionInk, shiftLightness } from '@/lib/color';
import { HeroContent } from './HeroContent';
import { HeroFallback } from './HeroFallback';
import { PendulumCustomiseDrawer } from './PendulumCustomiseDrawer';

const LazyPendulumScene = lazy(() => import('./PendulumScene'));

function supportsWebGL(): boolean {
  try {
    const c = document.createElement('canvas');
    return Boolean(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

export function PendulumHero() {
  const custom = useHeroFeature((s) => s.custom);
  const feature = defaultHeroFeature;

  const bg = custom.bgOverride ?? feature.background;
  const bg2 = custom.bg2Override ?? feature.background2;
  const tileColor = custom.tileOverride ?? feature.tileColor;
  const paperColor = custom.paperOverride ?? feature.paperColor;
  const inkColor = custom.inkOverride ?? feature.inkColor;
  const cordColor = useMemo(() => shiftLightness(tileColor, -0.2), [tileColor]);
  const qInkColor = useMemo(
    () => (custom.wipe ? pickWipeQuestionInk(bg, paperColor, bg2) : inkColor),
    [custom.wipe, bg, paperColor, bg2, inkColor]
  );

  const fontMeta = useMemo(() => {
    const id = custom.fontOverride ?? feature.fontId;
    return pendulumFontOptions.find((f) => f.id === id) ?? pendulumFontOptions[0];
  }, [custom.fontOverride, feature.fontId]);

  const activeCode = (custom.customCode || feature.code).toUpperCase().slice(0, 2);
  const questions = custom.customQuestions?.length ? custom.customQuestions : feature.questions;
  const answerText = custom.customAnswer || feature.answer;

  const [questionIndex, setQuestionIndex] = useState(0);
  const [isAnswerSide, setIsAnswerSide] = useState(true);
  const [webglReady, setWebglReady] = useState<boolean>(() =>
    typeof document === 'undefined' ? false : supportsWebGL()
  );

  const heroRef = useRef<HTMLElement | null>(null);
  const questionLayerRef = useRef<HTMLDivElement | null>(null);
  const answerLayerRef = useRef<HTMLDivElement | null>(null);
  const questionTextRef = useRef<HTMLSpanElement | null>(null);
  const answerTextRef = useRef<HTMLSpanElement | null>(null);
  const wipeLayerRef = useRef<HTMLDivElement | null>(null);
  const shadowRef = useRef<HTMLDivElement | null>(null);
  const grabRef = useRef<HTMLButtonElement | null>(null);
  const cordLineRef = useRef<SVGLineElement | null>(null);
  const cordKnotRef = useRef<SVGCircleElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const activeQuestion = questions[questionIndex % questions.length] ?? feature.questions[0];

  // Auto-fit headline size so BOTH Question and Answer stay compact enough for 100% full-reveal sweep
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const measure = () => {
      const aSpan = answerTextRef.current;
      const qSpan = questionTextRef.current;
      if (!aSpan || !qSpan) return;
      const maxH = el.clientHeight * (window.innerWidth < 700 ? 0.28 : 0.34);
      const maxW = el.clientWidth * (window.innerWidth < 700 ? 0.76 : 0.62);
      let shrink = 1;
      for (let i = 0; i < 8; i++) {
        el.style.setProperty('--pd-shrink', shrink.toFixed(3));
        const aRect = aSpan.getBoundingClientRect();
        const qRect = qSpan.getBoundingClientRect();
        const tallest = Math.max(aRect.height, qRect.height);
        const widest = Math.max(aRect.width, qRect.width);
        if ((tallest <= maxH && widest <= maxW) || shrink <= 0.46) break;
        shrink = Math.max(0.45, shrink * 0.88);
      }
    };
    measure();
    const t = window.setTimeout(measure, 60);
    window.addEventListener('resize', measure);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('resize', measure);
    };
  }, [activeQuestion, answerText, fontMeta.id]);

  const handleQuestionAdvance = useCallback(() => {
    setQuestionIndex((prev) => (prev + 1) % questions.length);
  }, [questions.length]);

  const handleSideChange = useCallback((answerSide: boolean) => {
    setIsAnswerSide(answerSide);
  }, []);

  const handleWebGLFail = useCallback(() => {
    setWebglReady(false);
  }, []);

  const cssVars = {
    '--pd-bg': bg,
    '--pd-bg2': bg2,
    '--pd-ink': inkColor,
    '--pd-paper': paperColor,
    '--pd-tile': tileColor,
    '--pd-cord': cordColor,
    '--pd-qink': qInkColor,
    '--pd-font': fontMeta.cssVar,
    '--pd-track': fontMeta.tracking,
  } as React.CSSProperties;

  return (
    <section
      id="pendulum-hero"
      ref={heroRef}
      className={`pd ${custom.wipe ? 'pd-wipe-on' : ''}`}
      style={cssVars}
      aria-label="Interactive Pendulum Hero"
    >
      <div ref={wipeLayerRef} className="pd-wipe" aria-hidden="true" />
      <div className="pd-glow" aria-hidden="true" />

      <HeroContent
        feature={feature}
        activeQuestion={activeQuestion}
        answerText={answerText}
        isAnswerSide={isAnswerSide}
        questionLayerRef={questionLayerRef}
        answerLayerRef={answerLayerRef}
        questionTextRef={questionTextRef}
        answerTextRef={answerTextRef}
      />

      {webglReady && <div ref={shadowRef} className="pd-shadow" aria-hidden="true" />}

      {webglReady && (
        <svg ref={svgRef} className="pd-cord" aria-hidden="true">
          <line
            ref={cordLineRef}
            stroke={cordColor}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle ref={cordKnotRef} r="3.4" fill={cordColor} />
        </svg>
      )}

      {webglReady ? (
        <Suspense
          fallback={
            <HeroFallback
              feature={feature}
              code={activeCode}
              tileColor={tileColor}
              paperColor={paperColor}
              bg={bg}
            />
          }
        >
          <LazyPendulumScene
            feature={{ ...feature, fontId: fontMeta.id }}
            bg={bg}
            bg2={bg2}
            tileColor={tileColor}
            paperColor={paperColor}
            code={activeCode}
            wipe={custom.wipe}
            speed={custom.speed}
            tileScale={custom.tileScale}
            paused={false}
            questionLayerRef={questionLayerRef}
            answerLayerRef={answerLayerRef}
            questionTextRef={questionTextRef}
            answerTextRef={answerTextRef}
            wipeLayerRef={wipeLayerRef}
            shadowRef={shadowRef}
            grabRef={grabRef}
            cordLineRef={cordLineRef}
            cordKnotRef={cordKnotRef}
            svgRef={svgRef}
            onQuestionAdvance={handleQuestionAdvance}
            onSideChange={handleSideChange}
            onWebGLFail={handleWebGLFail}
          />
        </Suspense>
      ) : (
        <HeroFallback
          feature={feature}
          code={activeCode}
          tileColor={tileColor}
          paperColor={paperColor}
          bg={bg}
        />
      )}

      {webglReady && (
        <button
          ref={grabRef}
          type="button"
          className="pd-grab"
          aria-label={`Drag and throw pendulum tile (${activeCode})`}
          title="Drag & throw the pendulum"
        />
      )}

      <PendulumCustomiseDrawer feature={feature} />
    </section>
  );
}
