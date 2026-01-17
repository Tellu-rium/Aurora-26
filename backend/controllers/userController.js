import User from "../models/user.js";
import jwt from "jsonwebtoken";

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: "7d",
    });
};

export const registerUser = async (req, res) => {
    try {
        const { email, regNo, fullname, password, year, branch, phone } = req.body;

        // Basic validation
        if (!email || !regNo || !fullname || !password || !year || !branch || !phone) {
            return res.status(400).json({ message: "All fields are required" });
        }

        // Check if email exists
        const existingUser = await User.findOne({ email: email.trim().toLowerCase() });
        if (existingUser) {
            return res.status(400).json({ message: "Email already registered" });
        }

        const existingUser_reg = await User.findOne({ regNo: regNo.trim() });
        if (existingUser_reg) {
            return res.status(400).json({ message: "registration number already registered" });
        }

        const existingUser_num = await User.findOne({ phone: phone.trim() });
        if (existingUser_num) {
            return res.status(400).json({ message: "phone number already registered" });
        }

        // Create new user
        const user = await User.create({
            email: email.trim().toLowerCase(),
            regNo: regNo.trim(),
            fullname,
            password,
            year,
            branch,
            phone
        });

        return res.status(201).json({
            message: "User registered successfully",
            token: generateToken(user._id)
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Server error" });
    }
};

export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password)
            return res.status(400).json({ message: "Email and password required" });

        const user = await User.findOne({ email: email.trim().toLowerCase() });

        if (!user)
            return res.status(400).json({ message: "Invalid credentials" });

        // Compare password
        const isMatch = await user.comparePassword(password);

        if (!isMatch)
            return res.status(400).json({ message: "Invalid credentials" });

        return res.json({
            message: "Login successful",
            token: generateToken(user._id),
            user: {
                _id: user._id,
                email: user.email,
                regNo: user.regNo,
                fullname: user.fullname,
                year: user.year,
                branch: user.branch,
                phone: user.phone,
                workshops_paid: user.workshops_paid,
                isAdmin: user.isAdmin,
                speaker: user.speaker,
                ctf: user.ctf,
            }
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Server error" });
    }
};

const validEvents = [
    "workshop1", "workshop2", "workshop3",
    "workshop4", "workshop5", "workshop6",
    "workshop7", "workshop8", "workshop9", "workshop10",
    "hackathon", "ctf_only", "speaker"
];

export const addEventByRegNo = async (req, res) => {
    try {
        const { regNo, event } = req.body;

        if (!regNo || !event) {
            return res.status(400).json({ message: "regNo and event are required" });
        }

        if (!validEvents.includes(event)) {
            return res.status(400).json({ message: "Invalid event name" });
        }

        const user = await User.findOne({ regNo });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        // BUSINESS LOGIC: Validate payment and registration requirements
        const workshopKeys = [
            "workshop1",
            "workshop2",
            "workshop3",
            "workshop4",
            "workshop5",
            "workshop6",
            "workshop7",
            "workshop8",
            "workshop9",
            "workshop10",
        ];

        // SPEAKER EVENT: Always FREE - no payment required
        if (event === 'speaker') {
            user.speaker = true;
            await user.save();
            return res.status(200).json({
                message: `Successfully registered for speaker event (FREE)`,
                user
            });
        }

        // WORKSHOP REGISTRATION: FREE if user paid for bundle
        if (workshopKeys.includes(event)) {
            // Check if user paid for workshops bundle
            if (!user.workshops_paid) {
                return res.status(403).json({ 
                    message: "Workshop access requires payment. Please complete payment from the profile page to register for workshops." 
                });
            }
            
            // User has paid - allow registration for specific workshop
            user[event] = true;
            await user.save();
            return res.status(200).json({
                message: `Successfully registered for ${event} (included in your bundle)`,
                user
            });
        }

        // CTF: Requires payment (standalone or via bundle)
        if (event === 'ctf_only') {
            // Check if already has CTF
            if (user.ctf) {
                return res.status(400).json({
                    message: "You already have CTF access"
                });
            }
            if (user.ctf_paid) {
                user.ctf = true;
                await user.save();
                return res.status(200).json({
                    message: "Successfully registered for CTF",
                    user
                });
            }
            return res.status(403).json({ 
                message: "CTF access requires payment. Please complete payment first from the Profile page." 
            });
        }

        // HACKATHON: Requires payment
        if (event === 'hackathon') {
            if (user.hackathon) {
                return res.status(400).json({
                    message: "You are already registered for Hackathon"
                });
            }

            if (user.hackathon_paid) {
                user.hackathon = true;
                await user.save();
                return res.status(200).json({
                    message: "Successfully registered for Hackathon",
                    user
                });
            }

            return res.status(403).json({
                message: "Hackathon access requires payment. Please complete payment first from the Profile page."
            });
        }

        // All other events require payment through gateway
        return res.status(403).json({ 
            message: `${event} requires payment. Please complete payment first.` 
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
};

export const removeWorkshopByRegNo = async (req, res) => {
    try {
        const { regNo, event } = req.body;

        if (!regNo || !event) {
            return res.status(400).json({
                message: "regNo and event are required"
            });
        }

        const workshopKeys = [
            "workshop1",
            "workshop2",
            "workshop3",
            "workshop4",
            "workshop5",
            "workshop6",
            "workshop7",
            "workshop8",
            "workshop9",
            "workshop10",
        ];

        if (!workshopKeys.includes(event)) {
            return res.status(400).json({
                message: "Only workshops can be unregistered"
            });
        }

        const user = await User.findOne({ regNo });
        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // If already not registered, treat as success (idempotent)
        if (!user[event]) {
            return res.status(200).json({
                message: `${event} was not registered`,
                user
            });
        }

        user[event] = false;
        await user.save();

        return res.status(200).json({
            message: `Successfully unregistered from ${event}`,
            user
        });

    } catch (error) {
        console.error("removeWorkshopByRegNo error:", error);
        return res.status(500).json({
            message: "Server error"
        });
    }
};


export const getUsersByEvent = async (req, res) => {
  try {
    const event = req.params.event || req.query.event;
    if (!event) {
      return res.status(400).json({ message: 'Event name is required (route param or ?event=).' });
    }

    if (!validEvents.includes(event)) {
      return res.status(400).json({ message: 'Invalid event name.' });
    }

    const page = Math.max(1, parseInt(req.query.page || '1', 10));
    const limit = Math.max(1, Math.min(1000, parseInt(req.query.limit || '100', 10))); // cap limit
    const skip = (page - 1) * limit;

    const filter = { [event]: true };

    const [total, users] = await Promise.all([
      User.countDocuments(filter),
      User.find(filter)
        .select('-password -__v') // exclude sensitive/internal fields
        .skip(skip)
        .limit(limit)
        .lean()
    ]);

    return res.status(200).json({
      message: `Users registered for ${event}`,
      event,
      total,
      page,
      limit,
      users
    });
  } catch (err) {
    console.error('getUsersByEvent error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
};

// Accepts a JWT token (in body `token` or Authorization header) and returns user details
export const getUserByToken = async (req, res) => {
    try {
        const token = req.body?.token || (req.headers.authorization && req.headers.authorization.split(' ')[1]);

        if (!token) {
            return res.status(400).json({ message: 'Token required in body.token or Authorization header' });
        }

        let decoded;
        try {
            decoded = jwt.verify(token, process.env.JWT_SECRET);
        } catch (err) {
            return res.status(401).json({ message: 'Invalid or expired token' });
        }

        const userId = decoded?.id;
        if (!userId) return res.status(400).json({ message: 'Invalid token payload' });

        const user = await User.findById(userId).select('-password -__v');
        if (!user) return res.status(404).json({ message: 'User not found' });

        return res.status(200).json({ message: 'User fetched', user });
    } catch (err) {
        console.error('getUserByToken error:', err);
        return res.status(500).json({ message: 'Server error' });
    }
};

