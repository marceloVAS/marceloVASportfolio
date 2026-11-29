
import styles from "./About.module.css";
import { experience, education, software, languages } from "./experience";

function About() {
    return (
        <main className={styles.about}>
            <div className={styles.container}>

                {/* Introduction */}
                <section className={styles.intro}>
                    <h1>In Sum,</h1>

                    <p>
                        Digital Designer, Front-End Developer, UX Designer.
                        My academic and professional background has allowed
                        me to experience different sides of the digital
                        environment. I've sketched with designers, coded
                        with developers, and even coordinated a team for a
                        while.
                    </p>

                    <p>
                        I'm tech savvy, ingenious with my solutions and
                        processes. Always keeping a friendly and supportive
                        environment with my teammates, and up for a challenge.
                    </p>
                </section>

                {/* CV Content */}
                <section className={styles.details}>

                    {/* Work Experience */}
                    <div className={styles.section}>
                        <h2>Work</h2>

                        {experience.map((job, index) => (
                            <article className={styles.item} key={index}>
                                <h3>{job.role}</h3>
                                <h4>{job.company}</h4>
                                <span className={styles.period}>{job.period}</span>

                                {job.description && (
                                    <p>{job.description}</p>
                                )}
                            </article>
                        ))}
                    </div>

                    {/* Education */}
                    <div className={styles.section}>
                        <h2>Education</h2>

                        {education.map((item, index) => (
                            <article className={styles.item} key={index}>
                                <h3>{item.course}</h3>
                                <h4>{item.institution}</h4>
                                <span className={styles.period}>{item.period}</span>
                                <p>{item.description}</p>
                            </article>
                        ))}
                    </div>

                    {/* Software */}
                    <div className={styles.section}>
                        <h2>Software</h2>

                        <div className={styles.skills}>
                            {software.map((skill) => (
                                <span key={skill}>{skill}</span>
                            ))}
                        </div>
                    </div>

                    {/* Languages */}
                    <div className={styles.section}>
                        <h2>Languages</h2>

                        <div className={styles.skills}>
                            {languages.map((language) => (
                                <span key={language}>{language}</span>
                            ))}
                        </div>
                    </div>

                </section>
            </div>
        </main>
    );
}

export default About;