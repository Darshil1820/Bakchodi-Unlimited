import "./PortraitScan.css";

type PortraitScanProps = {
  src: string;
  scanning: boolean;
  complete: boolean;
};

export default function PortraitScan({
  src,
  scanning,
  complete,
}: PortraitScanProps) {
  return (
    <div className="portrait-scan" aria-hidden="true">
      <img src={src} alt="" />
      {scanning && !complete && <span className="portrait-scan-beam" />}
      {complete && <span className="portrait-scan-check">✓</span>}
    </div>
  );
}
