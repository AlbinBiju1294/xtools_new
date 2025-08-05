import { Route, Routes } from "react-router";
import QrCodePage from "./pages/QrCodePage/QrCodePage";

const App = () => {
  return (
    <>
      <Routes>
        <Route index element={<QrCodePage/>} />
        <Route
          path="/ocr"
          element={
            <div>Ocr</div>
          }
        />
        <Route path="*" element={<div>error</div>} />
      </Routes>
    </>
  );
};

export default App;
