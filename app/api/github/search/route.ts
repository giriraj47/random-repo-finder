import { NextRequest, NextResponse } from 'next/server';
import { fetchRepositoriesServer } from '../../../../lib/githubServer';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const language = searchParams.get('language') || 'javascript';
  const page = parseInt(searchParams.get('page') || '1') || 1;
  const searchTerm = searchParams.get('q') || '';
  
  try {
    const data = await fetchRepositoriesServer(language, page, 30, searchTerm);
    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
