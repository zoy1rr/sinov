import Mobile from '../../components/mobile/Mobile';
import styles from './savat.module.css';
import { FaTrashAlt } from 'react-icons/fa';
import { FaHome, FaShoppingCart } from 'react-icons/fa';

function Savat() {


    return (
        <div className={styles.container}>


            <header className={styles.header}>
                <a href="/" className={styles.left_home}><i class="fa-solid fa-angle-left"></i></a>
                <a href="/" className={styles.homeLink}>
                    <FaHome className={styles.icon} /> Bosh sahifa
                </a>
                <div className={styles.cartTitle}>
                    <FaShoppingCart /> Savat

                </div>
            </header>


            <div className={styles.cart}>

            </div>

            <div className={styles.total}>
                <p>Jami: <span>$240</span></p>
                <button className={styles.checkoutBtn}>To‘lovga o‘tish</button>
            </div>

            <Mobile />
        </div>
    );
}

export default Savat;
