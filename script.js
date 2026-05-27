const tools = [
  {
    title: 'Keyword Research',
    description: 'Discover high-volume, low-competition keywords for your niche.',
    placeholder: 'Enter a topic or niche to find keyword ideas.',
    action: 'Try Now',
  },
  {
    title: 'Title Generator',
    description: 'Generate click-worthy, SEO-optimized titles that rank.',
    placeholder: 'Enter a topic or headline idea.',
    action: 'Try Now',
  },
  {
    title: 'Tag Generator',
    description: 'Create relevant tags to boost your video discoverability.',
    placeholder: 'Enter a video topic or main keyword.',
    action: 'Try Now',
  },
  {
    title: 'Description Generator',
    description: 'Write compelling descriptions with keywords and CTAs.',
    placeholder: 'Enter a topic, product, or video theme.',
    action: 'Try Now',
  },
  {
    title: 'Thumbnail Analyzer',
    description: 'Get feedback on how effective your thumbnail is for clicks.',
    placeholder: 'Enter your video concept or thumbnail theme.',
    action: 'Try Now',
  },
  {
    title: 'Channel Audit',
    description: 'Review your channel with actionable insights and strategy tips.',
    placeholder: 'Enter your channel type or main focus.',
    action: 'Try Now',
  },
];

const toolGrid = document.getElementById('toolGrid');

let activeTool = null;
const toolPanel = document.getElementById('toolPanel');
const panelTitle = document.getElementById('panelTitle');
const panelDescription = document.getElementById('panelDescription');
const panelLabel = document.getElementById('panelLabel');
const toolInput = document.getElementById('toolInput');
const panelResult = document.getElementById('panelResult');

function showToolPanel(toolTitle) {
  activeTool = tools.find((tool) => tool.title === toolTitle);
  if (!activeTool) return;
  panelLabel.textContent = activeTool.title;
  panelTitle.textContent = activeTool.title;
  panelDescription.textContent = activeTool.description;
  toolInput.placeholder = activeTool.placeholder;
  toolInput.value = '';
  panelResult.querySelector('.result-content').textContent = 'Enter a prompt and click Generate to see the result.';
  toolPanel.setAttribute('aria-hidden', 'false');
  toolPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function closeToolPanel() {
  activeTool = null;
  toolPanel.setAttribute('aria-hidden', 'true');
}

function runTool() {
  const value = toolInput.value.trim();
  if (!activeTool) return;
  if (!value) {
    panelResult.querySelector('.result-content').textContent = 'Please enter a topic or keyword to generate results.';
    return;
  }

  const result = generateToolResponse(activeTool.title, value);
  panelResult.querySelector('.result-content').textContent = result;
}

function generateToolResponse(title, input) {
  switch (title) {
    case 'Keyword Research':
      return `Top keyword ideas for "${input}":\n- ${input} guide\n- ${input} tutorial\n- ${input} strategy\n- ${input} tips\n- ${input} keywords`;
    case 'Title Generator':
      return `Suggested titles for "${input}":\n- ${input}: The Ultimate Beginner's Guide\n- 10 ${input} Tips for Fast Growth\n- How to Master ${input} in 2026\n- Create Viral ${input} Videos Today`;
    case 'Tag Generator':
      return `Suggested tags for "${input}":\n#${input.replace(/\s+/g, '')} #YouTubeSEO #ViralVideo #ContentStrategy #CreatorTips`;
    case 'Description Generator':
      return `Video description for "${input}":\nCreate a compelling ${input} video with these proven tips. Learn how to optimize your title, tags, and description to get more views and engagement.`;
    case 'Thumbnail Analyzer':
      return `Thumbnail feedback for "${input}":\n- Use bold, readable text\n- Choose a strong contrast background\n- Highlight the main subject\n- Add a relevant icon or face`;
    case 'Channel Audit':
      return `Channel audit summary for "${input}":\n- Improve consistency with regular uploads\n- Optimize video titles and descriptions\n- Add end screens and playlists\n- Engage with comments to grow community`;
    default:
      return 'This tool is active, but no response template is available yet.';
  }
}

function renderTools() {
  toolGrid.innerHTML = tools
    .map(
      (tool) => {
        const icon = tool.title
          .split(' ')
          .map((word) => word.charAt(0))
          .join('');
        return `
      <article class="tool-card">
        <div class="tool-icon">${icon}</div>
        <h3>${tool.title}</h3>
        <p>${tool.description}</p>
        <button type="button" class="btn btn-outline" onclick="showToolPanel('${tool.title}')">${tool.action}</button>
      </article>`;
      }
    )
    .join('');
}

renderTools();
