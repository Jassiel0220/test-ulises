import { useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';

export default function CallbackPage() {
  const { data: user, isLoading, error } = useAuth();

  useEffect(() => {
    if (user) {
      window.location.href = '/wizard/repos';
    }
  }, [user]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
          <h2 className="text-xl font-semibold text-gray-900">Completing authentication...</h2>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-lg shadow-md p-8 max-w-md w-full text-center">
          <div className="text-red-600 text-4xl mb-4">✕</div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Authentication Failed</h2>
          <p className="text-gray-600 mb-6">{error.message}</p>
          <a href="/login" className="text-blue-600 hover:text-blue-700 font-medium">
            ← Back to Login
          </a>
        </div>
      </div>
    );
  }

  return null;
}
