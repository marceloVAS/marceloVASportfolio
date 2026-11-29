import styles from "./Home.module.css"
import ProjectsSection from "../../sections/ProjectStationHome"

export default function Home() {
  return (
    <>
        <section id={styles.intro}>
            <div>
                <h1>Hey,</h1>
                <h1>I'm Marcelo</h1>
                <p>Toronto based Front-end Developer.</p>
                <p>As a Front-End Developer and UX Designer, I've worn multiple hats in different interactive projects.</p>
            </div>
            <a href="/about">
                <button>More About Me</button>
            </a>
        </section>

        <ProjectsSection />
    </>
  )
}