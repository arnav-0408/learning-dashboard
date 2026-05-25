import { redirect } from "next/navigation";

// The root just forwards straight into the dashboard.
export default function RootPage() {
  redirect("/dashboard");
}
