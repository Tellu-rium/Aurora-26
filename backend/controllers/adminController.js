import User from "../models/user.js";

const validEvents = [
  "workshop1", "workshop2", "workshop3",
  "workshop4", "workshop5", "workshop6",
  "workshop7", "workshop8", "workshop9", "workshop10",
  "hackathon", "ctf_only", "speaker"
];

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

    let dbField = event;
    if (event === 'ctf_only') dbField = 'ctf';

    const filter = { [dbField]: true };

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



export const adminAddUserToEvent = async (req, res) => {
  try {
    const { regNo, event } = req.body;

    if (!regNo || !event) {
      return res.status(400).json({ message: "regNo and event are required" });
    }

    if (!validEvents.includes(event)) {
      return res.status(400).json({ message: "Invalid event name" });
    }

    // const regNoNum = Number(regNo);
    // if (!Number.isFinite(regNoNum)) {
    //   return res.status(400).json({ message: "regNo must be a number" });
    // }

    const user = await User.findOne({ regNo });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Idempotent check
    let dbField = event;
    if (event === 'ctf_only') dbField = 'ctf';

    if (user[dbField] === true) {
      return res.status(400).json({
        message: `User already registered for ${event}`
      });
    }

    user[dbField] = true;

    // Auto-verify payment for specific events
    if (event === 'hackathon') user.hackathon_paid = true;
    if (event === 'ctf_only') user.ctf_paid = true;

    await user.save();

    const userObj = user.toObject();
    delete userObj.password;

    res.status(200).json({
      message: `Admin added user to ${event}`,
      user: userObj
    });

  } catch (error) {
    console.error("adminAddUserToEvent error:", error);
    res.status(500).json({ message: "Server error" });
  }
};



export const adminRemoveUserFromEvent = async (req, res) => {
  try {
    const { regNo, event } = req.body;

    if (!regNo || !event) {
      return res.status(400).json({ message: "regNo and event are required" });
    }

    if (!validEvents.includes(event)) {
      return res.status(400).json({ message: "Invalid event name" });
    }

    // const regNoNum = Number(regNo);
    // if (!Number.isFinite(regNoNum)) {
    //   return res.status(400).json({ message: "regNo must be a number" });
    // }

    const user = await User.findOne({ regNo });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    let dbField = event;
    if (event === 'ctf_only') dbField = 'ctf';

    if (user[dbField] === false) {
      return res.status(400).json({
        message: `User is not registered for ${event}`
      });
    }

    user[dbField] = false;

    // Auto-remove payment status
    if (event === 'hackathon') user.hackathon_paid = false;
    if (event === 'ctf_only') user.ctf_paid = false;

    await user.save();

    const userObj = user.toObject();
    delete userObj.password;

    res.status(200).json({
      message: `Admin removed user from ${event}`,
      user: userObj
    });

  } catch (error) {
    console.error("adminRemoveUserFromEvent error:", error);
    res.status(500).json({ message: "Server error" });
  }
};


export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({})
      .select('-password -__v') // exclude sensitive fields
      .lean();

    res.status(200).json(users);
  } catch (error) {
    console.error("getAllUsers error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const adminTogglePayment = async (req, res) => {
  try {
    const { regNo } = req.body;
    if (!regNo) return res.status(400).json({ message: "regNo is required" });

    const user = await User.findOne({ regNo });
    if (!user) return res.status(404).json({ message: "User not found" });

    user.workshops_paid = !user.workshops_paid;
    await user.save();

    res.status(200).json({ 
        message: `Payment status toggled to ${user.workshops_paid}`, 
        workshops_paid: user.workshops_paid 
    });
  } catch (error) {
    console.error("adminTogglePayment error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
