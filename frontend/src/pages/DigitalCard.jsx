import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function DigitalCard() {

  const card = {
    type: "APL", // Change to BPL or AAY
    number: "KL-2026-000254",
    head: "Fathima Aboobaker",
    gender: "Female",
    district: "Kollam",
    taluk: "Kottarakkara",
    members: 5,
  };

  const theme =
    card.type === "APL"
      ? "from-blue-700 to-blue-500"
      : card.type === "BPL"
      ? "from-rose-700 to-pink-500"
      : "from-yellow-600 to-amber-400";

  return (
    <div className="flex bg-slate-100 min-h-screen">

      <Sidebar />

      <div className="flex-1">

        <Navbar />

        <div className="p-8">

          <h1 className="text-4xl font-bold mb-8">
            Digital Ration Card
          </h1>

          <div className={`bg-gradient-to-r ${theme} text-white rounded-3xl shadow-2xl p-8 max-w-5xl`}>

            <div className="flex justify-between">

              <div>

                <h1 className="text-3xl font-bold">
                  🇮🇳 Government of Kerala
                </h1>

                <p className="text-blue-100">
                  Civil Supplies Department
                </p>

              </div>

              <div className="text-right">

                <h2 className="font-bold">
                  DIGITAL RATION CARD
                </h2>

                <p>
                  {card.type}
                </p>

              </div>

            </div>

            <hr className="my-6 border-white/30"/>

            <div className="grid md:grid-cols-3 gap-8">

              <div className="flex flex-col items-center">

                <div className="w-36 h-36 rounded-full bg-white flex items-center justify-center text-6xl">

                  👩

                </div>

                <p className="mt-4">
                  Female Head of Family
                </p>

              </div>

              <div className="space-y-3">

                <h2 className="text-2xl font-bold">
                  {card.head}
                </h2>

                <p>
                  Card Number :
                  <br />
                  <b>{card.number}</b>
                </p>

                <p>
                  Gender :
                  <b> {card.gender}</b>
                </p>

                <p>
                  District :
                  <b> {card.district}</b>
                </p>

                <p>
                  Taluk :
                  <b> {card.taluk}</b>
                </p>

                <p>
                  Members :
                  <b> {card.members}</b>
                </p>

              </div>

              <div className="flex flex-col items-center">

                <div className="w-40 h-40 bg-white rounded-xl flex items-center justify-center text-black text-6xl">

                  ▣

                </div>

                <p className="mt-3">
                  QR Verification
                </p>

              </div>

            </div>

          </div>

          <div className="mt-8 flex gap-4">

            <button className="bg-blue-700 hover:bg-blue-800 text-white px-8 py-4 rounded-xl">
              📄 Download PDF
            </button>

            <button className="bg-green-700 hover:bg-green-800 text-white px-8 py-4 rounded-xl">
              🖨 Print Card
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default DigitalCard;