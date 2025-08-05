import AppLayout from "../../components/AppLayout/AppLayout"
import QrCode from "../../components/QrCode/QrCode"
import styles from './QrCodePage.module.css'

const QrCodePage = () => {
  return (
    <AppLayout>
        <div className={` ${styles.qrMainArea} min-h-[80vh] w-[100%]`}>
          <QrCode/>
        </div>
    </AppLayout>
  )
}

export default QrCodePage