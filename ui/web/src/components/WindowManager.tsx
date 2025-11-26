import { useMemo } from "react";
import { useDesktopStore } from "../state/useDesktopStore";
import DesktopWindow from "./desktop/DesktopWindow";
import ReconWindow from "./windows/ReconWindow";
import TerminalWindow from "./windows/TerminalWindow";
import SettingsWindow from "./windows/SettingsWindow";
import AIPlannerWindow from "./windows/AIPlannerWindow";
import ExploitWindow from "./windows/ExploitWindow";
import PostOpsWindow from "./windows/PostOpsWindow";
import FileManagerWindow from "./windows/FileManagerWindow";
import TextEditorWindow from "./windows/TextEditorWindow";
import CalculatorWindow from "./windows/CalculatorWindow";
import ProcessManagerWindow from "./windows/ProcessManagerWindow";
import ClipboardWindow from "./windows/ClipboardWindow";
import AttackWizardWindow from "./windows/AttackWizardWindow";
import QuickAttackWindow from "./windows/QuickAttackWindow";
import DashboardWindow from "./windows/DashboardWindow";

// Mapping des composants pour éviter les re-renders
const windowComponents = {
  terminal: TerminalWindow,
  recon: ReconWindow,
  exploit: ExploitWindow,
  postops: PostOpsWindow,
  ai: AIPlannerWindow,
  settings: SettingsWindow,
  files: FileManagerWindow,
  editor: TextEditorWindow,
  calculator: CalculatorWindow,
  processes: ProcessManagerWindow,
  clipboard: ClipboardWindow,
  wizard: AttackWizardWindow,
  quick: QuickAttackWindow,
  dashboard: DashboardWindow,
} as const;

export default function WindowManager() {
  const windows = useDesktopStore((state) => state.windows);
  const focusWindow = useDesktopStore((state) => state.focusWindow);
  const closeWindow = useDesktopStore((state) => state.closeWindow);

  // Mémoriser les fenêtres visibles pour éviter les recalculs
  const visibleWindows = useMemo(
    () => windows.filter((win) => !win.isMinimized),
    [windows]
  );

  return (
    <div className="window-layer" role="application" aria-label="Gestionnaire de fenêtres">
      {visibleWindows.map((win) => {
        const WindowComponent = windowComponents[win.appId];
        return (
          <DesktopWindow
            key={win.id}
            win={win}
            onFocus={() => focusWindow(win.id)}
            onClose={() => closeWindow(win.id)}
          >
            {WindowComponent && <WindowComponent />}
          </DesktopWindow>
        );
      })}
    </div>
  );
}


