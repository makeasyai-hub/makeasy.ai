import releaseArticles from "../content/ai-releases.json";

export type Agent = {
  id: string;
  name: string;
  category: "social" | "sales" | "support" | "voice";
  channel: string;
  mark: string;
  description: string;
  sample: string[];
  stepDetails: string[];
  heroDescription: string;
  workflowHeading: {
    label: string;
    title: string;
    accent: string;
  };
  inputPlaceholder?: string;
  ctaLabel: string;
  faqs?: { q: string; a: string }[];
};

export type ArticleBodySection = {
  heading: string;
  text: string;
};

export type Article = {
  slug: string;
  category: string;
  title: string;
  intro: string;
  sourceUrl?: string;
  videoId?: string;
  image?: string;
  dailyGuide?: boolean;
  addedOn?: string;
  body: ArticleBodySection[];
};

export const navItems = [
  { label: "Home", slug: "home", href: "/" },
  { label: "Solutions", slug: "solutions", href: "/solutions" },
  { label: "Our AI Agents", slug: "agents", href: "/agents" },
  { label: "Our Work", slug: "work", href: "/work" },
  { label: "AI Updates", slug: "updates", href: "/updates" },
  { label: "About", slug: "about", href: "/about" },
  { label: "Contact", slug: "contact", href: "/contact" },
] as const;

export const agents: Agent[] = [
  {
    id: "linkedin",
    name: "Make Pulse",
    category: "social",
    channel: "LinkedIn",
    mark: "in",
    description:
      "Explore our team-built agent for LinkedIn workflows. Let’s find out how it fits your business.",
    sample: [
      "Collect an approved brief",
      "Prepare a draft for review",
      "Let an authorized person approve the next step",
    ],
    stepDetails: [
      "Start with the information and context your team has approved.",
      "Explore what can be prepared for an authorized reviewer.",
      "Confirm which actions the product supports and which remain manual.",
    ],
    heroDescription:
      "Try the live agent below — enter a topic and get a real LinkedIn post sample in seconds. Then talk to the team about deployment for your business.",
    workflowHeading: {
      label: "A WORKFLOW TO DISCUSS",
      title: "From an approved brief",
      accent: "to a reviewable next step.",
    },
    inputPlaceholder: "e.g. AI trends for financial services",
    ctaLabel: "Generate LinkedIn post sample",
  },
  {
    id: "instagram",
    name: "Make Spark",
    category: "social",
    channel: "Instagram",
    mark: "◎",
    description:
      "Discover our team-built Instagram agent and discuss the setup your business needs.",
    sample: [
      "Receive a sample enquiry",
      "Check approved business information",
      "Draft a reply or hand over to a person",
    ],
    stepDetails: [
      "Identify the customer's request and the information needed.",
      "Use a controlled source of product or policy information.",
      "Define when clarification or human involvement is needed.",
    ],
    heroDescription:
      "Try the live agent below — enter a topic and get a real Instagram carousel sample in seconds. Then talk to the team about deployment for your business.",
    workflowHeading: {
      label: "A WORKFLOW TO DISCUSS",
      title: "From an incoming question",
      accent: "to a clearer next step.",
    },
    inputPlaceholder: "e.g. New product launch for a skincare brand",
    ctaLabel: "Generate Instagram carousel sample",
  },
  {
    id: "leads",
    name: "Make Signal",
    category: "sales",
    channel: "Leads",
    mark: "P0",
    description:
      "Reads your new enquiries, ranks them by priority and tells you which to answer first. Set up for your business, under your own brand.",
    sample: [
      "Read each new enquiry",
      "Rank it from P0 to P3",
      "Show your team who to answer first",
    ],
    stepDetails: [
      "Every 30 minutes, it checks for new contact form messages and emails sent straight to your enquiry inbox.",
      "It weighs budget, company size and the size of the task, then checks whether the budget suits the work requested.",
      "Each enquiry goes into a Google Sheet with its priority and the reason. Urgent ones also trigger an email alert.",
    ],
    heroDescription:
      "Make Signal reads your new enquiries, ranks them from P0 to P3 and alerts you to the urgent ones. We set it up around your inbox, your budget rules and your brand.",
    workflowHeading: {
      label: "HOW IT WORKS",
      title: "From a full inbox",
      accent: "to a clear order.",
    },
    ctaLabel: "See an example",
    faqs: [
      {
        q: "Can it carry our own brand?",
        a: "Yes. We set it up for your business, so the lead sheet and alert emails can use your name. We agree on exactly what is branded before the build starts.",
      },
      {
        q: "Does it reply to customers for us?",
        a: "No. It ranks enquiries and alerts your team. A person decides what to say and sends the reply.",
      },
      {
        q: "Who decides what counts as a good lead?",
        a: "You do. We agree on your budget levels, preferred company sizes and types of work, then set the ranking rules around them.",
      },
      {
        q: "What do you need to set it up?",
        a: "Access to the inbox that receives your enquiries, a Google account for the lead sheet and your rules for a good lead. We confirm that your email provider and contact form are supported before we start.",
      },
    ],
  },
  {
    id: "support",
    name: "Make Assist",
    category: "support",
    channel: "Support",
    mark: "?",
    description:
      "Answers customers from the FAQs and documents you approve, opens tickets, and brings in a person when it should.",
    sample: [
      "Answer from approved information",
      "Open a clear ticket",
      "Hand over to a person",
    ],
    stepDetails: [
      "Every answer has to be based on an entry you approved. If nothing covers the question, it says so instead of guessing.",
      "The ticket has a subject, a category, a priority and a short summary, so nobody has to read the whole chat first.",
      "Refunds, account changes, complaints and requests for a person go to your team. The agent never claims it has done them.",
    ],
    heroDescription:
      "Make Assist answers customers in seconds from the FAQs and documents you approve. When it can’t answer, it opens a ticket and hands over to a person. Try it below, with a sample business or your own FAQs.",
    workflowHeading: {
      label: "HOW IT WORKS",
      title: "From a customer’s question",
      accent: "to a clear next step.",
    },
    ctaLabel: "Try the live demo",
    faqs: [
      {
        q: "What happens when it doesn’t know the answer?",
        a: "It says it doesn’t have that information and offers to open a ticket for a person. You can see this in the demo by asking something the sample business hasn’t covered.",
      },
      {
        q: "Who is it for?",
        a: "Businesses that get the same questions again and again, such as online shops, SaaS companies and education providers. The demo has a sample of each.",
      },
      {
        q: "Can it issue refunds or change orders?",
        a: "Not in this demo. It collects the details and passes the request to a person. Any action in your own systems would be agreed with you, with the approvals you want.",
      },
      {
        q: "Which helpdesks and channels does it work with?",
        a: "Tell us what you use. We check what each platform supports and confirm the connections before you commit.",
      },
      {
        q: "What happens to what I type in the demo?",
        a: "Your messages go to our AI provider to write the reply. If you open a ticket, we keep the ticket and your contact details. Please don’t enter real customer data.",
      },
    ],
  },
  {
    id: "voice",
    name: "Make Echo",
    category: "voice",
    channel: "Voice",
    mark: "☏",
    description:
      "Answers your calls, replies from the information you approve, books appointments and takes a message when a person is needed.",
    sample: [
      "Answer the call",
      "Help or book",
      "Pass it to a person",
    ],
    stepDetails: [
      "It greets the caller, says it’s an AI receptionist and finds out what they need.",
      "It is set up to answer from your approved information, offer only free times and read each booking back before saving it.",
      "When it can’t help, it takes a message or a callback request. After the call you get a summary and transcript.",
    ],
    heroDescription:
      "Make Echo is a voice receptionist for businesses that answer customer calls. Below, you can play a sample call for free and read along.",
    workflowHeading: {
      label: "HOW IT WORKS",
      title: "From a ringing phone",
      accent: "to a booked next step.",
    },
    ctaLabel: "Hear a sample call",
    faqs: [
      {
        q: "Will callers know they’re talking to an AI?",
        a: "Yes. Make Echo introduces itself as an AI receptionist at the start of every call.",
      },
      {
        q: "Is the sample call a real customer call?",
        a: "No. It is a scripted example with AI-generated voices. The clinic, the caller and the booking are made up.",
      },
      {
        q: "Why is the demo a recording?",
        a: "Live calls use voice and AI services that we pay for by the minute. A recording lets everyone hear Make Echo for free, as often as they like. To discuss it for your business, contact us.",
      },
      {
        q: "Is it only for clinics?",
        a: "No. The clinic is a sample. The same receptionist can be set up for businesses that take appointments, enquiries or support calls, such as salons, repair services and consultants.",
      },
      {
        q: "Which languages does it speak?",
        a: "The sample call is in English. For your business, tell us what your callers speak and we’ll confirm what is supported.",
      },
      {
        q: "Can it answer my business phone?",
        a: "Phone lines are set up for each business. Tell us which country and number you use, and we’ll confirm what is supported.",
      },
      {
        q: "What happens when it can’t help?",
        a: "It is instructed not to guess, and offers to take a message or arrange a callback. It does not give medical, legal or financial advice.",
      },
    ],
  },
];

const staticArticles: Article[] = [
  {
    slug: "evaluating-an-ai-release",
    category: "PRACTICAL GUIDE",
    title: "A new AI release. What should your business ask?",
    intro:
      "A launch demo tells you what a tool can do in ideal conditions. This guide shows how to test it against your own tasks, check its costs and data requirements, and decide whether it is ready for a small rollout.",
    image:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80&fit=crop&auto=format",
    body: [
      {
        heading: "Start with the job",
        text: "Before changing a tool, describe the task it needs to improve. Decide what a useful result looks like, what information is available and how your team will check it.",
      },
      {
        heading: "Test the claim in context",
        text: "A demonstration is a starting point. Try representative examples, unclear requests and missing information. Compare results against your current process before deciding to adopt a tool.",
      },
      {
        heading: "Understand the change",
        text: "Check access requirements, integration options, data handling and ongoing costs. Decide who owns the rollout and how to return to the previous process if the change does not work.",
      },
      {
        heading: "Try it before switching",
        text: "For example, give a new support assistant ten questions your team already handles, including a refund request with missing details. Compare its answers against the approved policy and record where it guesses. Set a pass rule before reviewing results, such as requiring every refund case to reach the right reviewer.",
      },
    ],
  },
  {
    slug: "connected-workflows",
    category: "PRACTICAL GUIDE",
    title: "From a helpful answer to a useful next step.",
    intro:
      "An assistant can look up a policy, draft a reply, or hand a request to a colleague. Learn how to map those steps, give each integration only the access it needs, and decide when a person should take over.",
    image:
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&q=80&fit=crop&auto=format",
    body: [
      {
        heading: "Map the handoffs",
        text: "A customer question may lead to a product lookup, a draft response and a request for a team member. Mapping those steps reveals where an assistant could help and where a person needs to decide.",
      },
      {
        heading: "Connect with permission",
        text: "Give each integration a defined purpose. Decide which information it can read and which changes it can propose or make. Keep consequential actions behind the right approvals.",
      },
      {
        heading: "Keep the boundary clear",
        text: "Specify the situations the assistant must escalate. Missing information, complaints and requests outside the agreed scope should lead to clarification or human review.",
      },
      {
        heading: "Walk through a handoff",
        text: "Imagine a customer asks for a replacement but leaves out the order number. The assistant can ask for the missing detail and prepare a draft. A colleague can verify the order and decide whether to authorize the replacement. Test that this handoff happens even when the customer asks for immediate approval.",
      },
    ],
  },
  {
    slug: "your-first-ai-project",
    category: "PRACTICAL GUIDE",
    title: "Your first AI project starts with one clear problem.",
    intro:
      "Start with one repeatable task your team already understands. This guide walks you through choosing a useful outcome, preparing approved examples, and testing a small pilot before expanding it.",
    image:
      "https://images.unsplash.com/photo-1758762641372-e3b52bf061d4?w=800&q=80&fit=crop&auto=format",
    body: [
      {
        heading: "Choose a repeatable task",
        text: "Pick one process that your team understands well. Write down what starts it, what information it needs, how it finishes and who is responsible.",
      },
      {
        heading: "Prepare approved examples",
        text: "Use sanitized examples to explain the desired behaviour. Identify the current source of truth and the person who can approve changes to that information.",
      },
      {
        heading: "Build, test, then expand",
        text: "Start with a small scope and test real scenarios. Record mistakes, improve the instructions and agree on the next milestone before expanding the system.",
      },
      {
        heading: "Define a pilot you can measure",
        text: "For a weekly meeting recap, start with two approved transcripts. Ask the assistant to list decisions, owners, and due dates, and flag anything unclear. Compare its draft with a human review before deciding whether to add more meetings or automate distribution.",
      },
    ],
  },
];

export const articles: Article[] = [
  ...staticArticles,
  ...(releaseArticles as Article[]),
];

export const homeContent = {
  hero: {
    eyebrow: "YOUR BUSINESS. AI-POWERED.",
    title: "Make room",
    accent: "for what’s next.",
    description:
      "Ready-built AI agents. Custom solutions. One team to bring your next idea to life.",
    primaryCta: "Explore our agents",
    secondaryCta: "Build something custom",
    footnoteLead: "Built around real work.",
    footnoteSub: "Designed to keep people in control.",
    orbitals: [
      { id: "linkedin", mark: "in", name: "Make Pulse", tag: "AGENT" },
      { id: "instagram", mark: "◎", name: "Make Spark", tag: "AGENT" },
      { id: "leads", mark: "P0", name: "Make Signal", tag: "AGENT" },
      { id: "custom", mark: "✳", name: "Your business", tag: "CUSTOM AI" },
    ],
  },
  principles: {
    label: "YOUR GOALS, OUR STARTING POINT",
    items: [
      "Ready-built agents",
      "Custom AI development",
      "Thoughtful integration",
    ],
  },
  painPoints: {
    heading: {
      label: "01 / THE WORK BEHIND THE WORK",
      title: "Good teams deserve",
      accent: "less busywork.",
      description:
        "Start with the friction you already know. We explore where an agent or a better-connected workflow could help.",
    },
    items: [
      {
        icon: "↗",
        title: "The same questions. Again.",
        text: "Enquiries arrive while your team is already busy. Clear, approved information should be easier to put to work.",
      },
      {
        icon: "⌘",
        title: "Knowledge in too many places.",
        text: "Useful answers are spread across documents, messages and systems. Finding the right context takes effort.",
      },
      {
        icon: "⇄",
        title: "One task. Too many handoffs.",
        text: "Information is copied between tools, and the next step depends on someone remembering to follow up.",
      },
    ],
  },
  startingPoints: {
    heading: {
      label: "02 / CHOOSE YOUR STARTING POINT",
      title: "Ready when it fits.",
      accent: "Custom when it matters.",
    },
    custom: {
      number: "01",
      pill: "CUSTOM AI DEVELOPMENT",
      title: "Your challenge. An approach of its own.",
      text: "Bring a process, an idea or a goal. We’ll assess the information, integrations and human decisions needed to turn it into a practical build.",
      tags: ["Your process", "Your tools", "Your business rules"],
      cta: "Explore custom solutions",
    },
    ready: {
      number: "02",
      pill: "OUR AI AGENTS",
      title: "Find a starting point we’ve already built.",
      text: "Meet our social, lead, support and voice agents, then explore the fit and deployment options with the team.",
      cta: "Browse our agents",
    },
  },
  agentSpotlight: {
    heading: {
      label: "03 / THE AGENT SPOTLIGHT",
      title: "A closer look at",
      accent: "our agents.",
      description:
        "A short introduction here. Dedicated agent pages explain the proposed workflow and the details to confirm before deployment.",
    },
    bottomCta: "See the full agent catalogue",
  },
  walkthrough: {
    label: "04 / FOLLOW THE WORK",
    title: "One enquiry.",
    accent: "A more useful journey.",
    text: "An assistant is one part of a business process. The value is in how information, decisions and next steps connect.",
    cta: "See sample workflows",
    finePrint: "Illustrative workflow—not a deployed client system.",
    steps: [
      {
        num: "01",
        title: "A customer asks",
        text: "The request arrives with a question or an unclear detail.",
      },
      {
        num: "02",
        title: "Approved knowledge helps",
        text: "The assistant checks the information it is allowed to use.",
      },
      {
        num: "03",
        title: "The next step is clear",
        text: "Answer, ask for clarification, or hand over to a person.",
      },
    ],
    result: "Context stays with the conversation",
  },
  delivery: {
    heading: {
      label: "05 / FROM IDEA TO DELIVERY",
      title: "Small, clear steps.",
      accent: "A shared direction.",
    },
    steps: [
      {
        num: "01",
        title: "Understand",
        text: "Map the goal and the current process.",
      },
      {
        num: "02",
        title: "Define",
        text: "Agree on scope, dependencies and acceptance.",
      },
      {
        num: "03",
        title: "Build & test",
        text: "Work through realistic scenarios together.",
      },
      {
        num: "04",
        title: "Hand over",
        text: "Prepare your team to use the system.",
      },
    ],
  },
  controls: {
    label: "06 / PEOPLE STAY IN CONTROL",
    title: "Useful automation.",
    accent: "Clear boundaries.",
    text: "Approvals, access and escalation belong in the design. We discuss what the assistant can do—and when your team should take over—before agreeing the build.",
    cta: "See our approach to controls",
    diagram: {
      start: "A request comes in",
      question: "Do we have the information and permission to proceed?",
      yesLabel: "YES",
      yesAction: "Prepare the next step",
      noLabel: "UNCLEAR / NEEDS APPROVAL",
      noAction: "Bring in a person",
    },
  },
  updatesPreview: {
    heading: {
      label: "07 / AI NEWS & UPDATES",
      title: "Stay curious.",
      accent: "Find a useful perspective.",
      description:
        "Explore the editorial direction for our news, trends and practical guides. Read complete sample articles without leaving Makeasy.",
    },
    cta: "Explore AI Updates",
    note: "Curated AI release updates, industry trends, and practical implementation guides.",
  },
  aboutTeaser: {
    label: "08 / MAKEASY AI",
    title: "Curious about the technology.",
    accent: "Focused on the work.",
    text: "We’re building an agency for businesses that want practical AI: ready-built agents where they fit, and custom development where the challenge calls for it.",
    cta: "Get to know Makeasy",
  },
  faqs: {
    heading: {
      label: "09 / A FEW USEFUL ANSWERS",
      title: "Before we",
      accent: "start the conversation.",
    },
    items: [
      {
        q: "Should I choose an agent or a custom build?",
        a: "Start with your goal. A team-built agent may provide a useful starting point; a custom build may suit a different process or set of integrations. We’ll assess the fit with you.",
      },
      {
        q: "Do I need to know exactly what to build?",
        a: "No. Explain the work you want to improve and the outcome you need. We can help identify the questions to resolve before scoping.",
      },
      {
        q: "Can you connect with our existing tools?",
        a: "We assess available APIs, permissions and platform requirements. We confirm the supported integrations before committing to delivery.",
      },
      {
        q: "How do I get started with an agent?",
        a: "Use the contact form or start a conversation to discuss fit, pricing and deployment. We will confirm the details and next steps with you.",
      },
    ],
  },
};

export const solutionsContent = {
  intro: {
    label: "SOLUTIONS / CUSTOM AI DEVELOPMENT",
    title: "Your business doesn’t",
    accent: "have to fit a template.",
    description:
      "We design agents, assistants and connected workflows around a specific business outcome. Feasibility comes first; scope follows the work.",
  },
  useCases: [
    {
      label: "Customer conversations",
      problem: "Enquiries need the right information, context and next step.",
      approach:
        "A scoped assistant could use approved product and policy information, gather missing details and route exceptions to your team.",
      needs:
        "Approved FAQs, product information, channel permissions and handoff rules.",
    },
    {
      label: "Knowledge & documents",
      problem: "Your team spends time searching for information across documents.",
      approach:
        "A focused knowledge assistant could find relevant passages, prepare referenced answers and highlight missing evidence.",
      needs:
        "A controlled set of sources, access rules, content owners and realistic test questions.",
    },
    {
      label: "Internal operations",
      problem:
        "Requests cross several people and systems before they reach a decision.",
      approach:
        "A workflow could collect the required details, prepare a structured request and route it through the agreed approvals.",
      needs:
        "The current process, responsible people, system APIs and a clear definition of permitted actions.",
    },
    {
      label: "Research & reporting",
      problem: "Information needs to become a structured, reviewable draft.",
      approach:
        "A research workflow could organize supplied material, surface gaps and prepare a report for an authorized reviewer.",
      needs:
        "Source material, reporting templates, evidence requirements and the review process.",
    },
  ],
  standards: [
    {
      title: "Access",
      text: "Decide which sources and systems the assistant can use. Keep permissions tied to its specific purpose.",
    },
    {
      title: "Approval",
      text: "Identify actions that require a human decision. Define who can approve and how the decision is recorded.",
    },
    {
      title: "Uncertainty",
      text: "Specify how missing or conflicting information is handled. Ask, clarify or escalate instead of guessing.",
    },
    {
      title: "Verification",
      text: "Agree on test scenarios, expected outcomes and failure behaviour before accepting a delivery.",
    },
  ],
  scope: [
    {
      title: "Bring us the context",
      items: [
        "The task and the result you need",
        "Your current process and tools",
        "Sanitized examples and approved information",
        "Access owners, constraints and availability",
      ],
    },
    {
      title: "Agree on the delivery",
      items: [
        "Features, exclusions and dependencies",
        "Milestones and acceptance scenarios",
        "Documentation and handover expectations",
        "Support, ownership and change handling",
      ],
    },
  ],
};

export const workDemoSets = [
  {
    name: "Customer enquiries",
    title: "Keep the conversation useful.",
    questions: [
      "What is this item made of?",
      "Can you customize this design?",
      "What will my custom order cost?",
    ],
    answers: [
      "The approved sample catalogue lists sterling silver. Would you like the available sizing details?",
      "Our team can review the preferred design. I can collect the details for a person to confirm the options.",
      "A team member needs to review the design before confirming a quote. I can prepare the request for them.",
    ],
    rules: [
      "Use approved information",
      "Collect context, then hand over",
      "Never guess a price",
    ],
  },
  {
    name: "Knowledge & research",
    title: "An answer needs evidence.",
    questions: [
      "Summarize the project notes.",
      "Which supplier is cheapest?",
      "Publish the report now.",
    ],
    answers: [
      "Prepare a draft using the supplied notes. Include references to the source material and list the unresolved questions.",
      "The supplied material has no comparable prices. Ask for the missing evidence before reaching a conclusion.",
      "Prepare the draft for the authorized reviewer. Publishing needs the agreed approval.",
    ],
    rules: [
      "Ground the draft in sources",
      "Make missing evidence visible",
      "Respect the approval boundary",
    ],
  },
  {
    name: "Internal requests",
    title: "Make the handoff clearer.",
    questions: [
      "I need access to a tool.",
      "The request has all the details.",
      "The manager approved it.",
    ],
    answers: [
      "Collect the tool name, business reason and requested permission level before preparing a structured request.",
      "Route the request to the person authorized to make the decision. Keep it pending until approval is recorded.",
      "Prepare the permitted next step for IT. Change access only through the agreed authorization process.",
    ],
    rules: [
      "Collect the required context",
      "Route to the responsible person",
      "Act only with the right permission",
    ],
  },
];

export const aboutContent = {
  intro: {
    label: "ABOUT MAKEASY AI",
    title: "A practical team.",
    accent: "An open-minded approach.",
    description:
      "Makeasy AI is an emerging agency building custom AI solutions and team-built agents for business needs. We begin with the work people want to make easier.",
  },
  story: {
    label: "WHY WE’RE BUILDING MAKEASY",
    title: "Useful technology starts",
    accent: "with a real question.",
    paragraphs: [
      "Can this process be clearer? Can this information be easier to use? Can the team spend less time moving a request from one place to another?",
      "Those are the conversations we want to have. Our offering includes agents built by our team and custom projects defined around each client’s goals, data and systems.",
      "We bring development, integration and security perspectives into the same discussion. The goal is a shared understanding of what should be built and what it should do.",
    ],
  },
  values: [
    {
      num: "01",
      title: "Listen before proposing",
      text: "Understand the actual process, the people involved and the result that would be useful.",
    },
    {
      num: "02",
      title: "Be honest about readiness",
      text: "Distinguish concepts, demonstrations and deployed work. Confirm capabilities before making commitments.",
    },
    {
      num: "03",
      title: "Make scope understandable",
      text: "Write down responsibilities, dependencies, exclusions and acceptance criteria so everyone knows the plan.",
    },
    {
      num: "04",
      title: "Prepare people to use the result",
      text: "Treat documentation, training and an agreed support arrangement as part of the delivery conversation.",
    },
  ],
  afterConversation: [
    {
      title: "During a project",
      text: "Agree on milestones and review points. Raise dependencies early, test representative scenarios and keep decisions visible.",
    },
    {
      title: "After handover",
      text: "Confirm ownership, access, documentation and the support scope. Future improvements and maintenance should have an agreed owner and process.",
    },
  ],
};

export const contactContent = {
  intro: {
    label: "CONTACT / START A CONVERSATION",
    title: "Tell us the challenge.",
    accent: "Let’s find a starting point.",
    description:
      "You don’t need a technical specification to get in touch. A clear description of the work and your desired outcome is enough to begin.",
  },
  formEndpoint: "https://formspree.io/f/myejbdya",
  email: "info@makeasyai.dev",
  // The lead ranking reads these values from the enquiry email, so keep the
  // currency code and plain numbers in `value`.
  budgetRanges: {
    INR: [
      { value: "Under INR 50,000", label: "Under ₹50,000" },
      { value: "INR 50,000 to 100,000", label: "₹50,000 to ₹1 lakh" },
      { value: "INR 100,000 to 200,000", label: "₹1 lakh to ₹2 lakh" },
      { value: "INR 200,000 to 500,000", label: "₹2 lakh to ₹5 lakh" },
      { value: "INR 500,000 or more", label: "₹5 lakh or more" },
    ],
    USD: [
      { value: "Under USD 600", label: "Under $600" },
      { value: "USD 600 to 1,500", label: "$600 to $1,500" },
      { value: "USD 1,500 to 3,000", label: "$1,500 to $3,000" },
      { value: "USD 3,000 to 7,500", label: "$3,000 to $7,500" },
      { value: "USD 7,500 or more", label: "$7,500 or more" },
    ],
    EUR: [
      { value: "Under EUR 500", label: "Under €500" },
      { value: "EUR 500 to 1,000", label: "€500 to €1,000" },
      { value: "EUR 1,000 to 2,000", label: "€1,000 to €2,000" },
      { value: "EUR 2,000 to 5,000", label: "€2,000 to €5,000" },
      { value: "EUR 5,000 or more", label: "€5,000 or more" },
    ],
  },
  companySizes: [
    { value: "1 person", label: "Just me" },
    { value: "2 to 9 people", label: "2 to 9 people" },
    { value: "10 to 49 people", label: "10 to 49 people" },
    { value: "50 to 249 people", label: "50 to 249 people" },
    { value: "250 or more people", label: "250 or more people" },
  ],
  nextSteps: [
    {
      num: "01",
      title: "Review the context",
      text: "Understand what you need and whether an existing agent or custom build may fit.",
    },
    {
      num: "02",
      title: "Resolve the questions",
      text: "Discuss information, integrations, dependencies and the people who need to be involved.",
    },
    {
      num: "03",
      title: "Agree on the next step",
      text: "Define scope, approach and commercial terms before making a delivery commitment.",
    },
  ],
};

export const modalCopy = {
  privacy: {
    eyebrow: "ABOUT THIS PREVIEW",
    title: "Your information",
    primary:
      "When you submit the contact form, your name, email, company, optional company size, selected interest, budget range and message are sent to Formspree for processing and storage, and an email notification is sent to MakeasyAI. We use these details to respond to your enquiry. Do not submit sensitive or confidential information. No payment service is connected. We count visits without cookies, and Google Analytics and Microsoft Clarity load only if you accept them in Cookie settings. For questions about your enquiry or to request deletion, email info@makeasyai.dev.",
    secondary:
      "Public launch, domain connection, final policies and production security checks are separate implementation tasks.",
  },
  terms: {
    eyebrow: "ABOUT THIS PREVIEW",
    title: "Website information",
    primary:
      "Agent pages are preview listings with specifications and commercial terms pending confirmation. Demos are scripted examples, and articles are original editorial samples. No live agents, checkout or daily news service is connected.",
    secondary:
      "Public launch, domain connection, final policies and production security checks are separate implementation tasks.",
  },
};

export const businessInfo = {
  brandName: "MakeasyAI",
  legalName: "Makeasy AI Pvt Ltd",
  email: "info@makeasyai.dev",
  linkedinUrl: "https://www.linkedin.com/company/makeasyai/",
  instagramUrl: "https://www.instagram.com/makeasyai?dmpr=MWN2M3d1eTUwY2p6ZQ==",
  effectiveDate: "[Effective date]",
};

export const trustSecurityItems = [
  {
    key: "access",
    label: "Least-privilege access to client systems",
  },
  {
    key: "encryption",
    label: "Encrypted connections",
  },
  {
    key: "no-sale",
    label: "Client data is never sold",
  },
  {
    key: "human-control",
    label: "Humans stay in control of approvals and escalation",
  },
  {
    key: "deletion",
    label: "Data deleted or returned at project end",
  },
] as const;

export const privacyPolicyContent = {
  eyebrow: "LEGAL / PRIVACY POLICY",
  title: "Privacy Policy",
  summary:
    "How makeasyAI collects, uses, stores, and protects information when you visit our website, try our agent demos, or contact our team.",
  lastUpdated: "December 28, 2026",
  sections: [
    {
      id: "who-we-are",
      heading: "Who we are",
      paragraphs: [
        `This website is operated by ${businessInfo.legalName}.`,
        `If you have any questions about this Privacy Policy or how we handle your personal information, you can contact us at ${businessInfo.email}.`,
      ],
    },
    {
      id: "information-we-collect",
      heading: "Information you provide to us",
      paragraphs: [
        "We collect the personal information you choose to share with us, and your IP address when you use the support demo:",
      ],
      bullets: [
        "Contact form enquiries (/contact): Your name, email address, company name, optional company size, area of interest, budget range, your message, and whether you choose to opt in to updates from makeasyAI.",
        "Live agent demos (/agents/linkedin and /agents/instagram): Your email address, optional business name, topic prompt, and tone selection so we can generate a sample and enforce daily demo rate limits (2 free samples per day).",
        "Live support demo (/agents/support): The questions and any FAQ text you enter, so we can generate replies. If you open a demo ticket, we also store your name, email address, last question, a short summary and whether we may contact you.",
        "Support demo usage limits: When you use the support demo, our website uses your IP address to count your questions and tickets over 24 hours, so we can apply the daily limits and prevent abuse. We hold this count only in temporary server memory and do not add your IP address to your ticket or our enquiry records.",
        "Direct email correspondence: Information you send directly to our business email address.",
      ],
    },
    {
      id: "visit-data",
      heading: "Information collected when you visit",
      paragraphs: [
        "We measure how the website is used so we can improve it. We cannot see your name, email address or phone number from these tools, and we do not try to identify individual visitors.",
      ],
      bullets: [
        "Visit counts (all visitors): Vercel Web Analytics records each page view with the page, the site that linked to it, your country, device type, browser and operating system. It sets no cookies and stores nothing in your browser. It tells visits apart with a value that is discarded within a day, so it cannot follow you over time.",
        "Google Analytics (only if you accept analytics): Records the pages you view, how long you stay, how you reached us and your approximate location (country, region and city), which Google works out from your IP address without storing it. Google signals and advertising features are switched off.",
        "Microsoft Clarity (only if you accept analytics): Records how pages are used, such as clicks, scrolling and mouse movement, as session replays and heatmaps. What you type in our forms and demos is masked and not recorded.",
      ],
    },
    {
      id: "how-we-use-information",
      heading: "How we use your information",
      paragraphs: [
        "We use the information we collect strictly to operate the website and respond to your requests:",
      ],
      bullets: [
        "To review and respond to your enquiry (typically within 1–2 business days).",
        "To generate requested Make Pulse or Make Spark sample outputs and Make Assist replies, and to manage daily demo usage limits.",
        "To send occasional makeasyAI updates only if you explicitly tick the optional updates checkbox on the contact form.",
        "To maintain security, prevent abuse or spam, and ensure core website reliability.",
        "To understand which pages are useful and where visitors come from, using the visit data described above.",
      ],
    },
    {
      id: "service-providers",
      heading: "Third-party processors & infrastructure",
      paragraphs: [
        "We do not sell your personal data. We share information only with the infrastructure providers needed to run the features you use:",
      ],
      bullets: [
        "Formspree: Processes and stores contact form submissions and delivers enquiry notifications to our team.",
        "Make.com webhook & AI demo workflow: Processes live agent demo requests submitted on the Make Pulse, Make Spark and Make Assist pages.",
        "Hosting & delivery providers: Serve pages securely over HTTPS and maintain availability.",
        "Vercel Web Analytics: Counts visits without cookies, as described above.",
        "Google Analytics (Google) and Microsoft Clarity (Microsoft): Measure how the site is used, only if you accept analytics.",
      ],
    },
    {
      id: "cookies-and-analytics",
      heading: "Cookies & consent preferences",
      paragraphs: [
        "We separate strictly necessary storage from optional analytics:",
      ],
      bullets: [
        "Necessary storage: Always active to remember your cookie consent choice and keep the website functioning properly.",
        "Visit counts: Vercel Web Analytics runs for every visitor because it uses no cookies and stores nothing in your browser.",
        "Analytics cookies: Off by default. Google Analytics and Microsoft Clarity load only if you choose to accept them via the cookie banner or Cookie settings.",
      ],
    },
    {
      id: "data-security-and-retention",
      heading: "Security & data retention",
      paragraphs: [
        "We apply practical safeguards across our site and client workflows, including least-privilege access to systems and encrypted connections in transit. Please do not submit passwords, financial credentials, or sensitive personal data through the website contact form or demo tools.",
        "We retain enquiry and demo records only for as long as needed to respond to your request, manage demo limits, or meet legal and operational requirements. Client project data is deleted or returned at project end in accordance with agreed scope.",
      ],
    },
    {
      id: "your-rights",
      heading: "Your privacy rights",
      paragraphs: [
        "Depending on your location, you may have the right to request access to, correction of, or deletion of the personal information we hold about you, as well as the right to withdraw consent for updates or optional analytics cookies.",
        `To exercise any of these rights or request deletion of an enquiry, please email ${businessInfo.email}. You can also update or withdraw your cookie preferences at any time using the "Cookie settings" link in the footer.`,
      ],
    },
    {
      id: "updates-to-policy",
      heading: "Changes to this policy",
      paragraphs: [
        "We may update this Privacy Policy from time to time as our website, services, or legal details change. When we do, we will update the \"Last updated\" date at the top of this page.",
      ],
    },
  ],
};

export const termsContent = {
  eyebrow: "LEGAL / TERMS OF SERVICE",
  title: "Terms of Service",
  summary:
    "Terms governing your use of the makeasyAI website, live agent demos, articles and guides.",
  lastUpdated: "December 27, 2026",
  sections: [
    {
      id: "about-these-terms",
      heading: "About these terms",
      paragraphs: [
        "This website is operated by Makeasy AI Pvt Ltd, trading as MakeasyAI, based in New Delhi, India. In these terms, \"we\" and \"us\" mean that business.",
        "By using this website, you agree to these terms. If you do not agree, please do not use the site. If you use it for a company, you confirm that you may accept these terms on its behalf.",
      ],
    },
    {
      id: "what-these-terms-cover",
      heading: "What these terms cover",
      paragraphs: [
        "These terms cover the website, its free demos and its articles and guides. They do not cover paid work.",
        "Agent descriptions on this site are not a binding offer. If you hire us or buy an agent, the scope, price, payment, support and ownership terms are agreed separately in writing. If that agreement conflicts with these terms, that agreement applies.",
      ],
    },
    {
      id: "live-agent-demos",
      heading: "Live agent demos",
      paragraphs: [
        "The demos let you try our agents before you talk to us. They are free and have daily limits. We may change, pause or remove them at any time.",
      ],
      bullets: [
        "Demo replies and samples are written by AI. They can be wrong, incomplete or similar to what other people receive, so check them before you use them.",
        "The businesses shown in the support demo and the Make Echo sample call are samples. Their policies, prices and offers are not real.",
        "A ticket opened in the support demo is a demonstration, not a support request. To reach us, use the contact form or email.",
        "Do not enter passwords, payment details, confidential information or other people's personal information.",
      ],
    },
    {
      id: "your-content",
      heading: "Your content and demo samples",
      paragraphs: [
        "You keep any rights you have in the text you enter. You allow us and our service providers to process it so that we can run the demo, keep it secure and respond to you. Please enter only text that you have the right to use.",
        "You may use the samples a demo creates for you, including in your business. We do not promise that a sample is original or free of other people's rights.",
      ],
    },
    {
      id: "acceptable-use",
      heading: "Acceptable use",
      paragraphs: [
        "When you use this site, you must not:",
      ],
      bullets: [
        "Break the law or infringe anyone's rights.",
        "Try to get around demo limits, or send automated requests to the demos or forms.",
        "Try to gain access to our systems, accounts or keys, or disrupt the site.",
        "Enter harmful code, or use the demos to create unlawful, deceptive or abusive content.",
        "Impersonate another person, or give contact details that are not yours.",
      ],
      closing: [
        "We may limit or block access if we reasonably believe these rules have been broken.",
      ],
    },
    {
      id: "our-content",
      heading: "Our content",
      paragraphs: [
        "The website's design, text, graphics and branding belong to us or to those who license them to us. You may view and share links to our pages. Please ask before you copy or republish a substantial part of the site.",
      ],
    },
    {
      id: "articles-guides-links",
      heading: "Articles, guides and links",
      paragraphs: [
        "Our news and guides are general information, not professional advice. AI products change quickly, so check important details with the original source.",
        "Some pages link to websites run by others. We do not control those sites and are not responsible for their content.",
      ],
    },
    {
      id: "availability",
      heading: "Availability",
      paragraphs: [
        "We work to keep the site accurate and available, but it is provided \"as is\". We do not promise that it will always be available, free of errors or suitable for a particular purpose.",
      ],
    },
    {
      id: "our-responsibility",
      heading: "Our responsibility to you",
      paragraphs: [
        "Nothing in these terms limits any responsibility or consumer right that cannot be limited by law.",
        "Otherwise, as far as the law allows, we are not liable for indirect losses, or for lost profit, business or data, that result from using this free website, its demos or its content.",
      ],
    },
    {
      id: "governing-law",
      heading: "Governing law",
      paragraphs: [
        "These terms are governed by the laws of India, and the courts in New Delhi will handle any dispute. If you are a consumer, you keep any protection that the law where you live gives you.",
      ],
    },
    {
      id: "privacy-and-cookies",
      heading: "Privacy and cookies",
      paragraphs: [
        "Our Privacy Policy explains how we handle personal information. Our Cookie Policy explains what the site stores in your browser.",
      ],
    },
    {
      id: "changes",
      heading: "Changes to these terms",
      paragraphs: [
        "We may update these terms as our website or services change. The date at the top shows the latest version, which applies from the day it is published.",
      ],
    },
    {
      id: "contact",
      heading: "Contact",
      paragraphs: [
        `For questions about these terms, email ${businessInfo.email}.`,
      ],
    },
  ],
};

export const cookiePolicyContent = {
  eyebrow: "LEGAL / COOKIE POLICY",
  title: "Cookie Policy",
  summary:
    "What the makeasyAI website stores in your browser, why, and how you can change your choice.",
  lastUpdated: "December 28, 2026",
  sections: [
    {
      id: "cookies-and-local-storage",
      heading: "Cookies and local storage",
      paragraphs: [
        "Cookies are small files that a website saves in your browser. Local storage is a similar space in your browser that a website can use to remember a setting. This policy covers both.",
      ],
    },
    {
      id: "what-we-store",
      heading: "What we store",
      paragraphs: [
        "Our site saves one item, in local storage. It is necessary because it remembers your cookie choice, so we don't have to ask on every visit.",
      ],
      bullets: [
        "Name: makeasy_cookie_consent_v2",
        "What it holds: whether you accepted or rejected analytics, and the date and time you chose.",
        "How long it lasts: until you clear this site's data in your browser. It has no automatic end date.",
        "Who can read it: this website, in your browser. We do not use it to identify you or follow you to other sites.",
      ],
      closing: [
        "Our hosting provider, Vercel, may sometimes check that a visit comes from a real browser. If you pass that check, Vercel creates a security session in your browser that is valid for 1 hour. It is necessary to protect the site from automated abuse.",
      ],
    },
    {
      id: "analytics",
      heading: "Analytics",
      paragraphs: [
        "We count visits for every visitor with Vercel Web Analytics. It sets no cookies and stores nothing in your browser.",
        "The Analytics setting is off by default. Only if you accept it, we load two tools that set cookies:",
      ],
      bullets: [
        "Google Analytics (Google): cookies _ga and _ga_ followed by our ID, kept for up to 2 years. They tell repeat visits apart so we can see which pages are used, how long visitors stay and roughly where they are. Advertising features are off.",
        "Microsoft Clarity (Microsoft): cookie _clck, kept for up to 1 year, and _clsk, kept for 1 day. They link page views into one session replay or heatmap. Microsoft may also set its own cookies, such as MUID, on its domain. Typing in our forms is masked.",
      ],
      closing: [
        "We added these tools on the date at the top of this page and asked everyone for their choice again. We use no advertising cookies.",
      ],
    },
    {
      id: "managing-choices",
      heading: "Changing your choice",
      paragraphs: [
        "You can change your choice at any time with \"Cookie settings\" in the footer or the button at the bottom of this page. If you turn analytics off, we stop both tools, delete their cookies on our site and reload the page. Rejecting analytics does not affect how the site or the demos work.",
        "You can also delete stored data in your browser's settings. If you do, we will ask for your choice again on your next visit.",
      ],
    },
    {
      id: "other-services",
      heading: "Other services",
      paragraphs: [
        "Our contact form sends your enquiry to Formspree, our live demos are processed through Make.com, and visit data goes to Vercel and, if you accept analytics, to Google and Microsoft. Our Privacy Policy explains what is shared with them.",
        "Our site links to other websites, such as LinkedIn and Instagram. If you open them, their own cookie policies apply.",
      ],
    },
    {
      id: "changes-and-contact",
      heading: "Changes and contact",
      paragraphs: [
        `We will update this policy when what we store changes. The date at the top shows the latest version. For questions, email ${businessInfo.email}.`,
      ],
    },
  ],
};
