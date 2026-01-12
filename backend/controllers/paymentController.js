import crypto from 'node:crypto'; // Use 'node:' prefix for built-in modules
import Payment from '../models/paymentModel.js'; // Extension .js is mandatory
import User from '../models/user.js'; // Ensure the path is correct
export const initiatePayment = async (req, res) => {
    const { amount, firstname, email, phone, productinfo, userId, workshopKey } = req.body;
    const txnid = 'TXN' + Date.now();

    // Save with the workshop key and user reference
    await Payment.create({ txnid, amount, userId, workshopKey });

    const hashString = `${process.env.PAYU_KEY}|${txnid}|${amount}|${productinfo}|${firstname}|${email}|||||||||||${process.env.PAYU_SALT}`;
    const hash = crypto.createHash('sha512').update(hashString).digest('hex');

    res.status(200).json({ hash, txnid, key: process.env.PAYU_KEY });
};
export const paymentCallback = async (req, res) => {
    const { status, txnid, hash, email, firstname, amount, productinfo } = req.body;

    // 1. Verify Reverse Hash
    const reverseHashString = `${process.env.PAYU_SALT}|${status}|||||||||||${email}|${firstname}|${productinfo}|${amount}|${txnid}|${process.env.PAYU_KEY}`;
    const generatedHash = crypto.createHash('sha512').update(reverseHashString).digest('hex');

    if (generatedHash === hash) {
        // 2. Update Payment record
        const payment = await Payment.findOneAndUpdate(
            { txnid },
            { status, payuResponse: req.body },
            { new: true }
        );

        // 3. If Success, update user based on payment type
        if (status === 'success' && payment) {
            const updateFields = {};

            // WORKSHOPS BUNDLE: Grant access to all workshops + CTF
            if (payment.workshopKey === 'workshops_bundle') {
                updateFields.workshops_paid = true;  // Can register for any workshop
                updateFields.ctf = true;             // CTF included
                console.log(`✅ Workshops bundle purchased - CTF included`);
            }
            // INDIVIDUAL WORKSHOPS
            else if (payment.workshopKey.startsWith('workshop') && payment.workshopKey !== 'workshops_bundle') {
                updateFields[payment.workshopKey] = true;
                console.log(`✅ ${payment.workshopKey} purchased`);
            }
            // CTF ONLY: Grant only CTF access
            else if (payment.workshopKey === 'ctf_only') {
                updateFields.ctf = true;
                console.log(`✅ CTF standalone purchased`);
            }
            // HACKATHON: Grant hackathon access
            else if (payment.workshopKey === 'hackathon') {
                updateFields.hackathon = true;
                console.log(`✅ Hackathon purchased`);
            }

            await User.findByIdAndUpdate(payment.userId, updateFields);
            console.log(`✅ ${payment.workshopKey} activated for user ${payment.userId}`);
        }

        res.redirect(status === 'success' ? '/frontend/success.html' : '/frontend/failure.html');
    } else {
        res.status(400).send("Hash verification failed.");
    }
}