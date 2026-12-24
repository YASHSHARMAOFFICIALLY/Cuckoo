import Link from "next/link";
import PageShell from "@/components/PageShell";
import { ORG_ID } from "@/components/JsonLd";
import { Block, Bullets, Facts, linkClass } from "@/components/ui/Block";
import Screenshot from "@/components/ui/Screenshot";
import { pageMetadata, SITE_URL } from "@/content/site";

const path = "/work/elevate-with-ana";
const description =
  "cuckoo designed and built Elevate With Ana, a membership and course platform for a Kriya Yoga teacher, with courses, live sessions and a 7-day initiation flow.";

export const metadata = pageMetadata(
  path,
  "Elevate With Ana: membership and course platform | cuckoo work",
  description,
  { url: "/work/ewa.jpg", width: 1600, height: 756, alt: "Elevate With Ana homepage" },
);

const schema = {
  "@type": "CreativeWork",
  name: "Elevate With Ana",
  description,
  url: `${SITE_URL}${path}`,
  image: `${SITE_URL}/work/ewa.jpg`,
  creator: { "@id": ORG_ID },
  sameAs: "https://elevatewithana.com",
};

export default function ElevateWithAnaPage() {
  return (
    <PageShell
      crumbs={[
        { name: "Work", path: "/work" },
        { name: "Elevate With Ana", path },
      ]}
      title="Elevate With Ana: a membership and course platform"
      answer={`${description} The client owns the code, design files and accounts.`}
      schema={[schema]}
    >
      <Screenshot
        src="/work/ewa.jpg"
        alt="Elevate With Ana homepage with a Become a member button and a banner for the 7-Day Practitioner Challenge"
      />
      <Block title="The project">
        <Facts
          rows={[
            ["Type", "Client project"],
            ["Client", "A Kriya Yoga teacher who runs a paid membership online"],
            ["Built with", "Next.js"],
          ]}
        />
      </Block>
      <Block title="What we built">
        <Bullets
          items={[
            "Membership, with sign-in for members",
            "Courses",
            "Live sessions",
            "A 7-day initiation flow, offered on the homepage as the 7-Day Practitioner Challenge",
          ]}
        />
      </Block>
      <Block title="See it live">
        <p>
          The site is public at{" "}
          <a href="https://elevatewithana.com" target="_blank" rel="noopener noreferrer" className={linkClass}>
            elevatewithana.com
          </a>
          .
        </p>
        <p>
          Planning something similar? Read how{" "}
          <Link href="/services/mvp-development" className={linkClass}>
            MVP development
          </Link>{" "}
          works at cuckoo.
        </p>
      </Block>
    </PageShell>
  );
}
