import { useNavigate } from 'react-router-dom';

export default function PaymentFailure() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-pink-50 flex items-center justify-center p-4">
            <div className="max-w-md w-full">
                {/* Failure Card */}
                <div className="bg-white rounded-3xl shadow-2xl p-8 text-center transform animate-scale-in">
                    {/* Failure Icon */}
                    <div className="mb-6 relative">
                        <div className="w-24 h-24 mx-auto bg-gradient-to-br from-red-400 to-red-600 rounded-full flex items-center justify-center shadow-lg animate-shake">
                            <svg
                                className="w-14 h-14 text-white"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={3}
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            </svg>
                        </div>
                        {/* Pulse animation */}
                        <div className="absolute inset-0 w-24 h-24 mx-auto border-4 border-red-200 rounded-full animate-pulse"></div>
                    </div>

                    {/* Failure Message */}
                    <h1 className="text-3xl font-bold text-gray-800 mb-3">
                        Payment Failed ❌
                    </h1>
                    <p className="text-gray-600 mb-6 text-lg">
                        Something went wrong with your transaction.
                    </p>

                    {/* Reasons Box */}
                    <div className="bg-red-50 border-2 border-red-200 rounded-xl p-4 mb-6">
                        <p className="text-red-800 font-medium mb-2">Common reasons:</p>
                        <ul className="text-red-700 text-sm space-y-1 text-left">
                            <li>• Insufficient balance</li>
                            <li>• Payment gateway timeout</li>
                            <li>• Incorrect card details</li>
                            <li>• Bank declined transaction</li>
                        </ul>
                    </div>

                    {/* Help Section */}
                    <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4 mb-6">
                        <p className="text-blue-800 font-medium mb-1">💡 Quick Tips</p>
                        <p className="text-blue-700 text-sm">
                            Check your bank balance and card details, then try again. No amount has been deducted.
                        </p>
                    </div>

                    {/* Action Buttons */}
                    <div className="space-y-3">
                        <button
                            onClick={() => navigate('/events')}
                            className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold py-3 px-6 rounded-xl hover:from-blue-700 hover:to-blue-800 transform hover:scale-105 transition-all duration-200 shadow-lg"
                        >
                            Try Again
                        </button>
                        <button
                            onClick={() => navigate('/dashboard')}
                            className="w-full bg-gray-100 text-gray-700 font-semibold py-3 px-6 rounded-xl hover:bg-gray-200 transform hover:scale-105 transition-all duration-200"
                        >
                            Back to Dashboard
                        </button>
                    </div>

                    {/* Support Link */}
                    <div className="mt-6 pt-6 border-t border-gray-200">
                        <p className="text-sm text-gray-600 mb-2">Still having issues?</p>
                        <a
                            href="/support"
                            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium hover:underline"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                            </svg>
                            Contact Support Team
                        </a>
                    </div>
                </div>

                {/* Additional Help */}
                <div className="mt-6 text-center space-y-2">
                    <p className="text-sm text-gray-600">
                        Payment Issues?{' '}
                        <a href="/faq" className="text-blue-600 hover:underline font-medium">
                            Check FAQ
                        </a>
                    </p>
                    <p className="text-xs text-gray-500">
                        Transaction ID will be available in your email if any amount was charged
                    </p>
                </div>
            </div>

            {/* Inline styles for animations */}
            <style>{`
        @keyframes scale-in {
          from {
            transform: scale(0.9);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }

        @keyframes shake {
          0%, 100% {
            transform: translateX(0);
          }
          10%, 30%, 50%, 70%, 90% {
            transform: translateX(-5px);
          }
          20%, 40%, 60%, 80% {
            transform: translateX(5px);
          }
        }

        .animate-scale-in {
          animation: scale-in 0.5s ease-out;
        }

        .animate-shake {
          animation: shake 0.5s ease-in-out 0.3s;
        }
      `}</style>
        </div>
    );
}
