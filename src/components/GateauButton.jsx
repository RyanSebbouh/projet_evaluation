import { useState } from "react";
import cookieImg from "../assets/Gateau.webp";

function GateauButton({ onClick }) {
  const [clicked, setClicked] = useState(false);

  const handleClick = () => {
    setClicked(true);
    onClick();
    setTimeout(() => setClicked(false), 100);
  };

  return (
    <button className="cookie-button" onClick={handleClick}>
      <img
        src={cookieImg}
        alt="Cookie"
        className={`cookie-image ${clicked ? "clicked" : ""}`}
      />
    </button>
  );
}

export default GateauButton;