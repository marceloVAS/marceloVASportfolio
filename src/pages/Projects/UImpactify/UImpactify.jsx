
import styles from "./UImpactify.module.css";

import impactify1Img from "../../../assets/img/impactify1.jpg";
import impactify2Img from "../../../assets/img/impactify2.jpg";
import surveyImg from "../../../assets/img/survey-impactify.jpg";
import personaImg from "../../../assets/img/persona-uimpactify.jpg";
import sitemapImg from "../../../assets/img/map-uimpactify.jpg";
import sitemapLoggedInImg from "../../../assets/img/map-uimpactify2.jpg";
import prototypeImg from "../../../assets/img/uimpactify.jpg";

export default function UImpactify() {
    return (
        <main className={styles.projectPage}>

            {/* Sidebar navigation */}
            <aside className={styles.sidebar}>
                <ul>
                    <li><a href="#intro">Introduction</a></li>
                    <li><a href="#collab">Collab</a></li>

                    <li>
                        <a href="#research">Research</a>
                        <ul>
                            <li><a href="#survey">Survey</a></li>
                            <li><a href="#demographic">Demographic</a></li>
                            <li><a href="#persona">Persona</a></li>
                        </ul>
                    </li>

                    <li>
                        <a href="#journey">User Journey</a>
                        <ul>
                            <li><a href="#sitemap">Sitemap</a></li>
                            <li><a href="#flow">User Flow</a></li>
                        </ul>
                    </li>

                    <li><a href="#wireframe">Wireframe</a></li>
                    <li><a href="#prototype">Prototype</a></li>
                </ul>
            </aside>

            {/* Main content */}
            <div className={styles.content}>

                <h1 className={styles.projectTitle}>U-Impactify</h1>

                {/* Introduction */}
                <section id="intro" className={styles.section}>
                    <h2>Problem Definition</h2>

                    <p>
                        Our client discovered the need for a niche e-learning
                        platform that would teach skills related to working
                        in NGOs and help impact specialists create their best
                        learning modules around social entrepreneurship and
                        21st-century skills.
                    </p>

                    <h2>Solution Description</h2>

                    <p>
                        U-Impactify came as a solution. It is supposed to be
                        the e-learning platform that will fulfill all the
                        teaching needs of NGOs, but also a place where
                        professionals from the area can meet and exchange
                        ideas.
                    </p>

                    <p>
                        Our role in this project was to create the flesh and
                        bones of the platform. Building the structure of
                        U-Impactify from scratch, bringing it to life from
                        concept and ideation phase to prototype stage.
                    </p>
                </section>

                {/* Collaboration */}
                <section id="collab" className={styles.section}>
                    <h2>Collab</h2>

                    <ul className={styles.collaborators}>
                        <li>
                            <a href="https://www.linkedin.com/in/lauren-ash-2b58781a2/"
                                target="_blank" rel="noreferrer">
                                Lauren Ash
                            </a>
                        </li>

                        <li>
                            <a href="https://www.linkedin.com/in/shubhangsaurav/"
                                target="_blank" rel="noreferrer">
                                Shubhang Saurav
                            </a>
                        </li>

                        <li>
                            <a href="https://www.linkedin.com/in/ivan-h-8ab3583b/"
                                target="_blank" rel="noreferrer">
                                Ivan H.
                            </a>
                        </li>

                        <li>
                            <a href="https://www.linkedin.com/in/poojauxdesigner/"
                                target="_blank" rel="noreferrer">
                                Pooja Gupta
                            </a>
                        </li>
                    </ul>
                </section>

                {/* Research */}
                <section id="research" className={styles.section}>
                    <h2>Research</h2>

                    <p>
                        During the research phase we were lucky that our
                        client had already done some user research for this
                        project, seeing if impact entrepreneurs and NGO
                        workers would be interested in this type of content,
                        and what their demographic was.
                    </p>

                    {/* Survey */}
                    <h3 id="survey">Survey</h3>

                    <p>
                        Our client made a survey asking the essentials to
                        go through with the project.
                    </p>

                    <div className={styles.imageGrid}>
                        <img
                            src={impactify1Img}
                            alt="U-Impactify survey results"
                        />

                        <img
                            src={impactify2Img}
                            alt="U-Impactify survey results"
                        />
                    </div>

                    {/* Demographic */}
                    <h3 id="demographic">Demographic</h3>

                    <div className={styles.split}>
                        <p>
                            Our demographic was defined by our client's
                            survey. According to the answers, the age range
                            that had the highest response rate was between
                            25 and 44 years old.
                        </p>

                        <img
                            src={surveyImg}
                            alt="U-Impactify demographic survey"
                        />
                    </div>

                    {/* Persona */}
                    <h3 id="persona">Persona</h3>

                    <div className={styles.split}>
                        <img
                            className={styles.personaImage}
                            src={personaImg}
                            alt="U-Impactify user persona"
                        />

                        <p>
                            With the demographics defined and the survey
                            answers analyzed, it was time to craft a couple
                            of personas. Each of us created one persona.
                            In mine, besides the survey data, I interviewed
                            some contacts that work with NGOs in South
                            America, to try and really bring my persona
                            to life.
                        </p>
                    </div>
                </section>

                {/* User Journey */}
                <section id="journey" className={styles.section}>
                    <h2>User Journey</h2>

                    {/* Sitemap */}
                    <h3 id="sitemap">Sitemap</h3>

                    <p>
                        We created two sitemaps, one with the navigation
                        for anyone who is logged out of the platform and
                        one for when they are logged in.
                    </p>

                    <a
                        className={styles.textLink}
                        href="https://www.figma.com/file/CWrcfXubKikES0yGqfRJhp/U-Impactify-Copy?node-id=13%3A2"
                        target="_blank"
                        rel="noreferrer"
                    >
                        See them in detail in Figma
                    </a>

                    <div className={styles.imageGrid}>
                        <img
                            src={sitemapImg}
                            alt="U-Impactify logged-out sitemap"
                        />

                        <img
                            src={sitemapLoggedInImg}
                            alt="U-Impactify logged-in sitemap"
                        />
                    </div>

                    {/* User Flow */}
                    <h3 id="flow">User Flow</h3>

                    <p>
                        We also created 5 different user flows, showing all
                        the goals available in the latest version of our
                        prototype. We used Alex Casey, one of our personas,
                        as a lab rat for the user flows.
                    </p>

                    <a
                        className={styles.textLink}
                        href="https://docs.google.com/presentation/d/1wb7OeCWsEjQqOz5KS0DhCDI-ME0a-2fyotlf-usrAJo/edit?usp=sharing"
                        target="_blank"
                        rel="noreferrer"
                    >
                        You can check them all here.
                    </a>
                </section>

                {/* Wireframe */}
                <section id="wireframe" className={styles.section}>
                    <h2>Wireframe</h2>

                    <p>
                        The wireframing was made using Figma. After doing
                        some competitive analysis, we came up with a
                        couple of wireframes.
                    </p>

                    <a
                        className={styles.textLink}
                        href="https://www.figma.com/file/CWrcfXubKikES0yGqfRJhp/U-Impactify-Copy?node-id=658%3A5495"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Click here to see the annotated wireframes on Figma.
                    </a>
                </section>

                {/* Prototype */}
                <section id="prototype" className={styles.section}>
                    <h2>Prototype</h2>

                    <p>
                        The prototype was also made in Figma. This version
                        mostly shows the feel of the navigation. Since we
                        didn't have any teal content to work with yet,
                        all of it is mockup.
                    </p>

                    <div className={styles.split}>
                        <img
                            src={prototypeImg}
                            alt="U-Impactify Figma prototype"
                        />

                        <div className={styles.prototypeLink}>
                            <a
                                className={styles.textLink}
                                href="https://www.figma.com/proto/CWrcfXubKikES0yGqfRJhp/U-Impactify-Copy?node-id=264%3A763&scaling=min-zoom"
                                target="_blank"
                                rel="noreferrer"
                            >
                                <button>Browse it yourself!</button>
                            </a>
                        </div>
                    </div>
                </section>

            </div>
        </main>
    );
}
