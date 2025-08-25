import type { Metadata } from "next"
import TeachersPage from "./TeachersClient"

export const metadata: Metadata = {
  title: "Online Courses - Education Agency | Learn from Experts",
  description:
    "Explore our comprehensive library of online courses taught by industry experts. Web development, data science, design, and more.",
}

export default function Page() {
  return <TeachersPage />
}
