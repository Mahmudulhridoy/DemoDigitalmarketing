import { Link } from 'react-router-dom';
import { usePageSeo } from '@/lib/seo';

export default function NotFoundPage() {
  usePageSeo({
    title: 'Page Not Found',
    description: 'The requested page could not be found.',
    noindex: true,
  });

  return (
    <div className="site-container flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <span className="font-display text-7xl font-extrabold tracking-tight text-[#C89462]">
        404
      </span>
      <h1 className="mt-3 font-display text-3xl font-extrabold text-[#29251F]">Page not found</h1>
      <p className="mt-2 max-w-md text-sm text-[#71675A]">
        The route you opened doesn&apos;t exist. Head back to the interactive Pendulum hero or
        browse our catalog.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="rounded-full bg-[#26231F] px-6 py-2.5 text-sm font-bold text-[#FAF5ED] hover:bg-[#A66B42]"
        >
          Back Home
        </Link>
        <Link
          to="/catalog"
          className="rounded-full border border-[#E2D5C4] bg-[#FFF9F0] px-6 py-2.5 text-sm font-bold text-[#29251F]"
        >
          Browse Catalog
        </Link>
      </div>
    </div>
  );
}
