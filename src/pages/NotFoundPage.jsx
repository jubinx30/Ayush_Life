import { Home } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { EmptyState, PrimaryButton } from '../components/common';

/**
 * Fallback page for unmatched routes.
 */
export function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="py-10">
      <EmptyState
        icon={Home}
        title="Page not found"
        description="The page you’re looking for doesn’t exist or hasn’t been built yet."
        action={
          <PrimaryButton onClick={() => navigate('/')}>
            Return to Home
          </PrimaryButton>
        }
      />
    </div>
  );
}
