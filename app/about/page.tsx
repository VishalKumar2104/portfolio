import Link from "next/link";
import { redirect } from "next/navigation";

import { withBasePath } from "@/lib/utils";

/** Redirect /about requests to the About section on the home page. */
export default function AboutPage() {
  if (process.env.GITHUB_PAGES === "true") {
    const target = withBasePath("/#about-me");
    return (
      <main className="flex min-h-screen items-center justify-center px-6 text-center text-gray-200">
        <meta httpEquiv="refresh" content={`0;url=${target}`} />
        <p className="text-sm text-gray-300">
          Redirecting to{" "}
          <Link href="/#about-me" className="text-purple-400 underline">
            About section
          </Link>
          ...
        </p>
      </main>
    );
  }

  redirect("/#about-me");
}
