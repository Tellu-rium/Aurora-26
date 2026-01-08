import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function PaymentSuccess() {
    const navigate = useNavigate();

    useEffect(() => {
        // Confetti effect
        const duration = 3 * 1000;
        const animationEnd = Date.now() + duration;

        const randomInRange = (min, max) => Math.random() * (max - min) + min;

        const interval = setInterval(() => {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            // Simple confetti simulation
            const particle = document.createElement('div');
            particle.className = 'confetti-particle';
            particle.style.left = randomInRange(0, 100) + '%';
            particle.style.animationDuration = randomInRange(2, 4) + 's';
            particle.style.background = ['#ff0', '#0f0', '#00f', '#f0f', '#0ff'][Math.floor(Math.random() * 5)];
            document.body.appendChild(particle);

            setTimeout(() => particle.remove(), 4000);
        }, 100);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 flex items-center justify-center p-4">
            <div className="max-w-md w-full">
                {/* Success Card */}
                <div className="bg-white rounded-3xl shadow-2xl p-8 text-center transform animate-scale-in">
                    {/* Success Icon */}
                    <div className="mb-6 relative">
                        <div className="w-24 h-24 mx-auto bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center shadow-lg animate-bounce-once">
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
                                    d="M5 13l4 4L19 7"
                                />
                            </svg>
                        </div>
                        {/* Checkmark circle animation */}
                        <div className="absolute inset-0 w-24 h-24 mx-auto border-4 border-green-200 rounded-full animate-ping opacity-75"></div>
                    </div>

                    {/* Success Message */}
                    <h1 className="text-3xl font-bold text-gray-800 mb-3">
                        Payment Successful! 🎉
                    </h1>
                    <p className="text-gray-600 mb-6 text-lg">
                        Your transaction has been processed successfully.
                    </p>

                    {/* Info Box */}
                    <div className="bg-green-50 border-2 border-green-200 rounded-xl p-4 mb-6">
                        <p className="text-green-800 font-medium mb-2">What happens next?</p>
                        <ul className="text-green-700 text-sm space-y-1 text-left">
                            <li>✅ Your registration is confirmed</li>
                            <li>✅ Check your email for details</li>
                            <li>✅ Access your dashboard for updates</li>
                        </ul>
                    </div>

                    {/* Action Buttons */}
                    <div className="space-y-3">
                        <button
                            onClick={() => navigate('/dashboard')}
                            className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold py-3 px-6 rounded-xl hover:from-blue-700 hover:to-blue-800 transform hover:scale-105 transition-all duration-200 shadow-lg"
                        >
                            Go to Dashboard
                        </button>
                        <button
                            onClick={() => navigate('/events')}
                            className="w-full bg-gray-100 text-gray-700 font-semibold py-3 px-6 rounded-xl hover:bg-gray-200 transform hover:scale-105 transition-all duration-200"
                        >
                            Browse More Events
                        </button>
                    </div>

                    {/* Transaction Info */}
                    <div className="mt-6 pt-6 border-t border-gray-200">
                        <p className="text-xs text-gray-500">
                            You can view your payment details in your account
                        </p>
                    </div>
                </div>

                {/* Additional Info */}
                <div className="mt-6 text-center">
                    <p className="text-sm text-gray-600">
                        Need help?{' '}
                        <a href="/support" className="text-blue-600 hover:underline font-medium">
                            Contact Support
                        </a>
                    </p>
                </div>
            </div>

            {/* Inline styles for confetti animation */}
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

        @keyframes bounce-once {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        .animate-scale-in {
          animation: scale-in 0.5s ease-out;
        }

        .animate-bounce-once {
          animation: bounce-once 1s ease-in-out 0.3s;
        }

        .confetti-particle {
          position: fixed;
          width: 10px;
          height: 10px;
          top: -10px;
          z-index: 9999;
          animation: fall linear forwards;
        }

        @keyframes fall {
          to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
          }
        }
      `}</style>
        </div>
    );
}
