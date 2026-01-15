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



export const adminAddUserToEvent = async (req, res) => {
  try {
    const { regNo, event } = req.body;

    if (!regNo || !event) {
      return res.status(400).json({ message: "regNo and event are required" });
    }

    if (!validEvents.includes(event)) {
      return res.status(400).json({ message: "Invalid event name" });
    }

    const regNoNum = Number(regNo);
    if (!Number.isFinite(regNoNum)) {
      return res.status(400).json({ message: "regNo must be a number" });
    }

    const user = await User.findOne({ regNo: regNoNum });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Idempotent check
    if (user[event] === true) {
      return res.status(400).json({
        message: `User already registered for ${event}`
      });
    }

    user[event] = true;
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

    const regNoNum = Number(regNo);
    if (!Number.isFinite(regNoNum)) {
      return res.status(400).json({ message: "regNo must be a number" });
    }

    const user = await User.findOne({ regNo: regNoNum });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user[event] === false) {
      return res.status(400).json({
        message: `User is not registered for ${event}`
      });
    }

    user[event] = false;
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

