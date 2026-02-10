import type { Metadata } from "next";
import ViewCounter from "@/components/ViewCounter";
import SubscribeForm from "@/components/SubscribeForm";

export const metadata: Metadata = {
  title: "The Last Tiger: Doomsday for Product Managers",
  description:
    "This isn't a rebirth. It's a death rattle.",
};

export default function TheLastTiger() {
  return (
    <article className="post">
      <header className="post-header">
        <h1 className="post-title-large">
          The Last Tiger: Doomsday for Product Managers
        </h1>
        <p className="post-subtitle">
          this isn&rsquo;t a rebirth &mdash; it&rsquo;s a death rattle
        </p>
        <div className="post-meta-block">
          <time>February 3, 2026</time>
          <span className="separator">&middot;</span>
          <span>6 min read</span>
          <span className="separator">&middot;</span>
          <ViewCounter slug="the-last-tiger" />
        </div>
      </header>

      <div className="post-body">
        <h2 className="section-heading">A Death Rattle</h2>

        <p>
          The most hardcore PMs in my circle have lost their damn minds
          lately.
        </p>

        <p>
          They&rsquo;re all messing around with Claude Code and
          OpenClaw &mdash; stuff that&rsquo;s still pure command line.
          To even use these things, some of them fought through nightmare
          environment setups, some borrowed U.S. credit cards, some
          literally flew to another country &mdash; all to get their hands
          on it day one.
        </p>

        <p>
          Watching them stare at green-on-black terminals, fumbling through
          commands just to crank out a demo &mdash; you could feel the
          sweet revenge dripping off every keystroke: &ldquo;Holy shit,
          this is incredible. I never have to deal with those engineers
          again.&rdquo;
        </p>

        <p>
          Everyone thought the sun had finally risen. AI in hand, we&rsquo;d
          gone from &ldquo;the guy who files tickets&rdquo; to
          &ldquo;God.&rdquo;
        </p>

        <p>
          I&rsquo;ll be honest &mdash; I was high on it too.
        </p>

        <p>
          Two weeks ago I used Claude Code to blast through months of
          backlogged Linear tickets that were never going to get
          scheduled &mdash; and submitted dozens of PRs myself. That rush
          of &ldquo;my will, executed directly in code&rdquo; had me
          screaming like a kid: &ldquo;I&rsquo;m back, baby.&rdquo;
        </p>

        <p>
          I mean, I wrote code for eighteen years straight &mdash; from
          winning national CS competitions in &rsquo;94 to going PM in
          2012. In the decade-plus since, I hadn&rsquo;t touched a line
          of real code.
        </p>

        <p>
          But once the high faded, something started to feel very wrong.
        </p>

        <p>
          This isn&rsquo;t a rebirth. It&rsquo;s a death rattle.
        </p>

        <h2 className="section-heading">The Last Tiger</h2>

        <p>
          If you&rsquo;ve played <em>Battlefield V</em>, you might
          remember a single-player chapter called &ldquo;The Last
          Tiger.&rdquo;
        </p>

        <p>
          Spring 1945, the Battle of the Rhine. You play as a Tiger tank
          crew that fought all the way from North Africa to the German
          homeland. Battle-hardened veterans, every one of them. The tank
          is the most terrifying thing on the battlefield &mdash; thick
          armor, an 88mm gun that could kill anything.
        </p>

        <p>
          But the war is already lost.
        </p>

        <p>
          The Tiger used to be king &mdash; one could take ten Allied
          Shermans. By 1945, the Allies had more tanks than you could
          count, pouring over every hill. Germany was running on fumes.
          Commander M&uuml;ller stared at the rubble and kept following
          orders that meant nothing anymore.
        </p>

        <p>
          The best equipment, the most experienced crew. None of it
          mattered.
        </p>

        <p>
          The Tiger wasn&rsquo;t weak. The game had changed. Wars
          aren&rsquo;t won by how good your soldiers are. They&rsquo;re
          won by how many factories you have.
        </p>

        <p>
          Looking at this AI wave, I have a sinking feeling: we PMs are
          that Tiger tank.
        </p>

        <h2 className="section-heading">The Wisdom of Poverty</h2>

        <p>
          I&rsquo;ve had a good run. Led big teams. Shipped more hit
          products than I can count on both hands. I&rsquo;m still proud
          of what I do: I&rsquo;m great at trade-offs, great at
          strategy, great at saying no.
        </p>

        <p>
          Those skills used to put me on top.
        </p>

        <p>
          Then I watched AI spit out code in seconds, and a brutal truth
          hit me:
        </p>

        <p>
          Everything we worship &mdash; &ldquo;strategic thinking,&rdquo;
          &ldquo;MVP,&rdquo; &ldquo;prioritization,&rdquo; &ldquo;stay
          lean and disciplined&rdquo; &mdash; none of it was wisdom. It
          was poverty.
        </p>

        <p>
          Just us making do because code cost too damn much.
        </p>

        <p>
          Engineering was expensive. Programmers were scarce. So I
          couldn&rsquo;t build everything &mdash; had to cut. Couldn&rsquo;t
          serve everyone &mdash; had to pick the core users.
        </p>

        <p>
          But what if code is free? What if building stuff costs nothing?
        </p>

        <p>
          Who&rsquo;s going to sit there agonizing over P0 vs. P1?
          Who&rsquo;s going to debate Plan A vs. Plan B? Screw it &mdash;
          build both, try everything. That&rsquo;s what people actually
          want.
        </p>

        <p>
          When trial-and-error costs nothing, my precious
          &ldquo;strategic discipline&rdquo; is a punchline. My
          &ldquo;prioritization skills&rdquo; are just survival tricks
          from the age of scarcity.
        </p>

        <p>
          Like the Tiger&rsquo;s heavy armor and 88mm gun &mdash;
          unbeatable when there&rsquo;s fuel. But when you can&rsquo;t
          even fill the tank, all that weight is just dead weight.
        </p>

        <h2 className="section-heading">The Greatest Common Denominator</h2>

        <p>
          Because code was expensive, we had to find a &ldquo;greatest
          common denominator.&rdquo;
        </p>

        <p>
          That GCD is today&rsquo;s app &mdash; a standardized product
          everyone can use but nobody fully loves.
        </p>

        <p>
          A product manager is, at bottom, the person who computes that
          greatest common denominator.
        </p>

        <p>
          I think about my career and most days I wasn&rsquo;t chasing
          the ideal experience. I was hunting for the best compromise I
          could get on a tight budget.
        </p>

        <p>
          Even ByteDance &mdash; mighty ByteDance &mdash; nailed
          personalized content feeds, but the app UI? Same for everyone.
          Why? Because before AI blew up, personalizing software at the
          architecture level cost a fortune.
        </p>

        <p>
          As long as code is expensive, companies need someone like me to
          find the &ldquo;standard answer.&rdquo;
        </p>

        <p>
          That premise is now falling apart.
        </p>

        <h2 className="section-heading">Death of the Middleman</h2>

        <p>
          People say I&rsquo;m being dramatic. PMs are still the ones
          running projects and wrangling teams, right?
        </p>

        <p>
          Think about what happens next.
        </p>

        <p>
          <strong>Next 0&ndash;6 months:</strong> PMs get AI tools and
          can validate ideas fast. Looks like a superpower. Actually
          it&rsquo;s the first crack in our leverage. Before, the boss
          had an idea and had to come to me: is this even feasible? Now
          he just says: &ldquo;Why don&rsquo;t you mock it up with AI
          and show me?&rdquo;
        </p>

        <p>
          I went from gatekeeper to demo monkey.
        </p>

        <p>
          <strong>6&ndash;12 months:</strong> Execs and business people
          talk to AI directly and get product prototypes. They don&rsquo;t
          need us to &ldquo;translate requirements&rdquo; anymore.
        </p>

        <p>
          You think our value was &ldquo;understanding the user&rdquo;?
          Nope. It was &ldquo;turning requirements into something
          engineers could parse.&rdquo;
        </p>

        <p>
          Like human translators &mdash; the real moat was never
          &ldquo;knowing two languages.&rdquo; It was the switching cost.
          AI kills the switching cost. The middle layer evaporates. We
          become noise.
        </p>

        <p>
          <strong>Beyond one year:</strong> This is where it gets scary.
          When generation costs hit zero, the whole idea of a
          &ldquo;greatest common denominator&rdquo; collapses.
        </p>

        <p>
          I want a fitness app with just the check-in features I care
          about, in a cyberpunk skin I like. AI builds it on the spot.
          Use it, toss it.
        </p>

        <p>
          Your company&rsquo;s CRM isn&rsquo;t the off-the-shelf version
          IT bought anymore &mdash; every sales rep gets their own custom
          build.
        </p>

        <p>
          Games stop designing difficulty for &ldquo;the average
          player&rdquo; &mdash; every player&rsquo;s entire experience is
          generated in real time.
        </p>

        <p>
          In this world, the &ldquo;standard product&rdquo; dies. No
          common denominator, no need for a calculator.
        </p>

        <h2 className="section-heading">
          Don&rsquo;t Bet on the Tech Plateau
        </h2>

        <p>
          I know the pushback: &ldquo;Have you tried deploying OpenClaw?
          Normal people can&rsquo;t even set it up.&rdquo;
        </p>

        <p>
          Yeah, the tools are rough right now. The bar is high. But
          don&rsquo;t look at AI and assume it stays this way.
        </p>

        <p>
          ChatGPT has existed for barely two years. Clunky tools are a
          temporary problem &mdash; and the window is shorter than you
          think.
        </p>

        <p>
          Betting that the tech will plateau? That&rsquo;s hubris.
        </p>

        <p>
          In 1944 the Germans still thought the Tiger could turn things
          around. Spring of &rsquo;45, they were still mounting
          counterattacks on the Rhine.
        </p>

        <p>
          Meanwhile one American factory was pumping out dozens of
          Shermans a day. Escort carriers rolling off the assembly line
          like dumplings into a pot. And Germany couldn&rsquo;t scrape
          together enough gas to move.
        </p>

        <p>
          You can sometimes close a technology gap. You cannot close a
          production gap. That&rsquo;s a steamroller.
        </p>

        <h2 className="section-heading">Endgame</h2>

        <p>
          The &ldquo;empathy&rdquo; and &ldquo;user insight&rdquo;
          we&rsquo;re so proud of? Just us paying down the debt of
          expensive engineering.
        </p>

        <p>
          The debt is paid. And the creditor just got a direct line to the
          money printer.
        </p>

        <p>
          The Industrial Revolution killed the coachman because cars
          don&rsquo;t eat hay. The AI revolution will kill the product
          manager because AI doesn&rsquo;t need a middleman.
        </p>

        <p>
          This is how it ends.
        </p>

        <p>
          In the final scene of &ldquo;The Last Tiger,&rdquo; nearly the
          whole crew is dead. M&uuml;ller sees it for what it is. He
          surrenders. Throws away his Iron Cross. But Schroeder &mdash; the
          young gunner, brainwashed to the bone &mdash; can&rsquo;t accept
          it. He picks up an MP40 and points it at M&uuml;ller.
        </p>

        <p>
          Smash cut to black. One gunshot.
        </p>

        <p>
          M&uuml;ller fought from North Africa to the Rhine. Dodged a
          million enemy rounds. But he couldn&rsquo;t dodge a bullet from
          his own crew.
        </p>

        <p>
          He wasn&rsquo;t too weak. When the system starts to collapse,
          the first one sacrificed is usually the first one who saw it
          coming.
        </p>

        <p>
          I watch AI-generated code scroll down my screen. I know exactly
          how M&uuml;ller felt.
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
          <span className="tag">Product Management</span>
          <span className="tag">Career</span>
        </div>
        <p className="post-original">
          Originally published on{" "}
          <a
            href="https://mp.weixin.qq.com/s/Ro07o2oxMuaQIyQ3PTy3YA"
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
