import { NextRequest, NextResponse } from 'next/server';
import { fetchReadmeServer } from '../../../../lib/githubServer';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const owner = searchParams.get('owner');
  const repo = searchParams.get('repo');

  if (!owner || !repo) {
    return NextResponse.json({ error: 'Missing owner or repo' }, { status: 400 });
  }

  try {
    const data = await fetchReadmeServer(owner, repo);
    return new Response(data, {
      headers: { 'Content-Type': 'text/plain' }
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
