import { useNotificationsStore } from "../state/useNotificationsStore";
import { useDesktopStore } from "../state/useDesktopStore";

export default function NotificationCenter() {
  const { items, isOpen, dismiss, dismissAll } = useNotificationsStore();
  const openApp = useDesktopStore((state) => state.openApp);

  const handleAction = (action: () => void, orbit?: string) => {
    action();
    if (orbit === "recon") openApp("recon");
    else if (orbit === "exploit") openApp("exploit");
    else if (orbit === "post") openApp("postops");
    else if (orbit === "ai" || orbit === "core") openApp("ai");
  };

  const unreadCount = items.length;

  return (
    <aside className={`notification-center ${isOpen ? "open" : ""}`}>
      <header>
        <div>
          <h3>Centre des notifications</h3>
          <span className="notification-count">{unreadCount} événements</span>
        </div>
        {items.length > 0 && (
          <button className="btn-dismiss-all" onClick={dismissAll}>
            Tout effacer
          </button>
        )}
      </header>
      <div className="notification-list">
        {items.length === 0 ? (
          <div className="notification-empty">
            <p>En attente des premiers flux...</p>
            <small>Toutes les notifications apparaîtront ici</small>
          </div>
        ) : (
          items.map((item) => {
            const timeAgo = Math.floor((Date.now() - item.timestamp) / 1000);
            const timeStr =
              timeAgo < 60
                ? `${timeAgo}s`
                : timeAgo < 3600
                  ? `${Math.floor(timeAgo / 60)}m`
                  : `${Math.floor(timeAgo / 3600)}h`;

            return (
              <article
                key={item.id}
                className={`notification-card notification-${item.level ?? "info"}`}
              >
                <div className="notification-content">
                  <div className="notification-header">
                    <strong>{item.title}</strong>
                    <span className="notification-time">{timeStr}</span>
                  </div>
                  <p>{item.message}</p>
                  {item.orbit && (
                    <small className="notification-orbit">
                      {item.orbit.toUpperCase()}
                    </small>
                  )}
                  {item.actions && item.actions.length > 0 && (
                    <div className="notification-actions">
                      {item.actions.map((action, idx) => (
                        <button
                          key={idx}
                          className="notification-action-btn"
                          onClick={() => handleAction(action.action, item.orbit)}
                        >
                          {action.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <button
                  className="notification-dismiss"
                  onClick={() => dismiss(item.id)}
                  aria-label="Fermer"
                >
                  ×
                </button>
              </article>
            );
          })
        )}
      </div>
    </aside>
  );
}


