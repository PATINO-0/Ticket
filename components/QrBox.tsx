"use client";

import { QRCodeCanvas } from "qrcode.react";

export default function QrBox({ value }: { value: string }) {
  return (
    <div className="h-[210px] w-[210px] rounded-[6px] bg-white border-[14px] border-navy shadow-[0_0_0_4px_#0D1B45_inset] flex items-center justify-center">
      <QRCodeCanvas
        value={value}
        size={180}
        level="H"
        includeMargin={false}
        bgColor="#FFFFFF"
        fgColor="#0D1B45"
      />
    </div>
  );
}
