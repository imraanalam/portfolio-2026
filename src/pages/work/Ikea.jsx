import CaseStudyPage, {
  CSIntro, CSSection, CSCards, CSFigure, CSCallout, CSSplit, CSMetrics, CSQuote,
} from '@/components/casestudy/CaseStudy';
import { getProject } from '@/data/projects';

const project = getProject('ikea');

const PROBLEMS = [
  { title: 'Visibility lived in spreadsheets', body: 'The current location of a material was knowable, but only by asking someone who would then check a file. Nothing was queryable.' },
  { title: 'Alerting was fragmented', body: 'Exceptions arrived as email, to whoever happened to be on a thread. There was no way to subscribe to a condition rather than a conversation.' },
  { title: 'Reporting was manual', body: 'Compliance reporting meant assembling a document by hand from several sources, which is slow, and which is also where errors enter.' },
  { title: 'Twelve roles, one platform', body: 'Warehouse managers, logistics coordinators, QA inspectors, compliance officers and sustainability managers all needed the same data for different reasons.' },
];

const EVENT_CARD = [
  {
    title: 'What I dropped',
    role: 'Compact rows and expandable panels',
    body: [
      'A compact row fits more events on screen and forces every field into an abbreviation. Users then learn a private vocabulary, which is fine until a vendor opens it.',
      'An expandable panel keeps the list short and hides the comparison. The question people actually ask is what changed between two events, and that is impossible when only one can be open.',
    ],
  },
  {
    title: 'What shipped',
    role: 'A labelled event card in a linked chain',
    body: [
      'Every field carries its label permanently, so nothing has to be memorised or learned. Attachments are visible at the event they belong to rather than collected elsewhere.',
      'Cards are joined into the transformation chain that produced them, so dried wood becoming board becoming a finished box reads as one lineage rather than five unrelated rows.',
    ],
  },
];

const METRICS = [
  { label: 'Reporting', body: 'Manual spreadsheet assembly was replaced by scheduled automated reports and one-click compliance exports. This is the change I am most confident in, because the manual process it replaced no longer exists.' },
  { label: 'Alerting', body: 'Scattered email notifications became one configurable alert centre. People subscribe to conditions rather than depending on being included on a thread.' },
  { label: 'Validation', body: 'Usability sessions with staff and vendors ran before release and changed the final workflows. The event card in particular went through several rounds because of what those sessions surfaced.' },
  { label: "What I won't claim", body: 'A number for adoption or vendor satisfaction. Feedback in sessions was positive and I did not run a measured study, so a figure here would be decoration rather than evidence.' },
];

export default function Ikea() {
  return (
    <CaseStudyPage project={project}>
      <CSIntro
        lead="I replaced a supply chain that lived in spreadsheets and email threads with a single platform where any raw material can be traced from forest to facility."
        then="What follows is the twelve user types the platform had to serve at once, the research that turned complaints into requirements, and the one screen that took most of the design time."
        context="IKEA staff and vendors had no live view of the raw materials moving through the supply chain. An audit found tracking gaps, alerting scattered across email, and a heavy manual reporting burden."
        objective="One internal platform where teams and vendors trace materials live, built to WCAG accessibility standards, delivered in four months."
        role="Solo designer inside an eight-person Agile squad. Research, information architecture, interaction design and high-fidelity UI, through to handoff."
      />

      <CSSection
        kicker="Research"
        title="Everyone described the same gap in different vocabulary."
        lead="Structured interviews with a Supply Chain Manager, a Procurement Director and an Operations Manager surfaced four problems that kept recurring."
      >
        <CSCards items={PROBLEMS} columns={2} />
        <CSFigure
          src="/images/ikea/stakeholders.webp"
          alt="Stakeholder map of twelve IKEA user types, each with a distinct reason to open the platform"
          caption="Twelve roles mapped before any interface work, each with a different reason to open the same record."
          wide
        />
        <CSCallout>
          Twelve user types is not twelve interfaces. It means one record has to answer
          twelve different questions without being reorganised for each of them.
        </CSCallout>
      </CSSection>

      <CSSection
        tone="accent"
        kicker="From research to requirements"
        title="A complaint is not a requirement until you write down what it implies."
        lead="I ran every finding through a pain point, need and expectation matrix, so that no design decision rested on a paraphrase of what somebody said in a room."
      >
        <CSFigure
          src="/images/ikea/research.webp"
          alt="The pain points to needs to expectations matrix, translating interview findings into design requirements"
          caption="“Difficulty locating materials” becomes “real-time location updates” becomes a requirement the build can be checked against."
          wide
        />
        <p className="cs-aside">
          The value of the matrix was not the translation. It was that a requirement
          could be traced back to the person who raised it, which settled several later
          arguments about whether something was necessary.
        </p>
      </CSSection>

      <CSSection
        kicker="The design"
        title="One screen took most of the four months."
        lead="Every material carries a history: date, transaction ID, facility, organisation, event type, quantity, unit of measure and attachments. All of it matters to somebody, and all of it on screen at once is unreadable. This is the whole problem of the product in one component."
      >
        <CSFigure
          src="/images/ikea/exploration.webp"
          alt="Several explored layouts for the traceability event card, evaluated for scannability and behaviour at smaller screen sizes"
          caption="Compact header row, expandable panel, grouped key and value table. Each dropped for a specific reason."
          wide
        />
        <CSCards items={EVENT_CARD} columns={2} />
        <CSCallout>
          Density is not the goal in a traceability tool. Being able to defend the
          record to an auditor is the goal, and that needs labels present, not inferred.
        </CSCallout>
      </CSSection>

      <CSSection kicker="What shipped" title="Forest to facility, in one searchable record.">
        <CSFigure
          src="/images/ikea/tracing.webp"
          alt="The final Tracing Events view and Products table, with searchable material history by batch and serial number"
          caption="Tracing Events and a 130+ entry Products table, searchable by batch and serial number."
          wide
        />
        <CSSplit title="The platform">
          <p>
            A searchable Tracing Events view, a Products table of 130+ entries, a
            real-time dashboard, facility management, a configurable alert centre and
            one-click compliance reports.
          </p>
          <p>
            Manual spreadsheet reporting was replaced by scheduled automated reports,
            and email alerting was consolidated into one place where a person subscribes
            to a condition rather than a thread.
          </p>
        </CSSplit>
        <CSSplit title="Accessibility was a requirement, not a pass">
          <p>
            WCAG was in the brief, which meant contrast, keyboard paths and semantics
            were designed in rather than retrofitted before launch.
          </p>
          <p>
            On a screen this dense that constraint helped. It ruled out the colour-only
            status indicators and the tightly packed rows I would otherwise have been
            tempted by.
          </p>
        </CSSplit>
      </CSSection>

      <CSSection tone="dark" kicker="Results" title="What shipped, and what I can defend.">
        <CSMetrics items={METRICS} />
        <CSQuote cite="IKEA stakeholder, usability session">
          This is the first time I&rsquo;ve seen our supply chain this clearly.
        </CSQuote>
      </CSSection>

      <CSSection
        tone="dark"
        kicker="What I'd do next"
        title="Twelve roles still share one default view."
      >
        <CSSplit title="Saved views per role">
          <p>
            A QA inspector and a sustainability manager open the same record for
            different reasons, and both currently scan past most of it. Saved views per
            role would be the cheapest next improvement, built from what each role
            actually filters on rather than from what we assumed in the stakeholder map.
          </p>
          <p>
            After that, instrument the search. Which materials get looked up, and which
            searches return nothing, would tell us more about the gaps than another
            round of interviews.
          </p>
        </CSSplit>
      </CSSection>
    </CaseStudyPage>
  );
}
