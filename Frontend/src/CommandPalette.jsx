import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowUp, CornerDownLeft, Search, X } from 'lucide-react';
import {
  createPaletteCommands,
  getSectionCommandIndex,
  searchPaletteCommands,
  stepPaletteIndex,
} from './navigationCommands';

export default function CommandPalette(props) {
  return (
    <AnimatePresence>
      {props.open && <CommandPaletteDialog {...props} />}
    </AnimatePresence>
  );
}

function CommandPaletteDialog({ currentSection, onClose, onNavigate, resumePdf }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const closeButtonRef = useRef(null);
  const listRef = useRef(null);
  const activeOptionRef = useRef(null);

  const commands = useMemo(() => createPaletteCommands(onNavigate, resumePdf), [onNavigate, resumePdf]);
  const sectionIndex = getSectionCommandIndex(commands, currentSection);
  const activeIndexRef = useRef(sectionIndex);
  const [activeIndex, setActiveIndex] = useState(sectionIndex);
  const filteredCommands = useMemo(() => searchPaletteCommands(commands, query), [commands, query]);
  const selectCommand = (index) => {
    activeIndexRef.current = index;
    setActiveIndex(index);
  };

  useEffect(() => {
    const previousFocus = document.activeElement;
    inputRef.current?.focus();
    return () => {
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, []);

  useEffect(() => {
    const list = listRef.current;
    const option = activeOptionRef.current;
    if (!list || !option) return;

    const listBounds = list.getBoundingClientRect();
    const optionBounds = option.getBoundingClientRect();
    const optionTop = optionBounds.top - listBounds.top + list.scrollTop;
    const optionBottom = optionTop + optionBounds.height;
    let targetScrollTop = list.scrollTop;

    if (optionTop < targetScrollTop) targetScrollTop = optionTop;
    else if (optionBottom > targetScrollTop + list.clientHeight) targetScrollTop = optionBottom - list.clientHeight;

    if (targetScrollTop !== list.scrollTop) {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        list.scrollTop = targetScrollTop;
        return;
      }

      const startScrollTop = list.scrollTop;
      const distance = targetScrollTop - startScrollTop;
      const duration = Math.min(220, Math.max(100, Math.abs(distance) * 0.7));
      let startTime;
      let frameId = 0;
      const animateScroll = (time) => {
        if (startTime === undefined) startTime = time;
        const progress = Math.min((time - startTime) / duration, 1);
        const easedProgress = 1 - (1 - progress) ** 3;
        list.scrollTop = startScrollTop + distance * easedProgress;
        if (progress < 1) frameId = window.requestAnimationFrame(animateScroll);
      };
      frameId = window.requestAnimationFrame(animateScroll);
      return () => window.cancelAnimationFrame(frameId);
    }
  }, [activeIndex, filteredCommands]);

  const runCommand = (command) => {
    if (command.href) {
      document.getElementById(`command-option-${command.id}`)?.click();
    } else {
      onClose();
      command.run();
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
    } else if (event.key === 'ArrowDown' && filteredCommands.length) {
      event.preventDefault();
      selectCommand(stepPaletteIndex(activeIndexRef.current, 1, filteredCommands.length));
    } else if (event.key === 'ArrowUp' && filteredCommands.length) {
      event.preventDefault();
      selectCommand(stepPaletteIndex(activeIndexRef.current, -1, filteredCommands.length));
    } else if (event.key === 'Enter' && filteredCommands[activeIndexRef.current]) {
      event.preventDefault();
      runCommand(filteredCommands[activeIndexRef.current]);
    } else if (event.key === 'Tab') {
      const focusable = event.currentTarget.querySelectorAll(
        'input:not([disabled]), button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        inputRef.current?.focus();
      }
    }
  };

  return (
    <motion.div
      className="command-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <motion.section
        className="command-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="command-title"
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 10, scale: 0.98 }}
        transition={{ duration: 0.18 }}
        onKeyDown={handleKeyDown}
      >
            <h2 id="command-title" className="sr-only">Navigate portfolio</h2>
            <div className="command-search">
              <Search size={19} aria-hidden="true" />
              <input
                ref={inputRef}
                type="search"
                placeholder="Where would you like to go?"
                aria-label="Search portfolio commands"
                role="combobox"
                aria-autocomplete="list"
                aria-expanded="true"
                aria-controls="command-options"
                aria-activedescendant={filteredCommands[activeIndex] ? `command-option-${filteredCommands[activeIndex].id}` : undefined}
                value={query}
                onChange={(event) => {
                  const nextQuery = event.target.value;
                  setQuery(nextQuery);
                  selectCommand(nextQuery.trim() ? 0 : sectionIndex);
                }}
              />
              <button ref={closeButtonRef} className="command-close" type="button" onClick={onClose} aria-label="Close command palette">
                <X size={18} />
              </button>
            </div>
            <div ref={listRef} id="command-options" className="command-list" role="listbox" aria-label="Commands">
              {filteredCommands.map((command, index) => {
                const className = `command-option${index === activeIndex ? ' active' : ''}`;
                const content = (
                  <>
                    <span className="command-option-copy">
                      <strong>{command.label}</strong>
                      <small>{command.description}</small>
                    </span>
                    {index === activeIndex && <CornerDownLeft size={15} aria-hidden="true" />}
                  </>
                );
                return command.href ? (
                  <a
                    className={className}
                    href={command.href}
                    download="Khushi_Shah_Resume_15_12_2026.pdf"
                    id={`command-option-${command.id}`}
                    role="option"
                    aria-selected={index === activeIndex}
                    ref={index === activeIndex ? activeOptionRef : null}
                    key={command.id}
                    onMouseEnter={() => selectCommand(index)}
                    onClick={onClose}
                  >
                    {content}
                  </a>
                ) : (
                  <button
                    type="button"
                    className={className}
                    id={`command-option-${command.id}`}
                    role="option"
                    aria-selected={index === activeIndex}
                    ref={index === activeIndex ? activeOptionRef : null}
                    key={command.id}
                    onMouseEnter={() => selectCommand(index)}
                    onClick={() => runCommand(command)}
                  >
                    {content}
                  </button>
                );
              })}
            </div>
            {!filteredCommands.length && <p className="command-empty" role="status">No matching destinations.</p>}
            <div className="command-footer">
              <span><kbd><ArrowUp size={11} /></kbd><kbd><ArrowDown size={11} /></kbd> to navigate</span>
              <span><kbd>↵</kbd> to select</span>
              <button type="button" onClick={onClose}>Close <kbd>esc</kbd></button>
            </div>
      </motion.section>
    </motion.div>
  );
}
