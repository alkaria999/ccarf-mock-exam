import { initLayout } from './navigation.js';
import { DOMAINS, escapeHtml } from './utilities.js';

const TUTORIALS = {
  'Agentic Architecture & Orchestration': {
    id: 'agentic-architecture',
    shortTitle: 'Agentic Architecture',
    topics: [
      ['Workflow or agent', 'Use fixed steps for predictable work; let the model choose actions when the next step depends on what it finds.'],
      ['Delegation', 'Give each worker a clear task and the context it needs. Let the coordinator merge and check results.'],
      ['Parallel work', 'Run independent tasks together. If one task needs another’s result, run them in order.'],
      ['Stopping rules', 'Set a step limit and a clear success condition. Ask for human approval before irreversible actions.']
    ],
    flow: ['Read the request', 'Check order and policy', 'Route by eligibility'],
    example: 'For returns, a fixed workflow checks the order and the return window. If the customer asks for an exception, send the case to a person with the order details and policy reason.',
    question: 'The order lookup and policy lookup both need only the original request. Must they run in order?',
    answer: 'No. Run the lookups together, then wait for both before deciding where the request goes.'
  },
  'Tool Design & MCP Integration': {
    id: 'tools-and-mcp',
    shortTitle: 'Tools & MCP',
    topics: [
      ['MCP primitives', 'Use tools for actions, resources for reference data, and prompts for reusable templates.'],
      ['Tool contracts', 'Describe when to use each tool. Specify required inputs and validate them before executing.'],
      ['Tool errors', 'Return actionable errors. Retry transient failures with limits; correct invalid inputs before retrying.'],
      ['Read versus write', 'Separate lookups from actions that change data so you can grant and review them independently.']
    ],
    flow: ['Validate the order ID', 'Run the lookup', 'Return status or error'],
    example: 'An order lookup requires an ID and returns the shipping status. Tell the caller whether the ID was invalid, no order matched, or the service was temporarily unavailable.',
    question: 'The tool reports that the order ID is missing. Should you retry immediately with the same input?',
    answer: 'No. Retrieve or ask for the missing ID first. An unchanged retry won’t fix invalid input.'
  },
  'Claude Code Configuration & Workflows': {
    id: 'claude-code',
    shortTitle: 'Claude Code',
    topics: [
      ['Project instructions', 'Put shared conventions and test commands in CLAUDE.md. Keep them short and specific.'],
      ['Permissions', 'Control which tool actions can run freely and which require approval.'],
      ['Hooks', 'Run a check automatically at a specific event, such as formatting after an edit.'],
      ['Verification', 'Ask for a plan on larger changes, then review the diff and run focused tests.']
    ],
    flow: ['Read project guidance', 'Make a focused edit', 'Review the diff and test'],
    example: 'For a checkout bug, put the shared test command in CLAUDE.md. Start by reproducing the problem with a focused test, then use that test to verify the fix.',
    question: 'Everyone forgets to run the formatter after editing a file. What makes this repeatable?',
    answer: 'Use a hook to run the formatter after edits. CLAUDE.md can explain the convention, but the hook runs the command.'
  },
  'Prompt Engineering & Structured Output': {
    id: 'prompts-and-output',
    shortTitle: 'Prompts & Output',
    topics: [
      ['Clear instructions', 'State the task, constraints and output format. Separate instructions from input data.'],
      ['Examples', 'Show the expected answer and an edge case so the model knows what to do when information is missing.'],
      ['Missing values', 'Define how to report unknown fields. For example, allow null for an unknown due date.'],
      ['Schema and validation', 'Use a schema for output shape. Check factual accuracy and business rules separately.']
    ],
    flow: ['Give instructions and examples', 'Extract into a schema', 'Check against the source'],
    example: 'An invoice extraction prompt says to copy the invoice number and total and return null when no due date is printed. Check the extracted total against the invoice before saving it.',
    question: 'The output matches your JSON schema, but its total differs from the invoice. Is it safe to save?',
    answer: 'No. A schema checks the structure, not whether the values match the source.'
  },
  'Context Management & Reliability': {
    id: 'context-and-reliability',
    shortTitle: 'Context & Reliability',
    topics: [
      ['Context budget', 'Retrieve relevant passages instead of dumping documents. Preserve key facts and constraints when summarizing.'],
      ['Grounding', 'Keep source references so claims can be checked. Flag conflicting evidence rather than guessing.'],
      ['Focused handoffs', 'Pass along decisions, source references, and open questions instead of the entire conversation.'],
      ['Recovery', 'Save progress at useful checkpoints. Before retrying a write, verify whether it already succeeded.']
    ],
    flow: ['Retrieve relevant passages', 'Compare claims and sources', 'Answer or flag a conflict'],
    example: 'Two policy documents list different return windows. Keep the relevant passages and dates, check whether one supersedes the other, and escalate if it isn’t clear.',
    question: 'A request to save an order times out. What should happen before you try again?',
    answer: 'Check whether the first write succeeded, or retry with the same idempotency key if the service supports it, so you don’t create a duplicate order.'
  }
};

initLayout('Learning Guide');

const lessons = DOMAINS.map((domain, index) => ({
  ...domain,
  ...TUTORIALS[domain.name],
  number: String(index + 1).padStart(2, '0')
}));

document.getElementById('tutorial-index').innerHTML = `
  <p class="tutorial-kicker">On this page</p>
  <ol role="list">${lessons.map(lesson => `
    <li><a href="#${lesson.id}"><span aria-hidden="true">${lesson.number}</span>${escapeHtml(lesson.shortTitle)}</a></li>
  `).join('')}</ol>
`;

const lessonContainer = document.getElementById('tutorial-lessons');

lessonContainer.innerHTML = lessons.map(lesson => `
  <section class="card tutorial-lesson" id="${lesson.id}" aria-labelledby="${lesson.id}-title">
    <p class="tutorial-kicker"><i class="fas ${lesson.icon}" aria-hidden="true"></i> Domain ${lesson.number} <span aria-hidden="true">/</span> ${lesson.pct} of mock exam</p>
    <h3 id="${lesson.id}-title">${escapeHtml(lesson.name)}</h3>
    <figure class="tutorial-workflow">
      <figcaption class="tutorial-kicker">Workflow at a glance</figcaption>
      <ol role="list">${lesson.flow.map((step, index) => `
        <li><span aria-hidden="true">${index + 1}</span>${escapeHtml(step)}</li>
      `).join('')}</ol>
    </figure>
    <div class="tutorial-lesson-body">
      <section>
        <h4><i class="fas fa-list-check" aria-hidden="true"></i>Key concepts</h4>
        <dl>${lesson.topics.map(([topic, explanation]) => `
          <div><dt>${escapeHtml(topic)}</dt><dd>${escapeHtml(explanation)}</dd></div>
        `).join('')}</dl>
      </section>
      <div class="tutorial-application">
        <section>
          <h4><i class="fas fa-lightbulb" aria-hidden="true"></i>Worked example</h4>
          <p>${escapeHtml(lesson.example)}</p>
        </section>
        <section class="tutorial-check">
          <h4><i class="fas fa-circle-question" aria-hidden="true"></i>Quick check</h4>
          <p>${escapeHtml(lesson.question)}</p>
          <details>
            <summary>Answer and explanation</summary>
            <p>${escapeHtml(lesson.answer)}</p>
          </details>
        </section>
      </div>
    </div>
    <a class="btn btn-secondary btn-sm" href="review.html?domain=${encodeURIComponent(lesson.name)}" aria-label="Practice ${escapeHtml(lesson.name)}">
      Practice this domain <i class="fas fa-arrow-right" aria-hidden="true"></i>
    </a>
  </section>
`).join('');

const linkedLesson = lessons.find(lesson => `#${lesson.id}` === window.location.hash);
if (linkedLesson) document.getElementById(linkedLesson.id).scrollIntoView();

async function loadSourceChapters() {
  const container = document.getElementById('tutorial-source-chapters');
  try {
    const response = await fetch('data/study-tutorial.json');
    if (!response.ok) throw new Error('Tutorial unavailable');
    const chapters = await response.json();
    container.innerHTML = `
      <p class="tutorial-kicker">What's inside · ${chapters.length} chapters</p>
      <div class="tutorial-chapter-grid" role="list">
        ${chapters.map((chapter, index) => `
          <button type="button" class="tutorial-chapter-card" role="listitem" data-chapter-index="${index}">
            <span class="chapter-num">Chapter ${String(index + 1).padStart(2, '0')}</span>
            <span class="chapter-title">${escapeHtml(chapter.title)}</span>
            <span class="chapter-pages">${chapter.start === chapter.end ? `Page ${chapter.start}` : `Pages ${chapter.start}–${chapter.end}`}</span>
          </button>`).join('')}
      </div>
    `;

    function renderBlock([type, text]) {
      const safe = escapeHtml(text);
      if (type === 'table') return `<pre tabindex="0" aria-label="Extracted table">${safe}</pre>`;
      if (type === 'heading') return `<h5>${safe}</h5>`;
      return `<p>${safe}</p>`;
    }

    function openChapter(chapter, index) {
      const backdrop = document.createElement('div');
      backdrop.className = 'tutorial-reader-backdrop';
      backdrop.innerHTML = `
        <div class="tutorial-reader" role="dialog" aria-modal="true" aria-label="${escapeHtml(chapter.title)}">
          <header class="tutorial-reader-header">
            <div>
              <p class="tutorial-kicker">Chapter ${String(index + 1).padStart(2, '0')}</p>
              <h4>${escapeHtml(chapter.title)}</h4>
            </div>
            <button type="button" class="tutorial-reader-close" aria-label="Close chapter">
              <i class="fas fa-times" aria-hidden="true"></i>
            </button>
          </header>
          <div class="tutorial-reader-body">
            ${chapter.pages.map(page => page.blocks.map(renderBlock).join('')).join('')}
          </div>
        </div>
      `;
      document.body.appendChild(backdrop);
      document.body.style.overflow = 'hidden';

      function close() {
        backdrop.remove();
        document.body.style.overflow = '';
        document.removeEventListener('keydown', onKey);
      }
      function onKey(e) { if (e.key === 'Escape') close(); }
      backdrop.addEventListener('click', e => { if (e.target === backdrop) close(); });
      backdrop.querySelector('.tutorial-reader-close').addEventListener('click', close);
      document.addEventListener('keydown', onKey);
      backdrop.querySelector('.tutorial-reader-close').focus();
    }

    container.querySelectorAll('.tutorial-chapter-card').forEach(card => {
      card.addEventListener('click', () => {
        const index = Number(card.dataset.chapterIndex);
        openChapter(chapters[index], index);
      });
    });
  } catch {
    container.innerHTML = `<p style="color:#cbd5e1;">The chapter text could not load. You can still read the original PDF above.</p>`;
  }
}

loadSourceChapters();
