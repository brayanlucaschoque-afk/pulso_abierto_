Object.defineProperty(globalThis, 'localStorage', {
  value: window.localStorage,
  writable: true,
  configurable: true
});