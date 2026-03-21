import { fetchRepositoriesServer as fetchRepositories } from "../../lib/githubServer";
import RepoDashboard from "../components/RepoDashboard";
import Link from 'next/link';

// Server-side caching: Revalidate this page every hour (3600 seconds)
export const revalidate = 3600;

interface ResultPageProps {
  searchParams: Promise<{
    language?: string;
    q?: string;
  }>;
}

export default async function ResultPage({ searchParams }: ResultPageProps) {
  const params = await searchParams;
  const language = params?.language || "javascript";
  const searchTerm = params?.q || "";

  const initialRepos = await fetchRepositories(language, 1, 30, searchTerm);
  const initialIndex = initialRepos && initialRepos.length > 0 
    ? Math.floor(Math.random() * initialRepos.length) 
    : 0;

  return (
    <div className="h-screen bg-[#f4f4f5] p-4 sm:p-6 lg:p-8 text-neutral-900 flex flex-col justify-center items-center relative overflow-hidden">
      <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col h-full max-h-[850px]">
        {initialRepos && initialRepos.length > 0 ? (
          <RepoDashboard 
            initialRepos={initialRepos} 
            initialIndex={initialIndex}
            language={language}
            searchTerm={searchTerm}
          />
        ) : (
          <div className="bg-white p-12 rounded-xl shadow-xl border border-neutral-200 text-center w-full">
            <h2 className="text-2xl font-bold text-neutral-900 mb-4">No Repositories Found</h2>
            <p className="text-neutral-500">We couldn't find any repositories matching this language.</p>
            <div className="mt-8">
              <Link href="/" className="bg-black text-white px-6 py-3 font-bold uppercase text-sm">Back</Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
