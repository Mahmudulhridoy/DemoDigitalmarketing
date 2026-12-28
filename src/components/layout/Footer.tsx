import { Link } from 'react-router-dom';
import { footerColumns } from '@/config/navigation';
import { siteConfig } from '@/config/site';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#26231F] pt-16 pb-24 text-[#EAE3D8] md:pb-12">
      <div className="site-container">
        <div className="grid gap-12 border-b border-[#463B30] pb-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 font-display text-2xl font-extrabold tracking-tight text-[#FAF5ED]"
            >
              <span
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#A66B42] font-display text-xs font-extrabold text-[#FAF5ED]"
                aria-hidden="true"
              >
                DM
              </span>
              <span>
                {siteConfig.name}{' '}
                <span className="font-medium text-[#D6CEC2]">{siteConfig.nameSuffix}</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#D6CEC2]">
              {siteConfig.description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {footerColumns.map((col) => (
              <div key={col.title}>
                <h3 className="text-xs font-bold tracking-[0.14em] text-[#DFB084] uppercase">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-3 text-sm">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        to={link.href}
                        className="inline-block py-0.5 text-[#E5DDD2] transition hover:text-white focus-visible:underline"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 pt-8 text-xs text-[#C7BFB3] sm:flex-row sm:items-center">
          <p>
            © {year} {siteConfig.fullName}. All rights reserved.
          </p>
          <p>
            Developed by{' '}
            <a
              href={siteConfig.developer.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#FAF5ED] underline decoration-[#C89462] underline-offset-4 transition hover:text-[#DFB084]"
            >
              {siteConfig.developer.label}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
