import { marked } from "marked";
import { markedHighlight } from "marked-highlight";
import hljs from "highlight.js";

const PORT = 3000;

// Configure marked to use highlight.js
marked.use(
  markedHighlight({
    langPrefix: "hljs language-",
    highlight: function (code: string, lang: string) {
      if (lang && hljs.getLanguage(lang)) {
        try {
          return hljs.highlight(code, { language: lang }).value;
        } catch (e) {
          console.error(e);
        }
      }
      return hljs.highlightAuto(code).value;
    },
  })
);

const baseStyles = `
    :root {
      --bg-primary: #f9f9f9;
      --bg-secondary: #ffffff;
      --bg-tertiary: #ecf0f1;
      --text-primary: #333;
      --text-secondary: #2c3e50;
      --text-muted: #7f8c8d;
      --border-color: #ddd;
      --accent-color: #3498db;
      --accent-hover: #2980b9;
      --code-bg: #f4f4f4;
      --pre-bg: #282c34;
      --table-header-bg: #3498db;
      --table-even-row: #f2f2f2;
    }
    [data-theme="dark"] {
      --bg-primary: #1a1a2e;
      --bg-secondary: #16213e;
      --bg-tertiary: #0f3460;
      --text-primary: #e4e4e4;
      --text-secondary: #94b4d4;
      --text-muted: #8892a0;
      --border-color: #3a4a5a;
      --accent-color: #4fc3f7;
      --accent-hover: #29b6f6;
      --code-bg: #2d3748;
      --pre-bg: #1e1e2e;
      --table-header-bg: #3a4a6a;
      --table-even-row: #1e2a3a;
    }
    * {
      box-sizing: border-box;
    }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
      line-height: 1.6;
      max-width: 800px;
      margin: 0 auto;
      padding: 2rem;
      background-color: var(--bg-primary);
      color: var(--text-primary);
      transition: background-color 0.3s, color 0.3s;
    }
    h1, h2, h3, h4, h5, h6 {
      color: var(--text-secondary);
      margin-top: 1.5em;
      margin-bottom: 0.5em;
    }
    h1 { border-bottom: 2px solid var(--accent-color); padding-bottom: 0.3em; }
    h2 { border-bottom: 1px solid var(--border-color); padding-bottom: 0.2em; }
    code {
      background-color: var(--code-bg);
      padding: 0.2em 0.4em;
      border-radius: 3px;
      font-family: 'Fira Code', 'Consolas', monospace;
    }
    pre {
      background-color: var(--pre-bg);
      padding: 1rem;
      border-radius: 5px;
      overflow-x: auto;
    }
    pre code {
      background-color: transparent;
      padding: 0;
    }
    /* Highlight.js One Dark Theme */
    .hljs{color:#abb2bf;background:#282c34}.hljs-comment,.hljs-quote{color:#5c6370;font-style:italic}.hljs-doctag,.hljs-keyword,.hljs-formula{color:#c678dd}.hljs-section,.hljs-name,.hljs-selector-tag,.hljs-deletion,.hljs-subst{color:#e06c75}.hljs-literal{color:#56b6c2}.hljs-string,.hljs-regexp,.hljs-addition,.hljs-attribute,.hljs-meta .hljs-string{color:#98c379}.hljs-attr,.hljs-variable,.hljs-template-variable,.hljs-type,.hljs-selector-class,.hljs-selector-attr,.hljs-selector-pseudo,.hljs-number{color:#d19a66}.hljs-symbol,.hljs-bullet,.hljs-link,.hljs-meta,.hljs-selector-id,.hljs-title{color:#61aeee}.hljs-built_in,.hljs-title.class_,.hljs-class .hljs-title{color:#e6c07b}.hljs-emphasis{font-style:italic}.hljs-strong{font-weight:bold}.hljs-link{text-decoration:underline}
    [data-theme="dark"] .hljs{background:var(--pre-bg)}
    blockquote {
      border-left: 4px solid var(--accent-color);
      margin: 1em 0;
      padding: 0.5em 1em;
      background-color: var(--bg-tertiary);
    }
    a {
      color: var(--accent-color);
      text-decoration: none;
    }
    a:hover {
      text-decoration: underline;
    }
    table {
      border-collapse: collapse;
      width: 100%;
      margin: 1em 0;
    }
    th, td {
      border: 1px solid var(--border-color);
      padding: 0.5em;
      text-align: left;
    }
    th {
      background-color: var(--table-header-bg);
      color: white;
    }
    tr:nth-child(even) {
      background-color: var(--table-even-row);
    }
    img {
      max-width: 100%;
      height: auto;
    }
    ul, ol {
      padding-left: 2em;
    }
    li {
      margin: 0.3em 0;
    }
      background-color: #f2f2f2;
    }
    img {
      max-width: 100%;
      height: auto;
    }
    ul, ol {
      padding-left: 2em;
    }
    li {
      margin: 0.3em 0;
    }
`;

function getEditorPage(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Markdown Editor</title>
  <style>
    ${baseStyles}
    body {
      max-width: 100%;
      padding: 1rem;
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1rem;
      padding-bottom: 0.5rem;
      border-bottom: 2px solid var(--accent-color);
    }
    .header h1 {
      margin: 0;
      border: none;
      padding: 0;
    }
    .header-controls {
      display: flex;
      gap: 0.5rem;
    }
    .toggle-btn {
      padding: 0.5rem 1rem;
      font-size: 1rem;
      border: 2px solid var(--accent-color);
      background: var(--bg-secondary);
      color: var(--accent-color);
      border-radius: 5px;
      cursor: pointer;
      transition: all 0.2s;
    }
    .toggle-btn:hover {
      background: var(--accent-color);
      color: white;
    }
    .toggle-btn.active {
      background: var(--accent-color);
      color: white;
    }
    .theme-btn {
      padding: 0.5rem 0.75rem;
      font-size: 1.2rem;
      border: 2px solid var(--border-color);
      background: var(--bg-secondary);
      border-radius: 5px;
      cursor: pointer;
      transition: all 0.2s;
    }
    .theme-btn:hover {
      border-color: var(--accent-color);
    }
    .main-container {
      display: flex;
      gap: 1rem;
      height: calc(100vh - 100px);
    }
    .input-panel {
      flex: 1;
      display: flex;
      flex-direction: column;
      min-width: 0;
      transition: all 0.3s ease;
    }
    .input-panel.collapsed {
      flex: 0;
      width: 0;
      overflow: hidden;
      opacity: 0;
    }
    .preview-panel {
      flex: 1;
      display: flex;
      flex-direction: column;
      min-width: 0;
      border: 2px solid var(--border-color);
      border-radius: 5px;
      background: var(--bg-secondary);
      overflow: hidden;
    }
    .preview-panel.expanded {
      flex: 1;
    }
    .panel-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0.75rem 1rem;
      background: var(--bg-primary);
      border-bottom: 1px solid var(--border-color);
    }
    .panel-header h3 {
      margin: 0;
      color: var(--text-secondary);
    }
    .tabs {
      display: flex;
      gap: 0.5rem;
      margin-bottom: 0.5rem;
    }
    .tab {
      padding: 0.5rem 1rem;
      border: none;
      background: var(--bg-tertiary);
      color: var(--text-primary);
      cursor: pointer;
      border-radius: 5px 5px 0 0;
      font-size: 0.9rem;
      transition: background 0.2s;
    }
    .tab:hover {
      background: var(--border-color);
    }
    .tab.active {
      background: var(--accent-color);
      color: white;
    }
    .input-section {
      display: none;
      flex: 1;
      flex-direction: column;
    }
    .input-section.active {
      display: flex;
    }
    textarea {
      flex: 1;
      width: 100%;
      padding: 1rem;
      font-family: 'Fira Code', 'Consolas', monospace;
      font-size: 14px;
      border: 2px solid var(--border-color);
      border-radius: 5px;
      resize: none;
      background: var(--bg-secondary);
      color: var(--text-primary);
    }
    textarea:focus {
      outline: none;
      border-color: var(--accent-color);
    }
    .upload-zone {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      border: 3px dashed var(--accent-color);
      border-radius: 10px;
      text-align: center;
      cursor: pointer;
      transition: all 0.3s;
      background: var(--bg-secondary);
    }
    .upload-zone:hover, .upload-zone.dragover {
      background: var(--bg-tertiary);
      border-color: var(--accent-hover);
    }
    .upload-zone input {
      display: none;
    }
    .upload-icon {
      font-size: 3rem;
      margin-bottom: 1rem;
    }
    .btn {
      padding: 0.5rem 1rem;
      font-size: 0.9rem;
      border: none;
      border-radius: 5px;
      cursor: pointer;
      transition: all 0.2s;
      background: var(--bg-tertiary);
      color: var(--text-primary);
    }
    .btn-primary {
      background: var(--accent-color);
      color: white;
    }
    .btn-primary:hover {
      background: var(--accent-hover);
    }
    .btn-small {
      padding: 0.3rem 0.75rem;
      font-size: 0.85rem;
    }
    .preview-content {
      flex: 1;
      padding: 1.5rem;
      overflow-y: auto;
    }
    .file-name {
      color: var(--text-muted);
      font-size: 0.85rem;
      margin-top: 0.5rem;
    }
    .empty-preview {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      height: 100%;
      color: var(--text-muted);
    }
    .empty-preview-icon {
      font-size: 4rem;
      margin-bottom: 1rem;
    }
  </style>
</head>
<body>
  <div class="header">
    <h1>📝 Markdown Editor</h1>
    <div class="header-controls">
      <button class="theme-btn" id="theme-toggle" onclick="toggleTheme()" title="Toggle theme">
        🌙
      </button>
      <button class="toggle-btn active" id="toggle-input" onclick="toggleInputPanel()">
        ✏️ Editor
      </button>
    </div>
  </div>
  
  <div class="main-container">
    <div class="input-panel" id="input-panel">
      <div class="tabs">
        <button class="tab active" data-tab="paste">Paste</button>
        <button class="tab" data-tab="upload">Upload</button>
      </div>
      
      <div id="paste-section" class="input-section active">
        <textarea id="markdown-input" placeholder="Type or paste your markdown here..."></textarea>
      </div>
      
      <div id="upload-section" class="input-section">
        <div class="upload-zone" id="dropzone">
          <div class="upload-icon">📁</div>
          <p><strong>Drop your .md file here</strong></p>
          <p>or click to browse</p>
          <input type="file" id="file-input" accept=".md,.markdown,text/markdown">
        </div>
        <p class="file-name" id="file-name"></p>
      </div>
    </div>
    
    <div class="preview-panel" id="preview-panel">
      <div class="panel-header">
        <h3>Preview</h3>
        <button class="btn btn-small" onclick="clearPreview()">Clear</button>
      </div>
      <div class="preview-content" id="preview-content">
        <div class="empty-preview" id="empty-preview">
          <div class="empty-preview-icon">👀</div>
          <p>Start typing or upload a file to see preview</p>
        </div>
      </div>
    </div>
  </div>

  <script>
    let debounceTimer;
    const inputPanel = document.getElementById('input-panel');
    const previewPanel = document.getElementById('preview-panel');
    const toggleBtn = document.getElementById('toggle-input');
    const textarea = document.getElementById('markdown-input');
    const themeBtn = document.getElementById('theme-toggle');

    // Theme handling
    function getStoredTheme() {
      return localStorage.getItem('markdown-editor-theme') || 'light';
    }

    function setTheme(theme) {
      document.documentElement.setAttribute('data-theme', theme);
      localStorage.setItem('markdown-editor-theme', theme);
      themeBtn.textContent = theme === 'dark' ? '☀️' : '🌙';
    }

    function toggleTheme() {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      setTheme(newTheme);
    }

    // Initialize theme
    setTheme(getStoredTheme());

    // Toggle input panel
    function toggleInputPanel() {
      inputPanel.classList.toggle('collapsed');
      previewPanel.classList.toggle('expanded');
      toggleBtn.classList.toggle('active');
    }

    // Tab switching
    document.querySelectorAll('.tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.input-section').forEach(s => s.classList.remove('active'));
        tab.classList.add('active');
        document.getElementById(tab.dataset.tab + '-section').classList.add('active');
      });
    });

    // Live preview on typing
    textarea.addEventListener('input', () => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        const markdown = textarea.value;
        if (markdown.trim()) {
          renderPreview(markdown);
        } else {
          showEmptyPreview();
        }
      }, 300);
    });

    // Show empty preview state
    function showEmptyPreview() {
      document.getElementById('preview-content').innerHTML = \`
        <div class="empty-preview" id="empty-preview">
          <div class="empty-preview-icon">👀</div>
          <p>Start typing or upload a file to see preview</p>
        </div>
      \`;
    }

    // Render preview via API
    async function renderPreview(markdown) {
      try {
        const response = await fetch('/api/render', {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain' },
          body: markdown
        });
        const html = await response.text();
        document.getElementById('preview-content').innerHTML = html;
      } catch (error) {
        console.error('Error rendering markdown:', error);
      }
    }

    // Clear preview
    function clearPreview() {
      textarea.value = '';
      document.getElementById('file-name').textContent = '';
      showEmptyPreview();
    }

    // File upload handling
    const dropzone = document.getElementById('dropzone');
    const fileInput = document.getElementById('file-input');

    dropzone.addEventListener('click', () => fileInput.click());

    dropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropzone.classList.add('dragover');
    });

    dropzone.addEventListener('dragleave', () => {
      dropzone.classList.remove('dragover');
    });

    dropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzone.classList.remove('dragover');
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    });

    fileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) handleFile(file);
    });

    async function handleFile(file) {
      if (!file.name.match(/\\.(md|markdown)$/i)) {
        alert('Please upload a markdown file (.md or .markdown)');
        return;
      }
      document.getElementById('file-name').textContent = 'File: ' + file.name;
      const text = await file.text();
      textarea.value = text;
      await renderPreview(text);
      // Switch to paste tab to show the content
      document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.input-section').forEach(s => s.classList.remove('active'));
      document.querySelector('[data-tab="paste"]').classList.add('active');
      document.getElementById('paste-section').classList.add('active');
    }
  </script>
</body>
</html>`;
}

async function renderMarkdownContent(markdown: string): Promise<string> {
  // markedHighlight is already configured globally to handle syntax highlighting
  return await marked(markdown);
}

async function renderMarkdown(filePath: string): Promise<string> {
  // Case-insensitive file lookup for .md files
  let actualPath = filePath;
  const file = Bun.file(filePath);

  if (!(await file.exists())) {
    // Try to find a case-insensitive match
    const dir = filePath.includes("/") ? filePath.substring(0, filePath.lastIndexOf("/")) : ".";
    const fileName = filePath.includes("/") ? filePath.substring(filePath.lastIndexOf("/") + 1) : filePath;
    
    try {
      const glob = new Bun.Glob("*.md");
      for await (const entry of glob.scan({ cwd: dir, onlyFiles: true })) {
        if (entry.toLowerCase() === fileName.toLowerCase()) {
          actualPath = dir === "." ? entry : `${dir}/${entry}`;
          break;
        }
      }
    } catch (e) {
      // Ignore glob errors
    }
  }

  const actualFile = Bun.file(actualPath);
  if (!(await actualFile.exists())) {
    return `<h1>404 - File Not Found</h1><p>The file "${filePath}" does not exist.</p>`;
  }

  const markdown = await actualFile.text();
  const htmlContent = await renderMarkdownContent(markdown);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Markdown Preview</title>
  <style>
    ${baseStyles}
    .theme-toggle-fixed {
      position: fixed;
      top: 1rem;
      right: 1rem;
      padding: 0.5rem 0.75rem;
      font-size: 1.2rem;
      border: 2px solid var(--border-color);
      background: var(--bg-secondary);
      border-radius: 5px;
      cursor: pointer;
      transition: all 0.2s;
      z-index: 1000;
    }
    .theme-toggle-fixed:hover {
      border-color: var(--accent-color);
    }
  </style>
</head>
<body>
  <button class="theme-toggle-fixed" id="theme-toggle" onclick="toggleTheme()" title="Toggle theme">🌙</button>
  ${htmlContent}
  <script>
    const themeBtn = document.getElementById('theme-toggle');
    function getStoredTheme() {
      return localStorage.getItem('markdown-editor-theme') || 'light';
    }
    function setTheme(theme) {
      document.documentElement.setAttribute('data-theme', theme);
      localStorage.setItem('markdown-editor-theme', theme);
      themeBtn.textContent = theme === 'dark' ? '☀️' : '🌙';
    }
    function toggleTheme() {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
      setTheme(currentTheme === 'dark' ? 'light' : 'dark');
    }
    setTheme(getStoredTheme());
  </script>
</body>
</html>`;
}

const server = Bun.serve({
  port: PORT,
  async fetch(req) {
    const url = new URL(req.url);
    const pathname = url.pathname;

    // Editor page
    if (pathname === "/editor") {
      return new Response(getEditorPage(), {
        headers: { "Content-Type": "text/html; charset=utf-8" },
      });
    }

    // API endpoint for rendering markdown
    if (pathname === "/api/render" && req.method === "POST") {
      const markdown = await req.text();
      const html = await renderMarkdownContent(markdown);
      return new Response(html, {
        headers: { "Content-Type": "text/html; charset=utf-8" },
      });
    }

    let filePath = pathname;

    // Default to README.md if root is requested
    if (filePath === "/" || filePath === "") {
      filePath = "README.md";
    } else {
      // Remove leading slash and ensure .md extension
      filePath = filePath.slice(1);
      if (!filePath.endsWith(".md")) {
        filePath += ".md";
      }
    }

    const html = await renderMarkdown(filePath);

    return new Response(html, {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
      },
    });
  },
});

console.log(`🚀 Markdown Preview Server running at http://localhost:${PORT}`);
console.log(`📄 Serving markdown files from current directory`);
console.log(`📝 Editor available at http://localhost:${PORT}/editor`);
