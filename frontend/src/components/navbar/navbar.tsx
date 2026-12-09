
import styles from './navbar.module.css'
import { Text } from '../text/text'
import profile from '../../assets/profileIcon.webp'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import type { AppDispatch } from '../../store'
import { logout } from '../../features/login'

export default function Navbar() {
    const navigate = useNavigate()
    const dispatch = useDispatch<AppDispatch>()

    const navigateToProfile = () => {
        navigate('/profile')
    }

    const handleLogout = () => {
        dispatch(logout())
        navigate('/login')
    }

    return (
        <nav className={styles.nav}>
            <Text varient="h1" style={{ margin: 0 }}>
                NESTOVA
            </Text>

            <div className={styles.navActions}>
                <button
                    className={styles.logoutBtn}
                    onClick={handleLogout}
                >
                    Logout
                </button>

                <img
                    onClick={navigateToProfile}
                    src={profile}
                    alt="profile"
                    className={styles.profileImg}
                />
            </div>
        </nav>
    )
}
