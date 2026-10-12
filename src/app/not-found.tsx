import { ButtonLink } from "@/components/ui/Button";
import { PageHero, RelatedTiles } from "@/components/ui/Blocks";
import { images } from "@/content/images";
import { MotionController } from "@/components/motion/MotionController";

export default function NotFound() {
  return (
    <>
      <PageHero
        title="This wave closed out"
        intro="The page you were looking for doesn’t exist or has moved. Some older pages from our previous website now live in new places."
        image={images.surfPopup}
        position="40% 50%"
      >
        <ButtonLink href="/" variant="white">
          Back to home
        </ButtonLink>
        <ButtonLink href="/packages" variant="outline-white">
          See packages
        </ButtonLink>
      </PageHero>
      <div className="pt-[var(--section-y)]">
        <RelatedTiles keys={["surf", "yoga", "retreat"]} />
      </div>
      <MotionController />
    </>
  );
}

export const metadata = {
  title: "Page not found",
  robots: { index: false },
};
