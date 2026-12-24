import PageShell from "@/components/PageShell";
import ProjectGrid from "@/components/ui/ProjectGrid";
import { pageMetadata } from "@/content/site";

export const metadata = pageMetadata(
  "/work",
  "Work: websites and MVPs built by cuckoo",
  "Projects built by cuckoo: Elevate With Ana, a client membership and course platform, and CivicTrack, a TEZHACK 2026 hackathon build.",
);

export default function WorkPage() {
  return (
    <PageShell
      crumbs={[{ name: "Work", path: "/work" }]}
      title="Work"
      answer="Two live products, labelled for what they are: Elevate With Ana is a client project, and CivicTrack is a hackathon build."
    >
      <section className="wrap pb-16 sm:pb-20">
        <h2 className="sr-only">Projects</h2>
        <ProjectGrid />
      </section>
    </PageShell>
  );
}
