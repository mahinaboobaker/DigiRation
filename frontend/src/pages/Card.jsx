import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function Card() {

  const cardType = "APL"; // APL | BPL | AAY

  const cardTheme =
    cardType === "APL"
      ? "from-blue-900 via-blue-700 to-blue-500"
      : cardType === "BPL"
      ? "from-rose-900 via-rose-700 to-pink-500"
      : "from-yellow-700 via-yellow-500 to-yellow-300";

  return (
    <div className="flex bg-slate-100 min-h-screen">

      <Sidebar />

      <div className="flex-1">

        <Navbar />

        <div className="p-8">

          <div className="flex justify-between items-center mb-8">

            <div>

              <h1 className="text-4xl font-bold text-blue-800">
                Digital Ration Card
              </h1>

              <p className="text-gray-500 mt-2">
                Government of Kerala • Civil Supplies Department
              </p>

            </div>

            <div className="flex gap-4">

              <button className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-xl font-bold">
                Download PDF
              </button>

              <button className="bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-xl font-bold">
                Print
              </button>

            </div>

          </div>

          <div
            className={`max-w-5xl mx-auto rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-r ${cardTheme} text-white`}
          >

            <div className="p-8">

              <div className="flex justify-between items-start">

                <div>

                  <h2 className="text-3xl font-bold">
                    🇮🇳 Government of Kerala
                  </h2>

                  <p className="text-lg mt-2">
                    Civil Supplies Department
                  </p>

                  <span className="inline-block mt-4 bg-white/20 px-4 py-2 rounded-full font-bold">
                    {cardType} CARD
                  </span>

                </div>

                <div className="bg-white text-black rounded-xl p-4 text-center">

                  <div className="text-6xl">
                    ▣
                  </div>

                  <p className="text-xs mt-2">
                    QR Verification
                  </p>

                </div>

              </div>

              <hr className="my-8 border-white/20" />

              <div className="grid md:grid-cols-2 gap-10">

                {/* Card Holder */}

                <div>

                  <h3 className="text-xl font-bold mb-4">
                    🪪 Official Card Holder
                  </h3>

                  <div className="bg-white/10 rounded-2xl p-5">

                    <div className="flex gap-5">

                      <div className="w-24 h-24 rounded-full bg-white text-pink-600 flex items-center justify-center text-5xl">

                        👩

                      </div>

                      <div>

                        <h2 className="text-2xl font-bold">
                          Fathima Aboobaker
                        </h2>

                        <p>
                          Mother
                        </p>

                        <span className="inline-block mt-2 bg-green-500 px-3 py-1 rounded-full text-sm">
                          Verified Card Holder
                        </span>

                      </div>

                    </div>

                  </div>

                </div>

                {/* Card Details */}

                <div>

                  <h3 className="text-xl font-bold mb-4">
                    Card Details
                  </h3>

                  <div className="space-y-3">

                    <p>
                      <b>Card Number :</b> KL-2026-000123
                    </p>

                    <p>
                      <b>District :</b> Kollam
                    </p>

                    <p>
                      <b>Taluk :</b> Kottarakkara
                    </p>

                    <p>
                      <b>Panchayat :</b> Pallarimangalam
                    </p>

                    <p>
                      <b>Members :</b> 5
                    </p>

                    <p>
                      <b>Status :</b> Active
                    </p>

                  </div>

                </div>

              </div>

              <hr className="my-8 border-white/20" />

              <h3 className="text-2xl font-bold mb-5">
                Family Members
              </h3>

              <div className="grid md:grid-cols-2 gap-4">

                {[
                  "Fathima Aboobaker (Mother)",
                  "Mahin Aboobaker (Son)",
                  "Aboobaker (Father)",
                  "Amina (Grandmother)",
                  "Nihal (Brother)"
                ].map((member) => (

                  <div
                    key={member}
                    className="bg-white/10 rounded-xl p-4 flex justify-between items-center"
                  >

                    <span>
                      {member}
                    </span>

                    <span className="bg-green-500 px-3 py-1 rounded-full text-sm">
                      Verified
                    </span>

                  </div>

                ))}

              </div>

              <div className="mt-10 bg-white/10 rounded-2xl p-5">

                <h3 className="text-xl font-bold mb-3">
                  Security Features
                </h3>

                <ul className="space-y-2">

                  <li>✅ QR Code Verification</li>

                  <li>✅ Government Digital Signature</li>

                  <li>✅ Encrypted Citizen Data</li>

                  <li>✅ Online Authentication</li>

                </ul>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Card;