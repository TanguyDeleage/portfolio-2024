// Content of the dedicated project pages (ProjectPage.vue), keyed by project id.
// The page itself comes from the project's `links.page` in projects.js.
//
// The body is a list of sections that all share one template. Every field is
// optional, in the sections as in the page:
//
// {
//   title:    page title (defaults to the project headline)
//   summary:  short TL;DR paragraph under the title
//   hero:     image (defaults to the project cover)
//   logo:     { src, width, height }  company logo opening the meta row under the hero
//             (defaults to the project title as text)
//   facts:    [{ label, text }]  role, team, scope… on the meta row next to the company
//   sections: [{
//     display: big title on the left (e.g. 'Context'). Sections with one are
//              numbered and listed in the sticky summary on the left
//     title:   short bold lead
//     text:    string or string[] (one paragraph each). An item can also be a
//              bulleted list: { list: [{ lead, text }] }, lead in bold
//     media:   [{ layout, figures }]  one row of images per entry
//              layout: 'big'   (default) one image at reading width
//                      'bleed' one image on a full-width tinted band
//                      'pair'  two images side by side
//              align:  'end'   with 'pair' and a single image, puts it in the right column
//   }]
// }
//
// image: { src, alt, width, height }, figure: image + { caption }
// Videos (.mp4/.webm) work wherever an image does. Their poster is the first frame,
// <name>.poster.webp next to the video: run `npm run posters` after adding or changing one.

const AKUR8_CORE = '/assets/images/projects/akur8-core-redesign'
const AKUR8_AGENTIC = '/assets/images/projects/akur8-agentic-mvp'

export const caseStudies = {
  'akur8-core-redesign': {
    title: 'Rebuild a core product from scratch to enable the company’s end-to-end vision',
    hero: {
      src: `${AKUR8_CORE}/intro.mp4`,
      alt: 'Rebuilt Rate product showing a model block coefficient table',
      width: 1920,
      height: 1080,
    },
    facts: [
      { label: 'Timeline', text: 'Sept. 2025 - Nov. 2026' },
      { label: 'Role', text: 'Product Designer' },
      { label: 'Team', text: '3x Squads: PM + PrD + [4, 6] Engineers' },
      { label: 'Scope', text: 'Owned the Model block, the most critical and complex piece. Initiated patterns for all squads.' },
    ],
    sections: [
      {
        display: 'Context',
        title: 'Actuaries need both power and transparency, and Akur8 is built to give them both.',
        text: 'Actuaries are insurance experts who price risk using statistics and machine learning. They need power: ML algorithms that automate their work. And they need transparency: a traceable solution that holds up to audits in a heavily regulated field.',
        media: [
          {
            figures: [{
              src: `${AKUR8_CORE}/pricing-approaches.png`,
              alt: 'Comparison of the traditional approach, generic ML algorithms and Akur8 on automation and transparency',
              width: 3632,
              height: 702,
              caption: 'Traditional approach, generic ML and Akur8: only Akur8 is both automatic and fully transparent.',
            }],
          },
        ],
      },
      {
        continued: true,
        columns: [
          {
            title: 'The end-to-end ecosystem is our edge, but one critical product held it back.',
            text: 'Akur8’s products cover the whole actuarial journey. While Deploy was built to fit complex uses, Rate couldn’t handle the same level of complexity. It started as a simple aggregation feature, then grew by piling feature on feature until it became messy and impossible to scale.',
          },
          {
            title: 'The consequences were real.',
            text: 'Deals at risk with users who weren’t fully satisfied, lost ground to more mature competitors, and a hard time upselling existing clients without stickiness across products.',
          },
        ],
        media: [
          {
            figures: [{
              src: `${AKUR8_CORE}/product-ecosystem.png`,
              alt: 'Akur8 product ecosystem from 2022 to 2025: Data, Risk, Demand, Rate, Optim, Repository and Deploy, with Rate at the centre',
              width: 2646,
              height: 1105,
              caption: 'The actuarial journey: Rate connects every product, including Repository and Deploy.',
            }],
          },
        ],
      },
      {
        display: 'Discovery',
        title: 'First, understand the actuary’s job: fitting and scoring a model.',
        text: 'Actuaries learn a model from historical data, then run new quotes through it to price them.',
        media: [
          {
            figures: [{
              src: `${AKUR8_CORE}/model-fitting.png`,
              alt: 'Historical data with age, car, region and claims goes into a model such as a GLM, which estimates a multiplicative effect for each variable level',
              width: 2720,
              height: 1040,
              caption: 'Fitting a model: historical claims become an estimated effect for each variable.',
            }],
          },
        ],
      },
      {
        continued: true,
        columns: [
          {
            title: 'Then, score the model to quote new clients.',
            text: 'A second database holds the quotes. Each row, a prospect, goes through the rating structure: fitted models combined with business rules, across different coverages. Out comes the price offered to that client.',
          },
          {
            title: 'Rate is where that rating structure is built.',
            text: 'Rate is the existing product where fitted models turn into a price. Before the rebuild, it covered three jobs: building the structure, iterating with scenarios, and analysing the outcomes.',
          },
        ],
        media: [
          {
            figures: [{
              src: `${AKUR8_CORE}/rate-before-rebuild.png`,
              alt: 'Rate before the rebuild: a technical premium structure combining frequency and severity models',
              width: 1184,
              height: 678,
              caption: 'Rate before the rebuild: models and operations combined into one structure.',
            }],
          },
        ],
      },
      {
        continued: true,
        columns: [
          {
            title: 'Build a structure.',
            text: 'Combine models and operations into one structure that a single database flows through.',
          },
          {
            title: 'Iterate with scenarios.',
            text: 'Each block can have variants, and scenarios combine variants to test alternatives.',
          },
          {
            title: 'Analyse and report.',
            text: 'Compare the outcomes of scenarios: premiums, loss ratios, rate changes and KPIs.',
          },
        ],
      },
      {
        display: 'Problem definition',
        title: 'Rate doesn’t support the complexity our users need.',
        text: 'Validated through 26 interviews with internal actuarial experts and 10 with clients.',
      },
      {
        continued: true,
        columns: [
          {
            title: 'Users are limited.',
            text: 'The intercept isn’t visible, interactions stop at 2 dimensions, variables cap at 256 levels, and coefficients aren’t easy to edit.',
          },
          {
            title: 'Iterating is slow.',
            text: 'Large structures are painful to iterate on: every added level of complexity doubles compute time.',
          },
          {
            title: 'Pushing a rater to production is painful.',
            text: 'Going through Deploy requires a lot of manual work.',
          },
        ],
      },
      {
        display: 'Solution',
        title: 'Change Rate’s foundations, starting with the Model block.',
        text: 'The Model block handles all the complexity, and everything else depends on it.',
        media: [
          {
            figures: [{
              src: `${AKUR8_CORE}/user-journey.png`,
              alt: 'Model block user journey: Import from Risk, Demand, files or the UI; Inspect in table and graph views; Update coefficients, intercept and variables; Export to Rate Repository and Deploy. Each step has its own challenge.',
              width: 3840,
              height: 742,
            }],
          },
        ],
      },

      // TODO: Pillar 1 — dense, split into sub-sections (each: title + paragraph + video)
      {
        continued: true,
        title: 'Pillar 1 — Users are limited',
        text: 'The challenge: one layout, infinite complexity. It had to let users see and edit the intercept, surface levels that exist in the data but not in the model, handle several match types per variable, and represent interactions across three or more variables.',
      },
      {
        continued: true,
        media: [{ figures: [{
          src: `${AKUR8_CORE}/inspect.mp4`,
          alt: 'Inspecting a model block, from simple coefficients to multi-way interactions',
          width: 1920,
          height: 1080,
          caption: 'Inspect: the table as the primary view. Regulators require exact coefficients to be visible.',
        }] }, {
          figures: [{
            src: `${AKUR8_CORE}/edit.mp4`,
            alt: 'Editing coefficients directly in the model block table',
            width: 1920,
            height: 1080,
            caption: 'Edit: Power and control through table for scalability and graph for trends visualization.',
          }],
        }],
      },

      // TODO: Pillar 2 — title + 1-2 paragraphs + video or picture
      {
        continued: true,
        title: 'Pillar 2 — Iterating is slow',
        text: 'A rating structure is made of blocks, and each block can have variants: alternative versions of a model. The old approach turned every combination of variants into its own scenario. With structures of 1,000+ blocks and N variants each, the work multiplied and split across scenarios. And since any variant could be edited, no one could tell which one was the original.',
        media: [{ figures: [{
          src: `${AKUR8_CORE}/scenarios-variants.png`,
          alt: 'Old approach: two blocks with two variants each produce four scenarios, one per combination. New approach: only the two scenarios needed are built, each associating one variant to each block.',
          width: 3692,
          height: 1116,
          caption: 'Old vs new: a scenario is now simply a choice of one variant per block. The imported variant stays read-only as the source of truth.',
        }] }],
      },

      // TODO: Pillar 3 — title + 1-2 paragraphs + video or picture
      {
        continued: true,
        title: 'Pillar 3 — Pushing a rater to production is painful',
        text: 'Errors are now caught in Rate, so everything pushed to Deploy is correct by design. Models export in an API-ready format, checks run before anything reaches Deploy, and every version is tracked.',
        media: [{ figures: [{
          src: `${AKUR8_CORE}/export.png`,
          alt: 'Export dialog for a model block, with value and decimal separators, the variant to export and format options',
          width: 1880,
          height: 1070,
        }] }],
      },
      {
        display: 'Impact',
        // *word* is shown emphasised
        title: 'Rate *does* support the complexity our users need.',
        text: [
          'Computations are 10× faster on average, large projects compute in under a minute, and variables now support up to 500K levels, up from 256.',
          'While the new Rate’s impact is hard to quantify precisely, the project was clearly instrumental in unlocking broader product growth, alongside its own.',
        ],
        // Shows the project's metrics (from projects.js) between the text and the picture
        metrics: true,
        media: [
          {
            figures: [{
              src: `${AKUR8_CORE}/impact.png`,
              alt: 'Business impact: 60–200k$ churn avoided per Rate deal each year, upsells of 60–200k$ per Rate deal and 300–400k$ per Deploy deal, new business from 100k$ per deal from Risk to Deploy. Revenue grows from 31M$ in 2024 to 45M$ in 2025, 70M$ in 2026, and a projected 104M$ in 2027 and 145M$ in 2028.',
              width: 3460,
              height: 1728,
            }],
          },
        ],
      },
    ],
  },

  // TODO: first draft of the narrative, to refine. [verify] marks claims to check. No media yet.
  // Hero defaults to the project cover.
  'akur8-agentic-mvp': {
    title: 'Making AI agents trustworthy in a regulated industry, in 3 months',
    summary: 'Akur8 had three months to turn an AI agent prototype into a product insurers could trust. I designed the guardrails and interface that keep the user in charge: 3 agents shipped, 1,300+ requests in the first month.',
    facts: [
      { label: 'Timeline', text: 'Mar. 2026 - May 2026' },
      { label: 'Role', text: 'Product Designer' },
      { label: 'Team', text: 'PM, Product Designer (me), 1 Engineer' },
      { label: 'Scope', text: 'Foundational flows, layout, guardrails and component system of the agent MVP.' },
    ],
    sections: [
      {
        display: 'Context',
        title: 'In a regulated industry, an AI that acts on its own is a liability. Yet competitors were already shipping AI agents.',
        text: [
          'Akur8 helps insurers set their prices. Its value for actuaries relies on two things:',
          {
            list: [
              { lead: 'Power', text: ', through automation.' },
              { lead: 'Transparency', text: ', because everything must be auditable.' },
            ],
          },
          'Agentic AI pushes power much further: from a single sentence, an agent can import models, build reports or edit dozens of blocks. It also threatens transparency, because the model never behaves the same way twice.',
          'It all started when an engineer experimented with a proof of concept: a chat panel inside Akur8. It worked, and it raised more questions than it answered. Leadership gave us three months to turn it into a real product. Two constraints framed everything:',
        ],
      },
      {
        continued: true,
        columns: [
          {
            title: 'Confidentiality.',
            text: 'What the AI sees is sensitive for insurers, so data had to stay within AWS, and within the EU for EU clients.',
          },
          {
            title: 'Reputation.',
            text: 'Shipping late was a risk. Breaking a client’s pricing in a demo was a bigger one.',
          },
        ],
      },
      {
        display: 'Discovery',
        title: 'What is an agent?',
        text: [
          'I framed AI in three levels to align the team:',
          {
            list: [
              { lead: 'LLM', text: ': answers a prompt, limited to what it’s given.' },
              { lead: 'AI workflow', text: ': follows steps a person designed, calling tools along the way.' },
              { lead: 'Agent', text: ': decides its own steps. It reasons, picks a tool, acts, looks at the result and starts again, until the job is done.' },
            ],
          },
        ],
        media: [
          {
            figures: [{
              src: `${AKUR8_AGENTIC}/ai-levels.png`,
              alt: 'Three levels of AI: an LLM turns an input into an output; an AI workflow adds an LLM calling Akur8 tools; an agent loops between reasoning (list the project’s blocks, find those using Age, read their coefficients) and acting through Akur8 tools',
              width: 3840,
              height: 2160,
              caption: 'Three levels of AI: an LLM answers, a workflow follows your steps, an agent decides its own.',
            }],
          },
        ],
      },
      {
        display: 'Risks',
        title: 'The hard part isn’t the intelligence. It’s the control.',
        text: 'An agent decides on its own, so it can also be wrong on its own. The proof of concept showed how fast that turns into real damage.',
      },
      {
        continued: true,
        columns: [
          {
            title: 'It goes beyond its brief.',
            text: 'An agent opened in one Risk project could edit other projects. A silent change to a client’s rating structure is the worst possible failure.',
          },
          {
            title: 'It can loop, out of sight.',
            text: 'One agent ran the same query 50 times in a row, and every call to the model is billed.',
          },
          {
            title: 'It never does the same thing twice, and users misread who acts.',
            text: 'Users believe that when they click “Approve”, the AI acts. In reality the AI only proposes, and our own orchestration layer runs that exact action, deterministically. In a field where every change must hold up to an audit, that gap had to close.',
          },
        ],
      },
      {
        display: 'Problem definition',
        title: 'How do you let a non-deterministic system act on regulated pricing data, and keep the human clearly in charge?',
        text: 'Three questions shaped every decision:',
      },
      {
        continued: true,
        columns: [
          {
            title: '1. Scope.',
            text: 'What can an agent touch, and when? Which projects can it edit, and what happens if a person edits the same one at the same time?',
          },
          {
            title: '2. Consent.',
            text: 'When must it ask? Too often and nobody uses it, too rarely and nobody trusts it.',
          },
          {
            title: '3. Traceability.',
            text: 'Auditors and teammates need to know what changed, and why.',
          },
        ],
      },
      {
        display: 'Solution',
        title: 'Define the boundaries first, then design the interface that makes them visible.',
        text: [
          'Before drawing any screen, we sorted every action into three groups:',
          {
            list: [
              { lead: 'Autonomous', text: ': the agent acts on its own.' },
              { lead: 'Assisted', text: ': the user must approve.' },
              { lead: 'Restricted', text: ': never offered to the agent.' },
            ],
          },
          'The MVP shipped read and create tools only, keeping updates for later so they wouldn’t block the date.',
          'I then turned the proof of concept’s panel, docked in Rate, into a floating window that follows users across modules, with its project pinned.',
        ],
        media: [
          {
            figures: [{
              src: `${AKUR8_AGENTIC}/floating-window.png`,
              alt: 'The floating Rate making agent window over a Rate project’s rating structure, with the project pinned as context at the top and a table of base rates by coverage in its answer',
              width: 2880,
              height: 1800,
              caption: 'A floating window over the workspace, instead of the proof of concept’s panel docked in Rate: it follows users across modules, and the chat’s project stays pinned at the top.',
            }],
          },
        ],
      },
      {
        continued: true,
        title: '1. Scope: what an agent can touch, and when',
        text: 'An agent is only as safe as the space it acts in, so the space was designed first.',
        media: [
          {
            layout: 'pair',
            figures: [
              {
                src: `${AKUR8_AGENTIC}/agent-selection.png`,
                alt: 'Empty agent window with the Rate / Demo project context pinned at the top and three agents to pick from: Level management, Reporting and Rate making',
                width: 1224,
                height: 1600,
                caption: 'Pick an agent, and see where it will act, before typing a word.',
              },
              {
                src: `${AKUR8_AGENTIC}/opening-message.png`,
                alt: 'The Rate making agent’s opening message: it can import several model blocks and structure a rating plan, and notes that it cannot edit or delete models',
                width: 1224,
                height: 1600,
                caption: 'Its first message says what it can do, and what it cannot.',
              },
            ],
          },
        ],
      },
      {
        continued: true,
        columns: [
          {
            title: 'Narrow agents, picked by the user.',
            text: 'Rather than one free prompt with automatic routing, I had the user pick an agent: picking an agent means picking a use case.',
          },
          {
            title: 'Read everywhere, write only here, one agent at a time.',
            text: 'The agent can read across projects but only edit the one where the chat started. I pinned that project in the window, with a warning when the user navigates away. We treated the agent like another user: when it acts on a project, it’s exactly as if a teammate were making that change. The rules users already know still apply.',
          },
          {
            title: 'Limits, up front.',
            text: 'I made the first message of every chat state what the agent can do, and what it cannot, before the user hits a wall.',
          },
        ],
      },
      {
        continued: true,
        title: '2. Consent: what the agent does, and who decides',
        text: 'The agent can’t draw interfaces; it only sends messages. So each of its tools defines what to show while it runs, and what to ask before acting. The design system became part of how the agent works.',
        media: [
          {
            figures: [{
              src: `${AKUR8_AGENTIC}/approval.png`,
              alt: 'The Rate making agent proposing a three-step plan (import 8 risk models, create 4 pure premium blocks, sum them into a total premium block) with Reject and Approve buttons, while the project’s rating canvas is still empty',
              width: 2880,
              height: 1800,
              caption: 'The agent proposes the exact action, block by block. Nothing changes until the user decides.',
            }],
          },
        ],
      },
      {
        continued: true,
        columns: [
          {
            title: 'Formatted tool calls, then confirm before acting.',
            text: 'Instead of raw reasoning, I designed a readable list of what the agent is doing. We weighed the pros and cons of an undo feature, but it wasn’t technically feasible. Instead, we went with a confirmation message: before acting, the agent asks the user to approve or reject each change.',
          },
          {
            title: 'Control, at every moment.',
            text: 'I gave the chatbox three states. Locked while a plan or another agent runs (the draft is kept). Read-only in someone else’s chat. Running, with a stop button. Each state says who’s in charge.',
          },
        ],
      },
      {
        continued: true,
        title: '3. Traceability: what happened, and who can see it',
        text: 'An agent’s work has to outlive the chat.',
        media: [
          {
            layout: 'pair',
            align: 'end',
            figures: [
              {
                src: `${AKUR8_AGENTIC}/workspace-history.png`,
                alt: 'Workspace history pane listing chats by day, each with its task, a link to its Rate project and its author’s avatar; the top chat is running (spinner) and the next one is unread (dot)',
                width: 1224,
                height: 1600,
                caption: 'Every chat, its project, its author and its status, visible to the whole workspace.',
              },
            ],
          },
        ],
      },
      {
        continued: true,
        columns: [
          {
            title: 'Workspace-wide history, read-only for anyone but the author.',
            text: 'Every chat is visible to the whole workspace. I flagged that this could make people hesitant to use it. Leadership chose transparency, in line with the company’s collaborative culture, so I made status, project and author visible at a glance, and only the author can continue a chat.',
          },
          {
            title: 'Status, from anywhere.',
            text: 'I added a top-bar icon that follows the user across the platform, with three states: idle, running (it spins) and unread (a dot). The agent never works unnoticed, even with the window closed.',
          },
        ],
      },
      {
        display: 'Impact',
        title: 'A new agent is now configuration, not a project.',
        text: 'Because the building blocks (messages, components, permissions) are defined once, adding a new agent is mostly configuration. We launched three agents: one to build pricing structures, one for reports, and one to find projects and folders.',
        // Shows the project's metrics (from projects.js) after the text
        metrics: true,
      },
    ],
  },
}
