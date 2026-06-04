import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import LoginPage from './pages/LoginPage';
import CallbackPage from './pages/CallbackPage';
import WizardPage from './pages/wizard/WizardPage';
import { ProtectedRoute } from './components/layout/ProtectedRoute';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      staleTime: 1000 * 60 * 5,
    },
  },
});

function Router() {
  const path = window.location.pathname;

  if (path === '/login') {
    return <LoginPage />;
  }

  if (path === '/callback') {
    return <CallbackPage />;
  }

  if (path.startsWith('/wizard')) {
    return (
      <ProtectedRoute>
        <WizardPage />
      </ProtectedRoute>
    );
  }

  return <LoginPage />;
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router />
    </QueryClientProvider>
  );
}
