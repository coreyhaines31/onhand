export type Clip = {
  id: number;
  kind: "text" | "link" | "image";
  text: string;
  /** All the text read from an image clip. Searchable, like in the app. */
  ocr?: string;
  source: string;
  minutesAgo: number;
  pinned: boolean;
  board?: string;
};

/** A copy On Hand recognized and didn't keep. Shown only to explain what the app skips. */
export type SkippedCopy = {
  id: string;
  kind: "password" | "key";
  masked: string;
  detail: string;
  minutesAgo: number;
};

// Sample history for /demo. Everything here is made up.
export const demoClips: Clip[] = [
  {
    id: 1,
    kind: "text",
    text: "Thanks for reaching out! I’ll get back to you by end of day.",
    source: "Mail",
    minutesAgo: 120,
    pinned: true,
    board: "Replies",
  },
  {
    id: 2,
    kind: "text",
    text: "git switch -c fix/login-redirect",
    source: "Terminal",
    minutesAgo: 95,
    pinned: true,
    board: "Snippets",
  },
  {
    id: 3,
    kind: "text",
    text: "123 Example Street, Suite 200, Springfield",
    source: "Contacts",
    minutesAgo: 300,
    pinned: true,
    board: "Addresses",
  },
  {
    id: 4,
    kind: "image",
    text: "Northwind Studio · Invoice INV-2048",
    ocr: "Northwind Studio · Invoice INV-2048\nBill to: Example Co.\nDesign retainer, November: $2,400.00\nDue December 18",
    source: "Screenshot",
    minutesAgo: 2,
    pinned: false,
  },
  {
    id: 5,
    kind: "link",
    text: "https://example.com/orders/4021/tracking",
    source: "Safari",
    minutesAgo: 6,
    pinned: false,
  },
  {
    id: 6,
    kind: "text",
    text: "Moved our call to Thursday at 10:30. Same video link as last week.",
    source: "Messages",
    minutesAgo: 11,
    pinned: false,
  },
  {
    id: 7,
    kind: "image",
    text: "TypeError: Cannot read properties of undefined",
    ocr: "TypeError: Cannot read properties of undefined (reading 'map')\n  at OrderList (OrderList.tsx:42)\n  at renderWithHooks",
    source: "Screenshot",
    minutesAgo: 18,
    pinned: false,
  },
  {
    id: 8,
    kind: "link",
    text: "https://docs.example.com/api/webhooks#retries",
    source: "Safari",
    minutesAgo: 27,
    pinned: false,
  },
  {
    id: 9,
    kind: "text",
    text: "Tracking number EX-4471-0932-US",
    source: "Mail",
    minutesAgo: 44,
    pinned: false,
  },
  {
    id: 10,
    kind: "image",
    text: "Q1 Planning",
    ocr: "Q1 Planning\n1. Ship version 2.0 by March\n2. Cut first reply time in half\n3. Publish 12 customer stories",
    source: "Keynote",
    minutesAgo: 75,
    pinned: false,
  },
  {
    id: 11,
    kind: "link",
    text: "https://example.com/pricing?ref=newsletter",
    source: "Safari",
    minutesAgo: 140,
    pinned: false,
  },
];

export const demoBoards = ["Replies", "Snippets", "Addresses"];

export const demoSkipped: SkippedCopy[] = [
  {
    id: "password",
    kind: "password",
    masked: "••••••••••••",
    detail: "Password manager · Marked as a password, not saved",
    minutesAgo: 9,
  },
  {
    id: "key",
    kind: "key",
    masked: "sk_live_••••••••••••••••",
    detail: "Terminal · Stripe secret key, not saved · Cleared after 90s",
    minutesAgo: 15,
  },
];
