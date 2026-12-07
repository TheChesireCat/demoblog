export const metadata = {
  title: 'About | Ankit Ramakrishnan'
};

export default function AboutPage() {
  return (
    <div className="shell">
      <article className="post-body">
        <h2>Welcome to my blog</h2>
        <div className="about-intro">
          <div className="speech-bubble">
            <p>
              Hi, I am Ankit Ramakrishnan. I build software systems, data visualizations, and the
              occasional overambitious research project.
            </p>
          </div>
          <div className="headshot">
            <img src="/profile.png" alt="Ankit Ramakrishnan headshot" />
          </div>
        </div>
        <p>
          I recently started my PhD and am a first-year student at the Network Science Institute.
          My interests span software system design, data analysis, computational social science,
          digital humanities, and art. This blog is my living notebook for projects and ideas
          across those domains. You can find my institute profile{' '}
          <a href="https://www.networkscienceinstitute.org/people/ankit-ramakrishnan">here</a>.
        </p>

        <h3>Professional journey</h3>
        <p>
          I earned a B.Tech in Computer Science and Engineering from Vellore Institute of
          Technology in India, then completed my Computer Science M.S. at Northeastern University
          with coursework spanning NLP, algorithms, HCI, and programming languages. I am now
          pursuing my PhD at the Network Science Institute, working under Dr. Matteo Chinazzi on
          large-scale location data for epidemiological modeling and analysis.
        </p>
        <p>
          I have worked as a Teaching Assistant at Northeastern University, supporting courses in
          NLP and algorithms. Prior to that, I was a Research Co-Op at the Network Science
          Institute, where I worked on COVID geospatial mobility data analysis using GCP and
          Hadoop. I also spent time at HSBC Technology as a Senior Software Engineer focused on
          platform architecture and DevOps tooling.
        </p>

        <h3>Projects and contributions</h3>
        <ul>
          <li>
            <strong>Slapscape</strong>: A full-stack geo-located image sharing social network
            application.
          </li>
          <li>
            <strong>TASTY</strong>: A transformer-based approach for predicting time and space
            complexity of code snippets (ICLR 2023 DL4C Workshop).
          </li>
          <li>
            <strong>Visualizing Crime Incident Reports in Boston</strong>: A visualization-driven
            analysis of crime data.
          </li>
          <li>
            <strong>Conversation Visualization</strong>: A D3 + C++ platform for mapping
            multi-participant video calls.
          </li>
        </ul>

        <p>
          This site used to run on fastpages. I am rebuilding it with Next.js to keep the workflow
          light while still supporting rich, media-heavy posts.
        </p>

        <p className="social-links">
          <span>Connect with me:</span>
          <a
            href="https://www.linkedin.com/in/ankitramakrishnan/"
            aria-label="LinkedIn profile"
            title="LinkedIn"
          >
            <svg viewBox="0 0 24 24" role="img" aria-hidden="true">
              <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14Zm-9.4 7.1H7.1v7.4h2.5v-7.4Zm-1.2-1.2a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm10.2 1.2c-1.2 0-2 .6-2.4 1.3V10H14v7.4h2.5v-4.1c0-1.1.2-2.2 1.6-2.2 1.4 0 1.4 1.3 1.4 2.3v4h2.5v-4.6c0-2.3-1.2-3.7-3.4-3.7Z" />
            </svg>
          </a>
          <a
            href="https://github.com/TheChesireCat"
            aria-label="GitHub profile"
            title="GitHub"
          >
            <svg viewBox="0 0 24 24" role="img" aria-hidden="true">
              <path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1-1-1.3-1-1.3-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 3 .8.1-.7.4-1.1.7-1.4-2.2-.3-4.5-1.1-4.5-5a3.9 3.9 0 0 1 1-2.7c-.1-.2-.5-1.2.1-2.5 0 0 .8-.3 2.7 1a9.5 9.5 0 0 1 5 0c1.8-1.3 2.7-1 2.7-1 .6 1.3.2 2.3.1 2.5a3.9 3.9 0 0 1 1 2.7c0 3.9-2.3 4.7-4.5 5 .4.3.8 1 .8 2v3c0 .3.2.6.7.5A10 10 0 0 0 12 2Z" />
            </svg>
          </a>
        </p>
        <p>
          Feedback is always welcome. Reach out at{' '}
          <a href="mailto:ramakrishnan.ank@northeastern.edu">ramakrishnan.ank@northeastern.edu</a>.
        </p>
      </article>
    </div>
  );
}
