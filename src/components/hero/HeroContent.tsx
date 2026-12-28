import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { HeroFeature } from '@/config/heroFeatures';
import { siteConfig } from '@/config/site';

type HeroContentProps = {
  feature: HeroFeature;
  activeQuestion: string;
  answerText: string;
  isAnswerSide: boolean;
  questionLayerRef: React.RefObject<HTMLDivElement | null>;
  answerLayerRef: React.RefObject<HTMLDivElement | null>;
  questionTextRef: React.RefObject<HTMLSpanElement | null>;
  answerTextRef: React.RefObject<HTMLSpanElement | null>;
};

export function HeroContent({
  feature,
  activeQuestion,
  answerText,
  isAnswerSide,
  questionLayerRef,
  answerLayerRef,
  questionTextRef,
  answerTextRef,
}: HeroContentProps) {
  return (
    <>
      {/* Full-viewport clip layers so polygon(x px, y px) aligns 1:1 with the SVG pendulum cord! */}
      <div className="pd-lines" aria-live="polite">
        <div
          ref={questionLayerRef}
          className="pd-clip-layer"
          style={{ clipPath: 'inset(0 0 0 100%)' }}
          aria-hidden="true"
        >
          <span ref={questionTextRef} className="pd-line pd-q">
            {activeQuestion}
          </span>
        </div>

        <div
          ref={answerLayerRef}
          className="pd-clip-layer"
          style={{ clipPath: 'inset(0 0 0 0)' }}
        >
          <h1 id="hero-active-heading" tabIndex={-1} className="m-0 outline-none">
            <span ref={answerTextRef} className="pd-line pd-a block">
              {answerText}
            </span>
          </h1>
        </div>
      </div>

      {/* Dynamic clickable headline overlay */}
      <Link
        to={
          isAnswerSide
            ? feature.primaryCta.href
            : feature.secondaryCta?.href ?? feature.primaryCta.href
        }
        className="pd-hit"
        aria-label={`${feature.title} — ${feature.primaryCta.label}`}
      />

      {/* Bottom footer stack */}
      <div className="pd-foot">
        <div className="pd-tagline">{feature.eyebrow || siteConfig.tagline}</div>
        <div className="pd-site-row">
          <Link to={feature.primaryCta.href} className="pd-site-link">
            <span>{feature.primaryCta.label}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          {feature.secondaryCta && (
            <Link to={feature.secondaryCta.href} className="pd-site-link opacity-85">
              <span>{feature.secondaryCta.label}</span>
            </Link>
          )}
        </div>
      </div>
    </>
  );
}
