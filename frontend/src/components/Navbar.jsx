import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bell, LogOut } from "lucide-react";

function Navbar() {
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="bg-white shadow-md px-8 py-4 flex items-center justify-between relative">

      {/* Left Side */}
      <div className="flex items-center gap-3">

        <img
          src="https://cdn-icons-png.flaticon.com/512/2909/2909768.png"
          alt="logo"
          className="w-10 h-10"
        />

        <div>
          <h1 className="text-3xl font-bold text-green-700">
            DigiRation
          </h1>

          <p className="text-sm text-gray-500">
            Kerala Government Digital Service
          </p>
        </div>

      </div>

      {/* Right Side */}

      <div className="flex items-center gap-5">

        <div className="relative">

          <button
            onClick={() =>
              setShowNotifications(!showNotifications)
            }
            className="relative"
          >
            <Bell
              size={26}
              className="text-green-700"
            />

            <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
              3
            </span>

          </button>

          {showNotifications && (

            <div className="absolute right-0 mt-4 w-80 bg-white shadow-xl rounded-xl border z-50">

              <div className="p-4 border-b">

                <h2 className="font-bold">
                  Notifications
                </h2>

              </div>

              <div className="p-4 hover:bg-gray-50 border-b">

                📦 August Ration Kit Ready

              </div>

              <div className="p-4 hover:bg-gray-50 border-b">

                🌾 Rice Stock Updated

              </div>

              <div className="p-4 hover:bg-gray-50">

                📢 New Government Circular

              </div>

            </div>

          )}

        </div>

        <button
          onClick={logout}
          className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg flex items-center gap-2 transition"
        >

          <LogOut size={18} />

          Logout

        </button>

      </div>

    </div>
  );
}

export default Navbar;