// k is the bold key phrase, a is the rest of the answer.
export type FaqItem = { q: string; k: string; a: string };

export const usClientsFaq: FaqItem = {
  q: "Do you work with founders in the US?",
  k: "Yes, cuckoo works remotely with founders in the US.",
  a: " Preview links are shared every few days, and everything is built in your own GitHub and hosting accounts, so you are never locked in.",
};

// Single source for the homepage FAQ section and its FAQPage JSON-LD.
export const faqs: FaqItem[] = [
  {
    q: "How long does a project take?",
    k: "Most landing pages take 2–3 weeks and most MVPs take 3–4.",
    a: " You get a firm timeline after the discovery call, before any work starts.",
  },
  {
    q: "What are the steps of a project?",
    k: "Four steps:",
    a: " a 15-minute discovery call, design in Figma, build with preview links every few days, then launch on your accounts.",
  },
  {
    q: "What do I get at the end?",
    k: "Full source code in your own GitHub repo, every Figma file and all assets.",
    a: " We also set up hosting, domain and analytics under your name.",
  },
  {
    q: "Who owns the code?",
    k: "You do.",
    a: " 100% of the code, design files and assets are yours. We build in your accounts, so there is nothing to hand over at the end.",
  },
  {
    q: "How do revisions work?",
    k: "Revisions are unlimited within the agreed scope.",
    a: " If you want to add something new mid-project, we scope it together and tell you upfront what it changes.",
  },
  {
    q: "How does payment work?",
    k: "50% upfront to book your slot and 50% at launch.",
    a: " Retainers are billed monthly and you can pause or cancel anytime.",
  },
  {
    q: "What if I'm not happy?",
    k: "Tell us early and we fix it.",
    a: " Design is signed off before any code is written, so there are no surprises at the end. If we still can't get it right, we'll work out a fair refund.",
  },
  usClientsFaq,
  {
    q: "Is cuckoo the same as Cuckoo Design or Cuckoo Singapore?",
    k: "No.",
    a: " cuckoo (cuckoo.agency) is a small web studio run by Yash Sharma that builds Next.js landing pages and MVPs for startup founders. It is not affiliated with other companies named Cuckoo.",
  },
];
