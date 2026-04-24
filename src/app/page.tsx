import Link from "next/link";

export default function Home() {
  return (
    <div className="p-6">
      <h1>Home Page</h1>

      <Link href="/battery-designer">
        Go to Battery Designer
      </Link>
    </div>
  );
}