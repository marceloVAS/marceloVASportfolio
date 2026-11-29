import styles from './Footer.module.css'
import envelopeImg from '../../assets/img/envelope-solid.svg'
import linkedinImg from '../../assets/img/linkedin-brands.svg'
import logoImg from  '../../assets/img/vas.jpg'


export default function Footer(){
    return(
    <footer>
        <div className={styles.signature}>
            <small>Marcelo Victor Alberici de Sousa - 2026 | v2</small>
        </div>
        <div>
            {/* <div className={styles.contact}>
                <h5>Contact</h5>
                <div>
                    <a href="mailto:marcelo.victor010@gmail.com" target="_blank">
                    <img className="contact-img" src={envelopeImg} width="50" />
                    </a>
                    <a href="https://www.linkedin.com/in/marcelovas" target="_blank">
                    <img className="contact-img" src={linkedinImg} width="50" />
                    </a>
                </div>
            </div> */}
        </div>
        <div className={styles.logo}>
            <img src={logoImg}/>
        </div>
    </footer>
    )
}