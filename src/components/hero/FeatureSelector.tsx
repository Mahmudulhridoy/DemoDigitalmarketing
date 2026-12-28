import { heroFeatures } from '@/config/heroFeatures';
import { useHeroFeature } from '@/hooks/useHeroFeature';

/**
 * Floating dark translucent pill bar matching reference `.demos`,
 * wired directly to our marketplace hero features & two-letter codes.
 */
export function FeatureSelector() {
  const activeFeatureId = useHeroFeature((s) => s.activeFeatureId);
  const selectFeature = useHeroFeature((s) => s.selectFeature);

  return (
    <div
      className="pd-demos"
      role="tablist"
      aria-label="Preview marketplace features on pendulum"
    >
      <span className="pd-demos-label">Explore</span>
      {heroFeatures.map((feature) => {
        const isActive = feature.id === activeFeatureId;
        return (
          <button
            key={feature.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-pressed={isActive}
            onClick={() => selectFeature(feature.id)}
            className="pd-demo-btn"
          >
            <span
              className="pd-demo-dot"
              style={{ backgroundColor: feature.background }}
              aria-hidden="true"
            />
            <span>{feature.label}</span>
          </button>
        );
      })}
    </div>
  );
}
