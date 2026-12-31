// Dummy client project request and review data for Step 1 (UI preview).
// Every "quote" below is an exact substring of SAMPLE_REQUEST_TEXT.

export const SAMPLE_REQUEST_TEXT = `Hi team,

We need a modern website redesign for our bakery, Crumb & Roast. Our current site feels outdated, so we want something clean, simple, and user-friendly that works nicely on phones too.

We need a Home page, Menu page, About Us page, and a Contact page with a basic enquiry form. Also, customers should be able to order cakes online or maybe just request a custom cake quote — whichever is easier to build fast.

Please keep the budget around ₹45,000 if possible, and try to launch ASAP because our festive sale starts soon. We will share our logo, a few photos, and our price list later. Not sure about the text for each page yet, maybe you can help write something nice.

Let us know when we can go live. Thanks!
— Priya, Crumb & Roast`

export const SAMPLE_BRIEF_META = {
  clientName: 'Priya · Crumb & Roast',
  projectTitle: 'Bakery Website Redesign',
  sourceLabel: 'Sample email brief (dummy data)',
}

// Each review category follows the 8 areas requested for BriefReady.
export const SAMPLE_REVIEW_CATEGORIES = [
  {
    id: 'deliverables',
    title: 'Deliverables',
    description: 'Exact final outputs the client expects to receive.',
    items: [
      {
        id: 'del-1',
        title: 'Redesigned responsive website',
        status: 'Confirmed',
        quote:
          'We need a modern website redesign for our bakery, Crumb & Roast.',
        question:
          'Should we include Figma design mockups for approval before development, or deliver the coded website directly?',
      },
      {
        id: 'del-2',
        title: 'Mobile compatibility',
        status: 'Confirmed',
        quote: 'works nicely on phones too.',
        question:
          'Which specific devices or screen sizes matter most (e.g. Android phones, iPhones, tablets, or desktop POS screens)?',
      },
      {
        id: 'del-3',
        title: 'Hosting, domain & handover files',
        status: 'Missing',
        quote: '',
        question:
          'Does the final handover include deploying to your hosting/domain, source code access, and a short guide for editing the menu?',
      },
    ],
  },
  {
    id: 'features',
    title: 'Features',
    description: 'Interactive flows and functionality the site must support.',
    items: [
      {
        id: 'feat-1',
        title: 'Basic contact enquiry form',
        status: 'Confirmed',
        quote: 'a Contact page with a basic enquiry form.',
        question:
          'Which fields are required (name, phone, email, message), and which email or WhatsApp should receive submissions?',
      },
      {
        id: 'feat-2',
        title: 'Online cake ordering vs. custom quote request',
        status: 'Unclear',
        quote:
          'customers should be able to order cakes online or maybe just request a custom cake quote — whichever is easier to build fast.',
        question:
          'Do you want full online checkout with payments (Razorpay/UPI) right now, or only a custom cake quote form with no online payment in version 1?',
      },
    ],
  },
  {
    id: 'constraints',
    title: 'Constraints',
    description: 'Budget, technical limits, style rules, or non-negotiables.',
    items: [
      {
        id: 'con-1',
        title: 'Target budget',
        status: 'Unclear',
        quote: 'Please keep the budget around ₹45,000 if possible',
        question:
          'Is ₹45,000 a firm cap including hosting, domain, payment gateway fees, and copywriting, or is it for design and development only?',
      },
      {
        id: 'con-2',
        title: 'Visual style direction',
        status: 'Unclear',
        quote: 'we want something clean, simple, and user-friendly',
        question:
          'Can you share 2–3 websites you like so we know what "clean" and "modern" look like for your brand?',
      },
      {
        id: 'con-3',
        title: 'Platform, browser & accessibility requirements',
        status: 'Missing',
        quote: '',
        question:
          'Do you have a preferred platform (e.g. WordPress, Shopify, React) or any compliance/accessibility requirements we must follow?',
      },
    ],
  },
  {
    id: 'dates',
    title: 'Dates',
    description: 'Deadlines, milestones, review windows, and launch date.',
    items: [
      {
        id: 'date-1',
        title: 'Target launch timeline',
        status: 'Unclear',
        quote: 'try to launch ASAP because our festive sale starts soon.',
        question:
          'What is the exact date your festive sale starts, and what is your hard go-live deadline (including buffer for testing)?',
      },
      {
        id: 'date-2',
        title: 'Feedback & approval milestone dates',
        status: 'Missing',
        quote: '',
        question:
          'When will you share all assets, and how many business days do you need to review design drafts and approve the staging site?',
      },
    ],
  },
  {
    id: 'responsibilities',
    title: 'Responsibilities',
    description: 'Who owns assets, copywriting, approvals, and maintenance.',
    items: [
      {
        id: 'resp-1',
        title: 'Brand assets & price list owner',
        status: 'Unclear',
        quote: 'We will share our logo, a few photos, and our price list later.',
        question:
          'Who on your team is responsible for delivering these files, and what exact date will we receive them?',
      },
      {
        id: 'resp-2',
        title: 'Copywriting owner',
        status: 'Unclear',
        quote:
          'Not sure about the text for each page yet, maybe you can help write something nice.',
        question:
          'Should copywriting be formally added to our scope (with extra cost and review time), or will your team supply final text?',
      },
      {
        id: 'resp-3',
        title: 'Final approver & post-launch support',
        status: 'Missing',
        quote: '',
        question:
          'Who gives final sign-off for launch, and who handles future menu updates or bug fixes after handover?',
      },
    ],
  },
  {
    id: 'pages',
    title: 'Pages',
    description: 'Specific screens and routes included in the website.',
    items: [
      {
        id: 'page-1',
        title: 'Four core pages listed',
        status: 'Confirmed',
        quote: 'We need a Home page, Menu page, About Us page, and a Contact page',
        question:
          'Are these exact 4 pages the complete sitemap, or do you also need a Custom Cakes gallery, Privacy Policy, or Refund/Delivery policy page?',
      },
      {
        id: 'page-2',
        title: 'Checkout or order confirmation pages',
        status: 'Missing',
        quote: '',
        question:
          'If online cake ordering is included, should we also scope Cart, Checkout, Order Confirmation, and Order Policy pages?',
      },
    ],
  },
  {
    id: 'content',
    title: 'Content',
    description: 'Photos, logo, copy, menus, and legal text needed to launch.',
    items: [
      {
        id: 'cont-1',
        title: 'Logo, photos & price list',
        status: 'Unclear',
        quote: 'logo, a few photos, and our price list later.',
        question:
          'Are the photos high-resolution and ready for web use, and do you have a vector logo file (SVG/PNG)? How many menu items are in the price list?',
      },
      {
        id: 'cont-2',
        title: 'Website copy & messaging',
        status: 'Unclear',
        quote: 'Not sure about the text for each page yet',
        question:
          'What key points should appear on the About Us page (story, location, timings, FSSAI license, delivery zones)?',
      },
      {
        id: 'cont-3',
        title: 'Legal policies & contact details',
        status: 'Missing',
        quote: '',
        question:
          'Will you provide business address, store hours, Instagram/WhatsApp links, and privacy/cancellation policies?',
      },
    ],
  },
  {
    id: 'definitionOfDone',
    title: 'Definition of Done',
    description: 'Clear acceptance criteria that confirm the project is complete.',
    items: [
      {
        id: 'dod-1',
        title: 'Go-live & acceptance criteria',
        status: 'Missing',
        quote: '',
        question:
          'What exact checklist marks this project complete (e.g. all 4 pages live on your domain, form emails tested, mobile checked, 0 critical bugs)?',
      },
      {
        id: 'dod-2',
        title: 'Included revision rounds',
        status: 'Missing',
        quote: '',
        question:
          'How many rounds of design and content revisions are included before launch sign-off?',
      },
    ],
  },
]

// Dictionary of vague words/phrases to flag inside client requests.
export const VAGUE_TERMS = [
  {
    term: 'modern',
    reason: 'Means different things to different people; ask for 2–3 reference sites.',
  },
  {
    term: 'clean',
    reason: 'Subjective visual style; define spacing, colors, and typography references.',
  },
  {
    term: 'simple',
    reason: 'Often hides missing details; confirm exact number of steps and fields.',
  },
  {
    term: 'user-friendly',
    reason: 'Hard to test as written; list concrete usability goals (e.g. mobile menu in 2 taps).',
  },
  {
    term: 'ASAP',
    reason: 'No real deadline; ask for a calendar date and milestone schedule.',
  },
  {
    term: 'soon',
    reason: 'Open-ended timeframe; confirm the exact event or launch date.',
  },
  {
    term: 'fast',
    reason: 'Could mean quick delivery time or page load speed; define which one with a target.',
  },
  {
    term: 'nice',
    reason: 'Subjective tone or quality word; ask for voice/tone or visual examples.',
  },
  {
    term: 'maybe',
    reason: 'Signals undecided scope; confirm whether this item is in v1 or out of scope.',
  },
  {
    term: 'if possible',
    reason: 'Soft constraint; clarify whether this is a strict limit or a flexible goal.',
  },
  {
    term: 'later',
    reason: 'Unscheduled dependency; confirm the handover date so timelines do not slip.',
  },
  {
    term: 'a few',
    reason: 'Unbounded quantity; ask for an exact count (e.g. 12 product photos).',
  },
  {
    term: 'basic',
    reason: 'Often hides expected features; list exact fields or behaviors included.',
  },
  {
    term: 'around',
    reason: 'Approximate figure; confirm acceptable minimum/maximum range.',
  },
]
