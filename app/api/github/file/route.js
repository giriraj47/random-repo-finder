import { NextResponse } from 'next/server';
import { fetchFileContentServer } from '../../../../lib/githubServer';
import cache from '../../../../lib/cache';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const owner = searchParams.get('owner');
  const repo = searchParams.get('repo');
  const path = searchParams.get('path');
  const branch = searchParams.get('branch') || 'main';

  if (!owner || !repo || !path) {
    return NextResponse.json({ error: 'Missing owner, repo, or path' }, { status: 400 });
  }

  try {
    const data = await fetchFileContentServer(owner, repo, path, branch);
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
