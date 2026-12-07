import { promises as fs } from "node:fs";
import path from "node:path";

export interface RsvpRecord {
  id: string;
  name: string;
  phone: string;
  side: "Pathak" | "Joshi" | "Both";
  guestsCount: number;
  attendingEvents: string[];
  travelNote: string;
  createdAt: string;
}

export interface BlessingRecord {
  id: string;
  name: string;
  relation: string;
  message: string;
  createdAt: string;
}

export interface BellChitthiRecord {
  id: string;
  author: string;
  wish: string;
  createdAt: string;
}

interface WeddingStoreData {
  rsvps: RsvpRecord[];
  blessings: BlessingRecord[];
  bellCount: number;
  bellChitthis: BellChitthiRecord[];
}

const DATA_DIR = path.join(process.cwd(), "data");
const STORE_PATH = path.join(DATA_DIR, "wedding-store.json");

const DEFAULT_CHITTHIS: BellChitthiRecord[] = [
  {
    id: "chitthi-1",
    author: "Joshi & Pathak Elders",
    wish: "May Golu Devta bless Aayush & Pooja with lifelong peace and mountain light.",
    createdAt: "2026-12-01T10:00:00.000Z",
  },
  {
    id: "chitthi-2",
    author: "Kumaon Family",
    wish: "Ringing the brass bell for joy, laughter, and five golden days in Kathgodam.",
    createdAt: "2026-12-04T15:30:00.000Z",
  },
];

const DEFAULT_STORE: WeddingStoreData = {
  rsvps: [],
  blessings: [
    {
      id: "seed-1",
      name: "Joshi & Pathak Elders",
      relation: "Kathgodam & Haldwani",
      message:
        "May Nanda Devi and Golu Devta shower endless warmth, laughter, and lifelong harmony on Aayush & Pooja.",
      createdAt: "2026-12-01T10:00:00.000Z",
    },
    {
      id: "seed-2",
      name: "Dhananjay & Family",
      relation: "Cousins",
      message:
        "Counting every sunrise until the Dhol-Damau echoes through Kathgodam! Cannot wait to celebrate all five days with you both.",
      createdAt: "2026-12-04T15:30:00.000Z",
    },
  ],
  bellCount: 108,
  bellChitthis: DEFAULT_CHITTHIS,
};

let writeQueue: Promise<unknown> = Promise.resolve();

async function ensureStoreFile(): Promise<WeddingStoreData> {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const raw = await fs.readFile(STORE_PATH, "utf-8");
    const parsed = JSON.parse(raw) as Partial<WeddingStoreData>;
    return {
      rsvps: Array.isArray(parsed.rsvps) ? parsed.rsvps : [],
      blessings:
        Array.isArray(parsed.blessings) && parsed.blessings.length > 0
          ? parsed.blessings
          : DEFAULT_STORE.blessings,
      bellCount:
        typeof parsed.bellCount === "number" && parsed.bellCount >= 0
          ? parsed.bellCount
          : DEFAULT_STORE.bellCount,
      bellChitthis:
        Array.isArray(parsed.bellChitthis) && parsed.bellChitthis.length > 0
          ? parsed.bellChitthis
          : DEFAULT_CHITTHIS,
    };
  } catch {
    try {
      await fs.mkdir(DATA_DIR, { recursive: true });
      await fs.writeFile(
        STORE_PATH,
        JSON.stringify(DEFAULT_STORE, null, 2),
        "utf-8"
      );
    } catch {
      // Ignore write failures in read-only runtime environments
    }
    return structuredClone(DEFAULT_STORE);
  }
}

export async function readWeddingStore(): Promise<WeddingStoreData> {
  return ensureStoreFile();
}

export async function appendRsvp(
  input: Omit<RsvpRecord, "id" | "createdAt">,
  blessingMessage?: string
): Promise<{ rsvp: RsvpRecord; blessing?: BlessingRecord }> {
  const run = writeQueue.then(async () => {
    const store = await ensureStoreFile();
    const nowIso = new Date().toISOString();
    const rsvp: RsvpRecord = {
      ...input,
      id: `rsvp-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt: nowIso,
    };

    store.rsvps.unshift(rsvp);

    let createdBlessing: BlessingRecord | undefined;
    if (blessingMessage && blessingMessage.trim().length > 0) {
      createdBlessing = {
        id: `blessing-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        name: input.name,
        relation: `${input.side} Family Guest`,
        message: blessingMessage.trim(),
        createdAt: nowIso,
      };
      store.blessings.unshift(createdBlessing);
    }

    await fs.writeFile(STORE_PATH, JSON.stringify(store, null, 2), "utf-8");
    return { rsvp, blessing: createdBlessing };
  });

  writeQueue = run.catch(() => undefined);
  return run;
}

export async function appendBlessing(
  input: Omit<BlessingRecord, "id" | "createdAt">
): Promise<BlessingRecord> {
  const run = writeQueue.then(async () => {
    const store = await ensureStoreFile();
    const blessing: BlessingRecord = {
      ...input,
      id: `blessing-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt: new Date().toISOString(),
    };

    store.blessings.unshift(blessing);
    await fs.writeFile(STORE_PATH, JSON.stringify(store, null, 2), "utf-8");
    return blessing;
  });

  writeQueue = run.catch(() => undefined);
  return run;
}

export async function ringTempleBell(
  author?: string,
  wish?: string
): Promise<{ bellCount: number; chitthi?: BellChitthiRecord }> {
  const run = writeQueue.then(async () => {
    const store = await ensureStoreFile();
    store.bellCount += 1;

    let createdChitthi: BellChitthiRecord | undefined;
    if (wish && wish.trim().length > 0) {
      createdChitthi = {
        id: `chitthi-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        author: author && author.trim().length > 0 ? author.trim().slice(0, 50) : "Well-Wisher",
        wish: wish.trim().slice(0, 180),
        createdAt: new Date().toISOString(),
      };
      store.bellChitthis.unshift(createdChitthi);
      store.bellChitthis = store.bellChitthis.slice(0, 24);
    }

    await fs.writeFile(STORE_PATH, JSON.stringify(store, null, 2), "utf-8");
    return { bellCount: store.bellCount, chitthi: createdChitthi };
  });

  writeQueue = run.catch(() => undefined);
  return run;
}
