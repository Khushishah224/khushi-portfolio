const sectionCommands = [
  ['home', 'Home', 'Navigate to the home section', 'start hero', 'home'],
  ['about', 'About', 'Navigate to about', 'profile introduction', 'about'],
  ['experience', 'Experience', 'Navigate to experience', 'career timeline work', 'experience'],
  ['work', 'Projects', 'Navigate to projects', 'portfolio case studies', 'work'],
  ['skills', 'Skills', 'Navigate to skills', 'technology stack', 'skills'],
  ['education', 'Education', 'Navigate to education', 'academic study', 'education'],
  ['certifications', 'Certifications', 'Navigate to certifications', 'credentials courses', 'certifications'],
  ['achievements', 'Achievements', 'Navigate to achievements', 'recognition awards', 'achievements'],
  ['contact', 'Contact', 'Navigate to contact', 'email get in touch', 'contact'],
];

export function createPaletteCommands(onNavigate, resumePdf) {
  return [
    ...sectionCommands.map(([id, label, description, keywords, section]) => ({
      id,
      label,
      description,
      keywords,
      section,
      run: () => onNavigate(section),
    })),
    {
      id: 'resume',
      label: 'Download Resume',
      description: 'Download a PDF copy of the resume',
      keywords: 'cv pdf experience',
      href: resumePdf,
    },
  ];
}

export function searchPaletteCommands(commands, query) {
  const searchTerm = query.trim().toLowerCase();
  if (!searchTerm) return commands;
  return commands.filter((command) =>
    `${command.label} ${command.description} ${command.keywords}`.toLowerCase().includes(searchTerm),
  );
}

export function stepPaletteIndex(index, direction, length) {
  if (!length) return 0;
  return (index + direction + length) % length;
}

export function getSectionCommandIndex(commands, section) {
  const index = commands.findIndex((command) => command.section === section);
  return index < 0 ? 0 : index;
}

export function isPortfolioHomePath(pathname) {
  return pathname.replace(/\/+$/, '') === '';
}
