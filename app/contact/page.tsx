import { redirect } from "next/navigation";

/**
 * Contact now lives on the galaxy's third (top-down) view.
 * Old /contact links land there instead of a separate page.
 */
export default function ContactPage() {
  redirect("/#contact");
}
