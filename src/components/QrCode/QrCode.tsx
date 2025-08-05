import { useState } from "react";
import styles from "./QrCode.module.css";

const QrCode = () => {
  const [text, setText] = useState("");

  const isDarkModeOn = false;
  return (
    <div className=" flex items-center justify-center gap-10 h-[80vh]">
      <div className={` ${styles.qrInnerDiv} w-[50%] flex flex-col justify-center gap-7`}>
          <label
            htmlFor=""
            className={`${
              isDarkModeOn ? "text-white" : "text-primary"
            } text-xs`}
          >
            Enter your text here:
          </label>
          <input
            className={`${
              isDarkModeOn
                ? `text-white ${styles.glassinputbg}`
                : `text-darkerblue ${styles.glassinputbgblue}`
            } outline-none border-none h-32 pl-[20px] rounded-md text-xs `}
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter text"
          />
          <button
            className={` btn ${
              isDarkModeOn ? "bg-newprimary" : " bg-blue-400"
            } w-[40%] h-10 text-white rounded-md text-xs`}
          >
            Generate QR code
          </button>
      </div>
      <div className={` ${styles.qrInnerDiv} w-[30%]`}></div>
    </div>
  );
};

export default QrCode;
