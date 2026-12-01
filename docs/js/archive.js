// Archivio delle canzoni salvate, nella memoria del browser del dispositivo.

export const ARCHIVE_KEY = "suno-studio-archive";

const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

export function createArchive(storage = globalThis.localStorage) {
  function read() {
    try {
      const items = JSON.parse(storage.getItem(ARCHIVE_KEY) || "[]");
      return Array.isArray(items) ? items.filter((i) => i && typeof i === "object" && i.id) : [];
    } catch {
      return [];
    }
  }

  function write(items) {
    try {
      storage.setItem(ARCHIVE_KEY, JSON.stringify(items));
    } catch {
      throw new Error("Impossibile salvare nell'archivio: la memoria del browser non è disponibile o è piena.");
    }
  }

  return {
    list() {
      return read().sort((a, b) => String(b.savedAt).localeCompare(String(a.savedAt)));
    },

    save(item) {
      const saved = { ...item, id: newId(), savedAt: new Date().toISOString() };
      write([...read(), saved]);
      return saved;
    },

    remove(id) {
      write(read().filter((i) => i.id !== id));
    },

    exportJson() {
      return JSON.stringify({ app: "suno-studio", version: 1, items: read() }, null, 2);
    },

    /** Unisce le canzoni del file all'archivio (per id). Restituisce quante ne ha aggiunte. */
    importJson(text) {
      let incoming;
      try {
        const data = JSON.parse(text);
        incoming = Array.isArray(data) ? data : data.items;
      } catch {
        incoming = null;
      }
      if (!Array.isArray(incoming)) throw new Error("File non valido: non è un archivio di Suno Studio.");
      const valid = incoming.filter((i) => i && typeof i === "object" && i.id);
      const current = read();
      const known = new Set(current.map((i) => i.id));
      const added = valid.filter((i) => !known.has(i.id));
      write([...current, ...added]);
      return added.length;
    },
  };
}
