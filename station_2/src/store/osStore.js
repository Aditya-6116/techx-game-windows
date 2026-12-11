import { create } from 'zustand';

let zCounter = 100;

const useOsStore = create((set, get) => ({
  // ── Window Management ──────────────────────────────────────────────────
  windows: {},        // { [id]: windowObj }
  windowOrder: [],    // array of ids, last = top
  activeWindow: null,

  openWindow: (config) => {
    const id = config.id || `${config.app}-${Date.now()}`;
    set((state) => {
      if (state.windows[id]) {
        // Already open — bring to front and restore
        const wins = { ...state.windows };
        if (wins[id].minimized) wins[id] = { ...wins[id], minimized: false };
        const order = state.windowOrder.filter(w => w !== id);
        order.push(id);
        return { windows: wins, windowOrder: order, activeWindow: id };
      }
      const maxW = Math.max(240, window.innerWidth - 16);
      const maxH = Math.max(160, window.innerHeight - 42);
      const width = Math.min(config.width || 520, maxW);
      const height = Math.min(config.height || 360, maxH);
      const rawX = config.x ?? 80 + (Object.keys(state.windows).length % 8) * 24;
      const rawY = config.y ?? 40 + (Object.keys(state.windows).length % 8) * 24;
      const x = Math.max(0, Math.min(rawX, Math.max(0, window.innerWidth - width - 8)));
      const y = Math.max(0, Math.min(rawY, Math.max(0, window.innerHeight - height - 34)));
      const win = {
        id,
        app: config.app,
        title: config.title || config.app,
        icon: config.icon || '🖥️',
        x,
        y,
        width,
        height,
        minimized: false,
        maximized: false,
        props: config.props || {},
      };
      const order = [...state.windowOrder, id];
      return {
        windows: { ...state.windows, [id]: win },
        windowOrder: order,
        activeWindow: id,
      };
    });
    return id;
  },

  closeWindow: (id) => set((state) => {
    const wins = { ...state.windows };
    delete wins[id];
    const order = state.windowOrder.filter(w => w !== id);
    const active = order.length ? order[order.length - 1] : null;
    return { windows: wins, windowOrder: order, activeWindow: active };
  }),

  minimizeWindow: (id) => set((state) => {
    const wins = { ...state.windows };
    wins[id] = { ...wins[id], minimized: true };
    const order = state.windowOrder.filter(w => w !== id);
    const active = order.length ? order[order.length - 1] : null;
    return { windows: wins, windowOrder: order, activeWindow: active };
  }),

  maximizeWindow: (id) => set((state) => {
    const wins = { ...state.windows };
    const win = wins[id];
    if (win.maximized) {
      wins[id] = { ...win, maximized: false };
    } else {
      wins[id] = { ...win, maximized: true, minimized: false };
    }
    return { windows: { ...wins } };
  }),

  focusWindow: (id) => set((state) => {
    const wins = { ...state.windows };
    if (wins[id]?.minimized) wins[id] = { ...wins[id], minimized: false };
    const order = state.windowOrder.filter(w => w !== id);
    order.push(id);
    return { windows: wins, windowOrder: order, activeWindow: id };
  }),

  moveWindow: (id, x, y) => set((state) => ({
    windows: { ...state.windows, [id]: { ...state.windows[id], x, y } },
  })),

  resizeWindow: (id, width, height) => set((state) => ({
    windows: { ...state.windows, [id]: { ...state.windows[id], width, height } },
  })),

  updateWindowProps: (id, propsUpdate) => set((state) => ({
    windows: {
      ...state.windows,
      [id]: {
        ...state.windows[id],
        props: { ...state.windows[id]?.props, ...propsUpdate },
      },
    },
  })),

  // ── Start Menu ────────────────────────────────────────────────────────
  startMenuOpen: false,
  toggleStartMenu: () => set((s) => ({ startMenuOpen: !s.startMenuOpen })),
  closeStartMenu: () => set({ startMenuOpen: false }),

  // ── Context Menu ──────────────────────────────────────────────────────
  contextMenu: null, // { x, y, items: [{ label, action }] }
  openContextMenu: (menu) => set({ contextMenu: menu }),
  closeContextMenu: () => set({ contextMenu: null }),

  // ── Desktop Selection ─────────────────────────────────────────────────
  selectedDesktopItem: null,
  selectDesktopItem: (id) => set({ selectedDesktopItem: id }),
  clearDesktopSelection: () => set({ selectedDesktopItem: null }),

  // ── Visited Locations ─────────────────────────────────────────────────
  visitedLocations: [],
  markVisited: (location) => set((state) => ({
    visitedLocations: state.visitedLocations.includes(location)
      ? state.visitedLocations
      : [...state.visitedLocations, location],
  })),

  // ── Toast Notification ─────────────────────────────────────────────────
  toast: null,
  showToast: (message) => {
    set({ toast: { message, key: Date.now() } });
  },

  // ── Helpers ───────────────────────────────────────────────────────────
  getZIndex: (id) => {
    const state = get();
    const idx = state.windowOrder.indexOf(id);
    return 200 + idx * 2;
  },
}));

export default useOsStore;
