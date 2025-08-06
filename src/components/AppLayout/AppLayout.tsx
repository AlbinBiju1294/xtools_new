import LowerNavbar from "../../components/LowerNavbar/LowerNavbar";
import Footer from "../Footer/Footer";
import styles from "./AppLayout.module.css";

interface LayoutProps {
  children: React.ReactNode;
  isReloading?: boolean;
}

const AppLayout: React.FC<LayoutProps> = ({ children }) => {

  return (
    <>
      <LowerNavbar />
      {children}
      <Footer/>
    </>
  );
};

export default AppLayout;
