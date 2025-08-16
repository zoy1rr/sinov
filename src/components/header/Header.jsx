import { useState } from "react";
import styles from "./header.module.css";
import { FaSearch } from "react-icons/fa";

function Header() {
    const [menyuOchilgan, setMenyuOchilgan] = useState(false);
    const [til, setTil] = useState("uz");

    const tilniTanlash = (e) => {
        setTil(e.target.value);
        console.log("Tanlangan til:", e.target.value);
    };

    return (
        <header className={styles.sarlavha}>
            <div className={styles.container}>


                <div className={styles.belgi}><img src="./logo.png" alt="" /></div>





                <div className={styles.ong}>

                    <div className={styles.qidiruv}>
                        <FaSearch className={styles.icon} />
                        <input type="text" placeholder="Qidirish..." />
                    </div>

                    <a href="/qidirish" className={styles.tanlash}><i class="fa-solid fa-magnifying-glass"></i> Qidirish</a>





                    <a href="/like" className={styles.like}><i class="fa-regular fa-heart" id={styles.like}> </i></a>
                    <a href="/savat" className={styles.like} id={styles.savat}><i class="fa-solid fa-cart-shopping"></i></a>


                    <div></div>
                </div>
            </div>
        </header>
    );
}

export default Header;
