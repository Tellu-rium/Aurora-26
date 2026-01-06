import React from 'react';

const TermsAndConditions = () => {
    return (
        <div className="min-h-screen bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Terms & Conditions</h1>
                    <div className="w-24 h-1 bg-yellow-500 mx-auto rounded-full"></div>
                    <p className="text-gray-600 mt-6">Last updated: {new Date().toLocaleDateString()}</p>
                </div>

                {/* Content */}
                <div className="bg-white rounded-lg shadow-lg p-8 md:p-12 space-y-8">
                    {/* Section 1 */}
                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
                            <span className="flex-shrink-0 w-8 h-8 bg-yellow-500 text-white rounded-full flex items-center justify-center mr-3 text-sm">1</span>
                            Acceptance of Terms
                        </h2>
                        <p className="text-gray-700 leading-relaxed ml-11">
                            By registering for the <strong className="text-yellow-600">Aurora</strong> event (including workshops, hackathon, and CTF) hosted by
                            <strong className="text-yellow-600"> ISTE Manipal</strong>, you agree to comply with and be bound by these terms and conditions.
                        </p>
                    </section>

                    {/* Section 2 */}
                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
                            <span className="flex-shrink-0 w-8 h-8 bg-yellow-500 text-white rounded-full flex items-center justify-center mr-3 text-sm">2</span>
                            Eligibility & Registration
                        </h2>
                        <p className="text-gray-700 leading-relaxed ml-11">
                            Registration is open to students with valid university ID cards. You must provide accurate information
                            (Name, Registration Number, Branch) during the signup process. False information may lead to disqualification.
                        </p>
                    </section>

                    {/* Section 3 */}
                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
                            <span className="flex-shrink-0 w-8 h-8 bg-yellow-500 text-white rounded-full flex items-center justify-center mr-3 text-sm">3</span>
                            Event Conduct
                        </h2>
                        <p className="text-gray-700 leading-relaxed ml-11">
                            Participants are expected to behave professionally. Any form of harassment, plagiarism in hackathons,
                            or unethical behavior during CTFs will result in immediate disqualification without refund.
                        </p>
                    </section>

                    {/* Section 4 */}
                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
                            <span className="flex-shrink-0 w-8 h-8 bg-yellow-500 text-white rounded-full flex items-center justify-center mr-3 text-sm">4</span>
                            Intellectual Property
                        </h2>
                        <p className="text-gray-700 leading-relaxed ml-11">
                            While participants retain ownership of the code/projects created during the hackathon,
                            <strong className="text-yellow-600"> ISTE Manipal</strong> reserves the right to showcase the projects on social media
                            and official channels for promotional purposes.
                        </p>
                    </section>

                    {/* Section 5 */}
                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
                            <span className="flex-shrink-0 w-8 h-8 bg-yellow-500 text-white rounded-full flex items-center justify-center mr-3 text-sm">5</span>
                            Limitation of Liability
                        </h2>
                        <p className="text-gray-700 leading-relaxed ml-11">
                            ISTE Manipal is not responsible for any personal belongings lost during the offline events or
                            technical issues faced during online participation, though we will strive to provide the best infrastructure.
                        </p>
                    </section>

                    {/* Section 6 */}
                    <section>
                        <h2 className="text-xl font-bold text-gray-900 mb-3 flex items-center">
                            <span className="flex-shrink-0 w-8 h-8 bg-yellow-500 text-white rounded-full flex items-center justify-center mr-3 text-sm">6</span>
                            Governing Law
                        </h2>
                        <p className="text-gray-700 leading-relaxed ml-11">
                            These terms are governed by the regulations of Manipal Academy of Higher Education (MAHE).
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default TermsAndConditions;