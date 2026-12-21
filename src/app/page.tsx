import Header from "@/components/header/Header";
import Link from "next/link";

export default function Page() {
  return (
    <>
      <Header />

      <div>
        <h1>Home Page</h1>
        <Link href="/admin">Go To Admin Page</Link>
      </div>
    </>
  );
}
