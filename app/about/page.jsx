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
          Hi, I'm Ankit. I'm a PhD student at the Network Science Institute at Northeastern,
          advised by Matteo Chinazzi. I study how people move and how diseases spread, and lately,
          what goes on inside neural networks and swarms of AI agents.
        </p>
        <p>
          This blog is where the side quests go. Mostly problems I couldn't let go of, and data I
          wanted to see for myself.
        </p>

        <h2>What I'm working on</h2>
        <p>
          <em>How do people move, and how well can we measure it?</em> Your phone knows where
          you've been. Epidemic models want to know who you've been near, and right now that comes
          from surveys that are slow and expensive to run. My main project asks a simple question:
          can the phone data stand in for the surveys? So far the answer is a very academic "it
          depends." It works better for some groups than others, and I'm trying to figure out why.
          Most days I'm also the person keeping our mobility data pipeline alive. Some of what comes
          out of it ends up on the public{' '}
          <a href="https://mobility-dashboard.xi-lab.io/home">EpiStorm Mobility Dashboard</a>.
        </p>
        <p>
          <em>What can network science say about neural networks?</em> If you squint, a trained
          neural network is just a very large graph, and the little programs it learns along the
          way, its circuits, are pieces of that graph. So it seemed only fair to point graph
          learning at it. With Tina Eliassi-Rad's lab I'm asking whether graph learning can find
          those circuits on its own.
        </p>
        <p>
          <em>What happens when many AI agents work together?</em> Put a bunch of language model
          agents in a room and they will happily talk to each other. Getting them to actually get
          something done is another matter. People have been working on that problem for humans for
          decades: teams, hierarchies, who reports to whom, who gets to decide. I want to borrow
          those ideas from organization science and see which ones still hold when every employee
          is a language model. It's network science again, except the nodes now have opinions.
        </p>
        <p>
          <em>Can complex systems explain how networks learn?</em> Physics has a lot to say about
          water turning into ice. I'm curious whether the same ideas (phase transitions, emergence,
          sparse structure) can tell us what happens inside a network while it trains.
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
          Before all this, I spent four years at HSBC Technology as a software engineer on the
          platform team, mostly making sure people could log in and that someone found out when
          things broke. Before that came a summer internship at Visa and a B.Tech in Computer
          Science and Engineering from Vellore Institute of Technology in India. I came to
          Northeastern in 2021 for an M.S. in Computer Science, TA'd NLP and Algorithms, and first
          worked at the Network Science Institute on COVID mobility data. I liked it enough to come
          back for the PhD.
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
