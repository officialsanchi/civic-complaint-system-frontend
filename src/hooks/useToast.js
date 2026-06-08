import { useState } from "react";

let toastTimeout;

export function useToast() {
  const [msg, setMsg] = useState("");
  const [visible, setVisible] = useState(false);

  const show = (m) => {
    setMsg(m);
    setVisible(true);
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => setVisible(false), 2800);
  };

  return { msg, visible, show };
}