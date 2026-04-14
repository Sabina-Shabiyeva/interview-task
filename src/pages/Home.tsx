import { Link } from "react-router-dom";

function Home() {
  return (
    <main className="border border-slate-200 bg-white/80 p-8 shadow-2xl shadow-slate-900/5 backdrop-blur-xl">
      <div className="max-w-3xl space-y-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500">
              Get started
            </p>
            <p className="mt-2 text-base text-slate-700">
              Visit the users page to view the list and search experience.
            </p>
          </div>
          <Link
            to="/users"
            className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
          >
            View Users
          </Link>
        </div>
      </div>
    </main>
  );
}

export default Home;
