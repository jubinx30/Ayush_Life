import { cn } from '../../utils/cn';

/**
 * Renders optional right-aligned page actions while avoiding duplicate
 * back buttons, titles, and captions (handled by AppHeader).
 */
export function PageHeader({ action, className }) {
  if (!action) return null;

  return (
    <div className={cn('mb-3 flex items-center justify-end', className)}>
      {action}
    </div>
  );
}
