import { NextResponse } from 'next/server';
import { fetchRepositoriesServer } from '../../../../lib/githubServer';
import cache from '../../../../lib/cache';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const language = searchParams.get('language') || 'javascript';
  const page = parseInt(searchParams.get('page')) || 1;
  
  try {
    const data = await fetchRepositoriesServer(language, page);
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
