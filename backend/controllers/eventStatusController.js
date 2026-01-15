import User from "../models/user.js";

/**
 * Check user's registration status and determine what events they can access
 * Returns which events are registered, which are free, and which require payment
 */
export const checkUserEventStatus = async (req, res) => {
    try {
        const { userId } = req.params;

        const user = await User.findById(userId).select('-password');
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const workshopKeys = ['workshop1', 'workshop2', 'workshop3', 'workshop4', 'workshop5', 'workshop6', 'workshop7', 'workshop8'];
        const hasAnyWorkshop = workshopKeys.some(key => user[key] === true);

        const eventStatus = {
            // Workshops - show payment status and individual registrations
            workshops: {
                hasPaid: user.workshops_paid,           // Did user pay for bundle?
                canRegister: user.workshops_paid,       // Can register for workshops?
                requiresPayment: !user.workshops_paid,
                registered: {
                    workshop1: user.workshop1,
                    workshop2: user.workshop2,
                    workshop3: user.workshop3,
                    workshop4: user.workshop4,
                    workshop5: user.workshop5,
                    workshop6: user.workshop6
                },
                registeredCount: [
                    user.workshop1, user.workshop2, user.workshop3,
                    user.workshop4, user.workshop5, user.workshop6
                ].filter(Boolean).length
            },
            // Hackathon
            hackathon: {
                registered: user.hackathon,
                isFree: false,
                requiresPayment: !user.hackathon
            },
            // Speaker
            speaker: {
                registered: user.speaker,
                isFree: true,
                requiresPayment: false
            },
            // CTF
            ctf: {
                registered: user.ctf,
                isFree: false,
                requiresPayment: !user.ctf,
                source: user.workshops_paid && user.ctf ? 'bundle' : 
                        user.ctf ? 'standalone' : 'not_purchased'
            },
            // Summary
            hasWorkshopAccess: user.workshops_paid
        };

        res.status(200).json({
            success: true,
            user: {
                id: user._id,
                email: user.email,
                fullname: user.fullname
            },
            eventStatus
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
};
