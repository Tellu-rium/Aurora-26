import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

const { Schema } = mongoose;

const UserSchema = new Schema({
    email: {
        type: String,
        required: true,
        unique: true
    },
    regNo: {
        type: String,
        required: true,
        unique: true,
    },
    fullname: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    year: {
        type: Number,
        required: true
    },
    branch: {
        type: String,
        required: true
    },
    phone: {
        type: Number,
        required: true
    },
    workshop1: {
        type: Boolean,
        default: false
    },
    workshop2: {
        type: Boolean,
        default: false
    },
    workshop3: {
        type: Boolean,
        default: false
    },
    workshop4: {
        type: Boolean,
        default: false
    },
    workshop5: {
        type: Boolean,
        default: false
    },
    workshop6: {
        type: Boolean,
        default: false
    },
    workshop7: {
        type: Boolean,
        default: false
    },
    workshop8: {
        type: Boolean,
        default: false
    },
    workshop9:{
        type: Boolean,
        default: false
    },
    workshop10:{
        type: Boolean,
        default: false
    },
    workshops_paid: {
        type: Boolean,
        default: false
    },
    hackathon_paid: {  
        type: Boolean,
        default: false
    },
    ctf_paid: { 
        type: Boolean,
        default: false
    },
    speaker: {
        type: Boolean,
        default: false
    },
    hackathon: {
        type: Boolean,
        default: false
    },
    ctf: {
        type: Boolean,
        default: false
    },
    isAdmin: {
        type: Boolean,
        default: false
    },
    resetPasswordToken: String,
    resetPasswordExpire: Date,

    emailOtp: String,
    emailOtpExpire: Date,
    isEmailVerified: {
    type: Boolean,
    default: false
    },
    team: { 
    type: mongoose.Schema.Types.ObjectId,
    ref: "Hackathon",
    default: null
}});

UserSchema.pre("save", async function () {
  if (!this.isModified("password")) {
    return;
  }

  this.password = await bcrypt.hash(this.password, 10);
});


UserSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

const User = mongoose.model("User", UserSchema);
export default User;