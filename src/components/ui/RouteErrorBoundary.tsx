import { RefreshCw } from 'lucide-react';
import { useEffect } from 'react';
import { isRouteErrorResponse, Link, useRouteError } from 'react-router-dom';

const RELOAD_KEY = 'dm-chunk-reload-attempted';

function isChunkLoadError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err ?? '');
  return (
    msg.includes('Failed to fetch dynamically imported module') ||
    msg.includes('Importing a module script failed') ||
    msg.includes('ChunkLoadError') ||
    msg.includes('Loading chunk')
  );
}

export function RouteErrorBoundary() {
  const error = useRouteError();
  const isChunkErr = isChunkLoadError(error);

  useEffect(() => {
    if (!isChunkErr) return;
    try {
      const alreadyTried = window.sessionStorage.getItem(RELOAD_KEY);
      if (!alreadyTried) {
        window.sessionStorage.setItem(RELOAD_KEY, '1');
        window.location.reload();
      }
    } catch {
      // Ignore storage access errors in restricted browsing modes
    }
  }, [isChunkErr]);

  const statusText = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : isChunkErr
      ? 'Updated version available'
      : 'Something went wrong';

  const description = isChunkErr
    ? 'A newer version of the site was just deployed. Reload to pull the latest assets.'
    : 'We encountered an unexpected error while loading this page. Please try reloading.';

  const handleReload = () => {
    try {
      window.sessionStorage.removeItem(RELOAD_KEY);
    } catch {
      // Ignore storage errors
    }
    window.location.reload();
  };

  return (
    <div className="flex min-h-svh items-center justify-center bg-[#F5EFE6] px-5 py-16 text-[#29251F]">
      <div className="w-full max-w-md rounded-3xl border border-[#DFD2C0] bg-[#FFF9F0] p-8 text-center shadow-sm">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#26231F] font-display text-sm font-extrabold text-[#FAF5ED]">
          DM
        </span>
        <h1 className="mt-5 font-display text-2xl font-extrabold tracking-tight text-[#29251F]">
          {statusText}
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-[#574E43]">{description}</p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleReload}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#26231F] px-6 py-2.5 text-xs font-extrabold text-[#FAF5ED] transition hover:bg-[#A66B42]"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reload Page</span>
          </button>
          <Link
            to="/"
            className="inline-flex min-h-11 items-center rounded-full border border-[#D8C9B5] bg-white px-6 py-2.5 text-xs font-bold text-[#29251F] transition hover:border-[#26231F]"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
