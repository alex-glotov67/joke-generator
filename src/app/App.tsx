import { ErrorBoundary } from '../shared/components/ErrorBoundary';
import { JokeGenerator } from '../features/joke';

function AppError() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-joke-dark text-red-400">
      Something went wrong. Please refresh the page.
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary fallback={<AppError />}>
      <JokeGenerator />
    </ErrorBoundary>
  );
}
