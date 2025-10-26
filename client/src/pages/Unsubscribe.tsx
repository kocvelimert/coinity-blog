import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { Mail, CheckCircle, XCircle } from 'lucide-react';
import SEO from '../components/SEO';

const Unsubscribe = () => {
  const [searchParams] = useSearchParams();
  const email = searchParams.get('email');
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (email) {
      handleUnsubscribe();
    } else {
      setStatus('error');
      setMessage('Invalid unsubscribe link. Email parameter is missing.');
    }
  }, [email]);

  const handleUnsubscribe = async () => {
    if (!email) return;

    try {
      const { data, error } = await supabase.functions.invoke('unsubscribe', {
        body: { email },
      });

      if (error) {
        throw error;
      }

      setStatus('success');
      setMessage('You have been successfully unsubscribed from our newsletter.');
    } catch (error) {
      console.error('Unsubscribe error:', error);
      setStatus('error');
      setMessage('Failed to unsubscribe. Please try again or contact support.');
    }
  };

  return (
    <>
      <SEO
        title="Unsubscribe | Coinity"
        description="Manage your newsletter subscription preferences"
        url={`${import.meta.env.VITE_BASE_URL}/unsubscribe`}
      />
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full">
          {/* Card */}
          <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
            {/* Icon */}
            <div className="flex justify-center mb-6">
              {status === 'loading' && (
                <div className="w-16 h-16 border-4 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
              )}
              {status === 'success' && (
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-10 h-10 text-green-600" />
                </div>
              )}
              {status === 'error' && (
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
                  <XCircle className="w-10 h-10 text-red-600" />
                </div>
              )}
            </div>

            {/* Title */}
            <h1 className="text-2xl font-bold text-gray-900 mb-4">
              {status === 'loading' && 'Unsubscribing...'}
              {status === 'success' && 'Successfully Unsubscribed'}
              {status === 'error' && 'Unsubscribe Failed'}
            </h1>

            {/* Message */}
            <p className="text-gray-600 mb-6 leading-relaxed">
              {message}
            </p>

            {/* Email Display */}
            {email && (
              <div className="bg-gray-50 rounded-lg px-4 py-3 mb-6 inline-flex items-center">
                <Mail className="w-4 h-4 text-gray-500 mr-2" />
                <span className="text-sm text-gray-700 font-medium">{email}</span>
              </div>
            )}

            {/* Actions */}
            <div className="space-y-3">
              <Link
                to="/"
                className="block w-full bg-purple-600 text-white font-semibold py-3 rounded-lg hover:bg-purple-700 transition-colors"
              >
                Return to Homepage
              </Link>

              {status === 'success' && (
                <p className="text-sm text-gray-500">
                  Changed your mind?{' '}
                  <Link to="/" className="text-purple-600 hover:text-purple-700 font-medium">
                    Subscribe again
                  </Link>
                </p>
              )}

              {status === 'error' && (
                <button
                  onClick={handleUnsubscribe}
                  className="block w-full bg-gray-100 text-gray-700 font-semibold py-3 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Try Again
                </button>
              )}
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-500">
              Need help? Contact us at{' '}
              <a
                href="mailto:support@coinity.co"
                className="text-purple-600 hover:text-purple-700 font-medium"
              >
                support@coinity.co
              </a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Unsubscribe;

