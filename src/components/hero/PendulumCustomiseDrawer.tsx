import { SlidersHorizontal, RotateCcw, X } from 'lucide-react';
import { useState } from 'react';
import type { HeroFeature } from '@/config/heroFeatures';
import { pendulumFontOptions, type PendulumFontId } from '@/config/theme';
import { useHeroFeature } from '@/hooks/useHeroFeature';

type PendulumCustomiseDrawerProps = {
  feature: HeroFeature;
};

const quickSwatches = [
  { label: 'Terracotta', bg: '#C46335', ink: '#3D1908', paper: '#FFF9F0', tile: '#26140B', bg2: '#26231F' },
  { label: 'Warm Sand', bg: '#EFE4D3', ink: '#A97A50', paper: '#2B1D13', tile: '#2B1D13', bg2: '#3B281B' },
  { label: 'Espresso', bg: '#26231F', ink: '#8B7D6B', paper: '#FAF5ED', tile: '#EFE4D5', bg2: '#463B30' },
  { label: 'Moss Olive', bg: '#777B55', ink: '#2B2E1B', paper: '#FAF7F0', tile: '#1E2013', bg2: '#242719' },
  { label: 'Ochre', bg: '#C89462', ink: '#69401B', paper: '#FFF9F0', tile: '#311E0F', bg2: '#322214' },
  { label: 'Clay Rose', bg: '#B86E53', ink: '#4A2013', paper: '#FFF7F0', tile: '#361910', bg2: '#2B1A14' },
];

export function PendulumCustomiseDrawer({ feature }: PendulumCustomiseDrawerProps) {
  const [open, setOpen] = useState(false);
  const custom = useHeroFeature((s) => s.custom);
  const updateCustom = useHeroFeature((s) => s.updateCustom);
  const resetCustom = useHeroFeature((s) => s.resetCustom);

  return (
    <>
      <button
        type="button"
        className="pd-edit-toggle"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="pendulum-customise-drawer"
      >
        <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Customise</span>
      </button>

      {open && (
        <aside
          id="pendulum-customise-drawer"
          className="pd-edit-drawer"
          aria-label="Customise pendulum hero"
        >
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
            <div>
              <h2 className="text-sm font-bold text-[#FAF5ED]">Customise Pendulum</h2>
              <p className="text-[11px] text-[#C7BFB3]">Live emblem, palette &amp; motion</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-full p-1.5 text-[#D8D0C4] hover:bg-white/10 hover:text-white"
              aria-label="Close customise drawer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex-1 space-y-5 overflow-y-auto px-4 py-4 text-xs">
            {/* Tile Code */}
            <section className="space-y-2.5">
              <h3 className="text-[10px] font-bold tracking-[0.14em] text-[#C7BFB3] uppercase">
                Tile Emblem
              </h3>
              <label className="block space-y-1">
                <span className="text-[#C7BFB3]">Letters on tile</span>
                <input
                  type="text"
                  maxLength={2}
                  value={custom.customCode ?? feature.code}
                  onChange={(e) =>
                    updateCustom({
                      customCode: e.target.value.toUpperCase().replace(/[^A-Z]/g, ''),
                    })
                  }
                  className="w-full rounded-lg border border-white/15 bg-white/8 px-3 py-1.5 text-sm font-bold tracking-widest text-white uppercase focus:border-[#C89462] focus:outline-none"
                />
              </label>
            </section>

            {/* Earthy Look & Wipe */}
            <section className="space-y-2.5">
              <h3 className="text-[10px] font-bold tracking-[0.14em] text-[#C7BFB3] uppercase">
                Look &amp; Colour Wipe
              </h3>
              <div className="grid grid-cols-6 gap-1.5">
                {quickSwatches.map((sw) => (
                  <button
                    key={sw.label}
                    type="button"
                    title={sw.label}
                    aria-label={`Apply ${sw.label} palette`}
                    onClick={() =>
                      updateCustom({
                        bgOverride: sw.bg,
                        inkOverride: sw.ink,
                        paperOverride: sw.paper,
                        tileOverride: sw.tile,
                        bg2Override: sw.bg2,
                      })
                    }
                    className="h-7 w-full rounded-lg border border-white/25 transition hover:scale-105"
                    style={{
                      background: `linear-gradient(135deg, ${sw.bg} 55%, ${sw.tile} 100%)`,
                    }}
                  />
                ))}
              </div>
              <label className="flex cursor-pointer items-center justify-between rounded-lg border border-white/12 bg-white/5 px-3 py-2">
                <span className="font-medium text-[#FAF5ED]">Cord colour wipe</span>
                <input
                  type="checkbox"
                  checked={custom.wipe}
                  onChange={(e) => updateCustom({ wipe: e.target.checked })}
                  className="h-4 w-4 accent-[#C89462]"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-[#C7BFB3]">Display font</span>
                <select
                  value={custom.fontOverride ?? feature.fontId}
                  onChange={(e) =>
                    updateCustom({ fontOverride: e.target.value as PendulumFontId })
                  }
                  className="w-full rounded-lg border border-white/15 bg-[#2A241F] px-2.5 py-2 text-xs text-[#FAF5ED] focus:border-[#C89462] focus:outline-none"
                >
                  {pendulumFontOptions.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </label>
            </section>

            {/* Motion */}
            <section className="space-y-3">
              <h3 className="text-[10px] font-bold tracking-[0.14em] text-[#C7BFB3] uppercase">
                Motion
              </h3>
              <label className="block space-y-1">
                <div className="flex justify-between text-[#D8D0C4]">
                  <span>Swing speed</span>
                  <span>{custom.speed.toFixed(2)}×</span>
                </div>
                <input
                  type="range"
                  min={0.5}
                  max={1.8}
                  step={0.05}
                  value={custom.speed}
                  onChange={(e) => updateCustom({ speed: Number(e.target.value) })}
                  className="w-full accent-[#C89462]"
                />
              </label>
              <label className="block space-y-1">
                <div className="flex justify-between text-[#D8D0C4]">
                  <span>Tile size</span>
                  <span>{custom.tileScale.toFixed(2)}×</span>
                </div>
                <input
                  type="range"
                  min={0.7}
                  max={1.4}
                  step={0.05}
                  value={custom.tileScale}
                  onChange={(e) => updateCustom({ tileScale: Number(e.target.value) })}
                  className="w-full accent-[#C89462]"
                />
              </label>
            </section>
          </div>

          <div className="border-t border-white/10 p-3">
            <button
              type="button"
              onClick={resetCustom}
              className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/8 px-3 py-2 text-xs font-semibold text-[#FAF5ED] transition hover:bg-white/15"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset to default</span>
            </button>
          </div>
        </aside>
      )}
    </>
  );
}
