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
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "Email already registered" });
        }

        // Create new user
        const user = await User.create({
            email,
            regNo,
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

        const user = await User.findOne({ email });

        if (!user)
            return res.status(400).json({ message: "Invalid credentials" });

        // Compare password
        const isMatch = await user.comparePassword(password);

        if (!isMatch)
            return res.status(400).json({ message: "Invalid credentials" });

        return res.json({
            message: "Login successful",
            token: generateToken(user._id)
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Server error" });
    }
};

const validEvents = [
    "workshop1", "workshop2", "workshop3",
    "workshop4", "workshop5", "workshop6",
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
        const workshopKeys = ['workshop1', 'workshop2', 'workshop3', 'workshop4', 'workshop5', 'workshop6'];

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
                    message: "You must purchase the workshops bundle first (₹2999 for all 6 workshops + CTF access)" 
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
            return res.status(403).json({ 
                message: "CTF requires payment (₹399 per team or included in workshops bundle)" 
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

