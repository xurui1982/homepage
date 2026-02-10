import type { Metadata } from "next";
import ViewCounter from "@/components/ViewCounter";
import SubscribeForm from "@/components/SubscribeForm";

export const metadata: Metadata = {
  title: "Silicon Valley's Superstition and Shenzhen's Dead End",
  description:
    "The bubble and truth of AI hardware.",
};

export default function SiliconValleyShenzhen() {
  return (
    <article className="post">
      <header className="post-header">
        <h1 className="post-title-large">
          Silicon Valley&rsquo;s Superstition and Shenzhen&rsquo;s Dead
          End
        </h1>
        <p className="post-subtitle">
          the bubble and truth of AI hardware
        </p>
        <div className="post-meta-block">
          <time>November 25, 2025</time>
          <span className="separator">&middot;</span>
          <span>8 min read</span>
          <span className="separator">&middot;</span>
          <ViewCounter slug="silicon-valley-shenzhen" />
        </div>
      </header>

      <div className="post-body">
        <p>
          I&rsquo;ve been looking at AI hardware lately. My feelings are
          complicated.
        </p>

        <p>
          It&rsquo;s a mass delusion spanning the Pacific &mdash; everyone
          confused and high and hungry at the same time.
        </p>

        <p>
          If you pull apart what&rsquo;s actually happening, you find two
          totally different kinds of wrong: Silicon Valley&rsquo;s
          &ldquo;bookworm arrogance&rdquo; and Shenzhen&rsquo;s
          &ldquo;opportunist hustle.&rdquo;
        </p>

        <figure className="post-figure">
          <img
            src="/images/silicon-valley-shenzhen/ewaste.png"
            alt="E-waste from the AI hype"
            className="post-image"
          />
          <figcaption>E-waste from the AI hype</figcaption>
        </figure>

        <h2 className="section-heading">
          01 &mdash; Silicon Valley&rsquo;s Superstition: Trapped in Chat
          Boxes and &ldquo;Large Model Chauvinism&rdquo;
        </h2>

        <p>
          Let&rsquo;s start with the Valley.
        </p>

        <p>
          The problem is that this entire AI wave is run by researchers.
          Brilliant people, sure. But when it comes to making products,
          they have zero instinct for what real humans actually need.
        </p>

        <p>
          Look at ChatGPT. Years in, and what is it? A chat box.
        </p>

        <p>
          Only recently did ChatGPT Desktop ship a &ldquo;background
          listening mode&rdquo; &mdash; which was the first real attempt
          to break out of the text box.
        </p>

        <p>
          <strong>
            Google&rsquo;s Gemini is even more infuriating.
          </strong>
        </p>

        <p>
          Google owns Android and Chrome OS. It could own the whole
          stack. Instead, it can&rsquo;t even be bothered to build a
          proper desktop app &mdash; it just shoves AI into a browser
          tab and calls it a day. That&rsquo;s not a product. That&rsquo;s
          actively cutting off any chance of AI taking over the OS layer.
        </p>

        <p>
          <strong>
            This kind of product laziness &mdash; and yes, insiders say
            it&rsquo;s turf wars too &mdash; has turned Google into a
            beggar sitting on a gold mine.
          </strong>
        </p>

        <p>
          Google has all our data. Calendar, docs, email, maps. It
          should be the world&rsquo;s most omniscient butler.
        </p>

        <p>
          Instead? It keeps everyone chained to that empty search box.
        </p>

        <p>
          It literally holds every piece of your life&rsquo;s puzzle, but
          instead of assembling it, it makes you hand over the pieces one
          by one like an idiot, asking &ldquo;hey, where does this one
          go?&rdquo;
        </p>

        <figure className="post-figure">
          <img
            src="/images/silicon-valley-shenzhen/chatbox.png"
            alt="Silicon Valley elites, trapped in phone chat boxes"
            className="post-image"
          />
          <figcaption>
            Silicon Valley elites, trapped in phone chat boxes
          </figcaption>
        </figure>

        <p>
          Beyond the software laziness, the Valley has an even scarier
          disease: <strong>&ldquo;Large Model Chauvinism&rdquo;</strong>
          &mdash; the belief that the model is everything and nothing
          else matters.
        </p>

        <p>
          Take the AI robotics crowd. A ton of these founders
          can&rsquo;t even explain basic motion planning or dynamics.
        </p>

        <p>
          They believe Model &gt; Physics. They think you don&rsquo;t
          need to understand mechanics, don&rsquo;t need control theory
          &mdash; just run end-to-end RL, maybe have the LLM
          orchestrate, and the robot figures everything out.
        </p>

        <p>
          It&rsquo;s honestly a bit pathetic: a model that can&rsquo;t
          even figure out where its own center of gravity is, and they
          want it to overturn seventy years of Newtonian dynamics
          research. That&rsquo;s not &ldquo;first principles
          thinking.&rdquo; That&rsquo;s contempt for basic engineering.
        </p>

        <h2 className="section-heading">
          02 &mdash; Shenzhen&rsquo;s Dead End: AI-Coated Drumbeating
        </h2>

        <p>
          Now turn your eyes to China. It&rsquo;s even more surreal.
        </p>

        <p>
          If Silicon Valley &ldquo;doesn&rsquo;t understand
          products,&rdquo; Shenzhen has a whole army of newcomers who
          either don&rsquo;t understand and fake it, or understand and
          pretend they don&rsquo;t.
        </p>

        <p>
          Over here, AI hardware has been boiled down to a brutally
          simple fundraising formula:
        </p>

        <h3>The first type: drowning in fake metrics.</h3>

        <p>
          Stuff a large model into a toy, call it an &ldquo;education
          revolution.&rdquo; Shove it into a supply chain pitch, call it
          a &ldquo;next-gen compute platform.&rdquo; Their real talent
          isn&rsquo;t building products &mdash; it&rsquo;s manufacturing
          ghost data.
        </p>

        <p>
          Here&rsquo;s a real data point, as an industry benchmark.
        </p>

        <p>
          When we were building the{" "}
          <a
            href="https://techcrunch.com/2020/10/29/bytedance-announces-its-first-gadget-in-a-big-education-push/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Dali Smart Lamp
          </a>{" "}
          at ByteDance, we went all in on home education. We saturated
          Douyin with content, got every mom and auntie talking about it,
          ground through product and marketing until our{" "}
          <strong>NPS (Net Promoter Score)</strong> hit iPhone-level
          territory.
        </p>

        <p>
          The result? <strong>Over one million units sold.</strong>
        </p>

        <p>
          Think about what that number means. If you&rsquo;re in this
          space, someone you know owns one. You can actually see people
          using it. People actually recommend it to you.
        </p>

        <p>
          <strong>
            Now look at all those AI hardware companies on the market
            casually claiming &ldquo;millions of units shipped.&rdquo;
          </strong>
        </p>

        <p>
          Show me the receipts. Beyond pitch decks and press releases,
          beyond inventory rotting in channel warehouses &mdash; has
          anyone actually seen these things in the wild?
        </p>

        <p>
          It&rsquo;s the oldest trick in the book: stuff the B-channel
          with inventory, pretend that&rsquo;s C-channel sell-through,
          and pump the primary market with fake traction. If you know,
          you know.
        </p>

        <h3>The second type: the mediocre &ldquo;incrementalists.&rdquo;</h3>

        <p>
          Not everyone in Shenzhen is a grifter, to be fair. There are
          genuinely practical people putting AI into voice recorders,
          translators, learning tablets.
        </p>

        <p>
          Are these products fake? No. Do they work? Sure, better than
          before. Maybe 50% more efficient.
        </p>

        <p>
          But their problem is: small ambition, low ceiling.
        </p>

        <p>
          This isn&rsquo;t &ldquo;AI-native hardware.&rdquo; It&rsquo;s
          plugging AI into old devices. Useful for niche groups &mdash;
          journalists, students, lawyers &mdash; but niche is all
          it&rsquo;ll ever be.
        </p>

        <p>
          The sad part: a lot of these people clearly just built
          &ldquo;a better tool,&rdquo; but they can&rsquo;t help
          themselves &mdash; they jump up and scream about
          &ldquo;disrupting the iPhone.&rdquo;
        </p>

        <p>
          If all you&rsquo;re doing is patching the old experience, you&rsquo;ll
          be stuck in a crack forever.
        </p>

        <p>
          <strong>
            This is taking mediocre hardware, coating it in a layer of AI
            sugar, and force-feeding it to an anxious market.
          </strong>
        </p>

        <h2 className="section-heading">
          03 &mdash; The Real Opportunity: Evolve and Execute, Not
          &ldquo;Passive Chat&rdquo;
        </h2>

        <p>
          So where should real AI hardware actually go? Glasses?
          Earbuds? A ring? I don&rsquo;t know, and{" "}
          <strong>
            the form factor isn&rsquo;t the point.
          </strong>
        </p>

        <h3>
          1. Ditch &ldquo;interaction fundamentalism&rdquo; &mdash; AI
          needs omniscience
        </h3>

        <p>
          A lot of hardware founders have fallen into a weird trap: to
          prove their thing is &ldquo;AI hardware,&rdquo; they
          absolutely must kill the screen, kill the keyboard, and go
          all-in on voice.
        </p>

        <p>
          <strong>This is a misunderstanding of efficiency.</strong>
        </p>

        <p>
          Voice has the convenience of voice. Vision has the efficiency
          of vision. A mouse and keyboard inputting complex commands is
          still an irreplaceable &ldquo;high bandwidth&rdquo; tool.
          Ditching one for another is pointless.
        </p>

        <p>
          Real AI hardware should be multimodal and inclusive. It should
          be a greedy &ldquo;information sponge&rdquo; &mdash; sucking
          in data from your voice, your screen, your keyboard, even the
          ambient noise around you.
        </p>

        <p>
          AI shouldn&rsquo;t be picky about how it &ldquo;hears&rdquo;
          you. It just needs to understand you.
        </p>

        <h3>2. From &ldquo;guessing what you like&rdquo; to self-evolution</h3>

        <p>
          Current AI &mdash; including every recommendation algorithm
          out there &mdash; tops out at &ldquo;knowing you.&rdquo; It
          figures out you like pretty girls, so it shoves pretty girls
          in your face.
        </p>

        <p>
          But the core capability of real AI hardware should
          be <strong>&ldquo;knowing itself.&rdquo;</strong>
        </p>

        <p>
          This is the scariest and most exciting frontier:{" "}
          <strong>Meta-Cognition</strong>.
        </p>

        <p>
          As Wu Enda recently demonstrated: a &ldquo;reflective&rdquo;
          AI agent whose performance can beat a vanilla large model
          orders of magnitude bigger (GPT-3.5 + Reflection &gt; GPT-4).
        </p>

        <p>
          True intelligence isn&rsquo;t just &ldquo;knowing the
          answer.&rdquo; It&rsquo;s knowing when it&rsquo;s wrong, and
          fixing itself. On the software side, it debugs its own code,
          fills its own feature gaps. On the hardware side &mdash;
          imagine: in the physical world, it can&rsquo;t reach
          something? It realizes &ldquo;my arm is too short,&rdquo; then
          controls a 3D printer to fabricate an extension and mounts it
          on itself.
        </p>

        <p>
          <strong>This is the real endgame:</strong>
        </p>

        <p>
          Software: we&rsquo;re going from Copilot to Vib Coding (fully
          autonomous programming).
        </p>

        <p>
          Hardware: the future is Vib Design &mdash; maybe even Self
          Design.
        </p>

        <p>
          Before we get to &ldquo;AI designing its own hardware
          form factor,&rdquo; arguing about whether this plastic shell
          should be round or square feels laughably small.
        </p>

        <h3>3. Stop performing. Start solving problems.</h3>

        <p>
          Finally, the most practical layer: execution.
        </p>

        <p>
          The only test for whether a piece of AI hardware has real
          value: <strong>is it performing, or is it working?</strong>
        </p>

        <ul>
          <li>
            A robot that dances is cool, but commercially it&rsquo;s a{" "}
            <strong>performance</strong>. If a robot can wash my dirty
            dishes, mop my floor &mdash; that&rsquo;s meaningful.
          </li>
          <li>
            A toy that chats with your kid for an afternoon is killing
            time. If it can teach your kid a real skill, take them
            exploring the world &mdash; that&rsquo;s{" "}
            <strong>education</strong>.
          </li>
          <li>
            And those heavily-funded AR navigation glasses &mdash;
            please, who needs an arrow projected in front of their face
            to walk to Starbucks?{" "}
            <strong>
              Is pulling out your phone and glancing at it really that
              hard?
            </strong>
          </li>
        </ul>

        <p>
          This is called using a hammer to find nails.
        </p>

        <p>
          Real AI hardware isn&rsquo;t AI for the sake of AI. It&rsquo;s
          hardware that can call on tools, drive projects, and solve the
          physical-world problems that old hardware never could.
        </p>

        <h2 className="section-heading">Conclusion</h2>

        <p>
          The AI hardware scene right now feels like the night before
          the iPhone launched &mdash; the darkest hour.
        </p>

        <p>
          Silicon Valley and Shenzhen alike: blind men groping at an
          elephant, knockoffs everywhere, bizarre concepts flying in
          every direction.
        </p>

        <p>
          But I&rsquo;m still optimistic. Because bubbles pop, but
          demand is forever.
        </p>

        <p>
          We don&rsquo;t need another chatbot pet. We don&rsquo;t need a
          fancier voice recorder. What we&rsquo;re waiting for is
          something that can evolve on its own, sweep my floor, truly
          integrate digital resources into the physical world. That day
          isn&rsquo;t far off.
        </p>

        <p>
          <strong>
            Until AI can actually help me watch the kids, do my taxes,
            and book my flights &mdash; stop trying to sell me
            storytelling plastic boxes.
          </strong>
        </p>

        <p>
          <strong>
            Don&rsquo;t insult our intelligence with chatty
            e-trash &mdash; and don&rsquo;t insult Steve Jobs while
            you&rsquo;re at it.
          </strong>
        </p>
      </div>

      <footer className="post-footer">
        <p className="post-disclosure">
          <em>
            This article was written in Chinese and translated into
            English by AI.
          </em>
        </p>
        <div className="post-tags">
          <span className="tag">AI</span>
          <span className="tag">Hardware</span>
          <span className="tag">Silicon Valley</span>
          <span className="tag">Shenzhen</span>
        </div>
        <p className="post-original">
          Originally published on{" "}
          <a
            href="https://mp.weixin.qq.com/s/Jxh7x6zpuWlCykc1HzC_8w"
            target="_blank"
            rel="noopener noreferrer"
          >
            WeChat
          </a>
        </p>
        <SubscribeForm />
      </footer>
    </article>
  );
}
