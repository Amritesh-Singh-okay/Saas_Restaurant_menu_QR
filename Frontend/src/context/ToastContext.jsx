import { useState } from "react";
import { Icon } from "../components/UI";
import { ToastContext } from "./useToast";

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  function dismiss(id) {
    setToasts(prev => prev.filter(item => item.id !== id));
  }

  function show(message, type) {
    const id = Date.now() + Math.random();
    setToasts([{ id, message, type }]);
    setTimeout(() => dismiss(id), 3500);
  }

  const toast = {
    success: message => show(message, "success"),
    error: message => show(message, "error"),
    info: message => show(message, "info"),
  };

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <div className="toasts" aria-live="polite">
        {toasts.map(({ id, message, type }) => (
          <div key={id} className={"paper toast " + type}>
            <Icon name={type === "error" ? "close" : "check"} />
            <span>{message}</span>
            <button className="icon-button" onClick={() => dismiss(id)} aria-label="Dismiss"><Icon name="close" size={17} /></button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
