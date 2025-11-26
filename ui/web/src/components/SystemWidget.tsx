import { useEffect, useState } from "react";
import { usePreferencesStore } from "../state/usePreferencesStore";
import { API_URL } from "../config";

interface Metrics {
  cpu: number;
  vpn: "connected" | "disconnected";
}

export default function SystemWidget() {
  const opsec = usePreferencesStore((state) => state.opsecLevel);
  const [metrics, setMetrics] = useState<Metrics>({
    cpu: 0,
    vpn: "connected",
  });

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const res = await fetch(`${API_URL}/healthz`);
        if (res.ok) {
          setMetrics({
            cpu: 30 + Math.random() * 20,
            vpn: "connected",
          });
        }
      } catch {
        setMetrics((prev) => ({ ...prev, vpn: "disconnected" }));
      }
    };
    fetchMetrics();
    const interval = setInterval(fetchMetrics, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="system-widget">
      <div>
        <span>CPU</span>
        <strong>{metrics.cpu.toFixed(0)}%</strong>
      </div>
      <div>
        <span>VPN</span>
        <strong>{metrics.vpn === "connected" ? "ON" : "OFF"}</strong>
      </div>
      <div>
        <span>OPSEC</span>
        <strong>{opsec}</strong>
      </div>
    </div>
  );
}

