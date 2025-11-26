import { useState, useRef, useEffect } from "react";
import { executeCommand } from "../../api/commands";
import { useNotificationsStore } from "../../state/useNotificationsStore";

export default function TerminalWindow() {
  const [history, setHistory] = useState<string[]>([
    "[Spectre] offsecctl ai plan --scope 10.10.0.0/24",
  ]);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [history]);

  const runCommand = async () => {
    if (!input.trim()) return;
    const command = input.trim();
    setCommandHistory((prev) => [...prev, command]);
    setHistory((prev) => [...prev, `$ ${command}`]);
    setInput("");
    setHistoryIndex(-1);
    setBusy(true);
    try {
      const data = await executeCommand(command);
      setHistory((prev) => [...prev, data.output ?? "[Erreur backend]"]);
      if (data.mission_id) {
        setHistory((prev) => [...prev, `Mission ID: ${data.mission_id}`]);
        addNotification({
          title: "Commande exécutée",
          message: `Mission ID: ${data.mission_id}`,
          level: "success",
        });
      }
    } catch (err) {
      const errorMsg = String(err);
      setHistory((prev) => [...prev, `Erreur: ${errorMsg}`]);
      addNotification({
        title: "Erreur d'exécution",
        message: errorMsg,
        level: "error",
      });
    } finally {
      setBusy(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      runCommand();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const newIndex =
          historyIndex === -1
            ? commandHistory.length - 1
            : Math.max(0, historyIndex - 1);
        setHistoryIndex(newIndex);
        setInput(commandHistory[newIndex]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex >= 0) {
        const newIndex = historyIndex + 1;
        if (newIndex >= commandHistory.length) {
          setHistoryIndex(-1);
          setInput("");
        } else {
          setHistoryIndex(newIndex);
          setInput(commandHistory[newIndex]);
        }
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      // Basic autocomplete for common commands
      const commonCommands = [
        "offsecctl",
        "offsecctl status",
        "offsecctl ai plan",
        "offsecctl ai run",
        "offsecctl profile",
      ];
      const matches = commonCommands.filter((cmd) =>
        cmd.startsWith(input.trim()),
      );
      if (matches.length === 1) {
        setInput(matches[0] + " ");
      } else if (matches.length > 1) {
        // Show suggestions (could be enhanced with a dropdown)
        const longestMatch = matches.reduce((a, b) =>
          a.length > b.length ? a : b,
        );
        setInput(longestMatch);
      }
    }
  };

  return (
    <div className="terminal-window">
      <div className="window-help-banner">
        <p>
          💡 <strong>Terminal Rouge:</strong> Exécutez des commandes offsecctl pour contrôler le système. 
          Utilisez les flèches ↑↓ pour naviguer dans l'historique et Tab pour l'autocomplétion.
          <span style={{ marginLeft: "1rem", color: "var(--color-text-tertiary)" }}>
            {busy ? "⏳ Exécution..." : "✓ Prêt"}
          </span>
        </p>
      </div>
      <div className="terminal-output" ref={outputRef}>
        {history.length <= 1 ? (
          <div className="terminal-welcome">
            <p>🚀 <strong>Helix Terminal</strong></p>
            <p>Prêt pour les commandes offsecctl...</p>
            <p className="terminal-hint">💡 Tapez une commande ci-dessous ou choisissez-en une ci-dessous</p>
            <div className="terminal-suggestions">
              <p className="suggestions-title">📋 Commandes disponibles:</p>
              <ul>
                <li>
                  <code>offsecctl status</code>
                  <span className="cmd-desc"> - Affiche l'état du système et les missions actives</span>
                </li>
                <li>
                  <code>offsecctl ai plan --scope &lt;CIDR&gt;</code>
                  <span className="cmd-desc"> - Crée un nouveau plan d'attaque IA pour une plage IP</span>
                </li>
                <li>
                  <code>offsecctl ai run &lt;plan_id&gt;</code>
                  <span className="cmd-desc"> - Exécute un plan d'attaque existant</span>
                </li>
                <li>
                  <code>offsecctl profile list</code>
                  <span className="cmd-desc"> - Liste tous les profils utilisateur disponibles</span>
                </li>
              </ul>
              <p className="terminal-tips">
                <strong>Astuces:</strong> Utilisez ↑↓ pour l'historique, Tab pour l'autocomplétion, Ctrl+C pour annuler
              </p>
            </div>
          </div>
        ) : (
          history.map((line, idx) => {
            const isCommand = line.startsWith("$ ");
            const isError = line.includes("Erreur");
            return (
              <pre
                key={idx}
                className={`terminal-line ${isCommand ? "terminal-command" : ""} ${
                  isError ? "terminal-error" : ""
                }`}
              >
                {line}
              </pre>
            );
          })
        )}
      </div>
      <div className="terminal-input">
        <span className="terminal-prompt">$</span>
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            setHistoryIndex(-1);
          }}
          onKeyDown={handleKeyDown}
          placeholder="offsecctl ..."
          disabled={busy}
          autoFocus
        />
        <button onClick={runCommand} disabled={busy} className="terminal-run-btn">
          {busy ? "⏳" : "▶"}
        </button>
      </div>
    </div>
  );
}


