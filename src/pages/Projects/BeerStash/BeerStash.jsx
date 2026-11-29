
import styles from "./BeerStash.module.css";

import headerImg from "../../../assets/img/beerstash-header.png";
import surveyImg from "../../../assets/img/survey.jpg";
import oliverPersonaImg from "../../../assets/img/oliver_persona.jpg";
import jacobPersonaImg from "../../../assets/img/jacob_persona.jpg";
import wire1Img from "../../../assets/img/wire1.jpg";
import wire2Img from "../../../assets/img/wire2.jpg";
import beerstashImg from "../../../assets/img/beerstash.jpg";

export default function BeerStash() {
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

                    <li><a href="#wireframe">Wireframe</a></li>
                    <li><a href="#prototype">Prototype</a></li>
                </ul>
            </aside>

            {/* Main content */}
            <div className={styles.content}>

                <h1 className={styles.projectTitle}>Beer Stash</h1>

                {/* Introduction */}
                <section id="intro" className={styles.section}>
                    <h2>Problem Definition</h2>

                    <p>
                        With the pandemic closing bars and restaurants, the
                        craft beer market is going through a crisis, because
                        craft brewers need bars to be open to sell their brew.
                        As stated by a{" "}
                        <a
                            href="https://bit.ly/34XxEhk"
                            target="_blank"
                            rel="noreferrer"
                        >
                            survey from the Canadian Craft Beer Association
                        </a>{" "}
                        in March of that year, 44% of breweries had gone down
                        50% or more in revenue compared to March 2019.
                        With pandemic closures damaging the craft beer market,
                        I came up with Beer Stash as a solution.
                    </p>

                    <div className={styles.split}>
                        <img
                            src={headerImg}
                            alt="Beer Stash project header"
                        />

                        <div>
                            <h2>Solution Description</h2>

                            <p>
                                Beer Stash is an eCommerce platform focused
                                on craft beers, with reviews and tips from
                                the community, together with a crowdfunding
                                system to help smaller breweries keep making
                                batches even with pandemic closures. It also
                                gives consumers access to local beers that
                                are just not available elsewhere.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Collaboration */}
                <section id="collab" className={styles.section}>
                    <h2>Collab</h2>

                    <p>
                        <a
                            href="https://www.linkedin.com/in/johnofwhat/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            John Freire - Visual Identity
                        </a>
                    </p>
                </section>

                {/* Research */}
                <section id="research" className={styles.section}>
                    <h2>Research</h2>

                    <p>
                        I knew the problem was real, but I wanted to be sure
                        all the pieces would fit properly. I wanted to know
                        if my solution made sense to someone else besides
                        me, if the target audience would be familiar with
                        purchasing goods online, and who exactly was going
                        to be my target audience.
                    </p>

                    {/* Survey */}
                    <h3 id="survey">Survey</h3>

                    <div className={styles.split}>
                        <div>
                            <p>
                                A survey was made to validate the solution,
                                help draw out the personas, and bring to light
                                what a good experience would mean to the
                                platform users.
                            </p>

                            <a
                                className={styles.textLink}
                                href="https://docs.google.com/spreadsheets/d/1Tzx8gMIkyHvtQ3W3GntkeSq9jofv_T8KftSeUNU9hkk/edit?usp=sharing"
                                target="_blank"
                                rel="noreferrer"
                            >
                                You can see the answers here.
                            </a>
                        </div>

                        <img
                            src={surveyImg}
                            alt="Beer Stash survey results"
                        />
                    </div>

                    {/* Demographic */}
                    <h3 id="demographic">Demographic</h3>

                    <p>
                        Searching online, I got access to a poll made by
                        Nielsen on{" "}
                        <a
                            href="https://absolutebeer.com/news/nielsen-poll-reveals-2019-craft-beer-consumer-insights/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            craft beer consumers
                        </a>
                        . The poll showed me what the demographic of the
                        target audience for this project would be. It was
                        mainly men between 21 and 44 years old, with a
                        higher income, around $80k a year.
                    </p>

                    {/* Persona */}
                    <h3 id="persona">Persona</h3>

                    <p>
                        With the demographics defined and the survey answers
                        analyzed, it was time to craft a couple of personas.
                        I tried to distill the information obtained from
                        the survey into the personas' motivations and
                        frustrations, bringing them as close to real
                        scenarios as I could. One was a beginner to the
                        craft beer scene and the other was a veteran.
                    </p>

                    <div className={styles.imageGrid}>
                        <img
                            src={oliverPersonaImg}
                            alt="Oliver persona - beginner craft beer consumer"
                        />

                        <img
                            src={jacobPersonaImg}
                            alt="Jacob persona - veteran craft beer consumer"
                        />
                    </div>
                </section>

                {/* Wireframe */}
                <section id="wireframe" className={styles.section}>
                    <h2>Wireframe</h2>

                    <p>
                        The wireframing was made using Figma. As I built the
                        main pages, I tried to create an interface where
                        both easy-to-understand and complex information
                        could share the same space, also paying attention
                        to what other eCommerce platforms are doing nowadays.
                    </p>

                    <p>
                        Before I could get to the final wireframe, I
                        performed two rounds of testing with people who
                        fit the project's demographic:
                    </p>

                    <ul>
                        <li>
                            The first round was a simple run-through of the
                            wireframe. I asked the user to find a beer they
                            thought they would enjoy and purchase it. I also
                            asked them to say out loud what they were
                            thinking as they navigated through the pages,
                            followed by a quick interview to collect as
                            much feedback as possible. I was only able to
                            test it with two people: one fitting the
                            Beginner and the other the Veteran demographic.
                            The majority of the issues came from the tester
                            fitting the Beginner demographic. According to
                            them, the menu was confusing, as it had too
                            many options and became overwhelming.
                        </li>

                        <li>
                            The second round was an A/B test where I had
                            both the first version with the old navigation
                            and the new version created using feedback from
                            the first run-through. The goal was mainly to
                            validate the new wireframe and make sure it
                            was an improvement for the Beginner without
                            compromising the Veteran experience too much.
                        </li>
                    </ul>

                    <a
                        className={styles.textLink}
                        href="https://www.figma.com/file/Caz6odMGZ1tkAAjoHz8ZeD/Figma-Material-Design-UI-Kit-Desktop-Community?node-id=20%3A2511"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Click here to see the wireframes on Figma.
                    </a>

                    <div className={styles.imageGrid}>
                        <img
                            src={wire1Img}
                            alt="Beer Stash first wireframe"
                        />

                        <img
                            src={wire2Img}
                            alt="Beer Stash second wireframe"
                        />
                    </div>
                </section>

                {/* Prototype */}
                <section id="prototype" className={styles.section}>
                    <h2>Prototype</h2>

                    <p>
                        The prototype was made in Adobe XD. This version
                        already has the visual identity of the project,
                        and the navigation contains different ways to
                        achieve the final goal of the eCommerce side of
                        the platform, which is finishing an order.
                    </p>

                    <div className={styles.split}>
                        <img
                            src={beerstashImg}
                            alt="Beer Stash Adobe XD prototype"
                        />

                        <div className={styles.prototypeLink}>
                            <a
                                className={styles.textLink}
                                href="https://xd.adobe.com/view/56e5b537-a542-4c8d-98ac-107e8bbeb844-03b6/?fullscreen"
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
