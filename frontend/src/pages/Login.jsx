import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { UserRound, ShieldCheck, Phone, Lock } from "lucide-react";

function Login() {
  const [role, setRole] = useState("user");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [showOtp, setShowOtp] = useState(false);

  const navigate = useNavigate();

  const sendOtp = async () => {
    if (phone.length !== 10) {
      alert("Please enter a valid 10-digit mobile number");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/send-otp",
        { phone }
      );

      alert(res.data.message);
      setShowOtp(true);
    } catch (err) {
      console.error(err);
      alert("Failed to send OTP");
    }
  };

  const verifyOtp = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/verify-otp",
        {
          phone,
          otp,
        }
      );

      localStorage.setItem("token", res.data.token);

      if (role === "admin") {
        navigate("/admin");
      } else {
        navigate("/dashboard");
      }
    } catch (err) {
      console.error(err);
      alert("Invalid OTP");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

        {/* Logo */}
        <div className="text-center">
          <div className="text-5xl mb-3">🌾</div>

          <h1 className="text-3xl font-bold text-green-700">
            DigiRation
          </h1>

          <p className="text-gray-500 mt-2">
            Smart Digital Ration Management System
          </p>
        </div>

        {/* Portal Selection */}
        <div className="mt-8">
          <h3 className="font-semibold text-gray-700 mb-3">
            Select Portal
          </h3>

          <div className="grid grid-cols-2 gap-4">

            <button
              onClick={() => setRole("user")}
              className={`rounded-xl border p-4 transition ${
                role === "user"
                  ? "border-green-600 bg-green-50"
                  : "hover:bg-gray-50"
              }`}
            >
              <UserRound className="mx-auto text-green-700" />

              <p className="mt-2 font-semibold">
                Family User
              </p>
            </button>

            <button
              onClick={() => setRole("admin")}
              className={`rounded-xl border p-4 transition ${
                role === "admin"
                  ? "border-green-600 bg-green-50"
                  : "hover:bg-gray-50"
              }`}
            >
              <ShieldCheck className="mx-auto text-green-700" />

              <p className="mt-2 font-semibold">
                Admin
              </p>
            </button>

          </div>
        </div>

        {/* Phone */}
        <div className="mt-6">

          <label className="font-semibold text-gray-700">
            Mobile Number
          </label>

          <div className="flex items-center border rounded-xl px-3 mt-2">

            <Phone size={20} className="text-green-700" />

            <input
              type="text"
              placeholder="Enter mobile number"
              className="w-full p-3 outline-none"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />

          </div>

        </div>

        {/* OTP */}
        {showOtp && (

          <div className="mt-5">

            <label className="font-semibold text-gray-700">
              Enter OTP
            </label>

            <div className="flex items-center border rounded-xl px-3 mt-2">

              <Lock size={20} className="text-green-700" />

              <input
                type="text"
                placeholder="Enter OTP"
                className="w-full p-3 outline-none"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
              />

            </div>

          </div>

        )}

        {!showOtp ? (

          <button
            onClick={sendOtp}
            className="w-full mt-7 bg-green-700 hover:bg-green-800 text-white rounded-xl py-3 font-semibold"
          >
            Send OTP
          </button>

        ) : (

          <button
            onClick={verifyOtp}
            className="w-full mt-7 bg-green-700 hover:bg-green-800 text-white rounded-xl py-3 font-semibold"
          >
            Verify & Continue
          </button>

        )}

        <p className="text-center text-xs text-gray-400 mt-6">
          Kerala Government Digital Service Portal
        </p>

      </div>
    </div>
  );
}

export default Login;