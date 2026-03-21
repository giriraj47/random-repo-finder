import { GitHubRepository } from '../types/github';

/**
 * Detects programming language from file extension for syntax highlighting
 */
export const getFileLanguage = (path: string | undefined | null): string => {
  if (!path) return 'text';
  const extension = path.split('.').pop()?.toLowerCase();
  
  const languageMap: Record<string, string> = {
    'js': 'javascript',
    'jsx': 'javascript',
    'ts': 'typescript',
    'tsx': 'typescript',
    'py': 'python',
    'rb': 'ruby',
    'go': 'go',
    'rs': 'rust',
    'java': 'java',
    'cpp': 'cpp',
    'c': 'c',
    'cs': 'csharp',
    'php': 'php',
    'md': 'markdown',
    'html': 'html',
    'css': 'css',
    'json': 'json',
    'yaml': 'yaml',
    'yml': 'yaml',
    'sh': 'bash',
    'sql': 'sql',
    'xml': 'xml'
  };

  return (extension && languageMap[extension]) || 'text';
};

/**
 * Decodes Base64 content from GitHub, supporting UTF-8 characters
 */
export const decodeBase64 = (content: string | undefined | null): string => {
  if (!content) return '';
  try {
    return decodeURIComponent(
      atob(content.replace(/\s/g, ''))
        .split('')
        .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
  } catch (e) {
    console.error("Base64 decoding failed", e);
    return atob(content.replace(/\s/g, '')); // Fallback to basic atob
  }
};

/**
 * Transforms relative assets/links in README to absolute GitHub URLs
 */
export const transformAssetUri = (uri: string | undefined | null, repo: GitHubRepository | undefined | null): string => {
  if (!repo || !uri) return uri || '';
  
  // Skip if it's already an absolute URL, anchor, or data URI
  if (
    uri.startsWith('http') || 
    uri.startsWith('//') || 
    uri.startsWith('data:') || 
    uri.startsWith('#') ||
    uri.startsWith('mailto:')
  ) {
    return uri;
  }

  // Remove leading ./ if present
  const cleanUri = uri.replace(/^\.\//, '');
  
  return `https://raw.githubusercontent.com/${repo.owner.login}/${repo.name}/${repo.default_branch}/${cleanUri}`;
};
