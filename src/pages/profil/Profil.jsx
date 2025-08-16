import { useState } from 'react';
import Mobile from '../../components/mobile/Mobile';
import styles from './profil.module.css';

function Profil() {
    const [avatar, setAvatar] = useState("https://i.pinimg.com/originals/b7/5b/29/b75b29441bbd967deda4365441497221.png");

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setAvatar(URL.createObjectURL(file));
        }
    };

    return (
        <div className={styles.container}>
            {/* Header */}
            <header className={styles.header}>
                <a href="/" className={styles.backBtn}>←</a>
                <h1 className={styles.title}>Mening Profilim</h1>
            </header>

            {/* Profile Card */}
            <div className={styles.profileCard}>
                <div className={styles.avatarWrapper}>
                    <label htmlFor="avatarUpload" className={styles.avatarLabel}>
                        <img
                            src={avatar}
                            alt="Profil rasmi"
                            className={styles.avatar}
                        />
                        <span className={styles.uploadText}>📷</span>
                    </label>
                    <input
                        type="file"
                        id="avatarUpload"
                        accept="image/*"
                        onChange={handleImageChange}
                        className={styles.fileInput}
                    />
                </div>
                <h2 className={styles.name}>User</h2>
                <p className={styles.status}>Do‘kon a'zosi • Premium</p>
            </div>

            {/* Action Menu */}
            <div className={styles.menu}>
                <button className={styles.menuItem}>📦 Buyurtmalarim</button>
                <button className={styles.menuItem}>🏠 Manzillarim</button>
                <button className={styles.menuItem}>⚙️ Hisob sozlamalari</button>
                <button className={`${styles.menuItem} ${styles.logout}`}>🚪 Chiqish</button>
            </div>

            <Mobile />
        </div>
    );
}

export default Profil;
