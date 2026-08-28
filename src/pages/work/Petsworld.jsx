import CaseStudyPage, {
  CSIntro, CSSection, CSCards, CSFigure, CSCallout, CSSplit, CSMetrics, CSQuote,
} from '@/components/casestudy/CaseStudy';
import { getProject } from '@/data/projects';

const project = getProject('petsworld');

const PROBLEMS = [
  { title: 'Browsing was slow', body: 'Finding a specific product took too many steps for someone standing in a kitchen with a bag of food in one hand.' },
  { title: 'Post-purchase was a void', body: "Once an order shipped there was nothing to look at. The customer's anxiety did not end at checkout, but the app's interest in them did." },
  { title: 'Reordering was treated as shopping', body: 'Buying the same food again required the same journey as buying it the first time. That is the most common task in the product and it was the least supported.' },
];

const DECISION = [
  {
    title: 'What I moved away from',
    role: 'A catalogue-first home screen',
    body: 'Categories, promotions and a search bar. It is the default pattern and it treats every visit as a first visit, so a returning customer pays the full cost of navigation to buy the thing they bought last month.',
  },
  {
    title: 'What shipped',
    role: 'Previous orders as the primary path',
    body: 'One-tap reordering from purchase history, with personalised suggestions built from what the customer actually buys. Browsing is still there for the sessions that need it, one level down rather than in the way.',
  },
];

const METRICS = [
  { label: 'The reframe', body: 'The clearest outcome is not a metric. It is that the brief changed. The team came in asking for a better storefront and shipped a product organised around repeat purchase, because the research said that was the actual behaviour.' },
  { label: 'Post-purchase', body: 'Real-time order tracking replaced a gap where customers previously had nothing. That is verifiable, because the feature did not exist before.' },
  { label: 'Pre-release testing', body: 'Navigation, button placement and the checkout sequence all changed on the evidence of user testing rather than on opinion, before anything reached a customer.' },
  { label: "What I won't claim", body: 'A conversion or repeat-order figure. Both moved in the right direction after launch and I do not have clean before-and-after data, so putting a percentage on it would be a guess dressed as a result.' },
];

export default function Petsworld() {
  return (
    <CaseStudyPage project={project}>
      <CSIntro
        lead="Research reframed the brief. The ask was a better shopping experience. What the research described was a repeat purchase problem wearing the clothes of a browsing problem."
        then="What follows is the surveys and the competitor audit, the journey map that changed the priority order, and the decision most of the app hangs from."
        context="A pet supplies retailer moving to mobile. Browsing was slow, reordering was clumsy, and once an order shipped the customer had no visibility of it at all."
        objective="Not more sales. A shopping experience that respects how little time the customer has, on a phone, one-handed, usually while doing something else."
        role="Research, journey mapping, flows and wireframes through to high-fidelity UI for both platforms, with user testing before release."
      />

      <CSSection
        kicker="Research"
        title="Customers were not shopping. They were restocking."
        lead="Surveys and interviews with pet owners, plus an audit of competitors, turned up three problems. The third one is the one that reordered the whole project."
      >
        <CSCards items={PROBLEMS} columns={3} />
        <CSCallout>
          Discovery is what an eCommerce app is usually optimised for, and repeat
          purchase is what a pet supplies customer actually does. Designing for the
          browsing customer means designing for the minority of sessions.
        </CSCallout>
        <CSFigure
          src="/images/petsworld/09.webp"
          alt="The customer journey map covering rapid reordering, order tracking and discovery"
          caption="Three critical journeys mapped. Reordering moved to the front because it is the one that repeats."
          wide
        />
      </CSSection>

      <CSSection
        tone="accent"
        kicker="The design"
        title="The known customer gets a shortcut, not a shop."
        lead="Once reordering is the primary job, the home screen stops being a storefront and becomes a starting point. What you bought before is the fastest route to what you want now, and it is information the app already has."
      >
        <CSCards items={DECISION} columns={2} />
        <CSFigure
          src="/images/petsworld/04.webp"
          alt="Checkout and one-tap reorder flows"
          caption="Reorder sits on the primary path. Browsing stays available one level down."
          wide
        />
      </CSSection>

      <CSSection
        kicker="After checkout"
        title="Order tracking is a trust feature, not a logistics feature."
        lead="A customer who cannot see where their order is will open the app repeatedly to check, then contact support, then hesitate before the next purchase. Real-time tracking is cheaper than any of those outcomes."
      >
        <CSFigure
          src="/images/petsworld/05.webp"
          alt="Order tracking screens showing real-time delivery status"
          caption="Status visible without asking for it, which removes the reason to contact support and the reason to worry."
          wide
        />
        <CSSplit title="Built for one hand">
          <p>
            Every primary action sits within thumb reach. The context is someone holding
            a lead, a bag or a cat, and a design that assumes two hands and full
            attention will be used with neither.
          </p>
        </CSSplit>
        <CSSplit title="Testing changed the navigation">
          <p>
            User testing before release reshaped navigation, button placement and the
            checkout sequence. The version that launched is not the version I first
            drew, which is what testing before release is for.
          </p>
        </CSSplit>
        <CSFigure
          src="/images/petsworld/08.webp"
          alt="Final app screens across the shopping and account experience"
          caption="The shipped app across both platforms."
          wide
        />
      </CSSection>

      <CSSection tone="dark" kicker="Results" title="What shipped, and what I can defend.">
        <CSMetrics items={METRICS} />
        <CSQuote cite="Petsworld customer, post-launch">
          It just works, and I actually enjoy using it.
        </CSQuote>
      </CSSection>

      <CSSection
        tone="dark"
        kicker="What I'd do next"
        title="Reordering should not need a tap either."
      >
        <CSSplit title="Predict the reorder">
          <p>
            If a customer buys the same food every five weeks, the app knows that by the
            third order. A predicted reorder date, adjustable rather than automatic, is
            the obvious next step and it needs no new data.
          </p>
          <p>
            Pet profiles and AR try-on were on the roadmap. I would put both behind the
            reorder prediction, because one serves the behaviour that already exists and
            the others hope to create a new one.
          </p>
        </CSSplit>
      </CSSection>
    </CaseStudyPage>
  );
}
