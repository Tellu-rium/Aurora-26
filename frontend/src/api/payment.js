import callAPI from './config';

/**
 * Initiate a payment
 * @param {object} paymentData - Payment details
 * @returns {Promise} - Payment hash and details
 */
export async function initiatePayment(paymentData) {
    return callAPI('/api/payment/initiate', {
        method: 'POST',
        body: JSON.stringify(paymentData),
    });
}
