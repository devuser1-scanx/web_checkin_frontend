import { SCANX_LOGO_BASE64 } from "../../assets/logo";

export default function Logo() {
  if (SCANX_LOGO_BASE64) {
    return (
      <img
        src={SCANX_LOGO_BASE64}
        alt="ScanX Logo"
        className="h-14 max-w-[280px] object-contain"
      />
    );
  }

  return (
    <div className="text-5xl font-bold tracking-tight">
      <span className="text-scanx-dark">Scan</span>
      <span className="text-scanx-gold">X</span>
    </div>
  );
}