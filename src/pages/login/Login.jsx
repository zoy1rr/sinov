import { useState } from 'react'
import styles from './login.module.css'
import Mobile from '../../components/mobile/Mobile'
import Header from '../../components/header/Header'
Header
Mobile

function Login() {
    const [showPwd, setShowPwd] = useState(false)

    return (
        <div className={styles.konteyner}>

            <div className={styles.karta}>
                <h1 className={styles.sarlavha}>Kirish</h1>
                <p className={styles.tagline}>Hisobingizga kiring va xaridni davom ettiring</p>

                <form className={styles.forma} onSubmit={(e) => e.preventDefault()}>
                    {/* Email yoki telefon */}
                    <div className={styles.maydon}>
                        <label className={styles.yorliq} htmlFor="login">Email yoki telefon</label>
                        <input
                            id="login"
                            type="text"
                            placeholder="example@mail.com"
                            className={styles.kiritish}
                            autoComplete="username"
                            required
                        />
                    </div>

                    {/* Parol */}
                    <div className={styles.maydon}>
                        <label className={styles.yorliq} htmlFor="parol">Parol</label>
                        <div className={styles.parolQuti}>
                            <input
                                id="parol"
                                type={showPwd ? 'text' : 'password'}
                                placeholder="••••••••"
                                className={styles.kiritish}
                                autoComplete="current-password"
                                required
                            />
                            <button
                                type="button"
                                className={styles.parolToggle}
                                onClick={() => setShowPwd((v) => !v)}
                                aria-label={showPwd ? 'Parolni yashirish' : 'Parolni ko‘rsatish'}
                            >
                                {showPwd ? '🙈' : '👁️'}
                            </button>
                        </div>
                    </div>

                    {/* Pastki qator */}
                    <div className={styles.pastkiQator}>
                        <label className={styles.eslabQol}>
                            <input type="checkbox" /> Eslab qol
                        </label>
                        <a href="#" className={styles.unutdingmi}>Parolni unutdingizmi?</a>
                    </div>

                    <button className={styles.tugma} type="submit">Kirish</button>
                </form>

                {/* Ajratkich */}
                <div className={styles.ajratkich}>
                    <span></span>
                    <p>yoki</p>
                    <span></span>
                </div>

                {/* Ijtimoiy kirish (placeholders) */}
                <div className={styles.sociallar}>
                    <button className={styles.social}>
                        <span className={styles.socialIkon}>G</span> Google bilan
                    </button>
                    <button className={styles.social}>
                        <span className={styles.socialIkon}></span> Apple bilan
                    </button>
                </div>

                <p className={styles.pastMatn}>
                    Hisobingiz yo‘qmi? <a href="/register" className={styles.royxatdan}>Ro‘yxatdan o‘ting</a>
                </p>
            </div>
            <Mobile></Mobile>
        </div>
    )
}

export default Login
