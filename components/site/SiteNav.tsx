import { ButtonLink } from "@/components/ui/Button";
import { Screen } from "@/components/ui/Screen";
import { Logo } from "./Logo";
import { NavLinks } from "./NavLinks";
import { SiteThemeToggle } from "./SiteThemeToggle";

/** One floating dark pill: logo, links and the way in. */
export function SiteNav() {
  return (
    <header className="max-w-page px-screen-x pt-md mx-auto w-full">
      <Screen
        mode="dark"
        className="rounded-pill gap-md py-sm pr-sm pl-lg relative flex items-center shadow-[0_12px_30px_-14px_rgba(14,15,13,0.55)]"
      >
        <Logo mode="dark" className="shrink-0" />
        <NavLinks />
        <div className="gap-xs nav:ml-0 ml-auto flex items-center">
          <SiteThemeToggle />
          {/* The wrapper hides it: the button's own display would win over `hidden`. */}
          <div className="nav:block hidden">
            <ButtonLink href="/kitchens" variant="accent" size="site" className="whitespace-nowrap">
              Order now
            </ButtonLink>
          </div>
        </div>
      </Screen>
    </header>
  );
}
