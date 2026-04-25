import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-900 to-purple-900 text-white py-20 text-center">
      <h1 className="text-5xl font-bold mb-6">Empowering Women in Engineering</h1>
      <p className="text-xl mb-8 max-w-2xl mx-auto">
        Connect with mentors and build your career.
      </p>
      <div className="space-x-4">
        <Link href="/register" className="bg-white text-blue-900 px-8 py-3 rounded-lg font-bold">
          Get Started
        </Link>
      </div>
    </div>
  );
}
