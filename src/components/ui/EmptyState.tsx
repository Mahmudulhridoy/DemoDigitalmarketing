import { Inbox } from 'lucide-react';
import { Link } from 'react-router-dom';

type EmptyStateProps = {
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
  onAction?: () => void;
};

export function EmptyState({
  title,
  description,
  actionLabel,
  actionHref,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-[#D8C9B5] bg-[#FFF9F0] px-6 py-16 text-center">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEE4D5] text-[#A66B42]">
        <Inbox className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="text-lg font-bold text-[#29251F]">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm text-[#71675A]">{description}</p>
      {actionLabel && actionHref && (
        <Link
          to={actionHref}
          className="mt-6 inline-flex items-center rounded-full bg-[#26231F] px-5 py-2.5 text-sm font-semibold text-[#FAF5ED] transition hover:bg-[#3A332B]"
        >
          {actionLabel}
        </Link>
      )}
      {actionLabel && onAction && !actionHref && (
        <button
          type="button"
          onClick={onAction}
          className="mt-6 inline-flex items-center rounded-full bg-[#26231F] px-5 py-2.5 text-sm font-semibold text-[#FAF5ED] transition hover:bg-[#3A332B]"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
