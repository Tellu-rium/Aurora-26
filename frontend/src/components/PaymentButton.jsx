import { useState } from 'react';

/**
 * Event Payment Configuration
 */
const EVENT_CONFIG = {
    workshops_bundle: {
        name: 'Workshops Bundle (All 6 + CTF)',
        amount: '2999.00',
        category: 'workshops'
    },
    ctf_only: {
        name: 'CTF Challenge (Per Team)',
        amount: '399.00',
        category: 'ctf'
    },
    hackathon: {
        name: 'Hackathon Registration',
        amount: '999.00',
        category: 'hackathon'
    }
};

/**
 * Professional Payment Button Component
 * Supports: Workshops, Hackathon, CTF
 * 
 * @param {string} eventKey - The event key (workshops_bundle, hackathon, ctf_only)
 * @param {object} userInfo - User information { userId, fullname, email, phone, regNo }
 * @param {string} backendUrl - Backend API URL (default: http://localhost:5000)
 * @param {string} ngrokUrl - Your ngrok callback URL
 * @param {string} variant - Button style: 'primary', 'secondary', 'success'
 * @param {string} size - Button size: 'sm', 'md', 'lg'
 * @param {boolean} fullWidth - Full width button
 * @param {function} onPaymentStart - Callback when payment initiates
 * @param {function} onPaymentError - Callback on error
 */
export default function PaymentButton({
    eventKey,
    userInfo,
    backendUrl = 'http://localhost:5000',
    ngrokUrl = '',
    variant = 'primary',
    size = 'md',
    fullWidth = false,
    disabled = false,
    onPaymentStart,
    onPaymentError
}) {
    const [loading, setLoading] = useState(false);

    const eventConfig = EVENT_CONFIG[eventKey];

    if (!eventConfig) {
        console.error(`Invalid event key: ${eventKey}`);
        return null;
    }

    const { userId, fullname, email, phone, regNo } = userInfo;

    /**
     * Initiate payment process
     */
    const handlePayment = async () => {
        if (!userId || !fullname || !email || !phone) {
            alert('User information is incomplete. Please ensure all details are provided.');
            return;
        }

        if (!ngrokUrl) {
            alert('Payment callback URL (ngrok) is not configured. Please provide ngrokUrl prop.');
            return;
        }

        setLoading(true);
        onPaymentStart?.();

        try {
            // 1. Get Hash & TXNID from Backend
            const response = await fetch(`${backendUrl}/api/payments/initiate`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    amount: eventConfig.amount,
                    firstname: fullname,
                    email: email,
                    phone: phone,
                    productinfo: eventConfig.name,
                    userId: userId,
                    workshopKey: eventKey
                })
            });

            if (!response.ok) {
                throw new Error('Failed to initiate payment');
            }

            const data = await response.json();

            // 2. Create hidden form to redirect to PayU
            const form = document.createElement('form');
            form.method = 'POST';
            form.action = 'https://test.payu.in/_payment'; // Use 'https://secure.payu.in/_payment' for production

            const fields = {
                key: data.key,
                txnid: data.txnid,
                amount: eventConfig.amount,
                firstname: fullname,
                email: email,
                phone: phone,
                productinfo: eventConfig.name,
                surl: `${ngrokUrl}/api/payments/callback`,
                furl: `${ngrokUrl}/api/payments/callback`,
                hash: data.hash
            };

            // Add form fields
            Object.entries(fields).forEach(([key, value]) => {
                const input = document.createElement('input');
                input.type = 'hidden';
                input.name = key;
                input.value = value;
                form.appendChild(input);
            });

            document.body.appendChild(form);
            form.submit();

        } catch (error) {
            console.error('Payment Error:', error);
            alert(`Payment failed to start: ${error.message}`);
            setLoading(false);
            onPaymentError?.(error);
        }
    };

    // Button variant styles
    const variantStyles = {
        primary: 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg shadow-blue-500/50',
        secondary: 'bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white shadow-lg shadow-purple-500/50',
        success: 'bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white shadow-lg shadow-green-500/50',
        warning: 'bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-white shadow-lg shadow-yellow-500/50'
    };

    // Button size styles
    const sizeStyles = {
        sm: 'px-4 py-2 text-sm',
        md: 'px-6 py-3 text-base',
        lg: 'px-8 py-4 text-lg'
    };

    return (
        <button
            onClick={handlePayment}
            disabled={disabled || loading}
            className={`
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${fullWidth ? 'w-full' : ''}
        font-semibold rounded-lg
        transform transition-all duration-200
        hover:scale-105 active:scale-95
        disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100
        flex items-center justify-center gap-2
      `}
        >
            {loading ? (
                <>
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span>Processing...</span>
                </>
            ) : (
                <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                    </svg>
                    <span>Pay ₹{eventConfig.amount}</span>
                </>
            )}
        </button>
    );
}

/**
 * Event Payment Card Component
 * A complete card with event details and payment button
 */
export function EventPaymentCard({
    eventKey,
    userInfo,
    backendUrl,
    ngrokUrl,
    onPaymentStart,
    onPaymentError,
    showBenefits = true
}) {
    const eventConfig = EVENT_CONFIG[eventKey];

    if (!eventConfig) return null;

    const benefits = {
        workshops: [
            '🎯 Access to ALL 6 workshops',
            '🎁 CTF access included FREE',
            '📜 Certificates for all workshops',
            '🤝 Networking opportunities'
        ],
        hackathon: [
            '🏆 Compete in the hackathon',
            '👥 Create and join teams',
            '💰 Win exciting prizes',
            '🌟 Showcase your skills'
        ],
        ctf: [
            '🔒 Capture The Flag challenges',
            '🧩 Security puzzles',
            '🏅 Leaderboard ranking',
            '🎓 Learn cybersecurity',
            '👥 Per team registration'
        ]
    };

    return (
        <div className="bg-white rounded-2xl shadow-xl p-6 max-w-md border border-gray-100 hover:shadow-2xl transition-shadow duration-300">
            <div className="mb-4">
                <h3 className="text-2xl font-bold text-gray-800 mb-2">{eventConfig.name}</h3>
                <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold text-blue-600">₹{eventConfig.amount}</span>
                    <span className="text-gray-500">per person</span>
                </div>
            </div>

            {showBenefits && (
                <div className="mb-6 space-y-2">
                    {benefits[eventConfig.category].map((benefit, index) => (
                        <div key={index} className="flex items-center gap-2 text-gray-700">
                            <span>{benefit}</span>
                        </div>
                    ))}
                </div>
            )}

            <PaymentButton
                eventKey={eventKey}
                userInfo={userInfo}
                backendUrl={backendUrl}
                ngrokUrl={ngrokUrl}
                variant="primary"
                size="lg"
                fullWidth
                onPaymentStart={onPaymentStart}
                onPaymentError={onPaymentError}
            />

            <p className="text-xs text-gray-500 text-center mt-4">
                Secure payment powered by PayU
            </p>
        </div>
    );
}
