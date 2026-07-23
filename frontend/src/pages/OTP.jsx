import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

function OTP() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { login } = useAuth();

  const phone = state?.phone || "";

  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const verifyOTP = () => {
    setError("");

    if (otp.length !== 6) {
      setError("Please enter a valid 6-digit OTP");
      return;
    }

    setLoading(true);

    // Demo verification
    setTimeout(() => {

      if (otp !== "123456") {
        setLoading(false);
        setError("Invalid OTP");
        return;
      }

      login({
        name: "Mahin Aboobaker", // Logged in user
        phone: phone,
      });

      navigate("/dashboard");

    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-700 to-green-700 flex items-center justify-center p-6">

      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-8">

        <div className="text-center">

          <div className="text-6xl mb-3">
            🇮🇳
          </div>

          <h1 className="text-3xl font-bold text-blue-700">
            OTP Verification
          </h1>

          <p className="text-gray-500 mt-2">
            Government of Kerala
          </p>

          <p className="text-sm text-gray-400">
            Civil Supplies Department
          </p>

        </div>

        <div className="mt-8">

          <label className="font-semibold">
            Mobile Number
          </label>

          <input
            value={"+91 " + phone}
            readOnly
            className="w-full mt-2 border rounded-xl p-3 bg-gray-100"
          />

        </div>

        <div className="mt-6">

          <label className="font-semibold">
            Enter OTP
          </label>

          <input
            type="text"
            maxLength={6}
            value={otp}
            onChange={(e) => {
              setOtp(e.target.value.replace(/\D/g, ""));
              setError("");
            }}
            placeholder="6-digit OTP"
            className="w-full mt-2 border rounded-xl p-3 text-center text-2xl tracking-[10px]"
          />

        </div>

        {error && (
          <p className="text-red-600 mt-3 text-center">
            {error}
          </p>
        )}

        <button
          onClick={verifyOTP}
          disabled={loading}
          className="w-full mt-8 bg-blue-700 hover:bg-blue-800 text-white p-3 rounded-xl font-bold transition"
        >
          {loading ? "Verifying..." : "Verify OTP"}
        </button>

        <button
          className="w-full mt-4 text-blue-700 font-semibold"
        >
          Resend OTP
        </button>

        <div className="mt-8 text-center text-gray-500 text-sm">
          Secure Authentication
        </div>

      </div>

    </div>
  );
}

export default OTP;