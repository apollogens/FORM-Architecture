import process from 'node:process';

export function tabKey(browserName) {
  // WebKit on macOS uses Option-Tab to include links and buttons in focus traversal.
  return browserName === 'webkit' && process.platform === 'darwin' ? 'Alt+Tab' : 'Tab';
}
