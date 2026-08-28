import CaseStudyPage, {
  CSIntro, CSSection, CSCards, CSFigure, CSCallout, CSSplit, CSMetrics,
} from '@/components/casestudy/CaseStudy';
import { getProject } from '@/data/projects';

const project = getProject('liverpool');

const PROBLEMS = [
  { title: 'Product lookup was slow', body: 'A question about size or stock created a pause. Pauses are where a customer decides to think about it and come back.' },
  { title: 'Payment flows confused', body: 'The checkout sequence was long enough that reps hesitated to start it in front of a customer, which defeats the point of a mobile till.' },
  { title: 'No performance visibility', body: 'Reps could not see their own numbers, so the feedback loop on a good or bad day arrived days later from someone else.' },
];

const METRICS = [
  { label: 'Where the sale happens', body: 'Reps can complete an order on the floor rather than walking a customer to a fixed till. That is a change in what is possible, not an improvement in degree, and it is the outcome I am most confident in.' },
  { label: 'Order entry', body: 'Structured product search and a shortened checkout removed the free-text steps where entry errors were being introduced. Fewer places to mistype means fewer mistypes.' },
  { label: 'Staff response', body: 'Feedback from pilot staff was positive on clarity from the first day, and the performance dashboard was the feature they asked to keep.' },
  { label: "What I won't claim", body: 'Numbers for checkout speed, error rates or conversion. This was a two-month engagement ending at handoff, and I was not there to measure what happened afterwards. Anything specific would be invented.' },
];

export default function Liverpool() {
  return (
    <CaseStudyPage project={project}>
      <CSIntro
        lead="A short project with one clear constraint. A shop floor rep has a customer's attention for a limited time, and every second the interface takes is borrowed from that."
        then="What follows is what I found watching reps work, the four things they actually needed, and the one screen a customer touches."
        context="Liverpool's reps worked the floor but could not transact on it. Order workflows were long, product lookup was slow, and a rep had no view of their own performance."
        objective="Equip a rep to close a sale where the conversation is happening, without walking the customer anywhere."
        role="Solo designer, concept through to annotated handoff, working across distributed teams in Agile sprints."
      />

      <CSSection
        kicker="Research"
        title="I watched reps work before I asked them anything."
        lead="Interviews with in-store sales staff and observation of daily routines found three bottlenecks, all of which cost the sale at a different point in the conversation."
      >
        <CSCards items={PROBLEMS} columns={3} />
        <CSCallout>
          In retail POS, speed is not a nice quality of the interface. It is the
          feature. Every design decision here was settled by asking which option costs
          the rep fewer seconds in front of a customer.
        </CSCallout>
      </CSSection>

      <CSSection
        tone="accent"
        kicker="The design"
        title="Four things a rep needs, and nothing between them."
        lead="Product search, checkout, customer lookup and a live performance view. Each reachable without leaving the conversation, because a rep who has to navigate is a rep who has stopped selling."
      >
        <CSFigure
          src="/images/liverpool/03.webp"
          alt="The checkout flow on the mobile device"
          caption="Checkout shortened to the point a rep will start it in front of a customer."
          wide
        />
        <CSSplit title="The device gets handed over">
          <p>
            At payment the rep passes the device to the customer, which means part of
            this interface is used by someone who has never seen it and will see it
            once.
          </p>
          <p>
            That screen had to be legible without any explanation, and it had to make it
            obvious what the customer is agreeing to. It is the only screen in the
            product with a genuinely cold audience.
          </p>
        </CSSplit>
        <CSFigure
          src="/images/liverpool/02.webp"
          alt="A sales rep handing the point of sale device to a customer"
          caption="The handover moment, which is the only time a customer touches the product."
          wide
        />
        <CSSplit title="Performance in the rep's hand">
          <p>
            A real-time view of a rep&rsquo;s own sales was the feature staff responded
            to most in testing, and it is the one least connected to the original brief.
          </p>
          <p>
            It costs almost nothing to build on top of transaction data that already
            exists, and it changes the tool from something a rep is given into something
            a rep uses on purpose.
          </p>
        </CSSplit>
      </CSSection>

      <CSSection
        kicker="Validation"
        title="Piloted on the floor, not in a meeting room."
        lead="In-store pilot testing with real staff during real trading shaped the final navigation and interface. A shop floor introduces conditions a usability lab never will: noise, interruption, a queue forming, and a rep who is being watched by the customer they are serving."
      >
        <p className="cs-aside">
          The clearest lesson was about micro-interactions. Confirmations that felt
          unnecessary in review turned out to matter a great deal in front of a
          customer, because a rep needs to know an action landed before they say it did
          out loud.
        </p>
      </CSSection>

      <CSSection tone="dark" kicker="Results" title="What shipped, and what I can defend.">
        <CSMetrics items={METRICS} />
      </CSSection>

      <CSSection
        tone="dark"
        kicker="What I'd do next"
        title="Two months bought a design, not an answer."
      >
        <CSSplit title="The question the business actually asked">
          <p>
            The pilot proved reps could use it. It did not establish whether it sells
            more, and that is the only question the business actually asked. Timing
            checkout completion against the fixed tills, in the same store on the same
            days, would have answered it cheaply.
          </p>
          <p>
            I would also design the handover screen properly as its own problem. It is
            the one surface a customer touches, and it inherited its patterns from the
            rep-facing screens rather than earning them.
          </p>
        </CSSplit>
      </CSSection>
    </CaseStudyPage>
  );
}
