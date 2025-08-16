import { FaHeart, FaShoppingCart } from "react-icons/fa";
import styles from "./card.module.css";

function Card() {
    return (
        <div className={styles.container}>
            {/* 1-card */}
            <div className={styles.card}>
                <div className={styles.imageBox}>
                    <div className={styles.mahsulot}>
                        <img src="./mencloting.webp" alt="Mahsulot" />
                    </div>
                    <button className={styles.likeBtn}>
                        <FaHeart />
                    </button>
                </div>
                <div className={styles.content}>
                    <h2 className={styles.title}>iPhone 13</h2>
                    <span>Sviter-jemfer</span>
                    <p className={styles.price}>7 890 000 so'm</p>
                    <button className={styles.cartBtn}>
                        <FaShoppingCart /> Savatga qo‘shish
                    </button>
                </div>
            </div>



        </div>
    );
}

export default Card;
