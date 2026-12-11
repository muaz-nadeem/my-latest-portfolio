import PageMeta from "@/seo/PageMeta";
import { PROFILE } from "@/data/profile";
import Section1 from "@/shared/sections/index-5/Section1";
import Section2 from "@/shared/sections/index-5/Section2";
import Section4 from "@/shared/sections/index-5/Section4";
import Section5 from "@/shared/sections/index-5/Section5";
import Section6 from "@/shared/sections/index-5/Section6";
import Section9 from "@/shared/sections/index-5/Section9";

export default function Home5Page() {
  return (
    <>
      <PageMeta title={`${PROFILE.name} | ${PROFILE.role}`} />
      <Section1 />
      <Section2 />
      <Section4 />
      <Section5 />
      <Section6 />
      <Section9 />
    </>
  );
}
