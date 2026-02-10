import type { Metadata } from "next";
import Image from "next/image";
import ViewCounter from "@/components/ViewCounter";
import SubscribeForm from "@/components/SubscribeForm";

export const metadata: Metadata = {
  title: "My Time at K-Scale",
  description:
    "Where a group of twenty-somethings (and one forty-year-old dad) tried to make a robot walk.",
};

export default function MyTimeAtKScale() {
  return (
    <article className="post">
      <header className="post-header">
        <h1 className="post-title-large">My Time at K-Scale</h1>
        <p className="post-subtitle">
          where a group of twenty-somethings (and one forty-year-old dad) tried
          to make a robot walk
        </p>
        <div className="post-meta-block">
          <time>November 5, 2025</time>
          <span className="separator">&middot;</span>
          <span>5 min read</span>
          <span className="separator">&middot;</span>
          <ViewCounter slug="my-time-at-k-scale" />
        </div>
      </header>

      <figure className="post-figure">
        <Image
          src="/thanksgiving-2024.jpg"
          alt="K-Scale team at Thanksgiving dinner, 2024"
          width={720}
          height={540}
          className="post-image"
          priority
        />
        <figcaption>Thanksgiving, 2024</figcaption>
      </figure>

      <div className="post-body">
        <p>
          Lately, a lot of friends &mdash; both in the U.S. and back in China
          &mdash; have reached out after seeing the recent K-Scale update. I
          thought I should write down my side of the story.
        </p>

        <p>
          When I joined K-Scale, people were understandably puzzled.
          <br />I was in my forties, a father of two, and had already been a GM
          at Lenovo U.S. &mdash; that was eight years ago, back when I thought
          my path in tech was already set. Not exactly the profile of a startup
          risk-taker. A Confucian by temperament, I believed in balance and
          duty, not chaos and burn rate.
        </p>

        <p>
          So why didn&rsquo;t I just take a safe job at Google or Meta like
          everyone else my age?
        </p>

        <p>
          Last fall, my son was born, and I was on the longest break of my
          career &mdash; six months of parental leave. After my in-laws came to
          help, life slowed down. I spent my days between diaper duty and long
          coffee chats with friends about the new wave of AI. One of them
          happened to be an angel investor in K-Scale.
        </p>

        <p>He introduced me to Ben:</p>

        <blockquote>
          &ldquo;I know his manager at Tesla &mdash; he&rsquo;s talented, but
          he&rsquo;ll need someone with real hardware experience on the
          team.&rdquo;
        </blockquote>

        <p>
          My first meeting with Ben was, honestly, a bit disappointing.
          <br />
          He seemed like a good engineer &mdash; earnest, a little awkward
          &mdash; but when he talked, his thoughts jumped all over the place.
          They wanted to build a hardware business but didn&rsquo;t know the
          basics: <em>FOB</em>, payment terms, final balances.
        </p>

        <p>
          &ldquo;He&rsquo;s adorable,&rdquo; I told my friend afterwards, half
          joking.
          <br />
          &ldquo;I don&rsquo;t think he could survive five minutes in the swamp
          of China&rsquo;s hardware ecosystem. Still&hellip; maybe I can help
          him.&rdquo;
        </p>

        <p>
          That night, I noticed Ben had given me access to their internal wiki.
          <br />
          Out of curiosity, I started reading it &mdash; half browsing, half
          feeding my baby in the dim light of the living room.
        </p>

        <p>
          Then I came across a letter he&rsquo;d written to investors. I was
          stunned.
          <br />
          <em>
            (I still revisit that post sometimes &mdash; &lsquo;
            <a
              href="https://kscale.dev/blog/why-kscale-wins"
              target="_blank"
              rel="noopener noreferrer"
            >
              Why K-Scale Wins
            </a>
            &rsquo;. His writing there was a hundred times clearer than our
            first conversation.)
          </em>
        </p>

        <p>
          I turned to my wife and said, &ldquo;I kind of want to join
          them.&rdquo;
          <br />
          She asked, &ldquo;Does it sound reliable?&rdquo;
          <br />
          &ldquo;Not really,&rdquo; I said. &ldquo;But I like them. The kid has
          talent &mdash; and vision. They&rsquo;re hosting a hackathon this
          weekend.&rdquo;
        </p>

        <hr />

        <p>
          That hackathon is still hard to describe.
          <br />
          It had a kind of raw energy I hadn&rsquo;t seen in years &mdash;
          maybe only the early days of <strong>Xiaomi&rsquo;s MIUI</strong>{" "}
          community came close.
        </p>

        <p>
          There were so many young people, so many wild ideas flying around. The
          air itself felt charged. Many of today&rsquo;s well-known founders
          &mdash; the ones who have since raised millions &mdash; were there
          too, back when none of us had much more than dreams and 3D prints.
        </p>

        <p>
          JX, Kalsey, and Dynes even built a tiny robot to battle the one Ben
          made.
          <br />
          That scrappy little prototype would later evolve into what became{" "}
          <strong>Z-Bot</strong>.
          <br />
          Who could&rsquo;ve guessed something that started as a weekend
          hackathon would shape everything that came after?
        </p>

        <p>
          When I got home, I told my wife, &ldquo;I&rsquo;ve decided to join
          them.&rdquo;
          <br />
          She asked again, &ldquo;Is it reliable?&rdquo;
          <br />I shook my head. &ldquo;No. But I really like them.&rdquo;
        </p>

        <p>
          A few months later, at another K-Scale hackathon, I invited{" "}
          <strong>Pete Lau</strong>, the founder of <strong>OnePlus</strong>.
          <br />
          After spending a day there, he laughed and said,
        </p>

        <blockquote>
          &ldquo;This energy &mdash; the last time I felt something like this
          was when we were building OPPO&rsquo;s first Blu-ray player.
          lol.&rdquo;
        </blockquote>

        <hr />

        <p>
          K-Scale was always a little crazy &mdash; in the best way.
          <br />
          Back then we ran fourteen-day sprints, each with some huge, impossible
          goal. We never actually hit one, but that didn&rsquo;t matter.
          Everyone kept pushing.
        </p>

        <p>
          I was usually in around 10 a.m. &mdash; the only one who didn&rsquo;t
          live in the office, because I had two kids. Everyone else looked
          half-awake, clutching coffee.
        </p>

        <blockquote>
          &ldquo;What time did you sleep last night?&rdquo;
          <br />
          Almost no one ever said before 3 a.m.
        </blockquote>

        <p>
          If Chinese startups are <em>996</em>, K-Scale was{" "}
          <em>10&ndash;3&ndash;7</em>.
          <br />
          It was wild.
        </p>

        <p>
          JX was always arguing with Ben &mdash; loud, passionate debates that
          somehow ended in laughter.
          <br />
          Afterwards Ben would quietly tell me,
        </p>

        <blockquote>
          &ldquo;You know, JX is exactly the kind of person I like, and he
          represents the culture we want to build here.&rdquo;
        </blockquote>

        <p>
          Pawel, meanwhile, sat in his corner, headphones on, mumbling to
          himself as he coded &mdash; clearly about to pull off something big.
        </p>

        <p>
          For Ben, the pressure was even heavier.
          <br />
          Because of family reasons, he was flying back and forth between
          California and New York &mdash; red-eye flights, endless context
          switching.
          <br />
          Sometimes I told him to stop coding while he was in New York, but it
          never worked. He just couldn&rsquo;t stop.
        </p>

        <hr />

        <p>
          We kept running &mdash; fast, messy, full of hope.
          <br />
          And of course, we made plenty of mistakes along the way.
        </p>

        <p>
          But it&rsquo;s hard to be mad at young people for making mistakes.
          <br />
          If anyone&rsquo;s to blame, it&rsquo;s me &mdash; the old guy in the
          room who didn&rsquo;t know enough about robotics, and wasn&rsquo;t
          firm enough in correcting what went wrong.
        </p>

        <p>
          Still, we hit our first real milestone.
          <br />
          On the eve of <strong>AI Day</strong>, when most of us had already
          accepted we probably wouldn&rsquo;t have a walking demo, the robot
          suddenly started moving.
        </p>

        <p>
          JX shouted, <em>&ldquo;Wesley, I love you!&rdquo;</em> and ran into
          the garage.
          <br />
          Pawel and I couldn&rsquo;t stop grinning &mdash; we ended up walking
          laps around Atherton at 11 p.m., laughing like kids.
        </p>

        <p>Then Pawel looked at me and said,</p>

        <blockquote>
          &ldquo;You know what this means? If it&rsquo;s walking in the garage
          now, our sim-to-real is finally working. Soon it&rsquo;ll walk on
          grass.&rdquo;
        </blockquote>

        <p>
          We were too young to realize how far we still had to go.
          <br />
          The real <em>sim2real</em> breakthroughs came much later, after Scott
          and a few other brilliant engineers joined the team.
        </p>

        <hr />

        <p>
          When I think back, I&rsquo;m still not sure if we were chasing the
          future or just trying to get away from the present.
        </p>

        <p>
          Either way, those nights in the garage stick with me &mdash; the
          tired faces, the noise, and that crazy moment when something finally
          worked.
        </p>

        <p>
          It wasn&rsquo;t easy. Half the time we didn&rsquo;t really know what
          we were doing. But it felt real, and alive in a way that&rsquo;s hard
          to describe.
        </p>
      </div>

      <footer className="post-footer">
        <p className="post-disclosure">
          <em>
            AI-assisted writing disclosure: This story was translated and edited
            with AI tools, then revised by the author.
          </em>
        </p>
        <div className="post-tags">
          <span className="tag">Robotics</span>
          <span className="tag">Startup</span>
          <span className="tag">Startup Lessons</span>
        </div>
        <p className="post-original">
          Originally published on{" "}
          <a
            href="https://medium.com/@ruixu_7936/my-time-at-k-scale-bc597e94b061"
            target="_blank"
            rel="noopener noreferrer"
          >
            Medium
          </a>
        </p>
        <SubscribeForm />
      </footer>
    </article>
  );
}
