
import styles from "./HiddenGems.module.css";
import headerImg from "../../../assets/img/hiddengems-header.png";
import wireframeImg from "../../../assets/img/hiddengems-1stwire.png";
import flowImg from "../../../assets/img/hiddengems-flow.png";
import test1Img from "../../../assets/img/hiddengems-test1.png";
import test2Img from "../../../assets/img/hiddengems-test2.png";
import appImg from "../../../assets/img/hiddengems-app.jpg";


export default function HiddenGems() {
    return (
        <main className={styles.projectPage}>

            {/* Sidebar navigation */}
            <aside className={styles.sidebar}>
                <ul>
                    <li><a href="#intro">Introduction</a></li>

                    <li>
                        <a href="#design">Design Work</a>
                        <ul>
                            <li><a href="#concept">Concept</a></li>
                            <li><a href="#wireframe">Wireframe</a></li>
                        </ul>
                    </li>

                    <li>
                        <a href="#development">Dev Work</a>
                        <ul>
                            <li><a href="#tools">Tools</a></li>
                            <li><a href="#techstack">Tech Stack</a></li>
                            <li><a href="#api">Spotify API</a></li>
                            <li><a href="#react">React Development</a></li>
                        </ul>
                    </li>

                    <li><a href="#demo">Demonstration</a></li>
                </ul>
            </aside>

            {/* Main content */}
            <div className={styles.content}>

                <h1 className={styles.projectTitle}>Hidden Gems</h1>

                {/* Introduction */}
                <section id="intro" className={styles.section}>
                    <h2>Problem Definition</h2>

                    <p>
                        I have always enjoyed digging for music, new or old.
                        And it always bothered me how I couldn't easily leverage
                        the immense archive of music Spotify offers for this
                        hobby of mine. After talking to a couple of friends
                        that share this taste for hidden gems, like I do, I
                        came to a conclusion that I wasn't the only one
                        bothered, so I decided to build a tool that would
                        help me and others to do that.
                    </p>

                    <div className={styles.split}>
                        <img
                            src={headerImg}
                            alt="Hidden Gems application header"
                        />

                        <div>
                            <h2>Solution Description</h2>
                            <p>
                                Hidden Gems is a song recommendation tool.
                                Based on an artist the user picks, it
                                recommends a similar but less popular artist
                                inside the Spotify platform.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Design work */}
                <section id="design" className={styles.section}>
                    <h2>Design Work</h2>

                    <p>
                        First step was to come up with some rough designs of
                        what the UI might look like and a general idea of the
                        user flow on the site.
                    </p>

                    <div className={styles.imageGrid}>
                        <img
                            src={wireframeImg}
                            alt="Initial Hidden Gems wireframe"
                        />
                        <img
                            src={flowImg}
                            alt="Hidden Gems user flow"
                        />
                    </div>

                    <h3 id="concept">Concept</h3>

                    <p>
                        With a general idea of what the app was going to be,
                        I had to look for visual references for what I wanted
                        Hidden Gems to look like. I had been eyeing
                        neo-brutalism/neubrutalism for a while and decided
                        to give it a shot, working with bold colors and
                        thick black borders.
                    </p>

                    <div className={styles.imageGrid}>
                        <img
                            src={test1Img}
                            alt="Hidden Gems visual design exploration"
                        />
                        <img
                            src={test2Img}
                            alt="Alternative Hidden Gems visual design"
                        />
                    </div>

                    <h3 id="wireframe">Wireframe</h3>

                    <p>
                        After some rounds of testing using Figma to prototype,
                        and the addition of the Spotify logo (Spotify
                        requirement), I came up with this final layout
                        (at least for v1).
                    </p>

                    <a
                        className={styles.textLink}
                        href="https://www.figma.com/proto/ijd84c9QTBU5PobT6Uo7ka/Hidden-Gems?type=design&node-id=306-304&t=smd8XrfZckjnei78-1&scaling=min-zoom&page-id=103%3A1370&starting-point-node-id=306%3A304&mode=design"
                        target="_blank"
                        rel="noreferrer"
                    >
                        <button>Browse wireframe</button>
                    </a>
                </section>

                {/* Development */}
                <section id="development" className={styles.section}>
                    <h2>Dev Work</h2>

                    <p>
                        With the wireframe completed on Figma, it was time
                        to start coding and test my concept.
                    </p>

                    <h3 id="tools">Tools</h3>

                    <p>
                        The tools I used mainly for testing during development
                        were:
                    </p>

                    <ul>
                        <li>
                            <strong>Postman</strong> - Used to run tests with
                            the Spotify API to understand what was needed to
                            send requests and what kind of information that
                            API returns.
                        </li>
                        <li>
                            <strong>StackBlitz</strong> - Used to run a React
                            app without much setup so I could have an alpha
                            version running to prove concepts, send requests,
                            receive data, and process it.
                        </li>
                    </ul>

                    <h3 id="techstack">Tech Stack</h3>

                    <p>
                        The tech stack used for the live version of Hidden
                        Gems is:
                    </p>

                    <ul>
                        <li><strong>Vite</strong> - Used for development environment setup.</li>
                        <li><strong>ReactJS</strong> - Used JSX for front-end development.</li>
                        <li><strong>Spotify API</strong> - Used for communication with the Spotify music archive.</li>
                        <li><strong>Git</strong> - Used for version control.</li>
                        <li><strong>Netlify</strong> - Production deployment and hosting.</li>
                    </ul>

                    <h3 id="api">Spotify API</h3>

                    <p>
                        The Spotify calls used in v1 to fetch the favorite
                        artist and make the recommendations work are:
                    </p>

                    <ul>
                        <li>
                            <a
                                href="https://developer.spotify.com/documentation/web-api/reference/search"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Search for Item
                            </a>
                            {" "} - Used when the user searches and then picks
                            the artist they would like to base their
                            recommendations on.
                        </li>
                        <li>
                            <a
                                href="https://developer.spotify.com/documentation/web-api/reference/get-recommendations"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Get Recommendations
                            </a>
                            {" "} - Used to generate recommendations for the
                            user, using the favorite artist's name and genres
                            as seeds.
                        </li>
                    </ul>

                    <h3 id="react">React Development</h3>

                    <p>
                        You can check the{" "}
                        <a
                            href="https://github.com/marceloVAS/Hidden-Gems"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Hidden Gems Git repository
                        </a>
                        {" "}if you want the nitty-gritty details. However,
                        in broad terms, I made the cards, buttons, header,
                        and footer as independent components, then created
                        separate files for each view, dividing the relevant
                        scripts into their respective view files.
                    </p>
                </section>

                {/* Demonstration */}
                <section id="demo" className={styles.section}>
                    <h2>Try it out!</h2>

                    <p>
                        This is version 1.0 of Hidden Gems and it's still
                        very much a work in progress. Give it a try and,
                        if you want to leave any feedback, from bugs to
                        improvement ideas, feel free to use the feedback
                        form inside the app.
                    </p>

                    <div className={styles.split}>
                        <img
                            src={appImg}
                            alt="Hidden Gems application screenshot"
                        />

                        <div className={styles.demoLink}>
                            <a
                                href="https://hiddengems.marcelovas.com/"
                                target="_blank"
                                rel="noreferrer"
                                className={styles.textLink}
                            >
                                <button>Try it yourself!</button>
                            </a>
                        </div>
                    </div>
                </section>

            </div>
        </main>
    );
}
