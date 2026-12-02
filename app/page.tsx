import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-slate-950 text-white">
      <h1 className="text-5xl font-bold">SecureLab</h1>

      <p className="mt-4 text-slate-400">
        Application Security Testing Laboratory
      </p>

      <div className="flex gap-4 mt-8">
        <Link href="/login" className="bg-blue-600 px-6 py-3 rounded-lg">
          Login
        </Link>

        <Link
          href="/register"
          className="border border-slate-600 px-6 py-3 rounded-lg"
        >
          Register
        </Link>
      </div>
    </main>
  );
}
