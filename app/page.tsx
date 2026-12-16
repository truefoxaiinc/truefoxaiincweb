import HomePage from "@/components/HomePage";
import { HomeEntityGraph } from "@/components/seo/JsonLd";
import { createPageMetadata, homeTitle, homeDescription } from "@/lib/seo";

export const metadata = createPageMetadata({
  path: "/", title: homeTitle, description: homeDescription, imageAlt: "Truefox AI — applied AI engineering"
});

export default function Page() {
  return <><HomeEntityGraph /><HomePage /></>;
}
