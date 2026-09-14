import SectionHero from "./SectionHero";

const heroImages = ["/heroPhotobooth/desktop/MaturalnaVe%C4%8Der_%20GGG%20-%20472.jpg"];
const heroImagesMobile = ["/heroPhotobooth/mobile/LumaProductions_Photobooth%20-%2056.jpg"];

export default function KrstenjaHero() {
  return (
    <SectionHero
      eyebrow="Photobooth · Zagreb · Eventi"
      titleTop="Najam"
      titleBottom="Photobooth-a"
      description=""
      images={heroImages}
      mobileImages={heroImagesMobile}
      imageAlt="Najam photobootha Zagreb"
    />
  );
}
