import { X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteConfig } from '@/config/site';

export function AnnouncementBar({
  visible,
  onDismiss,
}: {
  visible: boolean;
  onDismiss: () => void;
}) {
  if (!visible) return null;

  return (
    <div className="relative z-40 flex h-9 items-center justify-center bg-[#26231F] px-10 text-center text-[11px] font-medium tracking-wide text-[#F5EFE6]">
      <Link to="/catalog" className="truncate hover:underline">
        {siteConfig.announcement}
      </Link>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss announcement"
        className="absolute right-2 rounded-full p-1 text-[#C7BFB3] hover:bg-white/10 hover:text-white"
      >
        <X className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
