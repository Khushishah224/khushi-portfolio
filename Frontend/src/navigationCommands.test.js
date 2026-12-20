import { describe, expect, it, vi } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import CommandPalette from './CommandPalette';
import NotFound from './NotFound';
import {
  createPaletteCommands,
  getSectionCommandIndex,
  isPortfolioHomePath,
  searchPaletteCommands,
  stepPaletteIndex,
} from './navigationCommands';

describe('portfolio navigation commands', () => {
  const navigate = vi.fn();
  const commands = createPaletteCommands(navigate, '/resume.pdf');

  it('provides every requested destination and a resume download command', () => {
    expect(commands.map(({ label }) => label)).toEqual([
      'Home',
      'About',
      'Experience',
      'Projects',
      'Skills',
      'Education',
      'Certifications',
      'Achievements',
      'Contact',
      'Download Resume',
    ]);
    expect(commands[9].href).toBe('/resume.pdf');
  });

  it('filters commands by label, description, and keywords without case sensitivity', () => {
    expect(searchPaletteCommands(commands, 'CASE').map(({ label }) => label)).toEqual(['Projects']);
    expect(searchPaletteCommands(commands, ' RESUME ').map(({ label }) => label)).toEqual(['Download Resume']);
    expect(searchPaletteCommands(commands, '  missing  ')).toEqual([]);
    expect(searchPaletteCommands(commands, '')).toEqual(commands);
  });

  it('wraps keyboard navigation in both directions and safely handles empty results', () => {
    expect(stepPaletteIndex(0, -1, 3)).toBe(2);
    expect(stepPaletteIndex(2, 1, 3)).toBe(0);
    expect(stepPaletteIndex(0, 1, 0)).toBe(0);
  });

  it('runs a section command through the supplied navigation handler', () => {
    commands[3].run();
    expect(navigate).toHaveBeenCalledWith('work');
  });

  it('selects the command matching the active section and falls back to Home', () => {
    expect(getSectionCommandIndex(commands, 'work')).toBe(3);
    expect(getSectionCommandIndex(commands, 'experience')).toBe(2);
    expect(getSectionCommandIndex(commands, 'home')).toBe(0);
    expect(getSectionCommandIndex(commands, 'unknown')).toBe(0);
  });
});

describe('portfolio route matching', () => {
  it('treats the root and trailing-slash root as home, but other paths as not found', () => {
    expect(isPortfolioHomePath('/')).toBe(true);
    expect(isPortfolioHomePath('///')).toBe(true);
    expect(isPortfolioHomePath('/missing-page')).toBe(false);
  });

  it('renders a branded not-found page with a working home link', () => {
    const markup = renderToStaticMarkup(createElement(NotFound));
    expect(markup).toContain('This page isn’t');
    expect(markup).toContain('href="/"');
    expect(markup).toContain('Back to home');
  });
});

describe('command palette rendering', () => {
  it('exposes an accessible dialog and searchable destination actions', () => {
    const markup = renderToStaticMarkup(createElement(CommandPalette, {
      open: true,
      onClose: vi.fn(),
      onNavigate: vi.fn(),
      resumePdf: '/resume.pdf',
    }));
    expect(markup).toContain('role="dialog"');
    expect(markup).toContain('aria-label="Search portfolio commands"');
    expect(markup).toContain('Projects');
    expect(markup).toContain('Certifications');
    expect(markup).toContain('Download Resume');
  });
});
