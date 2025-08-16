import React from "react";
import Footer from "../../components/footer/Footer";
import Header from "../../components/header/Header";
import Headerr from "../../components/headerr/Headerr";
import Mobile from "../../components/mobile/Mobile";
import styles from "./home.module.css";
import Silider from "../../components/silider/Silider";
import Headerbottom from "../../components/bottomheader/Headerbottom";
import { useNavigate } from "react-router-dom";

import Card from "../card/Card";
Card


function Home() {
    const navigate = useNavigate();

    return (
        <div>
            <Headerr />
            <Header />
            <hr />
            <Headerbottom />
            <Silider />


            <div className={styles.container}>
                <div className={styles.katalog}>

                    <div className={styles.card} onClick={() => navigate("/men")}>
                        <div className={styles.katalog_img}>
                            <img src="./a.jpg" alt="" />
                        </div>
                        <p>Erkaklar kiyimi</p>
                    </div>

                    <div className={styles.card}>
                        <div className={styles.katalog_img}>
                            <img src="./b.webp" alt="" />
                        </div>
                        <p>Ayollar kiyimi</p>
                    </div>

                    <div className={styles.card}>
                        <div className={styles.katalog_img}>
                            <img src="./c.webp" alt="" />
                        </div>
                        <p>Aksessuarlar</p>
                    </div>
                </div>
            </div>

            <div className={styles.container}>
                <h1 className={styles.h1}>Hammasi<i class="fa-solid fa-angle-right"></i></h1>
            </div>

            <div className={styles.container}>
                <div className={styles.box}>
                    <Card></Card>
                    <Card></Card>
                    <Card></Card>
                    <Card></Card>
                </div>
            </div>


            <Mobile className={styles.a} />
            <Footer />
        </div>
    );
}

export default Home;
