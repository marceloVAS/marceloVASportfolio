import styles from './NavBar.module.css'
import { NavLink } from "react-router-dom";
import logoImg from  '../../assets/img/vas-logo.svg'

export default function NavBar(){
        return(
        <nav>
            <a href="">
                <img src={logoImg} width={150}/>
            </a>
            <div className={styles.menu}>
                <NavLink className={styles.navLink} to="/">Home</NavLink>
                <NavLink className={styles.navLink} to="/about">About Me</NavLink>
                {/* <NavLink className={styles.navLink} to="/work">The Work</NavLink> */}
                <NavLink className={styles.navLink} to="/contact">Contact</NavLink>
            </div>
        </nav>
    )
}
