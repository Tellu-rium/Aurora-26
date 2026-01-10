import PaymentButton, { EventPaymentCard } from '../components/PaymentButton';

/**
 * Demo Page showing how to use Payment Components
 */
export default function PaymentDemo() {
    // Mock user information - Replace with actual user data from context/auth
    const userInfo = {
        userId: '693e1f63b8bc3687260d2c67',
        fullname: 'Mohammad Arsh',
        email: 'arsh@example.com',
        phone: '9876543210',
        regNo: '12345'
    };

    // Your ngrok URL for payment callbacks
    const ngrokUrl = 'https://thymic-vernetta-semasiologically.ngrok-free.dev';

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-12 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
                        Event Registration & Payment
                    </h1>
                    <p className="text-gray-600 text-lg">
                        Choose an event and complete your payment securely
                    </p>
                </div>

                {/* Payment Cards Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                    {/* Workshops Bundle Card */}
                    <EventPaymentCard
                        eventKey="workshops_bundle"
                        userInfo={userInfo}
                        ngrokUrl={ngrokUrl}
                        onPaymentStart={() => console.log('Payment started for Workshops Bundle')}
                        onPaymentError={(error) => console.error('Payment error:', error)}
                    />

                    {/* Hackathon Card */}
                    <EventPaymentCard
                        eventKey="hackathon"
                        userInfo={userInfo}
                        ngrokUrl={ngrokUrl}
                        onPaymentStart={() => console.log('Payment started for Hackathon')}
                        onPaymentError={(error) => console.error('Payment error:', error)}
                    />

                    {/* CTF Only Card */}
                    <EventPaymentCard
                        eventKey="ctf_only"
                        userInfo={userInfo}
                        ngrokUrl={ngrokUrl}
                        onPaymentStart={() => console.log('Payment started for CTF Only')}
                        onPaymentError={(error) => console.error('Payment error:', error)}
                    />
                </div>

                {/* Code Examples */}
                <div className="bg-gray-900 rounded-2xl shadow-xl p-8 text-white mb-8">
                    <h2 className="text-2xl font-bold mb-6">Usage Examples</h2>

                    <div className="space-y-6">
                        <div>
                            <h3 className="text-lg font-semibold text-green-400 mb-2">1. Simple Payment Button</h3>
                            <pre className="bg-gray-800 rounded-lg p-4 overflow-x-auto text-sm">
                                <code>{`import PaymentButton from './components/PaymentButton';

<PaymentButton
  eventKey="workshops_bundle"
  userInfo={{
    userId: "user_id",
    fullname: "User Name",
    email: "user@email.com",
    phone: "9876543210"
  }}
  ngrokUrl="https://your-ngrok-url.ngrok-free.dev"
  variant="primary"
  size="md"
/>`}</code>
                            </pre>
                        </div>

                        <div>
                            <h3 className="text-lg font-semibold text-green-400 mb-2">2. Event Payment Card</h3>
                            <pre className="bg-gray-800 rounded-lg p-4 overflow-x-auto text-sm">
                                <code>{`import { EventPaymentCard } from './components/PaymentButton';

<EventPaymentCard
  eventKey="hackathon"
  userInfo={userInfo}
  ngrokUrl="https://your-ngrok-url.ngrok-free.dev"
  onPaymentStart={() => console.log('Started')}
  onPaymentError={(err) => console.error(err)}
/>`}</code>
                            </pre>
                        </div>

                        <div>
                            <h3 className="text-lg font-semibold text-green-400 mb-2">3. Available Event Keys</h3>
                            <pre className="bg-gray-800 rounded-lg p-4 overflow-x-auto text-sm">
                                <code>{`workshops_bundle  - All 6 workshops + CTF (₹2999)
ctf_only          - CTF only per team (₹399)
hackathon         - Hackathon registration (₹999)`}</code>
                            </pre>
                        </div>
                    </div>
                </div>

                {/* Important Notes */}
                <div className="mt-8 bg-yellow-50 border-2 border-yellow-200 rounded-xl p-6">
                    <h3 className="text-lg font-bold text-yellow-800 mb-2">⚠️ Important Configuration</h3>
                    <ul className="text-yellow-700 space-y-2">
                        <li>• Replace <code className="bg-yellow-100 px-2 py-1 rounded">ngrokUrl</code> with your actual ngrok URL</li>
                        <li>• Ensure backend is running on the correct URL</li>
                        <li>• User information must include: userId, fullname, email, phone</li>
                        <li>• For production, change PayU URL to: <code className="bg-yellow-100 px-2 py-1 rounded">https://secure.payu.in/_payment</code></li>
                    </ul>
                </div>
            </div>
        </div>
    );
}
