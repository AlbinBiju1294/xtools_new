import { useState } from "react";
import { useLocation, useNavigate } from "react-router";
import xToolsLogo from '../../assets/xtoolslogo.png'
import styles from './LowerNavbar.module.css'

const LowerNavbar = () => {
  const [isToggleOpen, setIsToggleOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <nav className={` ${styles.lowerNavbar} min-h-16 flex flex-col items-center justify-center`}>
      <div className=" w-[89%] h-16 flex items-center justify-between">
        <div className=" flex gap-4 items-center">
          <img
          src={xToolsLogo}
            alt="bankLogo"
            className=" h-8 cursor-pointer"
            onClick={() => {
              window.location.replace("/");
            }}
          />
          <h1 className={styles.siteTitle}>
            xTools
          </h1>
        </div>
        <div className=" flex gap-4">
          <a href="" className={styles.navItem}>qr code generator</a>
          <a href="" className={styles.navItem}>ocr</a>
        </div>
      </div>
      <div
        className={`w-[100%] md:hidden pb-1 px-1 transition-all duration-700 overflow-hidden ${
          isToggleOpen ? "max-h-40" : "max-h-0"
        }`}
      >
        {!(
          true && location.pathname !== "/How-much-can-I-borrow"
        ) && (
          <a
            href="/"
            className="navItem text-xl px-4 py-2 cursor-pointer block"
            onClick={(e) => {
              if (e.button === 0 && !e.metaKey && !e.ctrlKey) {
                e.preventDefault();
                window.location.replace("/");
              }
            }}
          >
            One
          </a>
        )}
        <a
          href="/How-much-can-I-borrow"
          className="navItem text-xl px-4 py-2 cursor-pointer block"
          onClick={(e) => {
            if (e.button === 0 && !e.metaKey && !e.ctrlKey) {
              e.preventDefault();
              navigate("/How-much-can-I-borrow");
            }
          }}
        >
          Two
        </a>
      </div>
    </nav>
  );
};

export default LowerNavbar;
