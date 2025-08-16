import Header from '../../components/header/Header'
import styles from './products.module.css'
Header
function Products() {
    return (
        <div>
            <Header></Header>
            <div className={styles.container}>

                <div className={styles.back}>
                    <button><i class="fa-solid fa-arrow-left"></i></button>
                </div>
                <hr />


                <div className={styles.productBox}>
                    <div className={styles.productimg}>
                        <img src="./iPhone13.jpg" alt="iPhone13" />
                    </div>

                    <div className={styles.Productcard}>
                        <h1>iPhone 13 (128) <button>Starligh</button></h1>
                        <p>1 yil garantiya</p>
                        <h2>7 890 000 so'm</h2>
                        <h3><button><i class="fa-solid fa-check"></i></button> </h3>


                    </div>
                </div>





            </div>
        </div>
    )
}

export default Products
