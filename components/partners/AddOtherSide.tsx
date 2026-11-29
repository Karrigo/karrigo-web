import Link from "next/link";

import { separateAccountCopy, type PartnerSide } from "@/lib/partners/separate-account";

/** Kitchens and stores are separate accounts, so there is nothing to "add" to
 * a business: this points the owner to the other side's own sign-in. */
export function AddOtherSide({ side }: { side: PartnerSide }) {
  const copy = separateAccountCopy(side);
  return (
    <div className="bg-bg rounded-panel-sm p-xl md:p-xxl gap-md flex flex-col">
      <h2 className="text-h1 font-extrabold">{copy.title}</h2>
      <p className="text-site-body text-text-secondary">{copy.body}</p>
      <Link href={copy.href} className="text-accent-text font-bold underline underline-offset-4">
        {copy.linkLabel}
      </Link>
    </div>
  );
}
