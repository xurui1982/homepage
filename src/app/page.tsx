import type { Metadata } from "next";
import BinaryEgg from "@/components/BinaryEgg";

export const metadata: Metadata = {
  title: "Rui Xu",
};

export default function Home() {
  return (
    <div className="post-body">
      <p className="contact-links">
        <a href="https://calendly.com/xuruiyl/30min" target="_blank" rel="noopener noreferrer">Schedule a Meeting</a>
        <span className="separator">/</span>
        <a href="https://www.linkedin.com/in/ruixu/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <span className="separator">/</span>
        <a href="https://x.com/xu545302" target="_blank" rel="noopener noreferrer">Twitter</a>
        <span className="separator">/</span>
        WeChat: xuruiyl
        <span className="separator">/</span>
        <a href="mailto:xuruiyl@gmail.com">xuruiyl@gmail.com</a>
      </p>

      <details className="collapsible">
        <summary>Where I Am From <span className="section-sub">&mdash; from 1368</span></summary>
        <p>
          I come from the Xu clan of Liuhe, Nanjing &mdash; Zhongshan
          Hall (中山堂). In 1368, my{" "}
          <a
            href="https://en.wikipedia.org/wiki/Xu_Da"
            target="_blank"
            rel="noopener noreferrer"
          >
            ancestor
          </a>{" "}
          led a newly formed Chinese army, crushed the Mongols &mdash;
          then the most feared force on earth &mdash; and recaptured
          Beijing after four centuries of foreign rule. After the war,
          he settled the clan in Nanjing. During the Second
          Sino-Japanese War, my great-grandfather fled the city with his
          children. The rest of the family who stayed behind were killed
          when Japanese forces occupied Nanjing and{" "}
          <a
            href="https://en.wikipedia.org/wiki/Nanjing_Massacre"
            target="_blank"
            rel="noopener noreferrer"
          >
            massacred its civilian population
          </a>. My grandfather drifted through Shanghai and several
          cities in Jiangsu before eventually settling in Hefei.
          That&rsquo;s where I come from.
        </p>
      </details>

      <details className="collapsible">
        <summary>Early Life <span className="section-sub">&mdash; the story of &ldquo;printf&rdquo;</span></summary>
        <p>
          I grew up with a very traditional Chinese education. By middle
          school I could read classical Chinese without much trouble
          &mdash; Confucius, Laozi, texts from the pre-Qin era
          (700&ndash;200 BC). I was good at math, physics, and
          chemistry too, but in China everyone is good at math, physics,
          and chemistry, so that doesn&rsquo;t count for much.
        </p>

        <p>
          At ten I found my dad&rsquo;s Apple II &mdash; probably
          something America threw out and donated to China. I taught
          myself BASIC and C on it. I learned C before I learned
          English, so my first English word wasn&rsquo;t
          &ldquo;hello&rdquo; &mdash; it was <code>print</code>. I
          spent years thinking <code>printf</code> was the plural
          of <code>print</code>.
        </p>

        <p>
          I went to Hefei No.&thinsp;1 High School, same school as{" "}
          <a
            href="https://en.wikipedia.org/wiki/Yang_Chen-Ning"
            target="_blank"
            rel="noopener noreferrer"
          >
            C.&thinsp;N. Yang
          </a>
          . I did well in competitions &mdash; first prize in physics,
          second in math and chemistry, and represented Anhui province
          at the national team competition in computer science (second
          prize).
        </p>

        <p>
          Then I bombed the Gaokao.
        </p>

        <p>
          I ended up at Harbin Institute of Technology. Great school,
          one of the best for CS in China. But Harbin is in Manchuria,
          about as far north as you can go before you hit Siberia.
          Picture a kid from LA getting shipped off to Anchorage for
          college. That&rsquo;s how it felt.
        </p>
      </details>

      <details className="collapsible">
        <summary>Early Career</summary>
        <p>
          Four years of Soviet-style training at HIT &mdash; the school
          was literally founded by Imperial Russia &mdash; and I was
          ready to leave. I memorized 20,000 GRE words, got a good
          score, all set for America. Then SARS hit. The U.S. Embassy
          shut down. No visas, no exceptions.
        </p>

        <p>
          Plan B: South Korea. I got my master&rsquo;s at Seoul National
          University and spent two-plus years at LG Electronics, where I
          worked on one of the first Linux-based mobile phones &mdash;
          this was five years before Android &mdash; and helped draft
          the HDMI 1.4 spec.
        </p>

        <p>
          In 2008 I went back to China and joined a semiconductor
          startup called C2 Microsystems as the founding engineer and
          software lead. We were using DSPs and
          co-processors to accelerate multimedia &mdash; the engineering
          team was a bunch of Israeli guys from Zoran Corporation.
          What we were doing wasn&rsquo;t that different from what
          Nvidia ended up doing. We just burned through $20M in
          2008&ndash;09 and got acquired before it mattered.
        </p>

        <p>
          After that I went to Intel &mdash; a glorified corporate foot
          soldier, software AE &mdash; bouncing between Mountain View
          (serving Google) and Tokyo (serving Sony). I worked on some
          of the earliest Android, Google TV, and Netflix apps for
          phones and TVs, back when nobody really believed a TV needed
          apps.
        </p>
      </details>

      <details className="collapsible" open>
        <summary>Recent Work</summary>
        <p>
          At thirty &mdash; after eighteen years of writing code &mdash; I
          decided I didn&rsquo;t want to program for a living anymore. Also,
          my girlfriend (now wife, now mother of two) was studying in LA, so
          I enrolled at{" "}
          <a
            href="https://www.anderson.ucla.edu/"
            target="_blank"
            rel="noopener noreferrer"
          >
            UCLA Anderson
          </a>{" "}
          for an MBA. During the program I joined the early team at{" "}
          <a
            href="https://en.wikipedia.org/wiki/Amazon_Lab126"
            target="_blank"
            rel="noopener noreferrer"
          >
            Amazon Lab126
          </a>
          &mdash; back when it was still crammed into a law firm building
          behind the Cypress Hotel in Cupertino &mdash; and became one of
          the early product managers on{" "}
          <a
            href="https://www.theverge.com/2014/4/2/5574578/amazon-fire-tv-review"
            target="_blank"
            rel="noopener noreferrer"
          >
            Amazon Fire TV
          </a>. That&rsquo;s how the PM chapter started.
        </p>

        <p>
          Some products I led:
        </p>

        <ul>
          <li>
            <a
              href="https://techcrunch.com/2016/10/03/xiaomi-mi-box/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Xiaomi Mi Box
            </a>
            {" "}&mdash; the best-selling TV box in the world. Not one of.
            The.
          </li>
          <li>
            <a
              href="https://www.theverge.com/2018/7/26/17616560/lenovo-smart-display-review-google-assistant-smart-speaker-screen"
              target="_blank"
              rel="noopener noreferrer"
            >
              Lenovo Smart Display
            </a>
            {" "}&mdash; the first smart speaker with a screen. CES 2018
            Best of Innovation. Sundar Pichai launched it on the main
            stage at Google I/O. Its sibling, the{" "}
            <a
              href="https://www.engadget.com/2019-06-03-lenovo-smart-clock-review.html"
              target="_blank"
              rel="noopener noreferrer"
            >
              Smart Clock
            </a>
            , won CES 2019 and sold out repeatedly.
          </li>
          <li>
            ByteDance &mdash;{" "}
            <a
              href="https://www.engadget.com/2019-11-01-tiktok-bytedance-nut-pro-3-smartphone-smartisan.html"
              target="_blank"
              rel="noopener noreferrer"
            >
              Smartisan R2
            </a>
            ,{" "}
            <a
              href="https://techcrunch.com/2020/10/29/bytedance-announces-its-first-gadget-in-a-big-education-push/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Dali Smart Lamp
            </a>
            , and a bunch of apps. The lamp became the top-selling
            smart education device in China &mdash; nearly a million
            units in nine months &mdash; then got killed by the
            government&rsquo;s education crackdown. It didn&rsquo;t
            survive long enough to see the AI boom.
          </li>
          <li>
            <a
              href="https://asia.nikkei.com/Business/Company-in-focus/China-s-BOE-aims-to-become-the-new-king-of-displays"
              target="_blank"
              rel="noopener noreferrer"
            >
              BOE
            </a>
            {" "}display TCON chip
          </li>
        </ul>

        <p>
          After coming back to the U.S. in 2024, I joined{" "}
          <a
            href="https://kscale.dev/"
            target="_blank"
            rel="noopener noreferrer"
          >
            K-Scale Labs
          </a>
          {" "}as COO, responsible for the hardware side of{" "}
          <a
            href="https://github.com/kscalelabs/kbot"
            target="_blank"
            rel="noopener noreferrer"
          >
            K-Bot
          </a>
          {" "}and Z-Bot. We got the robots built and shipped
          ({" "}
          <a
            href="https://www.theinformation.com/newsletters/ai-agenda/open-source-robotics-startup-caught-openais-eye"
            target="_blank"
            rel="noopener noreferrer"
          >
            The Information
          </a>
          ,{" "}
          <a
            href="https://news.ycombinator.com/item?id=44023680"
            target="_blank"
            rel="noopener noreferrer"
          >
            Hacker News
          </a>
          ). The hardware worked. What we massively underestimated was
          everything else &mdash; sim-to-real transfer, locomotion tuning,
          the long tail of making a robot actually walk. We were
          perpetually &ldquo;one week away&rdquo; from a working gait.
          The team was young and fearless, which is great for morale and
          terrible for schedule estimates. I was buried in supply chain
          and couldn&rsquo;t pull the software side forward. The gap
          between the pitch deck and reality kept growing.
          By late August people started leaving. By September the
          company was functionally dead. I wrote about it{" "}
          <a href="/posts/my-time-at-k-scale">here</a>.
          It still hurts.
        </p>

        <p>
          Now I&rsquo;m a PM at{" "}
          <a
            href="https://sdsa.ai/"
            target="_blank"
            rel="noopener noreferrer"
          >
            /dev/agents
          </a>
          , building the next-gen operating system for AI agents.
          I was already a believer before Claude Code blew up &mdash;
          back when most people still thought &ldquo;agent&rdquo; was
          just a buzzword. When K-Scale ended, I knew exactly where
          I wanted to go.
        </p>
      </details>

      <details className="collapsible">
        <summary>Projects I Advise</summary>
        <ul>
          <li>
            <a
              href="https://www.gradientrobotics.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Gradient Robotics
            </a>
            {" "}&mdash; founded by the original K-Scale hardware and
            firmware team. The parts that worked.
          </li>
          <li>
            <a
              href="https://lute.one/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Lute Robotics
            </a>
            {" "}&mdash; by my friend Pawel Budzianowski, who was
            mumbling to himself in the corner at K-Scale and
            clearly up to something.
          </li>
          <li>
            A company still in stealth, building a massive robotics
            factory in the Pacific Northwest &mdash; TSMC but for
            robots.
          </li>
          <li>
            A smart glasses project with a major U.S. retail channel
            partner. Can&rsquo;t say more yet.
          </li>
        </ul>
      </details>

      <details className="collapsible">
        <summary><BinaryEgg>Family</BinaryEgg></summary>
        <p>
          I have two kids: <strong><BinaryEgg>Emilia</BinaryEgg></strong> (灵瑶, Língyáo)
          and <strong><BinaryEgg>Elon</BinaryEgg></strong> (镒泷, Yìlóng). No relation to that
          other Elon &mdash; any resemblance to billionaires, living or
          tweeting, is purely coincidental.
        </p>

        <p>
          Their Chinese names encode two systems at once. One is
          our family&rsquo;s <em>zìbèi</em> (字辈) &mdash; a generational
          naming rule passed down for centuries, like semantic versioning
          for humans. The other is my own hack: binary counting.
          First child = <code>0b01</code>, &ldquo;líng yāo&rdquo; &rarr; 灵瑶.
          Second child = <code>0b10</code>, &ldquo;yī líng&rdquo; &rarr; 镒泷.
          My wife has made it clear this binary tree will not be expanding
          further.
        </p>

        <p>
          Emilia was the vocalist of a Beijing children&rsquo;s band
          called{" "}
          <a
            href="https://open.spotify.com/artist/6kevIHD0IeZoso5Pyt2r77"
            target="_blank"
            rel="noopener noreferrer"
          >
            Potato Kingdom (土豆王国小乐队)
          </a>
          {" "}&mdash; she was four and a half at the time, which means she
          had a more successful music career before kindergarten than I have
          had in my entire life.
        </p>
      </details>
    </div>
  );
}
