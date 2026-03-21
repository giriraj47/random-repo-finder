import { describe, it, expect } from 'vitest';
import { getFileLanguage, decodeBase64, transformAssetUri } from './githubUtils';
import { GitHubRepository } from '../types/github';

describe('githubUtils', () => {
  describe('getFileLanguage', () => {
    it('should detect javascript from .js extension', () => {
      expect(getFileLanguage('test.js')).toBe('javascript');
    });

    it('should detect typescript from .tsx extension', () => {
      expect(getFileLanguage('component.tsx')).toBe('typescript');
    });

    it('should return text for unknown extensions', () => {
      expect(getFileLanguage('README.txt')).toBe('text');
    });

    it('should handle null or undefined paths', () => {
      expect(getFileLanguage(null)).toBe('text');
      expect(getFileLanguage(undefined)).toBe('text');
    });
  });

  describe('decodeBase64', () => {
    it('should correctly decode a base64 string', () => {
      // "SGVsbG8gV29ybGQ=" is "Hello World"
      expect(decodeBase64('SGVsbG8gV29ybGQ=')).toBe('Hello World');
    });

    it('should handle UTF-8 characters correctly', () => {
      // Base64 for "🚀 Hello"
      const encoded = '8J+agCBIZWxsbw==';
      expect(decodeBase64(encoded)).toBe('🚀 Hello');
    });

    it('should return empty string for empty input', () => {
      expect(decodeBase64('')).toBe('');
      expect(decodeBase64(null)).toBe('');
    });
  });

  describe('transformAssetUri', () => {
    const mockRepo: GitHubRepository = {
      owner: { login: 'user' },
      name: 'repo',
      default_branch: 'main'
    } as any;

    it('should transform relative paths to absolute GitHub URLs', () => {
      expect(transformAssetUri('images/logo.png', mockRepo))
        .toBe('https://raw.githubusercontent.com/user/repo/main/images/logo.png');
    });

    it('should remove leading ./ from paths', () => {
      expect(transformAssetUri('./docs/intro.md', mockRepo))
        .toBe('https://raw.githubusercontent.com/user/repo/main/docs/intro.md');
    });

    it('should not transform absolute URLs', () => {
      const absoluteUrl = 'https://example.com/image.png';
      expect(transformAssetUri(absoluteUrl, mockRepo)).toBe(absoluteUrl);
    });

    it('should not transform anchor links', () => {
      expect(transformAssetUri('#features', mockRepo)).toBe('#features');
    });
  });
});
