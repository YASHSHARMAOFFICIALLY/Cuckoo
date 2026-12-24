import ProjectGrid from "@/components/ui/ProjectGrid";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Work() {
  return (
    <section id="work" className="wrap py-20 sm:py-24">
      <SectionHeading
        eyebrow="Selected work"
        title="Recent things we've shipped."
        hl="shipped"
        sub="One client platform and one hackathon build, both live."
      />
      <div className="mt-14">
        <ProjectGrid />
      </div>
    </section>
  );
}
