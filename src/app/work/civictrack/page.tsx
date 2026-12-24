import Link from "next/link";
import PageShell from "@/components/PageShell";
import { ORG_ID } from "@/components/JsonLd";
import { Block, Bullets, Facts, linkClass } from "@/components/ui/Block";
import Screenshot from "@/components/ui/Screenshot";
import { pageMetadata, SITE_URL } from "@/content/site";

const path = "/work/civictrack";
const description =
  "CivicTrack is a hackathon project, not a client build. Team CUCKOO made it in a weekend for TEZHACK 2026: citizens report public issues and departments resolve them in public.";

export const metadata = pageMetadata(
  path,
  "CivicTrack: public issue tracker (TEZHACK 2026 hackathon) | cuckoo",
  description,
  { url: "/work/civictrack.jpg", width: 1600, height: 756, alt: "CivicTrack homepage" },
);

const schema = {
  "@type": "CreativeWork",
  name: "CivicTrack",
  description,
  url: `${SITE_URL}${path}`,
  image: `${SITE_URL}/work/civictrack.jpg`,
  creator: { "@id": ORG_ID },
  sameAs: "https://tu-hackathon.vercel.app",
};

export default function CivicTrackPage() {
  return (
    <PageShell
      crumbs={[
        { name: "Work", path: "/work" },
        { name: "CivicTrack", path },
      ]}
      title="CivicTrack: a public issue tracker (hackathon build)"
      answer={description}
      schema={[schema]}
    >
      <Screenshot
        src="/work/civictrack.jpg"
        alt="CivicTrack homepage with buttons to report an issue or track a report"
      />
      <Block title="The project">
        <Facts
          rows={[
            ["Type", "Hackathon build, TEZHACK 2026"],
            ["Team", "Team CUCKOO"],
            ["Time", "One weekend"],
            ["Stack", "Next.js, TypeScript, Drizzle ORM, Neon Postgres, Better Auth, Tailwind CSS"],
          ]}
        />
      </Block>
      <Block title="The problem">
        <p>
          A complaint sent to a public office often disappears into an inbox. CivicTrack turns it into a public record
          with a number, a department, a status and a history.
        </p>
      </Block>
      <Block title="What it does">
        <Bullets
          items={[
            "Gives every report a reference number that anyone can track without an account",
            "Checks for duplicates before a report is submitted, using category, distance and a similar title",
            "Suggests category, priority and department with AI, and leaves the decision to an officer",
            "Timestamps every status change in a public history",
            "Exports the whole register to one checksummed file and restores from it",
          ]}
        />
      </Block>
      <Block title="See it live">
        <p>
          Open it at{" "}
          <a href="https://tu-hackathon.vercel.app" target="_blank" rel="noopener noreferrer" className={linkClass}>
            tu-hackathon.vercel.app
          </a>
          , or see{" "}
          <Link href="/work/elevate-with-ana" className={linkClass}>
            our client work
          </Link>
          .
        </p>
      </Block>
    </PageShell>
  );
}
