/**
 * Stamp — insert timestamp / date heading at the caret via command palette.
 */
function pad(n) {
  return String(n).padStart(2, '0');
}

export function formatStamp(date = new Date()) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export function formatHeading(date = new Date()) {
  return `## ${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

let ctxRef = null;

function insert(text) {
  if (!ctxRef) return;
  try {
    ctxRef.core.insertText(text);
  } catch (err) {
    ctxRef.ui.toast(String(err && err.message ? err.message : err));
  }
}

const plugin = {
  id: 'stamp',
  name: 'Stamp',
  version: '1.0.0',
  register(registry) {
    registry.registerCommand('plugin:stamp.now', () => insert(formatStamp()));
    registry.registerCommand('plugin:stamp.heading', () => insert(formatHeading()));
  },
  async activate(ctx) {
    ctxRef = ctx;
    ctx.logger.info('Stamp activated — Ctrl+Shift+P → search timestamp commands');
    ctx.ui.toast(ctx.i18n.t('toast.ready'));
  },
  async deactivate() {
    ctxRef = null;
  },
};

export default plugin;
