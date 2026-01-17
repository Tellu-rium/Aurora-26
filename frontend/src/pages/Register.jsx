import { Eye, EyeClosed, Info } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../api/auth.js";
import Footer from "@/components/Footer.jsx";

const EMPTY = 0,
  VALID = 1,
  INVALID = 2;

function Register() {
  const navigate = useNavigate();
  const [showPassIcon, setShowPassIcon] = useState(false);
  const [showCPIcon, setShowCPIcon] = useState(false);

  const [validity, setValidity] = useState({
    fullname: EMPTY,
    email: EMPTY,
    password: EMPTY,
    confirm: EMPTY,
    regNo: EMPTY,
    phone: EMPTY,
    year: EMPTY,
    branch: EMPTY,
  });

  const [form, setForm] = useState({
    fullname: "",
    email: "",
    password: "",
    confirm: "",
    regNo: "",
    phone: "",
    year: "",
    branch: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (["fullname", "year", "branch"].includes(e.target.name)) {
      setValidity((prev) => ({
        ...prev,
        [e.target.name]: e.target.value.length > 0 ? VALID : EMPTY,
      }));
    }
  };

  const checkRegNo = (e) => {
    const val = e.target.value;
    setForm({ ...form, regNo: val });

    const isValid = /^\d+$/.test(val);

    setValidity((prev) => ({
      ...prev,
      regNo: val.length === 0 ? EMPTY : isValid ? VALID : INVALID,
    }));
  };

  const checkPhone = (e) => {
    const val = e.target.value;
    setForm({ ...form, phone: val });

    const isValid = /^\d{10}$/.test(val);

    setValidity((prev) => ({
      ...prev,
      phone: val.length === 0 ? EMPTY : isValid ? VALID : INVALID,
    }));
  };

  const checkEmail = (e) => {
    const val = e.target.value;
    setForm({ ...form, email: val });
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const validEmail = emailRegex.test(e.target.value);
    setValidity((prev) => ({
      ...prev,
      email: val.length === 0 ? EMPTY : validEmail ? VALID : INVALID,
    }));
  };

  const checkPassword = (e) => {
    const val = e.target.value;
    setForm({ ...form, password: val });
    const isValid =
      /[a-zA-Z]/.test(val) &&
      /[0-9]/.test(val) &&
      /[^a-zA-Z0-9]/.test(val) &&
      val.length >= 8;
    setValidity((prev) => ({
      ...prev,
      password: val.length === 0 ? EMPTY : isValid ? VALID : INVALID,
    }));
  };

  const checkConfirm = (e) => {
    const val = e.target.value;
    setForm({ ...form, confirm: val });
    setValidity((prev) => ({
      ...prev,
      confirm: val === form.password ? VALID : INVALID,
    }));
  };

  async function handleSubmit(e) {
    e.preventDefault();

    const allValid = Object.values(validity).every((v) => v === VALID);
    if (!allValid) {
      alert("Please fill all fields correctly.");
      return;
    }

    try {
      await register({
        fullname: form.fullname,
        email: form.email,
        password: form.password,
        regNo: form.regNo,
        year: form.year,
        branch: form.branch,
        phone: form.phone,
      });

      alert("Registration Successful!");
      navigate("/login");
    } catch (error) {
      console.error("Registration Error:", error);
      alert(error.message || "Registration Failed. Please try again.");
    }
  }

  return (
    <>
      <div className="min-h-screen w-full relative flex lg:flex-row flex-col text-white overflow-hidden pb-10">
        {/* FULL SCREEN STARS BG IMAGE */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(/starsbg.jpg)`,
          }}
        />

        {/* DARK OVERLAY ON BG (to make text readable) */}
        <div className="absolute inset-0 bg-black/40" />

        {/* LEFT PANEL */}
        <div className="lg:w-1/2 lg:h-screen w-full h-[45vh] md:h-[35vh] relative flex flex-col justify-center px-8 md:px-10">
          {/* subtle overlay for left panel contrast */}
          <div className="absolute inset-0 bg-gradient-to-b lg:bg-gradient-to-r from-black/70 via-black/40 to-transparent" />

          <div className="relative z-10">
            <p className="text-blue-200 tracking-widest  uppercase text-sm mb-2">
              Aurora • Registration Portal
            </p>

            <h1 className="text-4xl md:text-6xl font-extrabold font-['Instrument_Serif'] leading-tight">
              Welcome Back <br /> to{" "}
              <span className="text-blue-300">Aurora</span>
            </h1>

            <p className="mt-4 text-blue-100/80 max-w-lg">
              A week full of technology, innovation, and workshops.
            </p>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="lg:w-1/2 w-full lg:h-full flex items-center justify-center px-4 md:px-10 py-3 relative">
          {/* glass card */}
          <div
            className="
           z-10
          w-full max-w-2xl
            mt-20
        //   overflow-hidden
           bg-white/10 backdrop-blur-md border border-white/40    shadow-[10px_10px_15px_rgba(103,99,255,0.45)] rounded-3xl p-8 lg:p-10 
        "
          >
            {/* shine */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none" />
            {/* inner border */}
            <div className="absolute inset-0 rounded-3xl shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] pointer-events-none" />

            <div className="relative  z-10 p-5 lg:p-5">
              <h2 className="text-blue-400 text-4xl md:text-5xl font-['Instrument_Serif'] font-semibold text-center mb-8">
                Register
              </h2>

              <form
                onSubmit={handleSubmit}
                className="grid grid-cols-1 md:grid-cols-1 gap-4"
              >
                {/* Full Name */}
                <div className="md:col-span-2">
                  <input
                    name="fullname"
                    onChange={handleChange}
                    className="w-full p-3 rounded-xl bg-white/10 text-white outline-none border border-white/10
                focus:border-blue-400/60 focus:ring-2 focus:ring-blue-500/20 transition placeholder:text-white/40"
                    type="text"
                    placeholder="Full Name"
                  />
                </div>

                {/* Reg No */}
                <div>
                  <input
                    name="regNo"
                    onChange={checkRegNo}
                    className="w-full p-3 rounded-xl bg-white/10 text-white outline-none border border-white/10
                focus:border-blue-400/60 focus:ring-2 focus:ring-blue-500/20 transition placeholder:text-white/40"
                    type="text"
                    placeholder="Registration Number"
                  />
                  {validity.regNo === INVALID && (
                    <p className="text-yellow-300 text-xs flex items-center gap-1 mt-1">
                      <Info size={14} /> Digits only
                    </p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <input
                    name="phone"
                    onChange={checkPhone}
                    className="w-full p-3 rounded-xl bg-white/10 text-white outline-none border border-white/10
                focus:border-blue-400/60 focus:ring-2 focus:ring-blue-500/20 transition placeholder:text-white/40"
                    type="text"
                    placeholder="Phone Number"
                  />
                  {validity.phone === INVALID && (
                    <p className="text-yellow-300 text-xs flex items-center gap-1 mt-1">
                      <Info size={14} /> Must be 10 digits
                    </p>
                  )}
                </div>

                {/* Year */}
                <input
                  name="year"
                  onChange={handleChange}
                  className="p-3 rounded-xl bg-white/10 text-white outline-none border border-white/10
              focus:border-blue-400/60 focus:ring-2 focus:ring-blue-500/20 transition placeholder:text-white/40"
                  type="number"
                  placeholder=" Graduating Year (e.g. 2028)"
                />

                {/* Branch */}
                <input
                  name="branch"
                  onChange={handleChange}
                  className="p-3 rounded-xl bg-white/10 text-white outline-none border border-white/10
              focus:border-blue-400/60 focus:ring-2 focus:ring-blue-500/20 transition placeholder:text-white/40"
                  type="text"
                  placeholder="Branch (e.g. CSE)"
                />

                {/* Email */}
                <div className="md:col-span-2">
                  <input
                    name="email"
                    onChange={checkEmail}
                    className="w-full p-3 rounded-xl bg-white/10 text-white outline-none border border-white/10
                focus:border-blue-400/60 focus:ring-2 focus:ring-blue-500/20 transition placeholder:text-white/40"
                    type="email"
                    placeholder="Email"
                  />
                  {validity.email === INVALID && (
                    <p className="text-yellow-300 text-xs flex items-center gap-1 mt-1">
                      <Info size={14} /> Invalid email
                    </p>
                  )}
                </div>

                {/* Password */}
                <div className="md:col-span-2 relative">
                  <input
                    name="password"
                    onChange={checkPassword}
                    className="w-full p-3 rounded-xl bg-white/10 text-white outline-none border border-white/10
                focus:border-blue-400/60 focus:ring-2 focus:ring-blue-500/20 transition placeholder:text-white/40"
                    type={showPassIcon ? "text" : "password"}
                    placeholder="Password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassIcon(!showPassIcon)}
                    className="absolute right-3 top-3 text-white/80 hover:text-white transition"
                  >
                    {showPassIcon ? <Eye size={20} /> : <EyeClosed size={20} />}
                  </button>

                  {validity.password === INVALID && (
                    <p className="text-yellow-300 text-xs flex items-center gap-1 mt-1">
                      <Info size={14} /> 8+ chars, alphanumeric + special
                    </p>
                  )}
                </div>

                {/* Confirm Password */}
                <div className="md:col-span-2 relative">
                  <input
                    name="confirm"
                    onChange={checkConfirm}
                    className="w-full p-3 rounded-xl bg-white/10 text-white outline-none border border-white/10
                focus:border-blue-400/60 focus:ring-2 focus:ring-blue-500/20 transition placeholder:text-white/40"
                    type={showCPIcon ? "text" : "password"}
                    placeholder="Confirm Password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCPIcon(!showCPIcon)}
                    className="absolute right-3 top-3 text-white/80 hover:text-white transition"
                  >
                    {showCPIcon ? <Eye size={20} /> : <EyeClosed size={20} />}
                  </button>

                  {validity.confirm === INVALID && (
                    <p className="text-yellow-300 text-xs flex items-center gap-1 mt-1">
                      <Info size={14} /> Passwords do not match
                    </p>
                  )}
                </div>

                {/* Register Button */}
                <div className="md:col-span-2 mt-4">
                  <button
                    type="submit"
                    className="
                  w-full p-3 rounded-xl font-bold
                  bg-gradient-to-r from-blue-600 to-indigo-600
                  hover:from-blue-500 hover:to-indigo-500
                  transition-all duration-300
                  shadow-[0_10px_25px_rgba(59,130,246,0.25)]
                  hover:shadow-[0_15px_35px_rgba(99,102,241,0.35)]
                "
                  >
                    Register
                  </button>
                </div>
              </form>

              <div className="flex items-center my-8">
                <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent grow"></div>
                <p className="mx-4 text-white/40 text-sm font-medium">OR</p>
                <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent grow"></div>
              </div>

              <p className="text-center text-white/80 mt-6">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="text-blue-400 hover:text-blue-300 font-bold transition"
                >
                  Login
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Register;
