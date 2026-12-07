import Link from 'next/link';
import { withBase } from '@/lib/posts';

export const metadata = {
  title: 'About | Ankit Ramakrishnan'
};

const me = <strong>Ankit Ramakrishnan</strong>;

export default function AboutPage() {
  return (
    <div className="shell">
      <article className="post-body about">
        <h1 className="page-title">About</h1>
        <img className="avatar" src={withBase('/ankit.jpg')} alt="Photo of Ankit Ramakrishnan" width="256" height="256" />
        <p>
          I'm a PhD student at the Network Science Institute at Northeastern University, advised by
          Matteo Chinazzi. I work on human mobility data and epidemic modeling, and on graph machine
          learning and mechanistic interpretability.
        </p>
        <p>
          This blog is where the side projects go: puzzles I couldn't put down, data I wanted to
          see, and things I built to understand something.
        </p>

        <h2>What I'm working on</h2>
        <p>
          <em>How do people move, and how well can we measure it?</em> Phones record where people
          go, but epidemic models need to know who meets whom, and today that comes from slow,
          costly surveys. My main project asks whether mobility data can stand in for those
          surveys. So far the answer is "for some groups," and I'm working out why. Along the way I
          keep our mobility data pipeline running, and some of it ends up on the public{' '}
          <a href="https://mobility-dashboard.xi-lab.io/home">EpiStorm Mobility Dashboard</a>.
        </p>
        <p>
          <em>What can network science say about neural networks?</em> A trained network is itself
          a large graph, and the small programs it learns, its circuits, are pieces of that graph.
          With Tina Eliassi-Rad's lab I'm asking whether graph learning can find those circuits
          automatically.
        </p>
        <p>
          <em>What happens when many AI agents work together?</em> I'm drawn to swarms of language
          model agents, and to how the way they are wired to each other changes what they can do
          as a group. It's network science again, with agents as the nodes.
        </p>
        <p>
          <em>Can complex systems explain how networks learn?</em> I'm curious whether ideas like
          phase transitions, emergence and sparse structure can explain what happens during
          training.
        </p>

        <h2>Papers and talks</h2>
        <ul className="pubs">
          <li>
            <a href="https://arxiv.org/abs/2608.08536">Can Graph Learning Learn Circuits?</a>{' '}
            Chester Tan, Moritz Lampert, Courtney Maynard, {me}, Tina Eliassi-Rad, Ingo Scholtes.{' '}
            <em>Oral, Learning on Graphs Conference (LoG 2026), extended abstract track.</em>
          </li>
          <li>
            <a href="https://easychair.org/smart-program/CCS2026/2026-10-12.html">
              Inferring Mixing Patterns from Mobility Signals: Opportunities and Limitations
            </a>.{' '}
            {me}, Irene Ferri, Allisandra G. Kummer, Marco Ajelli, Alessandro Vespignani, Maria
            Litvinova, Matteo Chinazzi.{' '}
            <em>Contributed talk, Conference on Complex Systems (CCS 2026), Binghamton, NY.</em>{' '}
            <a href="https://thechesirecat.github.io/ccs2026-talk/">Slides</a>.
          </li>
          <li>
            <a href="https://arxiv.org/abs/2305.05379">
              TASTY: A Transformer-based Approach to Space and Time Complexity
            </a>.{' '}
            Kaushik Moudgalya, {me}, Vamsikrishna Chemudupati, Xing Han Lu.{' '}
            <em>ICLR 2023 Workshop on Deep Learning for Code.</em>
          </li>
        </ul>

        <h2>Teaching and notes</h2>
        <ul>
          <li>
            Co-taught two hands-on sessions at the{' '}
            <a href="https://github.com/TheChesireCat/bootcamp-2026">NetSI PhD Bootcamp 2026</a>{' '}
            with Minami Ueda: running network jobs on the university cluster, and research with
            coding agents.
          </li>
          <li>
            Teaching assistant at Northeastern for Natural Language Processing (spring and fall
            2023) and Algorithms (summer 2023).
          </li>
          <li>
            <a href="https://thechesirecat.github.io/learned-computation/">
              The Science of Learned Computation
            </a>
            : the syllabus and handwritten notes for my directed study on how neural networks learn to
            compute, drawing on interpretability, learning theory and network science.
          </li>
          <li>
            <a href="https://thechesirecat.github.io/nets-7976-slides/">
              Foundations of Transformers and LLMs
            </a>
            : weekly reading decks from another directed study, readable on a phone.
          </li>
        </ul>

        <h2>Projects</h2>
        <ul>
          <li>
            <a href="https://thechesirecat.github.io/rplace-2017/">r/place 2017 as a complex system</a>
            : a book built bottom up from the placement log of Reddit's shared canvas, with an{' '}
            <a href="https://thechesirecat.github.io/rplace-2017-viewer/">interactive viewer</a> of
            the communities that formed on it.
          </li>
          <li>
            <a href="https://thechesirecat.github.io/sir-explorable/">Dynamics explorables</a>:
            interactive epidemic simulations I built to understand a course on dynamical processes
            on networks.
          </li>
          <li>
            On this blog: a bot for the puzzle game{' '}
            <Link href="/posts/loop">Infinite Loop</Link>, and a look at{' '}
            <Link href="/posts/rms-plot">crime incident reports in Boston</Link>.
          </li>
          <li>
            <a href="https://lobia.app/">Lipi</a>: an app for learning to read Indic scripts,
            from Brahmi to Bengali and Devanagari, through short exercises.
          </li>
          <li>
            <a href="https://slapscape-v.vercel.app/">Slapscape</a>: a map-based site for sharing
            photos of stickers and street art.
          </li>
          <li>
            <a href="https://touch-band.vercel.app/">TouchBand</a>: design a braille bracelet and
            download it to 3D print.
          </li>
          <li>
            <a href="https://github.com/TheChesireCat/arxiv-tex-extension-crx">arXiv TeX downloader</a>:
            a Chrome extension that saves the LaTeX source of any arXiv paper.
          </li>
          <li>
            <a href="https://youtu.be/oCJB8FTEF1s">Conversation visualization</a>: a D3 and C++ tool
            for seeing who talks to whom on video calls.
          </li>
        </ul>

        <h2>Before the PhD</h2>
        <p>
          I did my M.S. in Computer Science at Northeastern (2021 to 2023), where I was a teaching
          assistant and first worked at the Network Science Institute, on COVID mobility data.
          Before that I spent four years at HSBC Technology as a software engineer on the platform
          team, working on identity and login systems, logging and deployment automation, after an
          internship at Visa. I studied Computer Science and Engineering at Vellore Institute of
          Technology in India.
        </p>

        <p>
          Elsewhere:{' '}
          <a href="https://scholar.google.com/citations?user=3UyuDCkAAAAJ&hl=en">Google Scholar</a>
          {' · '}
          <a href="https://github.com/TheChesireCat">GitHub</a>
          {' · '}
          <a href="https://www.linkedin.com/in/ankitramakrishnan/">LinkedIn</a>
          {' · '}
          <a href="https://www.networkscienceinstitute.org/people/ankit-ramakrishnan">
            Institute profile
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
