const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.resolve(__dirname, '..', 'public', 'index.html'), 'utf8');

// New unified frontend structure
assert.match(html, /x-data="cauldronApp/, 'AlpineJS app should be wired');
assert.match(html, /aria-label="Version 0\.50"/, 'Release version ribbon should be current');
assert.match(html, /v0\.50/, 'Release version text should be current');
assert.match(html, /Interrogate brief/, 'Interrogate button should exist');
assert.match(html, /Blueprint next/, 'Blueprint button should exist');
assert.match(html, /Build this/, 'Build stage button should exist');
assert.match(html, /Build Agents/, 'Build agent settings tab should exist');
assert.match(html, /Refresh build agents/, 'Build agent refresh button should exist');
assert.match(html, /Multi-agent orchestration/, 'Multi-agent build-agent controls should exist');
assert.match(html, /agentResults/, 'Multi-agent result list should be rendered');
assert.match(html, /Create handoff package/, 'Handoff package button should exist');
assert.match(html, /Critique this prototype/, 'Prototype critique textarea should exist');
assert.match(html, /Quality/, 'Prototype quality score badge should exist');
assert.match(
  html,
  /Prototype PM notes before your critique/,
  'Prototype quality suggestions should appear before user critique'
);
assert.match(html, /Prototype iterations/, 'Prototype iteration timeline should exist');
assert.match(html, /Apply critique/, 'Prototype critique submit button should exist');
assert.match(html, /Keyboard shortcuts/, 'Keyboard shortcuts should be discoverable');
assert.match(html, /Test connection/, 'API key connection test should exist');
assert.match(html, /pipeline-progress-track/, 'Pipeline progress bar should exist');
assert.match(html, /pipelineEmptyMessage/, 'Pipeline empty log message should be bound');
assert.match(html, /stageProgressLabel\(stage\)/, 'Stage tabs should expose progress labels');
assert.match(html, /dismissToast\(toast\.id\)/, 'Toasts should be dismissible');
assert.match(
  html,
  /toast\.type === 'error' \? 'alert' : 'status'/,
  'Toast roles should be accessible'
);
assert.match(
  html,
  /:aria-pressed="tasteInjectionEnabled"/,
  'Taste injection toggle buttons should use aria-pressed toggle state'
);
assert.match(
  html,
  /:aria-pressed="settingsTab === 'general'"/,
  'Settings tab buttons should use aria-pressed toggle state'
);
assert.match(
  html,
  /:aria-pressed="pipelineView === 'preview'"/,
  'Pipeline view tab buttons should use aria-pressed toggle state'
);
assert.match(
  html,
  /@keydown\.tab="trapSettingsFocus\(\$event\)"/,
  'Settings modal should bind Tab keydown event to trap focus'
);
assert.match(
  html,
  /aria-controls="settingsApiKey"/,
  'API key toggle button should associate with input via aria-controls'
);
assert.match(
  html,
  /aria-describedby="settingsApiKeyHint"/,
  'API key input should reference hint text via aria-describedby'
);
assert.match(
  html,
  /aria-describedby="brainDumpHint"/,
  'Brain dump input should reference hint text via aria-describedby'
);
assert.match(
  html,
  /aria-describedby="referoSearchHint"/,
  'Refero search input should reference hint text via aria-describedby'
);
assert.match(
  html,
  /:aria-label="apiKeyVisible \? 'Hide API key' : 'Show API key'"/,
  'API key toggle button should have accessible aria-label'
);
assert.match(
  html,
  /:aria-selected="systemPanelTab === 'local'"/,
  'Design reference panel tabs should use aria-selected tab state'
);
assert.match(
  html,
  /pipelineView === 'preview' && previewMode === 'blueprint' && blueprint/,
  'Blueprint preview should be gated to preview mode'
);
assert.match(html, /copyBlueprint/, 'Copy blueprint button should exist');
assert.match(html, /Version history/, 'Blueprint version history controls should exist');
assert.match(html, /blueprint-diff/, 'Blueprint diff preview mode should be wired');
assert.match(html, /stageModels/, 'Stage model routing should be configured');
assert.match(html, /Brain dump →/, 'Pipeline subtitle should reference brain dump');
assert.match(html, /selectedBuildAgentId/, 'Build agent selection state should be wired');
assert.match(html, /selectedBuildAgentIds/, 'Multi-agent build selection state should be wired');
assert.match(html, /Run verification/, 'Verification action should be visible');
assert.match(html, /Include design package/, 'Design package export toggle should be visible');
assert.match(
  html,
  /:title="action\.prompt"/,
  'Critique quick action buttons should have title tooltip attribute'
);
assert.match(
  html,
  /:aria-label="`\${action\.label}: \${action\.prompt}`"/,
  'Critique quick action buttons should have descriptive aria-label'
);
assert.match(html, /role="combobox"/, 'Refero search input should have combobox role');
assert.match(
  html,
  /handleReferoKeydown/,
  'Refero search input should handle keyboard navigation events'
);
assert.match(
  html,
  /:aria-activedescendant="referoFocusedIndex >= 0/,
  'Refero search input should set aria-activedescendant dynamically'
);
assert.match(
  html,
  /:aria-selected="referoFocusedIndex === index"/,
  'Refero dropdown option should set aria-selected dynamically'
);
assert.match(html, /Design reference sources/, 'Design reference panel should expose source tabs');
assert.match(html, /Community\s*</, 'Community design reference tab should exist');
assert.match(html, /Submit your own via PR/, 'Community contribution link should be visible');
assert.match(
  html,
  /importCommunityDesignSystem\(system\)/,
  'Community design-system import action should be wired'
);
assert.match(
  html,
  /:aria-label="'Import ' \+ \(system\.name \|\| 'design system'\)"/,
  'Community design-system import buttons should have descriptive aria-label'
);
assert.match(html, /useCommunityTemplate\(template\)/, 'Community scaffold action should be wired');
assert.match(
  html,
  /:aria-label="'Use ' \+ \(template\.name \|\| 'scaffold'\) \+ ' starter'"/,
  'Community scaffold starter buttons should have descriptive aria-label'
);
assert.match(
  html,
  /:aria-label="'Restore prototype version ' \+ iteration\.version"/,
  'Prototype iteration restore buttons should have descriptive aria-label'
);
assert.match(html, /:srcdoc="prototypeHtml"/, 'Prototype preview iframe should be present');
assert.equal(
  (html.match(/allow-same-origin/g) || []).length,
  0,
  'Preview iframes must not use allow-same-origin; generated HTML must not share Cauldron origin'
);

const appJs = fs.readFileSync(path.resolve(__dirname, '..', 'public', 'scripts', 'app.js'), 'utf8');
assert.match(appJs, /\/api\/build-agents/, 'Build agent detection API should be called');
assert.match(appJs, /\/api\/build-agents\/run/, 'Build agent run API should be called');
assert.match(appJs, /toggleBuildAgent/, 'Multi-agent toggle handler should be wired');
assert.match(appJs, /agentIds/, 'Build agent run should send multiple selected agent ids');
assert.match(
  appJs,
  /trapSettingsFocus/,
  'Settings modal focus trap method should be defined in app.js'
);
assert.match(appJs, /submitCritique/, 'Critique submit handler should be wired');
assert.match(
  appJs,
  /settingsTriggerElement/,
  'Settings modal focus restoration element state should exist'
);
assert.match(appJs, /prototypeQuality/, 'Prototype quality score state should be wired');
assert.match(appJs, /qualitySuggestions/, 'Prototype quality suggestions should be wired');
assert.match(appJs, /prototypeIterations/, 'Prototype iteration state should be wired');
assert.match(appJs, /testApiKey/, 'API key test handler should be wired');
assert.match(appJs, /handleShortcut/, 'Keyboard shortcut handler should be wired');
assert.match(appJs, /pipelineProgress/, 'Pipeline progress state should be wired');
assert.match(appJs, /loadRecentDraft/, 'Latest draft empty-state action should fetch full draft');
assert.match(appJs, /previousStep >= 0/, 'Pipeline entries should replace same-step rows');
assert.match(appJs, /\/api\/blueprint-diff/, 'Blueprint diff API should be called');
assert.match(appJs, /copyBlueprint/, 'copyBlueprint handler should be defined in app.js');
assert.match(appJs, /window\.confirm/, 'newWorkspace should confirm before clearing unsaved work');
assert.match(
  html,
  /title="Start a new workspace"/,
  'New workspace menu button should have descriptive title tooltip'
);
assert.match(appJs, /blueprintVersions/, 'Blueprint versions should be wired');
assert.match(
  appJs,
  /this\.toasts = \[\.\.\.this\.toasts/,
  'Toast stack should be capped through reassignment'
);
assert.match(appJs, /data\.providers \|\| data/, 'Cloud model response should normalize providers');
assert.match(appJs, /\/api\/community/, 'Community catalog API should be called');
assert.match(appJs, /selectedCommunityTemplate/, 'Community scaffold guidance should be stored');
assert.match(
  appJs,
  /Community scaffold guidance/,
  'Community scaffold guidance should feed blueprint prompts'
);

assert.doesNotMatch(
  appJs,
  /apiKey:\s*this\.form\.apiKey/,
  'modelPayload must not send the global key blindly — resolve per stage provider'
);
assert.match(appJs, /resolveKeyForProvider/, 'per-provider key resolver must exist');
assert.equal(
  (appJs.match(/finishPipelineProgress\(event\.label/g) || []).length,
  2,
  'both stream loops must stop progress on a server error event'
);
assert.match(html, /Follow global/, 'per-stage provider select must offer Follow global');

const tokensCss = fs.readFileSync(
  path.resolve(__dirname, '..', 'public', 'styles', 'tokens.css'),
  'utf8'
);
const appCss = fs.readFileSync(
  path.resolve(__dirname, '..', 'public', 'styles', 'app.css'),
  'utf8'
);

assert.match(
  tokensCss,
  /--text-faint:\s*#8d9996;/,
  '--text-faint should meet WCAG AA 4.5:1 contrast on dark card surfaces'
);
assert.match(tokensCss, /--text-subtle:/, 'Semantic --text-subtle token should be defined');
assert.match(
  appCss,
  /@media\s*\(prefers-contrast:\s*more\)/,
  'app.css should reinforce contrast when prefers-contrast: more is active'
);
assert.match(
  appCss,
  /@media\s*\(forced-colors:\s*active\)/,
  'app.css should provide system color fallbacks for forced-colors mode'
);
assert.doesNotMatch(
  html,
  /#72727d/i,
  'public/index.html should use --text-faint token instead of low-contrast #72727d'
);
assert.doesNotMatch(
  appCss,
  /#72727d/i,
  'public/styles/app.css should use --text-faint token instead of low-contrast #72727d'
);

assert.match(html, /id="system-tab-local"/, 'Local reference tab should have stable ID');
assert.match(html, /id="system-tab-community"/, 'Community reference tab should have stable ID');
assert.match(
  html,
  /aria-controls="system-panel-local"/,
  'Local reference tab should associate with local tabpanel'
);
assert.match(
  html,
  /aria-controls="system-panel-community"/,
  'Community reference tab should associate with community tabpanel'
);
assert.match(
  html,
  /:tabindex="systemPanelTab === 'local' \? 0 : -1"/,
  'Design reference tabs should use roving tabindex'
);
assert.match(
  html,
  /id="system-panel-local"[\s\S]*?role="tabpanel"[\s\S]*?aria-labelledby="system-tab-local"/,
  'Local reference panel should expose tabpanel role and aria-labelledby'
);
assert.match(
  html,
  /id="system-panel-community"[\s\S]*?role="tabpanel"[\s\S]*?aria-labelledby="system-tab-community"/,
  'Community reference panel should expose tabpanel role and aria-labelledby'
);
assert.match(
  html,
  /aria-label="Close notification"[\s\S]*?>\s*Close\s*<\/button>/,
  'Toast dismiss button should preserve visible Close text in its accessible name'
);
assert.match(
  appJs,
  /handleSystemTabKeydown\(event\)/,
  'Design reference tab keyboard navigation handler should exist in app.js'
);
assert.match(
  appCss,
  /@media\s*\(pointer:\s*coarse\)[\s\S]*?min-height:\s*var\(--control-min\)/,
  'Coarse pointer media query should enforce 44px minimum control hitboxes'
);
assert.ok(
  appCss.indexOf('.agent-check input[type=') < appCss.indexOf('@media (pointer: coarse)'),
  'Coarse pointer rules must appear after base .agent-check rules in app.css'
);
assert.ok(
  appCss.indexOf('.pipeline-tab {') !== -1 &&
    appCss.indexOf('.pipeline-tab {') < appCss.indexOf('@media (pointer: coarse)') &&
    !html.includes('.pipeline-tab {'),
  'Pipeline tab base rules should live in app.css ahead of coarse-pointer and forced-colors overrides'
);
assert.match(
  appCss,
  /@media\s*\(forced-colors:\s*active\)[\s\S]*?\.pipeline-tab\[aria-pressed='true'\]/,
  'Forced-colors mode should highlight active tab and pipeline controls'
);

console.log('Frontend static smoke tests passed');
