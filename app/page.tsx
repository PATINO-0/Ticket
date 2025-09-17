import QrBox from "../components/QrBox";

export default function Page() {
  const passenger = "Nikita Sharma";
  const seat = "4A";
  const terminal = "D";
  const gate = "32";
  const boarding = "12:40 PM";
  const origin = "BOM";
  const destination = "AMS";

  const qrValue = `Passenger: ${passenger} | Seat: ${seat} | Terminal: ${terminal} | Gate: ${gate} | Boarding: ${boarding} | Flight: ${origin}->${destination}`;

  return (
    <main className="flex min-h-dvh items-center justify-center p-6">
      <div className="ticket w-[1120px] max-w-[96vw]">
        <div className="ticket-grid">
          {/* ==== Columna QR ==== */}
          <div className="p-7 flex items-center justify-center">
            <QrBox value={qrValue} />
          </div>

          {/* ==== Costura ==== */}
          <div className="seam">
            <span className="hole top" />
            <span className="hole bottom" />
          </div>

          {/* ==== Contenido ==== */}
          <div className="px-8 py-6">
            <div className="grid grid-cols-2">
              {/* izquierda */}
              <div>
                <p className="text-[13px] text-[#2E3949] font-semibold">
                  Mumbai,<br />India
                </p>
                <div className="code text-[86px] mt-2">{origin}</div>
                <p className="mt-2 text-[14px] text-label">
                  Wed, July 27<sup>th</sup>
                </p>
                <p className="text-[16px] text-label font-semibold">1:00 AM</p>
              </div>

              {/* derecha */}
              <div className="text-right">
                <p className="text-[13px] text-[#2E3949] font-semibold">
                  Amsterdam,<br />Netherlands
                </p>
                <div className="code text-[86px] mt-2">{destination}</div>
                <p className="mt-2 text-[14px] text-label">
                  Thu, July 27<sup>th</sup>
                </p>
                <p className="text-[16px] text-label font-semibold">8:30 AM</p>
              </div>
            </div>

            {/* avión y línea */}
            <div className="relative my-1 h-8">
              <div className="absolute inset-x-[16%] top-1/2 -translate-y-1/2 border-t border-dashed border-[rgba(170,178,190,.7)]" />
              <svg
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  d="M2 13l8.5-1 8-7c.6-.5 1.5.2 1.1.9l-5.4 8.2-.6 7.3-2.5-5.1L7 17.5l1.7-2.6L2 13z"
                  fill="#0D1B45"
                />
              </svg>
            </div>

            {/* fila inferior */}
            <div className="mt-8 grid grid-cols-5 gap-6">
              <div>
                <p className="text-[13px] text-label">Passenger</p>
                <p className="mt-1 text-[15px] font-semibold text-ink">
                  {passenger}
                </p>
              </div>
              <div>
                <p className="text-[13px] text-label">Seat</p>
                <p className="mt-1 text-[15px] font-semibold text-ink">{seat}</p>
              </div>
              <div>
                <p className="text-[13px] text-label">Terminal</p>
                <p className="mt-1 text-[15px] font-semibold text-ink">{terminal}</p>
              </div>
              <div>
                <p className="text-[13px] text-label">Gate</p>
                <p className="mt-1 text-[15px] font-semibold text-ink">{gate}</p>
              </div>
              <div>
                <p className="text-[13px] text-label">Boarding</p>
                <p className="mt-1 text-[15px] font-semibold text-ink">{boarding}</p>
              </div>
            </div>
          </div>

          {/* ==== Franja Azul ==== */}
          <div className="relative rounded-r-ticket bg-navy text-white">
            <div className="absolute inset-y-0 right-0 flex items-center pr-4">
              <span className="vertical-rl text-[13px] tracking-[0.06em]">
                Boarding Pass
              </span>
            </div>

            {/* peanut */}
            <div className="absolute left-3 top-1/2 -translate-y-1/2 rotate-90">
              <div
                className="h-[14px] w-[28px] rounded-full"
                style={{
                  background: "linear-gradient(180deg,#FFD463,#E3A61C)",
                  boxShadow:
                    "inset 0 1px 0 rgba(255,255,255,.65), 0 1px 0 rgba(0,0,0,.08)"
                }}
              />
            </div>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 rotate-180">
              <span className="vertical-rl font-display text-[13px] tracking-[0.22em]">
                JET AIRWAYS
              </span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
