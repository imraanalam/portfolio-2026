import CaseStudyPage, {
  CSIntro, CSSection, CSCards, CSFigure, CSCallout, CSSplit, CSTable, CSQuote, CSDemo,
} from '@/components/casestudy/CaseStudy';
import FilterBuilder from '@/components/demos/FilterBuilder';
import { getProject } from '@/data/projects';

const project = getProject('shipeezi-filter');

const WALLS = [
  { title: 'No composition', body: 'The moment a second criterion was needed there was nowhere to put it. This was the hard stop, and everything else follows from it.' },
  { title: 'No either/or', body: '“Either of these” had no expression at all, so it became manual labour. Run the search twice, merge the results in your head.' },
  { title: 'No negation', body: '“Everything except completed” was impossible, so it became visual skipping. People scrolled past what they did not want.' },
  { title: 'Typed data failed silently', body: 'Dates and statuses were matched as free text, returning a wrong-but-plausible result the user never had reason to doubt.' },
  { title: 'Nothing persisted', body: 'The same query was rebuilt every morning. Effort never compounded, and the most repeated task got the least support.' },
  { title: 'No way to verify', body: 'Nothing let you check that the query said what you meant, so results were believed or disbelieved on instinct.' },
];

const TESTING = [
  {
    title: 'What worked',
    body: [
      'The core tasks succeeded easily and quickly. Find one record, then compose two conditions. This is the part of the design that is genuinely good.',
      'The date picker was an unambiguous success, and people described it with relief. Prevention beats validation, and users can feel the difference even when they cannot name it.',
    ],
  },
  {
    title: 'What broke',
    body: [
      'The two or-mechanisms confused most people. They found one, did not understand its relationship to the other, and several built something whose result they could not predict.',
      'The ceiling produced confusion rather than frustration. People looked for the add link, did not find it, and hesitated. Absence explains nothing.',
      'People asked “how many results will this give me?” out loud, before clicking Apply. The missing feedback loop is felt as a question.',
    ],
  },
];

const CONCEPTS = [
  ['A · Enhance global search', 'Rejected', 'Scoping syntax is a query language wearing a disguise. Discoverability is near zero and errors are invisible.'],
  ['B · Per-column menus', 'Rejected', 'The query has no home. Three conditions scatter across headers, and off-screen columns hide active filters.'],
  ['C · Persistent panel', 'Rejected', 'A 30-field view yields a 30-control rail, and AND only.'],
  ['D · Full-page builder', 'Rejected', 'Separates the question from the data. You build blind.'],
  ['E · Modal builder', 'Evolved', 'Right builder, wrong surface. The scrim hides the table.'],
  ['F · Natural language', 'Roadmap', 'Unverifiable and unrecoverable as a foundation. Good as a layer on top.'],
  ['G · Anchored popover', 'Shipped', 'Composition, scoping, negation, disjunction, typed input and persistence, while the table stays visible and the one-condition case stays a straight line.'],
];

const FIXES = [
  ['One logic model', 'P0', 'Remove per-row and/or, keep Match all / Match any. Add explicit groups later if evidence demands.'],
  ['Live result count', 'P0', '“Apply · 47 results”. Answers the question people asked out loud.'],
  ['Diagnostic zero state', 'P0', 'Name the narrowest condition, so no results stops reading as broken.'],
  ['Active filter chips', 'P0', 'Keep the query visible on the table after the popover closes.'],
  ['Name the ceiling', 'P1', 'An inline note and a route forward, because absence explains nothing.'],
  ['Accessibility pass', 'P1', 'Icon names, initial focus, Escape to dismiss, focus trap, non-colour toggle state.'],
  ['Shareable saved filters', 'P1', 'Team views, not just personal ones.'],
];

export default function ShipeeziFilter() {
  return (
    <CaseStudyPage project={project}>
      <CSIntro
        lead="A request for better search turned into a different product, and the most distinctive constraint in the design fell out of a single decision about which surface to put it on."
        then="What follows is what the table could not do, the seven directions I explored, the grammar underneath the row that shipped, and the part of it users could feel was wrong."
        context="Shipeezi's value is visibility over freight operations, and that visibility arrives through data tables. As customers scaled, those tables grew from something you could scan into something you could only see a sliver of."
        objective="Let people compose a question across several fields, keep it for tomorrow, and be able to read it back and believe the answer."
        role="Sole designer, research through to specification and handoff, with one frontend engineer and the product lead. Filters was one of six table controls I designed alongside each other."
      />

      <CSSection
        kicker="Research"
        title="A table you can look at, but not question."
        lead="A search box and one column filter at a time is fine when you already know roughly what you are looking for. It is useless when you need the intersection of three conditions, and need it again tomorrow morning."
      >
        <CSFigure
          src="/images/shipeezi-filter/before.webp"
          alt="The state being replaced: a search box, one open column filter menu, and the five walls users hit listed beside it"
          caption="One search box, one column filter at a time, and no way to hold two ideas at once."
          wide
        />
        <CSCards items={WALLS} columns={3} />
        <CSSplit title="Two findings did most of the work">
          <p>
            <strong>Nobody volunteers negation.</strong> Watch someone work and it is
            everywhere: everything except completed, everything that is not this
            customer. It never came up unprompted in a single session, and it needed
            asking three different ways before it landed.
          </p>
          <p>
            <strong>People give up after about two attempts.</strong> Under operational
            pressure, with a customer or a truck waiting, they do not persevere. They
            switch channels: ask a colleague, or open Excel. That number shaped more of
            the design than any other finding.
          </p>
        </CSSplit>
        <CSCallout>
          The failure mode that damages a data product isn&rsquo;t &ldquo;I
          couldn&rsquo;t find it&rdquo;. It&rsquo;s &ldquo;I found something, and I
          still don&rsquo;t know if I saw everything&rdquo;.
        </CSCallout>
      </CSSection>

      <CSSection
        tone="accent"
        kicker="The reframe"
        title="The problem isn't that search is weak. It's that the interface can only hold one idea at a time."
        lead="That sentence is the moment the project changed. It moves the brief from “improve search” to “let users compose and keep a question”, and those are different products."
      >
        <p className="cs-aside">
          It is also what turned Columns, Group by, Sort by, Pinned items and Kanban
          view from a feature list into a coherent system. They are all answers to the
          same question: how does anyone control a table too large to scan?
        </p>
      </CSSection>

      <CSSection
        kicker="Exploration"
        title="Seven directions, and the one decision the rest hangs on."
        lead="The useful part is not the sketches. It is the constraint each one exposed."
      >
        <CSFigure
          src="/images/shipeezi-filter/concepts.webp"
          alt="Seven explored concepts as thumbnails, each with a verdict badge of rejected, evolved, roadmap or shipped"
          caption="Seven directions with their verdicts. Concept E is the one that mattered."
          wide
        />
        <CSTable head={['Concept', 'Verdict', 'What it proved']} rows={CONCEPTS} />
        <CSSplit title="The ceiling isn't a preference. It's arithmetic.">
          <p>
            Concept E was structurally right and contextually wrong. Filtering is not a
            separate mode, it is a conversation with something on screen, and a scrim
            hides the very data you are asking about. So the modal lost its modality
            and became an anchored popover.
          </p>
          <p>
            Once the surface had to sit over the table without swallowing it, the size
            budget was fixed. The popover grows with the query rather than scrolling,
            so the whole question stays in view, and three rows is what fits inside
            that promise.
          </p>
          <p>
            The most distinctive constraint in the design fell out of one decision
            about surface. That dependency is the thing I would want a reviewer to
            notice.
          </p>
        </CSSplit>
      </CSSection>

      <CSSection
        kicker="The design"
        title="A row that reads as a sentence, and can't be built wrong."
      >
        <CSSplit title="Joiner, column, operator, value">
          <p>
            Column comes before operator because the column decides which operators
            make sense. A date column has no business offering &ldquo;starts
            with&rdquo;. Value comes last because it is doubly dependent: the column
            sets its input type, the operator sets its shape.
          </p>
          <p>
            The dependency chain runs strictly left to right, which means{' '}
            <strong>the interface can never present an invalid combination.</strong>{' '}
            That is error prevention through information architecture rather than
            through validation, and it is the most important structural decision in the
            design.
          </p>
        </CSSplit>
        <CSFigure
          src="/images/shipeezi-filter/states-empty.webp"
          alt="Three empty states: opens ready with one row, a second condition added, and the ceiling where the add link is gone"
          caption="Frames two and three are identical except that one has the add link and the other does not. No disabled state, no tooltip, no error."
          wide
        />
        <CSSplit title="The ceiling, shown by absence">
          <p>
            Each layer opens on an explicit act. Nothing advanced is visible until it is
            asked for, so the majority who need one condition never see rows two and
            three.
          </p>
          <p>
            It is the gentlest way to enforce a limit. It is also the least
            discoverable, which is exactly what testing found.
          </p>
        </CSSplit>
        <CSFigure
          src="/images/shipeezi-filter/states-filled.webp"
          alt="Two filled states: a real two-condition query, and the same query with the save toggle on and a name field revealed"
          caption="The save toggle sits inside the builder rather than after Apply, catching intent at the moment it exists."
          wide
        />
      </CSSection>

      <CSSection
        tone="accent"
        kicker="The highest-value decision"
        title="The value control changes with the column type."
        lead="Typed data matched as free text fails silently, and returns a wrong-but-plausible result nobody questions. That is the most damaging failure mode a data product has, because people lose trust in the whole feature and never learn why."
      >
        <CSFigure
          src="/images/shipeezi-filter/typed.webp"
          alt="One row, three value controls: a text column with six string operators, a date column with a calendar, and a status column with the real status list"
          caption="Text, date and status branches side by side. Two of the eight steps on the design canvas go to these branches."
          wide
        />
        <CSCallout>
          You cannot mistype a date you pick from a calendar, and you cannot invent a
          status you select from a list. The error is made impossible rather than
          caught.
        </CSCallout>

        <CSDemo
          title="Try it: a query you cannot build wrong"
          note="The column decides the operator, and the operator decides the value control. Switch a row to ETA or Status and watch the input change. Then try to add a fourth condition: the link is gone rather than disabled, because a greyed control invites a click and then explains a refusal."
        >
          <FilterBuilder />
        </CSDemo>
        <CSFigure
          src="/images/shipeezi-filter/canvas.webp"
          alt="The full design canvas: every screen state of the filter flow, with the date and status column branches laid out below"
          caption="Eight steps, the two typed branches and the saved-filter path, handed to engineering as one canvas."
          wide
        />
      </CSSection>

      <CSSection
        tone="dark"
        kicker="Testing"
        title="The simple cases flew. The logic model didn't survive contact."
        lead="Eight to ten participants, moderated, sixty minutes, on realistic seeded data of a few thousand rows, enough that scrolling is not a viable strategy. Tasks were phrased as goals, never as instructions, and never naming a UI element."
      >
        <CSCards items={TESTING} columns={2} />
        <p className="cs-aside">
          Negation was discovered only when someone opened the operator list for another
          reason, which confirms the research finding. People do not look for what they
          cannot imagine.
        </p>
      </CSSection>

      <CSSection
        tone="dark"
        kicker="The part I got wrong"
        title="I built two controls for one concept, and users could feel it."
      >
        <CSSplit title="Two mechanisms, one idea">
          <p>
            There are two mechanisms for Boolean logic in the builder. A global scope,
            Match all or Match any, as one setting for the whole set. And a per-row
            joiner, where each row after the first carries its own and / or.
          </p>
          <p>
            If the scope says Match all and row three says or, which wins? A mixed set
            has no defined precedence in the interface, and nothing on screen expresses
            the grouping. A user can build something whose meaning they cannot predict.
            That attacks the one job everything else rests on: trust the answer.
          </p>
          <p>
            <strong>The fix I&rsquo;d ship:</strong> keep the plain-language scope,
            remove the per-row joiners, and reintroduce mixed logic later as an explicit
            &ldquo;add group&rdquo; affordance. One concept, one control.
          </p>
        </CSSplit>
      </CSSection>

      <CSSection
        tone="dark"
        kicker="What I'd fix first"
        title="The happy path is solid. Every gap left is a failure state."
        lead="All of the highest priority changes protect the same thing: trusting the answer. That is not a coincidence. It is the job the whole design rests on, and it is where the remaining risk is concentrated."
      >
        <CSFigure
          src="/images/shipeezi-filter/next.webp"
          alt="The three highest priority changes drawn as before and after: a live result count, a diagnostic zero state and active filter chips"
          caption="The three P0 changes, drawn. All of them make failure legible rather than mysterious."
          wide
        />
        <CSTable head={['Change', 'Priority', 'Why']} rows={FIXES} />
        <CSQuote cite="Logistics supervisor, research session">
          I build the same view every morning. Same three things. It takes two minutes
          and I&rsquo;ve done it four hundred times.
        </CSQuote>
      </CSSection>
    </CaseStudyPage>
  );
}
