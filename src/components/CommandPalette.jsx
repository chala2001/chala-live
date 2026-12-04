import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { profile, writing, openSource, navLinks } from '../data/profile.js'
import { useTheme } from '../context/ThemeContext.jsx'
import { toast } from './Effects.jsx'

export const openPalette = () => window.dispatchEvent(new Event('palette:open'))

const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
const visit = (url) => window.open(url, '_blank', 'noopener')

export default function CommandPalette() {
  const { theme, toggleTheme } = useTheme()
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  const inputRef = useRef(null)
  const listRef = useRef(null)

  const items = useMemo(
    () => [
      ...navLinks.map((l) => ({ group: 'Go to', label: l.label, run: () => go(l.id) })),
      { group: 'Go to', label: 'Toolkit', run: () => go('toolkit') },
      { group: 'Actions', label: 'Copy email address', hint: profile.email, run: () => {
          navigator.clipboard?.writeText(profile.email)
          toast('Email copied')
        } },
      { group: 'Actions', label: `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`, run: toggleTheme },
      { group: 'Actions', label: 'Open résumé (PDF)', run: () => visit(profile.resume) },
      { group: 'Links', label: 'GitHub', hint: 'chala2001', run: () => visit(profile.socials.github) },
      { group: 'Links', label: 'LinkedIn', run: () => visit(profile.socials.linkedin) },
      { group: 'Links', label: 'Medium', hint: '@chalakasamith', run: () => visit(profile.socials.medium) },
      ...writing.map((w) => ({ group: 'Articles', label: w.title, hint: w.date, run: () => visit(w.url) })),
      ...openSource.flatMap((c) =>
        c.prs.map((p) => ({
          group: 'Pull requests',
          label: p.title,
          hint: `${c.repo.split('/')[1]} #${p.n}`,
          run: () => visit(`https://github.com/${c.repo}/pull/${p.n}`),
        }))
      ),
    ],
    [theme, toggleTheme]
  )

  const filtered = useMemo(() => {
    const t = q.trim().toLowerCase()
    if (!t) return items
    return items.filter((i) => `${i.label} ${i.hint || ''} ${i.group}`.toLowerCase().includes(t))
  }, [q, items])

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((o) => !o)
      }
    }
    const onOpen = () => setOpen(true)
    window.addEventListener('keydown', onKey)
    window.addEventListener('palette:open', onOpen)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('palette:open', onOpen)
    }
  }, [])

  useEffect(() => {
    if (open) {
      setQ('')
      setSel(0)
      document.body.style.overflow = 'hidden'
      setTimeout(() => inputRef.current?.focus(), 30)
    } else {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => setSel(0), [q])

  useEffect(() => {
    listRef.current?.querySelector('[data-active="true"]')?.scrollIntoView({ block: 'nearest' })
  }, [sel])

  const run = (item) => {
    setOpen(false)
    setTimeout(item.run, 120)
  }

  const onKeyDown = (e) => {
    if (e.key === 'Escape') setOpen(false)
    else if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSel((s) => Math.min(s + 1, filtered.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSel((s) => Math.max(s - 1, 0))
    } else if (e.key === 'Enter' && filtered[sel]) run(filtered[sel])
  }

  let lastGroup = null

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}
        >
          <motion.div
            className="palette__box"
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="palette__search">
              <span className="palette__prompt">›</span>
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="Jump to a section, article or pull request"
                aria-label="Search"
              />
              <kbd>esc</kbd>
            </div>
            <ul className="palette__list" ref={listRef}>
              {filtered.length === 0 && <li className="palette__empty">Nothing matches “{q}”.</li>}
              {filtered.map((item, i) => {
                const head = item.group !== lastGroup ? item.group : null
                lastGroup = item.group
                return (
                  <li key={`${item.group}-${item.label}-${i}`}>
                    {head && <p className="palette__group">{head}</p>}
                    <button
                      className="palette__item"
                      data-active={i === sel}
                      onMouseMove={() => setSel(i)}
                      onClick={() => run(item)}
                    >
                      <span className="palette__label">{item.label}</span>
                      {item.hint && <span className="palette__hint">{item.hint}</span>}
                    </button>
                  </li>
                )
              })}
            </ul>
            <div className="palette__foot">
              <span><kbd>↑</kbd><kbd>↓</kbd> move</span>
              <span><kbd>↵</kbd> open</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
