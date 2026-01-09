import React from 'react';

const RefundPolicy = () => {
    return (
        <div className="min-h-screen bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Refund & Cancellation Policy</h1>
                    <div className="w-24 h-1 bg-yellow-500 mx-auto rounded-full"></div>
                </div>

                {/* Content */}
                <div className="bg-white rounded-lg shadow-lg p-8 md:p-12 space-y-8">
                    {/* Section 1 */}
                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
                            <span className="flex-shrink-0 w-8 h-8 bg-yellow-500 text-white rounded-full flex items-center justify-center mr-3 text-sm">1</span>
                            General Policy
                        </h2>
                        <p className="text-gray-700 leading-relaxed ml-11">
                            All registrations for <strong className="text-yellow-600">Aurora</strong> events (Workshops, Hackathon, CTFs) are generally
                            <strong> non-refundable</strong> and <strong>non-transferable</strong> once purchased.
                        </p>
                    </section>

                    {/* Section 2 */}
                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
                            <span className="flex-shrink-0 w-8 h-8 bg-yellow-500 text-white rounded-full flex items-center justify-center mr-3 text-sm">2</span>
                            Event Cancellation by Organizer
                        </h2>
                        <p className="text-gray-700 leading-relaxed ml-11">
                            In the unlikely event that ISTE Manipal cancels Hackathon due to unforeseen circumstances,
                            a full refund will be initiated to the original payment method.
                        </p>
                    </section>

                    {/* Section 3 */}
                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
                            <span className="flex-shrink-0 w-8 h-8 bg-yellow-500 text-white rounded-full flex items-center justify-center mr-3 text-sm">3</span>
                            Duplicate Payments
                        </h2>
                        <p className="text-gray-700 leading-relaxed ml-11">
                            If you have accidentally made a duplicate payment for the same event, please email us with payment screenshots.
                            After verification, the duplicate amount will be refunded.
                        </p>
                    </section>

                    {/* Section 4 */}
                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
                            <span className="flex-shrink-0 w-8 h-8 bg-yellow-500 text-white rounded-full flex items-center justify-center mr-3 text-sm">4</span>
                            Refund Timeline
                        </h2>
                        <p className="text-gray-700 leading-relaxed ml-11">
                            For approved refunds (cancellations or duplicate payments), the amount will be processed within
                            <strong> 5-7 business days</strong> and credited back to the original source of payment.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default RefundPolicy;