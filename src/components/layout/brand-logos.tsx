import { AppImage } from "@/components/shared/app-image";
import type { Division } from "@/types";

/**
 * Header brand: the two approved division logos, unmodified, side by side.
 * Below `xl` only the trademarked APS Self Adhesive Tape mark is shown.
 */
export function BrandLogos({ divisions }: { divisions: Division[] }) {
  const [enterprises, industries] = divisions;
  return (
    <>
      {enterprises && (
        <AppImage
          image={enterprises.logo}
          sizes="140px"
          priority
          showStatusCaption={false}
          className="h-11 w-[116px] lg:h-12 lg:w-[126px]"
        />
      )}
      {industries && (
        <>
          <span className="hidden h-9 w-px bg-line xl:block" aria-hidden="true" />
          <AppImage
            image={industries.logo}
            sizes="110px"
            priority
            showStatusCaption={false}
            className="hidden h-12 w-[104px] xl:block"
          />
        </>
      )}
    </>
  );
}
