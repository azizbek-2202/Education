import type { Metadata } from "next"
import AboutClient from "./AboutClient"

export const metadata: Metadata = {
  title: "About Us - Education Agency | Our Story & Mission",
  description:
    "Learn about Education Agency's mission to democratize quality education. Discover our story, values, and the team behind our success.",
}

export default function Page() {
  return <AboutClient />
}
