import styles from "./Modal.module.css";
import icon from "../../assets/ic_x_white.svg";
export const Modal = ({ onClose }) => {
  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div>
          <h2>Congratulations! </h2>
          <p>Your order has been successfully placed on the website.</p>
          <p> A manager will contact you shortly to confirm your order.</p>
        </div>

        <img onClick={onClose} src={icon} alt="" />
      </div>
    </div>
  );
};
