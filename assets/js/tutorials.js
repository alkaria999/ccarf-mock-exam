import { initLayout } from './navigation.js';
import { DOMAINS, escapeHtml } from './utilities.js';

const TUTORIALS = {
  'Agentic Architecture & Orchestration': {
    id: 'agentic-architecture',
    shortTitle: 'Agentic Architecture',
    topics: [
      ['Workflow or agent', 'Use fixed steps for predictable work; let the model choose actions when the next step depends on what it finds.'],
      ['Delegation', 'Give each worker a clear task and the context it needs. Let the coordinator merge and check results.'],
      ['Stopping rules', 'Set a step limit and a clear success condition. Ask for human approval before irreversible actions.']
    ],
    exercise: 'Route routine refund requests through fixed steps; send exceptions to a human for approval.'
  },
  'Tool Design & MCP Integration': {
    id: 'tools-and-mcp',
    shortTitle: 'Tools & MCP',
    topics: [
      ['MCP primitives', 'Use tools for actions, resources for reference data, and prompts for reusable templates.'],
      ['Tool contracts', 'Describe when to use each tool. Specify required inputs and validate them before executing.'],
      ['Tool errors', 'Return actionable errors. Retry transient failures with limits; correct invalid inputs before retrying.']
    ],
    exercise: 'Sketch a read-only order lookup tool with an order ID and distinct “not found” and “try again” errors.'
  },
  'Claude Code Configuration & Workflows': {
    id: 'claude-code',
    shortTitle: 'Claude Code',
    topics: [
      ['Project instructions', 'Put shared conventions and test commands in CLAUDE.md. Keep them short and specific.'],
      ['Permissions and hooks', 'Use permissions to control tool access and hooks to automate checks at lifecycle events.'],
      ['Verification', 'Ask for a plan on larger changes, then review the diff and run focused tests.']
    ],
    exercise: 'Write a project test command in CLAUDE.md and identify an action that should require approval.'
  },
  'Prompt Engineering & Structured Output': {
    id: 'prompts-and-output',
    shortTitle: 'Prompts & Output',
    topics: [
      ['Clear instructions', 'State the task, constraints and output format. Separate instructions from input data.'],
      ['Examples', 'Show the expected answer and an edge case so the model knows what to do when information is missing.'],
      ['Schema and validation', 'Use a schema for output shape. Check factual accuracy and business rules separately.']
    ],
    exercise: 'Define an invoice schema and show how to report a missing due date without inventing one.'
  },
  'Context Management & Reliability': {
    id: 'context-and-reliability',
    shortTitle: 'Context & Reliability',
    topics: [
      ['Context budget', 'Retrieve relevant passages instead of dumping documents. Preserve key facts and constraints when summarizing.'],
      ['Grounding', 'Keep source references so claims can be checked. Flag conflicting evidence rather than guessing.'],
      ['Recovery', 'Save progress at useful checkpoints. Before retrying a write, verify whether it already succeeded.']
    ],
    exercise: 'For two conflicting policy documents, retain both source references and state what needs human confirmation.'
  }
};

initLayout('Topic Tutorials');

const lessons = DOMAINS.map((domain, index) => ({
  ...domain,
  ...TUTORIALS[domain.name],
  number: String(index + 1).padStart(2, '0')
}));

document.getElementById('tutorial-index').innerHTML = `
  <p class="tutorial-kicker">On this page</p>
  <ol>${lessons.map(lesson => `
    <li><a href="#${lesson.id}"><span aria-hidden="true">${lesson.number}</span>${escapeHtml(lesson.shortTitle)}</a></li>
  `).join('')}</ol>
`;

document.getElementById('tutorial-lessons').innerHTML = lessons.map(lesson => `
  <section class="card tutorial-lesson" id="${lesson.id}" aria-labelledby="${lesson.id}-title">
    <p class="tutorial-kicker">Domain ${lesson.number} <span aria-hidden="true">/</span> ${lesson.pct} of mock exam</p>
    <h3 id="${lesson.id}-title">${escapeHtml(lesson.name)}</h3>
    <dl>${lesson.topics.map(([topic, explanation]) => `
      <div><dt>${escapeHtml(topic)}</dt><dd>${escapeHtml(explanation)}</dd></div>
    `).join('')}</dl>
    <p class="tutorial-exercise"><strong>Try it:</strong> ${escapeHtml(lesson.exercise)}</p>
    <a class="btn btn-secondary btn-sm" href="review.html?domain=${encodeURIComponent(lesson.name)}" aria-label="Practice ${escapeHtml(lesson.name)}">
      Practice this domain <i class="fas fa-arrow-right" aria-hidden="true"></i>
    </a>
  </section>
`).join('');
