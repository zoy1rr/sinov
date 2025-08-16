import Mobile from "../../components/mobile/Mobile";
import styles from "./qidirish.module.css";
import { FaSearch } from "react-icons/fa";

function Qidirish() {
    return (
        <div className={styles.qidirish_container}>


            <div className={styles.search_box}>
                <FaSearch className={styles.search_icon} />
                <input type="text" placeholder="Mahsulot qidirish..." />
            </div>


            <div className={styles.filter_buttons}>
                <button className={styles.active}>Barchasi</button>
                <button>Telefonlar</button>
                <button>Aksessuarlar</button>
            </div>





            <Mobile />
        </div>
    );
}

export default Qidirish;
