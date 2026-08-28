import CaseStudyPage, {
  CSIntro, CSSection, CSCards, CSFigure, CSCallout, CSSplit, CSMetrics, CSQuote, CSDemo,
} from '@/components/casestudy/CaseStudy';
import BrandRamp from '@/components/demos/BrandRamp';
import { getProject } from '@/data/projects';

const project = getProject('shipeezi');

const PROBLEMS = [
  {
    title: 'Three libraries',
    body: 'Bootstrap in the older screens, Material UI in the newer ones, hand-written CSS wherever neither fit.',
  },
  {
    title: 'No source of truth',
    body: 'The same element existed three times. Engineers picked whichever one was already imported in the file they had open.',
  },
  {
    title: 'Nothing documented',
    body: 'No guidance on when to use what. New developers learned by copying whichever screen they were about to touch.',
  },
  {
    title: "Fixes didn't hold",
    body: 'Correcting a dropdown in Quotes did not correct the dropdown in Orders, because they were not the same dropdown.',
  },
  {
    title: 'Branding was hardcoded',
    body: "Shipeezi's customers resell the product under their own name. Every new brand meant touching code.",
  },
];

const CARD_DECISION = [
  {
    title: 'What I did not build',
    role: 'Six cards, or one card with a type property',
    body: [
      'Six components is what you get when each squad builds the card its feature needs. It works on day one and is unrecoverable by month six, because moving the overflow menu is now six changes and one will be missed.',
      'One card with every field as a toggle collapses into hundreds of meaningless variants, and someone eventually builds a Quote that looks like a Transshipment because nothing stopped them.',
    ],
  },
  {
    title: 'What shipped',
    role: 'One card assembled from slots',
    body: [
      'A header holding a reference and a type badge. A body of label and value rows the consumer fills. A footer for the person and the overflow menu.',
      'What differs between a Quote and a Transshipment is the content passed in, not the component. The same rule runs through the organism layer: a page header is a page header, not a page header for Orders with a variant for Shipments.',
    ],
  },
];

const METRICS = [
  {
    label: 'Component coverage',
    body: '50+ documented components, from foundation through to the organisms every screen assembles from. New screens are built from what exists rather than from scratch, which was not true of a single screen when I started.',
  },
  {
    label: 'Token coverage',
    body: '156 variables: 79 colours as seven eleven-step ramps, 38 typography, 35 sizing on a four-pixel base, plus opacity, radius, border and container. One definition per colour and per spacing step, upstream of every component.',
  },
  {
    label: 'Legacy removal',
    body: 'Bootstrap and Material UI are gone from the codebase, and they left without a single scheduled migration ticket. Twelve core flows now run on the system, in light and dark.',
  },
  {
    label: 'Multi-brand',
    body: 'Two brands live on one system. White-label is self-serve end to end: a tenant uploads a logo, sets three colours, and sees the result before saving. No engineering involvement per customer.',
  },
  {
    label: 'Delivery speed',
    body: 'Frontend delivery got faster, and engineers put it down to not having to decide which component to use or rebuild one that existed. I believe the mechanism. I will not put a percentage on it, because nobody baselined cycle time before the work started, and a number produced afterwards would be decoration.',
  },
  {
    label: "What I won't claim",
    body: "That the redesign won deals. Leadership's read was that the old interface was costing conversions, and that belief is why the work got funded. It is not something anyone measured, and sales, pricing and the product all moved in the same period.",
  },
];

export default function Shipeezi() {
  return (
    <CaseStudyPage project={project}>
      <CSIntro
        lead="I replaced a frontend assembled from three different UI libraries with one token-based design system, and landed it in a product that was never allowed to stop shipping."
        then="What follows is the audit that decided what to build, then the three decisions that shaped the system: building rather than adopting one, serving six business objects with a single card, and writing documentation engineers would actually open."
        context="Shipeezi's frontend had been built over several years by developers who each reached for whatever library was nearest. Nobody owned the components. Every feature added more of them."
        objective="One design system that two brands could run on, that a fast-moving engineering team could adopt without pausing, and that would still be intact after I left."
        role="Sole designer on the design system. Audit, token architecture, component design, documentation and rollout sequencing, embedded with the frontend team rather than handing over to it."
      />

      <CSSection
        kicker="Research"
        title="I audited the interface and asked the people building it what hurt."
        lead="Designers and engineers described the same five problems in different words."
      >
        <CSCards items={PROBLEMS} columns={3} />
        <CSCallout>
          A design system gets sold as a consistency problem. It is really a decision
          problem. Every ambiguous component is a decision an engineer has to make
          under time pressure, and they will make it by proximity.
        </CSCallout>
      </CSSection>

      <CSSection
        kicker="The plan"
        title="The first thing I built was a spreadsheet."
        lead="I inventoried every element the product already rendered into one matrix. Its job was not to count components. It was to decide what not to build, and to fix the meaning of “finished” before anyone could negotiate it."
      >
        <CSFigure
          src="/images/shipeezi/audit.webp"
          alt="The component matrix: every element grouped by atomic level, scored MVP or Later, with a build status and four separate documentation columns"
          caption="Every element scored for the release it belonged to, and tracked against four separate definitions of documented."
          wide
        />
        <CSSplit title="Why documentation got four columns">
          <p>
            Usage, variants, accessibility and content are tracked separately because
            they fail separately. A component can have every variant drawn and no
            guidance on when to reach for it, which is how you end up with a correct
            component in the wrong place.
          </p>
          <p>
            Splitting them also ended the argument about whether something was done.
            Done was four ticks, visible to anyone who opened the sheet, and I could
            not quietly move the line when a deadline got close.
          </p>
        </CSSplit>
        <CSSplit title="The MVP column was a build order, not a wish list">
          <p>
            Foundation went in whole, because nothing above it can be rebuilt cheaply.
            Selectors were cut hard: button, checkbox, radio and toggle shipped, while
            button group and slider went to Later.
          </p>
          <p>
            Most inputs were deferred, and the notes column recorded why. Autocomplete
            could not sensibly exist before search and menu did, so dependencies set
            the sequence rather than my preference.
          </p>
        </CSSplit>
        <CSCallout>
          An audit that produces a list of everything you should build is a wish list.
          It only becomes useful when it produces an order, and an order requires
          saying no to components you would enjoy making.
        </CSCallout>
      </CSSection>

      <CSSection
        tone="accent"
        kicker="Decision one"
        title="The case against buying it."
        lead="Adopting a mature library would have been faster to start and much easier to defend in a planning meeting. I costed it properly. One requirement killed it."
      >
        <CSFigure
          src="/images/shipeezi/branding.webp"
          alt="Shipeezi branding settings: logo and icon upload, three required brand colour fields with picker and reset, and a live laptop preview"
          caption="A customer uploads a logo, sets three colours, and the product becomes theirs. Everything downstream has to keep working."
          wide
        />
        <CSSplit title="White-label is not a theme">
          <p>
            Every library will accept a brand colour. None will guarantee that once a
            customer enters a pale amber, every foreground still sits legibly on every
            surface it can land on, in light mode and dark mode, across every
            component. That guarantee has to be built into how colour is structured.
            You cannot apply it over the top.
          </p>
          <p>
            So brand colours are not values in this system. Primary and secondary are
            eleven-step ramps, sitting alongside slate, amber, emerald, rose and
            purple. A component references a step, never the customer&rsquo;s raw hex,
            so a hover state stays coherent whatever colour arrives.
          </p>
        </CSSplit>
        <CSDemo
          title="Try it: one hex, eleven steps"
          note="A tenant supplies one colour and the system derives the ramp. The two checks fail independently: whether a step can carry text on the page, and whether a button painted with it keeps its label. Flip the surface and the answers change, which is exactly why an off-the-shelf theme layer cannot make this promise."
        >
          <BrandRamp />
        </CSDemo>

        <CSSplit title="What building cost me">
          <p>
            Months, during which the product looked exactly as broken as before. More
            seriously, it cost the accessibility work a mature library has already had
            tested by thousands of teams.
          </p>
          <p>
            Focus management, keyboard semantics, screen reader announcements: all
            mine, per component. That is why accessibility is a tracked column in the
            audit rather than an assumption.
          </p>
        </CSSplit>
      </CSSection>

      <CSSection
        kicker="Decision two"
        title="Six business objects, one card."
        lead="Shipeezi moves work through Kanban boards, and six different things sit on them. A shipment carries a bill of lading, an ETA, a carrier and two ports. A storage box carries a warehouse location, a capacity and a utilisation bar. A movement carries an object, a from, a to and who moved it. The data is genuinely different."
      >
        <CSCards items={CARD_DECISION} columns={2} />
        <CSCallout>
          The test I used on every component: if a designer has to detach it to build
          their screen, the component is wrong. Detaching is not misuse. It is the
          most honest feedback the system ever gets.
        </CSCallout>
      </CSSection>

      <CSSection
        kicker="Decision three"
        title="Nobody reads documentation. They interrogate it."
        lead="An engineer opens a component page with one question and about twenty seconds of patience. What props does this take, what values do they accept, what happens if I pass nothing. A page that opens with philosophy fails that reader, and a reader who fails twice stops coming back and starts guessing."
      >
        <CSFigure
          src="/images/shipeezi/01.webp"
          alt="Documentation pages for Popover and Notification bell, each opening with a properties table of property, type and default, then instance previews grouped by property in light and dark"
          caption="Breadcrumb, name, one-line definition, properties, then previews grouped by the property being varied. Identical on all 50+ pages."
          wide
        />
        <CSSplit title="Properties first, in the engineer's language">
          <p>
            Types are written as the literal union an engineer will type, not as prose
            describing it. Previews are grouped by property rather than shown as one
            hero example, so the full range is visible at a glance.
          </p>
          <p>
            That grouping is where most component bugs were caught, because a variant
            that looks wrong next to its siblings is obvious in a way it never is
            alone.
          </p>
        </CSSplit>
        <CSSplit title="Every page links to the code">
          <p>
            Each page carries a link straight to the ShadCN component it maps to. There
            is no translation table between what a designer calls a property and what
            an engineer calls a prop, so there is nothing to keep in sync.
          </p>
          <p>
            The template never varies. Once someone has read one page they can use
            every other page without reading it, which is the only documentation
            success condition that matters at any real scale.
          </p>
        </CSSplit>
        <CSFigure
          src="/images/shipeezi/03.webp"
          alt="The Alert documentation page: properties table and a preview showing all four alert types in light and dark"
          caption="Alert, with all four types shown together in both themes. Error and success are locked to semantic ramps, so a tenant's branding cannot reach them."
          wide
        />
      </CSSection>

      <CSSection
        tone="dark"
        kicker="Rollout"
        title="A system that arrives as a rewrite gets cancelled."
        lead="The roadmap was not going to pause and I never asked it to. A big-bang migration spends nine months at eighty percent complete while feature work keeps landing on the foundation it is meant to replace, and then it gets quietly deprioritised."
      >
        <CSSplit title="Foundation first, because it is invisible">
          <p>
            Tokens go in underneath components that already exist. Colours and spacing
            move to variables, the values stay as they were, and nothing on screen
            changes.
          </p>
          <p>
            The riskiest work shipped with no visual diff, no QA cycle and no
            stakeholder review. By the time anyone was looking at components, the hard
            part was already in production.
          </p>
        </CSSplit>
        <CSSplit title="Then new work had to use it, and only new work">
          <p>
            Existing screens were left alone unless a ticket was already opening them,
            in which case migrating that screen became part of that ticket.
          </p>
          <p>
            Bootstrap and Material left the codebase without a single migration ticket
            ever being scheduled. The work rode along with work that was happening
            anyway, which was the only budget available.
          </p>
        </CSSplit>
        <CSCallout>
          The constraint was not a nuisance to work around. It selected the
          architecture. A system that has to be adopted in fragments has to be built
          to work in fragments, and that is a stronger system than one that only makes
          sense once complete.
        </CSCallout>
        <p className="cs-aside">
          The honest cost: for months the product was half migrated, and a half-migrated
          product looks worse than a consistently old one. Two visual languages side by
          side read as carelessness. I still think it was right, because the alternative
          was a system that never shipped, but the middle was uncomfortable to defend.
        </p>
      </CSSection>

      <CSSection tone="dark" kicker="Results" title="What shipped, and what I can defend.">
        <CSMetrics items={METRICS} />
        <CSQuote cite="Frontend engineer, Shipeezi">
          It&rsquo;s the first time I haven&rsquo;t had to guess what a component should
          look like.
        </CSQuote>
      </CSSection>

      <CSSection
        tone="dark"
        kicker="What I'd do next"
        title="The system can't currently tell me whether it is working."
      >
        <CSSplit title="Adoption should be a number">
          <p>
            Right now it is a feeling. It is cheap to get one: count imports of system
            components against total component usage, tracked weekly. A component
            nobody imports is a component with a problem, and today I would only find
            out by noticing.
          </p>
          <p>
            After that, contrast validation on tenant colour input. The branding form
            accepts any hex, and the live preview is already there. It should be doing
            more work.
          </p>
        </CSSplit>
        <p className="cs-aside">
          I was the only designer on the system, but none of it would have survived
          contact with the product without the Shipeezi frontend team, who took the
          components seriously enough to argue with me about them.
        </p>
      </CSSection>
    </CaseStudyPage>
  );
}
