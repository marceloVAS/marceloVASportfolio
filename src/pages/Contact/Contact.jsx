import { useState } from "react";
import styles from "./Contact.module.css";

import emailIcon from "../../assets/img/envelope-solid.svg";
import linkedinIcon from "../../assets/img/linkedin-brands.svg";
import copyIcon from "../../assets/img/copy-solid.svg";

function Contact() {
  const [copied, setCopied] = useState(false);

  const email = "marcelo.victor010@gmail.com";
  const linkedin = "https://www.linkedin.com/in/marcelovas";

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error("Unable to copy email:", error);
    }
  };

  return (
    <main className={styles.contactPage}>
      <h1>I'll be glad to hear from you!</h1>

      <div className={styles.contactGrid}>
        <div className={styles.contactItem}>
          <a href={`mailto:${email}`} aria-label="Send me an email">
            <img src={emailIcon} alt="" className={styles.contactIcon} />
          </a>

          <h2>Email</h2>
          <hr />

          <div className={styles.contactLink}>
            <a href={`mailto:${email}`} target="_blank">{email}</a>

            <button
              type="button"
              onClick={copyEmail}
              aria-label="Copy email address"
              title={copied ? "Copied!" : "Copy email address"}
            >
              <img src={copyIcon} alt="" />
            </button>
          </div>

          {copied && <span className={styles.copied}>Copied to clipboard!</span>}
        </div>

        <div className={styles.contactItem}>
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit my LinkedIn profile"
          >
            <img src={linkedinIcon} alt="" className={styles.contactIcon} />
          </a>

          <h2>LinkedIn</h2>
          <hr />

          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            {linkedin}
          </a>
        </div>
      </div>
    </main>
  );
}

export default Contact;