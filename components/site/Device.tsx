/**
 * A modern phone: metal edge, side buttons, camera cutout and status bar.
 * No brand marks. `over` puts the status bar on top of a photo, in white.
 */
export default function Device({ children, over = false }: { children: React.ReactNode; over?: boolean }) {
  return (
    <div className="device">
      <i className="device-key left-0 top-[17%] h-[4%]" />
      <i className="device-key left-0 top-[24.5%] h-[7.5%]" />
      <i className="device-key left-0 top-[34%] h-[7.5%]" />
      <i className="device-key right-0 top-[27%] h-[12%]" />
      <div className="device-body">
        <div className="device-glass">
          {children}
          <div className={`device-status ${over ? "text-white" : "text-ink"}`} aria-hidden="true">
            <span>9:41</span>
            <i className="device-camera" />
            <span className="flex items-center gap-[0.35em]">
              <svg viewBox="0 0 18 12" className="h-[0.72em]" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5.5" width="3" height="6.5" rx="1" /><rect x="10" y="3" width="3" height="9" rx="1" /><rect x="15" y="0" width="3" height="12" rx="1" /></svg>
              <svg viewBox="0 0 17 12" className="h-[0.75em]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M1.5 4.2a10 10 0 0 1 14 0M4.3 7.2a6 6 0 0 1 8.4 0" /><circle cx="8.5" cy="10.3" r="0.9" fill="currentColor" stroke="none" /></svg>
              <svg viewBox="0 0 27 13" className="h-[0.82em]"><rect x="0.7" y="0.7" width="22.6" height="11.6" rx="3.6" fill="none" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.2" /><rect x="2.4" y="2.4" width="19.2" height="8.2" rx="2.2" fill="currentColor" /><path d="M25 4.4v4.2c.9-.3 1.5-1.1 1.5-2.1S25.9 4.7 25 4.4z" fill="currentColor" fillOpacity="0.5" /></svg>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
