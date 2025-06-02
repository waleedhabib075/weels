import type React from "react"
import ClientLayout from "./ClientLayout"

export const options = {
  headerShown: false,
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <ClientLayout>{children}</ClientLayout>
}
