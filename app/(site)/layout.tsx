import { SiteNav } from "@/components/site/SiteNav";
import { SiteFooter } from "@/components/site/SiteFooter";

/** The marketing site's inner pages, in the same frame as the home page. */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="bg-surface flex grow flex-col">
      <SiteNav />
      {children}
      <SiteFooter />
    </div>
  );
}
