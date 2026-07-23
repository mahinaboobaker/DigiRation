import { QRCodeCanvas } from "qrcode.react";
import {
  CreditCard,
  Download,
  User,
  Users,
  MapPin,
  Calendar,
  ShieldCheck,
  Building2,
} from "lucide-react";

function RationCard() {
  const cardData = {
    cardNumber: "KL-08-2026-456789",
    head: "Amina Fathima",
    cardType: "BPL",
    district: "Ernakulam",
    members: 4,
    valid: "31 Dec 2030",
    shop: "FPS-103",
  };const cardColors = {
  APL: "from-blue-700 to-blue-500",
  BPL: "from-rose-700 to-pink-500",
  AAY: "from-yellow-600 to-amber-400",
};

const cardType = cardData.cardType;

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-3xl font-bold text-green-700 mb-6">
        Digital Ration Card
      </h1>

      <div
  className={`max-w-6xl mx-auto bg-gradient-to-r ${cardColors[cardType]} rounded-3xl shadow-2xl overflow-hidden text-white`}
>
        <div className="p-8">

          {/* Header */}

          <div className="flex justify-between items-center border-b border-blue-300 pb-6">

            <div className="flex items-center gap-4">

              <Building2 size={55} />

              <div>

                <h2 className="text-3xl font-bold">
                  DigiRation
                </h2>

                <p className="opacity-90">
                  Government of Kerala
                </p>

                <p className="opacity-80 text-sm">
                  Department of Civil Supplies
                </p>

              </div>

            </div>

            <ShieldCheck size={60} />

          </div>

          <div className="grid md:grid-cols-2 gap-10 mt-8">{/* Left Side */}

            <div className="space-y-6">

  <div className="flex items-center gap-4">

    <CreditCard size={30} />

    <div>

      <p className="text-sm opacity-80">
        Card Number
      </p>

      <h2 className="text-xl font-bold">
        {cardData.cardNumber}
      </h2>

    </div>

  </div>

  <div className="flex items-center gap-4">

    <User size={30} />

    <div>

      <p className="text-sm opacity-80">
        Family Head
      </p>

      <h2 className="text-xl font-bold">
        {cardData.head}
      </h2>

    </div>

  </div>

  <div className="flex items-center gap-4">

    <Users size={30} />

    <div>

      <p className="text-sm opacity-80">
        Family Members
      </p>

      <h2 className="text-xl font-bold">
        {cardData.members}
      </h2>

    </div>

  </div>

  <div className="flex items-center gap-4">

    <MapPin size={30} />

    <div>

      <p className="text-sm opacity-80">
        District
      </p>

      <h2 className="text-xl font-bold">
        {cardData.district}
      </h2>

    </div>

  </div>

  <div className="flex items-center gap-4">

    <Calendar size={30} />

    <div>

      <p className="text-sm opacity-80">
        Valid Till
      </p>

      <h2 className="text-xl font-bold">
        {cardData.valid}
      </h2>

    </div>

  </div>

  <div className="flex justify-between items-center bg-white/20 rounded-xl p-4">

    <div>

      <p className="text-sm opacity-80">
        Card Type
      </p>

      <h2 className="text-2xl font-bold">
        {cardData.cardType}
      </h2>

    </div>

   <span
  className={`px-5 py-2 rounded-full font-bold ${
    cardType === "APL"
      ? "bg-blue-900"
      : cardType === "BPL"
      ? "bg-rose-900"
      : "bg-yellow-500 text-black"
  }`}
>
  {cardType}
</span>
  </div>

</div>{/* Right Side */}

<div className="flex flex-col items-center justify-center">

  <div className="bg-white p-5 rounded-2xl shadow-xl">

    <QRCodeCanvas
      value={JSON.stringify(cardData)}
      size={220}
      bgColor="#ffffff"
      fgColor="#000000"
      level="H"
      includeMargin={true}
    />

  </div>

  <h3 className="mt-5 text-xl font-bold">
    Scan to Verify
  </h3>

  <p className="text-sm opacity-90 text-center">
    Digital Ration Card Verification
  </p>

  <div className="mt-6 flex gap-4">

    <button
      className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-xl font-semibold flex items-center gap-2"
    >
      <ShieldCheck size={20} />
      Verify
    </button>

    <button
      className="bg-white text-blue-700 hover:bg-gray-100 px-6 py-3 rounded-xl font-semibold flex items-center gap-2"
    >
      <Download size={20} />
      Download
    </button>

  </div>

  <div className="mt-6 bg-white/20 rounded-xl p-4 w-full">

    <div className="flex justify-between py-2 border-b border-white/20">
      <span>Fair Price Shop</span>
      <span>{cardData.shop}</span>
    </div>

    <div className="flex justify-between py-2 border-b border-white/20">
      <span>Status</span>
      <span className="text-green-300 font-semibold">
        Active
      </span>
    </div>

    <div className="flex justify-between py-2">
      <span>Issued By</span>
      <span>Civil Supplies Dept.</span>
    </div>

  </div>

</div>

</div>          {/* Footer */}

          <div className="border-t border-blue-300 mt-10 pt-6">

            <div className="grid md:grid-cols-3 gap-6">

              <div>

                <h3 className="font-bold text-lg mb-2">
                  Government of Kerala
                </h3>

                <p className="text-sm opacity-90">
                  Department of Food, Civil Supplies & Consumer Affairs
                </p>

              </div>

              <div>

                <h3 className="font-bold text-lg mb-2">
                  Security Features
                </h3>

                <ul className="space-y-1 text-sm">

                  <li>✓ Secure QR Verification</li>
                  <li>✓ Digital Record</li>
                  <li>✓ Aadhaar Linked</li>
                  <li>✓ Online Authentication</li>

                </ul>

              </div>

              <div>

                <h3 className="font-bold text-lg mb-2">
                  Contact
                </h3>

                <p className="text-sm">
                  Toll Free : 1967
                </p>

                <p className="text-sm">
                  www.civilsupplieskerala.gov.in
                </p>

              </div>

            </div>

            <div className="mt-8 border-t border-blue-300 pt-5 text-center">

              <p className="text-sm opacity-90">
                © 2026 DigiRation • Government of Kerala
              </p>

              <p className="text-xs opacity-70 mt-2">
                This is a digitally generated ration card. The QR Code can be scanned to verify authenticity.
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default RationCard;