import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";
import { isSanityConfigured } from "@/sanity/env";

export const dynamic = "force-dynamic";

export default function StudioPage() {
  if (!isSanityConfigured) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 text-center">
        <div className="max-w-md space-y-3 border rounded-xl p-6 bg-background">
          <h1 className="text-2xl font-bold">Sanity Studio Not Configured</h1>
          <p className="text-sm text-muted-foreground">
            Add <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> and{" "}
            <code>NEXT_PUBLIC_SANITY_DATASET</code> to your{" "}
            <code>.env.local</code> file, then restart the dev server.
          </p>
        </div>
      </div>
    );
  }

  return <NextStudio config={config} />;
}
