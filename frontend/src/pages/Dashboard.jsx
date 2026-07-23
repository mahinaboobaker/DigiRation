import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  CreditCard,
  MapPin,
  Users,
  Bell,
  Package,
  History,
  Download,
  QrCode,
  User,
} from "lucide-react";

function Dashboard() {
  const navigate = useNavigate();

  const [showNotification, setShowNotification] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/");
    }
  }, [navigate]);

  const notifications = [
    {
      title: "August Kit Ready",
      msg: "Collect before 31 August",
    },
    {
      title: "Rice Stock Updated",
      msg: "10 KG Available",
    },
    {
      title: "Onam Kit Available",
      msg: "Distribution starts next week",
    },
  ];

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      {/* Profile */}

      <div className="bg-white rounded-2xl shadow-md p-6 flex justify-between items-center">

  <div>

    <h1 className="text-3xl font-bold text-gray-800">
      Amina Fathima
    </h1>

    <p className="text-gray-500">
      Family Head
    </p>

  </div>

  <div className="relative">

    <button
      onClick={() => setShowNotification(!showNotification)}
      className="relative"
    >

      <Bell
        className="text-green-700"
        size={28}
      />

      <span className="absolute -top-2 -right-2 bg-red-600 text-white w-5 h-5 rounded-full flex items-center justify-center text-xs">
        {notifications.length}
      </span>

    </button>

    {showNotification && (

      <div className="absolute right-0 mt-3 w-80 bg-white rounded-xl shadow-xl border z-50">

        <div className="p-4 border-b font-bold">
          Notifications
        </div>

        {notifications.map((item, index) => (

          <div
            key={index}
            className="p-4 border-b hover:bg-gray-50"
          >

            <h3 className="font-semibold">
              {item.title}
            </h3>

            <p className="text-sm text-gray-500">
              {item.msg}
            </p>

          </div>

        ))}

      </div>

    )}

  </div>

</div>

{/* Dashboard Cards */}

<div className="grid md:grid-cols-4 gap-5 mt-8">

  <div className="bg-white rounded-xl shadow p-5">

    <CreditCard className="text-green-700"/>

    <p className="text-gray-500 mt-3">
      Card Number
    </p>

    <h2 className="font-bold">
      KL-08-2026-456789
    </h2>

  </div>

  <div className="bg-white rounded-xl shadow p-5">

    <MapPin className="text-green-700"/>

    <p className="text-gray-500 mt-3">
      Location
    </p>

    <h2 className="font-bold">
      Kochi, Kerala
    </h2>

  </div>

  <div className="bg-white rounded-xl shadow p-5">

    <Users className="text-green-700"/>

    <p className="text-gray-500 mt-3">
      Members
    </p>

    <h2 className="font-bold">
      4 Members
    </h2>

  </div>

  <div className="bg-white rounded-xl shadow p-5">

    <Package className="text-green-700"/>

    <p className="text-gray-500 mt-3">
      Card Type
    </p>

    <h2 className="text-red-600 font-bold">
      BPL
    </h2>

  </div>

</div>{/* Digital Card + Monthly Quota */}

<div className="grid md:grid-cols-2 gap-6 mt-8">

  {/* Digital Card */}

  <div className="bg-gradient-to-r from-blue-700 to-blue-500 rounded-2xl text-white p-6 shadow-lg">

    <div className="flex justify-between items-center">

      <div>

        <h2 className="text-2xl font-bold">
          Digital Ration Card
        </h2>

        <p className="text-sm opacity-80">
          Kerala Civil Supplies Department
        </p>

      </div>

      <CreditCard size={42} />

    </div>

    <div className="mt-8 space-y-3">

      <div className="flex justify-between">

        <span>Card Number</span>

        <span className="font-semibold">
          KL-08-2026-456789
        </span>

      </div>

      <div className="flex justify-between">

        <span>Family Head</span>

        <span className="font-semibold">
          Amina Fathima
        </span>

      </div>

      <div className="flex justify-between">

        <span>Category</span>

        <span className="font-semibold">
          BPL
        </span>

      </div>

      <div className="flex justify-between">

        <span>District</span>

        <span className="font-semibold">
          Ernakulam
        </span>

      </div>

      <div className="flex justify-between">

        <span>Members</span>

        <span className="font-semibold">
          4
        </span>

      </div>

    </div>

    <div className="flex gap-3 mt-8">

      <button className="flex items-center gap-2 bg-white text-blue-700 px-5 py-2 rounded-lg font-semibold">

        <QrCode size={18} />

        QR Code

      </button>

      <button className="flex items-center gap-2 bg-green-700 px-5 py-2 rounded-lg">

        <Download size={18} />

        Download

      </button>

    </div>

  </div>

  {/* Monthly Quota */}

  <div className="bg-white rounded-2xl shadow-lg p-6">

    <h2 className="text-2xl font-bold mb-6">
      Monthly Quota
    </h2>

    <div className="space-y-5">

      <div>

        <div className="flex justify-between">

          <span>Rice</span>

          <span>10 KG</span>

        </div>

        <div className="w-full bg-gray-200 rounded-full h-3 mt-2">

          <div className="bg-green-600 h-3 rounded-full w-full"></div>

        </div>

      </div>

      <div>

        <div className="flex justify-between">

          <span>Wheat</span>

          <span>5 KG</span>

        </div>

        <div className="w-full bg-gray-200 rounded-full h-3 mt-2">

          <div className="bg-yellow-500 h-3 rounded-full w-4/5"></div>

        </div>

      </div>

      <div>

        <div className="flex justify-between">

          <span>Sugar</span>

          <span>2 KG</span>

        </div>

        <div className="w-full bg-gray-200 rounded-full h-3 mt-2">

          <div className="bg-pink-500 h-3 rounded-full w-3/4"></div>

        </div>

      </div>

      <div>

        <div className="flex justify-between">

          <span>Kerosene</span>

          <span>3 L</span>

        </div>

        <div className="w-full bg-gray-200 rounded-full h-3 mt-2">

          <div className="bg-blue-500 h-3 rounded-full w-2/3"></div>

        </div>

      </div>

    </div>

  </div>

</div>{/* Family Members & Recent Transactions */}

<div className="grid md:grid-cols-2 gap-6 mt-8">

  {/* Family Members */}

  <div className="bg-white rounded-2xl shadow-lg p-6">

    <div className="flex items-center gap-2 mb-5">

      <User className="text-green-700" />

      <h2 className="text-2xl font-bold">
        Family Members
      </h2>

    </div>

    <table className="w-full">

      <thead>

        <tr className="border-b">

          <th className="text-left py-3">Name</th>
          <th className="text-left py-3">Relation</th>
          <th className="text-left py-3">Age</th>

        </tr>

      </thead>

      <tbody>

        <tr className="border-b hover:bg-gray-50">

          <td className="py-3">Amina Fathima</td>
          <td>Family Head</td>
          <td>56</td>

        </tr>

        <tr className="border-b hover:bg-gray-50">

          <td className="py-3">Shanavas</td>
          <td>Husband</td>
          <td>60</td>

        </tr>

        <tr className="border-b hover:bg-gray-50">

          <td className="py-3">Aboobaker</td>
          <td>Son</td>
          <td>24</td>

        </tr>

        <tr className="hover:bg-gray-50">

          <td className="py-3">Ayisha</td>
          <td>Daughter</td>
          <td>20</td>

        </tr>

      </tbody>

    </table>

  </div>

  {/* Recent Transactions */}

  <div className="bg-white rounded-2xl shadow-lg p-6">

    <div className="flex items-center gap-2 mb-5">

      <History className="text-green-700" />

      <h2 className="text-2xl font-bold">
        Recent Transactions
      </h2>

    </div>

    <div className="space-y-4">

      <div className="flex justify-between items-center border-b pb-3">

        <div>

          <p className="font-semibold">
            Rice Collection
          </p>

          <p className="text-sm text-gray-500">
            12 July 2026
          </p>

        </div>

        <span className="text-green-700 font-bold">
          Completed
        </span>

      </div>

      <div className="flex justify-between items-center border-b pb-3">

        <div>

          <p className="font-semibold">
            Sugar Collection
          </p>

          <p className="text-sm text-gray-500">
            12 July 2026
          </p>

        </div>

        <span className="text-green-700 font-bold">
          Completed
        </span>

      </div>

      <div className="flex justify-between items-center">

        <div>

          <p className="font-semibold">
            Kerosene Collection
          </p>

          <p className="text-sm text-gray-500">
            12 July 2026
          </p>

        </div>

        <span className="text-green-700 font-bold">
          Completed
        </span>

      </div>

    </div>

  </div>

</div>{/* Government Announcements */}

<div className="bg-white rounded-2xl shadow-lg p-6 mt-8">

  <h2 className="text-2xl font-bold mb-5">
    Government Announcements
  </h2>

  <div className="space-y-4">

    <div className="border-l-4 border-green-600 pl-4">

      <h3 className="font-semibold">
        August Distribution Started
      </h3>

      <p className="text-gray-500">
        Collect your monthly ration before 31 August 2026.
      </p>

    </div>

    <div className="border-l-4 border-blue-600 pl-4">

      <h3 className="font-semibold">
        e-KYC Mandatory
      </h3>

      <p className="text-gray-500">
        Complete Aadhaar verification before next month.
      </p>

    </div>

    <div className="border-l-4 border-yellow-500 pl-4">

      <h3 className="font-semibold">
        Onam Special Kit
      </h3>

      <p className="text-gray-500">
        Eligible families can collect the Onam Kit from their ration shop.
      </p>

    </div>

  </div>

</div>

{/* Footer */}

<div className="mt-10 text-center text-gray-500 text-sm">

  © 2026 DigiRation • Government of Kerala • Department of Civil Supplies

</div>

</div>
);
}

export default Dashboard;