import { useState, useRef, useEffect } from "react";
import { useClipboardStore } from "../../state/useClipboardStore";
import { useNotificationsStore } from "../../state/useNotificationsStore";

interface TextEditorProps {
  initialContent?: string;
  fileName?: string;
}

export default function TextEditorWindow({ initialContent = "", fileName = "nouveau_fichier.txt" }: TextEditorProps) {
  const [content, setContent] = useState(initialContent);
  const [isModified, setIsModified] = useState(false);
  const [cursorPos, setCursorPos] = useState({ line: 1, col: 1 });
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (content !== initialContent) {
      setIsModified(true);
    } else {
      setIsModified(false);
    }
  }, [content, initialContent]);

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
    updateCursorPos(e.target);
  };

  const updateCursorPos = (textarea: HTMLTextAreaElement) => {
    const textBeforeCursor = textarea.value.substring(0, textarea.selectionStart);
    const lines = textBeforeCursor.split("\n");
    setCursorPos({
      line: lines.length,
      col: lines[lines.length - 1].length + 1,
    });
  };

  const copyToClipboard = useClipboardStore((state) => state.copy);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "s") {
      e.preventDefault();
      handleSave();
    }
    // Ctrl+C pour copier dans notre clipboard store
    if ((e.ctrlKey || e.metaKey) && e.key === "c") {
      const textarea = e.currentTarget;
      const selectedText = textarea.value.substring(
        textarea.selectionStart,
        textarea.selectionEnd
      );
      if (selectedText) {
        copyToClipboard(selectedText);
      }
    }
  };

  const addNotification = useNotificationsStore((state) => state.addNotification);

  const handleSave = () => {
    // Simuler la sauvegarde
    setIsModified(false);
    // Ici on pourrait appeler une API pour sauvegarder
    // Pour l'instant, on simule juste la sauvegarde
    addNotification({
      title: "Fichier enregistré",
      message: `${fileName} a été enregistré avec succès`,
      level: "success",
    });
  };

  const lineCount = content.split("\n").length;
  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;

  return (
    <div className="text-editor-window">
      <div className="editor-toolbar">
        <div className="editor-toolbar-left">
          <span className="editor-filename">
            {fileName} {isModified && "●"}
          </span>
        </div>
        <div className="editor-toolbar-right">
          <button onClick={handleSave} className="btn-save" title="Ctrl+S">
            💾 Enregistrer
          </button>
        </div>
      </div>

      <div className="editor-statusbar">
        <span>Ligne {cursorPos.line}, Colonne {cursorPos.col}</span>
        <span>{lineCount} ligne(s)</span>
        <span>{wordCount} mot(s)</span>
        <span>{content.length} caractère(s)</span>
      </div>

      <div className="editor-content">
        <div className="editor-line-numbers">
          {Array.from({ length: lineCount }, (_, i) => (
            <div key={i} className={i + 1 === cursorPos.line ? "active" : ""}>
              {i + 1}
            </div>
          ))}
        </div>
        <textarea
          ref={textareaRef}
          value={content}
          onChange={handleContentChange}
          onKeyDown={handleKeyDown}
          onSelect={(e) => updateCursorPos(e.currentTarget)}
          className="editor-textarea"
          placeholder="Commencez à taper..."
          spellCheck={false}
        />
      </div>
    </div>
  );
}






