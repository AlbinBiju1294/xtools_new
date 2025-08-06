import { useState } from "react";
import styles from "./QrCode.module.css";
import noData from "../../assets/nodata.svg";
import DownloadIcon from "@mui/icons-material/Download";
import FileCopyIcon from "@mui/icons-material/FileCopy";
import axios, { AxiosError } from "axios";

const QrCode = () => {
  const [text, setText] = useState("");
  const [qrCodeUrl, setQrCodeUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const generateQRCode = async (event: any) => {
    try {
      setQrCodeUrl(null);
      setLoading(true);
      const response = await axios.post(
        "https://xtools-dev-channelfunctions.azurewebsites.net/api/xtools_channelfunctions_middleware",
        {
          WorkerFunction: "qr",
          QrGenerationText: "test",
        },
        {
          responseType:"blob"
        }
      );
      if (response.status === 200) {
        const qrCodeBlobUrl = URL.createObjectURL(response.data);
        setLoading(false);
        console.log("url", qrCodeBlobUrl);
        setQrCodeUrl(qrCodeBlobUrl);
      }
    } catch (error: unknown) {
      setLoading(false);
      const axiosError = error as AxiosError;
      console.error(axiosError);
      if (axiosError.response && axiosError.response.data) {
        const errorData = axiosError.response.data as { error: string };
      }
    }
  };

  const isDarkModeOn = false;
  return (
    <div className=" flex items-center justify-center gap-10 h-[80vh]">
      <div
        className={` ${styles.qrInnerDiv} w-[50%] flex flex-col justify-center gap-7`}
      >
        <label
          htmlFor=""
          className={`${isDarkModeOn ? "text-white" : "text-primary"} text-xs`}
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
          onClick={(e) => generateQRCode(e)}
        >
          Generate QR code
        </button>
      </div>
      <div className={` ${styles.qrInnerDiv} w-[30%] flex flex-col gap-8`}>
        {qrCodeUrl?<img src={qrCodeUrl} width={'100%'}  alt="QR Code" />:<img src={noData} alt='nodata' width={400}></img>}
        <div className=" flex gap-5 justify-center">
          <button
            className={`${styles.downloadButton} flex gap-1 justify-center items-center`}
          >
            <DownloadIcon />
            Download
          </button>
          <button
            className={`${styles.copyButton} flex gap-2 justify-center items-center`}
          >
            <FileCopyIcon fontSize="small" />
            Copy
          </button>
        </div>
      </div>
    </div>
  );
};

export default QrCode;
