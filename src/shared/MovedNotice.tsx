import { useState } from "react";
import { useLocation } from "react-router-dom";

const SEEN_KEY = "bulbul-moved-notice-seen";
const NEW_URL = "https://dzigbo.lt/bulbul";

// One-time notice that Bulbul moved to dzigbo.lt/bulbul. Once closed, it isn't shown again.
export const MovedNotice = () => {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(() => {
    try {
      return localStorage.getItem(SEEN_KEY) === null;
    } catch {
      return true;
    }
  });

  if (!open) return null;

  const close = () => {
    try {
      localStorage.setItem(SEEN_KEY, "1");
    } catch {
      // Private mode etc.: it just shows again next time.
    }
    setOpen(false);
  };

  return (
    <div className="modal modal-open z-20" role="dialog" aria-labelledby="moved-notice-title">
      <div className="modal-box">
        <h3 id="moved-notice-title" className="font-bold text-lg">
          Bulbul perkeltas į dzigbo.lt/bulbul 🩵
        </h3>
        <p className="py-4">
          Nuo šiol naudokitės nauja versija adresu{" "}
          <a className="link link-primary" href={NEW_URL + (pathname === "/" ? "/" : pathname)} onClick={close}>
            dzigbo.lt/bulbul
          </a>
          . Šis adresas veiks iki 2027 m. vasario 1 d., po to jį išjungsiu taupydamas infrastruktūros resursus
        </p>
        <div className="modal-action">
          <button className="btn" onClick={close}>
            Supratau
          </button>
          <a className="btn btn-primary" href={NEW_URL + (pathname === "/" ? "/" : pathname)} onClick={close}>
            Eiti į naują versiją
          </a>
        </div>
      </div>
      <div className="modal-backdrop" onClick={close} />
    </div>
  );
};
