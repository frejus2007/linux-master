import Dock from "./Dock";
import Taskbar from "./Taskbar";
import WindowManager from "./WindowManager";
import NotificationCenter from "./NotificationCenter";
import HelpPanel from "./HelpPanel";
import { usePreferencesStore } from "../state/usePreferencesStore";

export default function DesktopShell() {
  const theme = usePreferencesStore((state) => state.theme);

  return (
    <div className={`desktop-shell theme-${theme}`}>
      <div className="desktop-wallpaper">
        <div className="kali-pattern" />
        <svg className="kali-logo" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="kaliGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{stopColor: "#7E2E84", stopOpacity: 0.8}} />
              <stop offset="50%" style={{stopColor: "#00D9FF", stopOpacity: 0.6}} />
              <stop offset="100%" style={{stopColor: "#5578EB", stopOpacity: 0.8}} />
            </linearGradient>
          </defs>
          <path d="M100 20 L140 60 L120 60 L120 100 L80 100 L80 60 L60 60 Z" fill="url(#kaliGrad)" opacity="0.15" />
          <circle cx="100" cy="100" r="40" fill="none" stroke="url(#kaliGrad)" strokeWidth="2" opacity="0.2" />
          <circle cx="100" cy="100" r="60" fill="none" stroke="url(#kaliGrad)" strokeWidth="1" opacity="0.1" />
        </svg>
      </div>
      <Taskbar />
      <Dock />
      <WindowManager />
      <NotificationCenter />
      <HelpPanel />
    </div>
  );
}


