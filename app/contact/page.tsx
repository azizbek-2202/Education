
import type { Metadata } from "next"
import ContactClient from "./ContactClient"

export const metadata: Metadata = {
  title: "Contact Us - Education Agency",
  description:
    "Get in touch with Education Agency. Contact our support team for course inquiries, technical help, or general questions.",
}

export default function Page() {
  return <ContactClient />
}