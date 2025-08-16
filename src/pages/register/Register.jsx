import { useState } from 'react';
import { FaUser, FaEnvelope, FaLock, FaEye, FaEyeSlash } from 'react-icons/fa';
import styles from './register.module.css';
import Mobile from '../../components/mobile/Mobile';
Mobile

function Register() {
    const [showPwd, setShowPwd] = useState(false);
    const [showConfirmPwd, setShowConfirmPwd] = useState(false);

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <h1 className={styles.title}>Ro‘yxatdan o‘tish</h1>
                <p className={styles.subtitle}>Yangi hisob yarating va xaridni boshlang</p>

                <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
                    {/* Ism */}
                    <div className={styles.inputGroup}>
                        <FaUser className={styles.icon} />
                        <input
                            type="text"
                            placeholder="To‘liq ism"
                            required
                        />
                    </div>

                    {/* Email */}
                    <div className={styles.inputGroup}>
                        <FaEnvelope className={styles.icon} />
                        <input
                            type="email"
                            placeholder="Email manzil"
                            required
                        />
                    </div>

                    {/* Parol */}
                    <div className={styles.inputGroup}>
                        <FaLock className={styles.icon} />
                        <input
                            type={showPwd ? 'text' : 'password'}
                            placeholder="Parol"
                            required
                        />
                        <button
                            type="button"
                            className={styles.eyeBtn}
                            onClick={() => setShowPwd(!showPwd)}
                        >
                            {showPwd ? <FaEyeSlash /> : <FaEye />}
                        </button>
                    </div>

                    {/* Parol tasdiqlash */}
                    <div className={styles.inputGroup}>
                        <FaLock className={styles.icon} />
                        <input
                            type={showConfirmPwd ? 'text' : 'password'}
                            placeholder="Parolni tasdiqlash"
                            required
                        />
                        <button
                            type="button"
                            className={styles.eyeBtn}
                            onClick={() => setShowConfirmPwd(!showConfirmPwd)}
                        >
                            {showConfirmPwd ? <FaEyeSlash /> : <FaEye />}
                        </button>
                    </div>

                    <button className={styles.submitBtn} type="submit">
                        Ro‘yxatdan o‘tish
                    </button>
                </form>

                <p className={styles.footerText}>
                    Hisobingiz bormi? <a href="/login">Kirish</a>
                </p>
            </div>
            <Mobile></Mobile>
        </div>
    );
}

export default Register;
