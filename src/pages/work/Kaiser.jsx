import CaseStudyPage, {
  CSIntro, CSSection, CSCards, CSFigure, CSCallout, CSSplit, CSMetrics,
} from '@/components/casestudy/CaseStudy';
import { getProject } from '@/data/projects';

const project = getProject('kaiser');

const PROBLEMS = [
  { title: 'Logs were read by hand', body: 'Finding the failure meant scanning raw output. The information existed. Nothing about the format helped anyone find it under time pressure.' },
  { title: 'No estate-level view', body: 'You could inspect a store if you knew which store to inspect. There was no screen that told you which one to look at first.' },
  { title: 'Access changes were manual', body: 'Permissions were set per person rather than per role, which makes every change a small opportunity to grant something nobody intended.' },
  { title: 'Incident pressure caused errors', body: 'The riskiest configuration changes were being made at exactly the moment people were least able to concentrate on making them carefully.' },
];

const SEARCH = [
  {
    title: 'Why not load everything',
    role: 'The rejected default',
    body: [
      'A default view of all recent transactions across 700+ stores is a wall of rows that is never the answer. It looks helpful and it costs the user a scroll and a search before they can begin.',
      'Worse, it invites people to browse for the problem instead of describing it, which is slower and less reliable.',
    ],
  },
  {
    title: 'Why the empty state works',
    role: 'What shipped',
    body: [
      'Admins arrive here already knowing the store, the date or the transaction, because a person on a phone has just told them. The filter fields match what that person would have said.',
      'The empty state is not a missing feature. It is the screen refusing to pretend it knows which of a million records you meant.',
    ],
  },
];

const METRICS = [
  { label: 'Log investigation', body: 'Admins stopped reading raw logs and switching between tools to do it. The filtered support search replaced that workflow entirely, which is verifiable because the old workflow is no longer part of the job.' },
  { label: 'Error notifications', body: 'Real-time notification of failures replaced discovery by report or by phone call. The time saved is in finding out, not in fixing.' },
  { label: 'Configuration errors', body: 'Role-based permissions removed a whole class of mistake by making the risky action harder to perform accidentally. I would expect fewer errors. I did not have access to the incident data to confirm it.' },
  { label: "What I won't claim", body: 'A resolution-time figure. Nobody baselined mean time to resolution before the portal, and the improvement most worth measuring is exactly the one nobody measured.' },
];

export default function Kaiser() {
  return (
    <CaseStudyPage project={project}>
      <CSIntro
        lead="I designed a support and monitoring portal for a point of sale estate where downtime is not a revenue problem but a care problem."
        then="What follows is what I learned shadowing admins during real incidents, then the two decisions that shaped the portal: what the dashboard leads with, and why the support search refuses to show anything until you tell it what you want."
        context="No centralised oversight of performance, user access or log data existed. Incident response was slow because finding the relevant log meant reading through raw output by hand."
        objective="One portal for monitoring, access control and log investigation, designed so that an admin under incident pressure makes fewer configuration errors, not more."
        role="Solo designer. Research through to annotated handoff, then sprint ceremonies and UAT until the build matched the design."
      />

      <CSSection
        kicker="Research"
        title="I shadowed admins before drawing a single screen."
        lead="I sat with IT leads, system administrators and operations managers and watched the three workflows that mattered: log review, access changes and incident response. Four problems came out of it."
      >
        <CSCards items={PROBLEMS} columns={2} />
        <CSCallout>
          In a hospital, a register that will not process a transaction is a queue of
          patients. That reframes the design problem from monitoring to triage, and
          triage is a question of what you show first.
        </CSCallout>
      </CSSection>

      <CSSection
        kicker="Decision one"
        title="The dashboard leads with what is wrong, not with what exists."
        lead="The obvious dashboard for 700+ locations is a complete list. It is also useless, because the first thing an admin does with a complete list is search it for the problem they already know about."
      >
        <CSSplit title="Exceptions surface, healthy locations recede">
          <p>
            Critical information sits at the top of the screen. Everything operating
            normally is still reachable, but it does not compete for attention with the
            thing that is failing.
          </p>
          <p>
            Workflows are action-oriented throughout: every state an admin can see is
            next to the thing they can do about it, so investigating and resolving are
            not separate journeys through the product.
          </p>
        </CSSplit>
        <CSSplit title="Designed for the worst moment">
          <p>
            I treated cognitive load during an incident as the binding constraint rather
            than efficiency during routine use. Routine use is forgiving. Incidents are
            not.
          </p>
          <p>
            That decision cost some density on quiet days. It is the right trade for a
            system where the expensive failure is a wrong configuration change made in a
            hurry.
          </p>
        </CSSplit>
        <CSFigure
          src="/images/kaiser/02.webp"
          alt="Configuration management screens within the portal"
          caption="Configuration lives alongside monitoring, so investigating a fault and fixing it are the same journey."
          wide
        />
      </CSSection>

      <CSSection
        tone="accent"
        kicker="Decision two"
        title="Support search shows nothing until you tell it what you want."
        lead="The Store and Forward screen investigates failed transactions across the whole estate. It opens empty, with a single instruction: select filter criteria above."
      >
        <CSFigure
          src="/images/kaiser/01.webp"
          alt="The Store and Forward support monitoring screen, filtered by business date, status, store ID, request ID and transaction ID, with an empty state instructing the user to select filter criteria"
          caption="Business date, status, store ID, request ID and transaction ID. The results table stays empty until at least one is set."
          wide
        />
        <CSCards items={SEARCH} columns={2} />
        <CSFigure
          src="/images/kaiser/05.webp"
          alt="Support search results with store and forward dates"
          caption="Once criteria are set, results carry the failure message, status and retry count together, so the next action is visible in the row."
          wide
        />
      </CSSection>

      <CSSection
        kicker="Access control"
        title="Permissions belong to roles, not to people."
      >
        <CSFigure
          src="/images/kaiser/04.webp"
          alt="Role editing screen with standardised permission sets"
          caption="Editing a role rather than a person. The same change applies everywhere it should, and only there."
          wide
        />
        <p className="cs-aside">
          Per-person permissions drift. Someone covers a shift, gets an extra
          permission, and keeps it. Standardising on roles made access changes
          reviewable, and it removed the category of configuration error where a
          well-meaning admin grants slightly more than they meant to at the end of a
          long incident.
        </p>
        <CSSplit title="Validated with the people who would use it">
          <p>
            Stakeholder walkthroughs with working prototypes refined the interaction
            patterns against real admin feedback, and continued through sprint
            ceremonies and UAT. The portal that shipped is closer to what admins
            described than to what I first drew, which is the point of running it that
            way.
          </p>
        </CSSplit>
      </CSSection>

      <CSSection tone="dark" kicker="Results" title="What shipped, and what I can defend.">
        <CSMetrics items={METRICS} />
        <CSCallout>
          What stuck with me from this project: real workflows beat written specs, and
          in an operational tool, speed and clarity are the same feature.
        </CSCallout>
      </CSSection>

      <CSSection tone="dark" kicker="What I'd do next" title="The empty state should learn.">
        <CSSplit title="Refusing to guess was right at launch, not forever">
          <p>
            The next version could do better than refusing: an admin&rsquo;s recent
            searches, and the stores currently reporting failures, are both better
            starting points than a blank table.
          </p>
          <p>
            I would also instrument which filter fields actually get used. If most
            searches start from a transaction ID given over the phone, the form should
            be ordered around that rather than around the data model.
          </p>
        </CSSplit>
      </CSSection>
    </CaseStudyPage>
  );
}
