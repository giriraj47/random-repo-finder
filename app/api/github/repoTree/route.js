import { NextResponse } from 'next/server';
import { fetchRepositoryTreeServer } from '../../../../lib/githubServer';
import cache from '../../../../lib/cache';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const owner = searchParams.get('owner');
  const repo = searchParams.get('repo');
  const branch = searchParams.get('branch') || 'main';

  if (!owner || !repo) {
    return NextResponse.json({ error: 'Missing owner or repo' }, { status: 400 });
  }

  try {
    const data = await fetchRepositoryTreeServer(owner, repo, branch);
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
