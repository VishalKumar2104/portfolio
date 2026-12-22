import { redirect } from "next/navigation";

/** Redirect /about requests to the About section on the home page. */
export default function AboutPage() {
  redirect("/#about-me");
}
