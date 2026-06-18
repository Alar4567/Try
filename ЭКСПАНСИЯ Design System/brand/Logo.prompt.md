The EXPANSIA wordmark — use anywhere the brand signs itself (nav, hero, footer, slides, login). The penultimate letter has an offset accent echo that reads as a doubled И → a nod to ИИ (AI).

```jsx
<Logo size={48} />            {/* ЭКСПАНСИЯ — cyrillic, doubled-И echo */}
<Logo lang="en" size={32} /> {/* EXPANSIA AI — latin, symmetric "IA" mirrors into "AI" */}
```

Notes:
- Colour follows `--text-strong`, so place it inside a `.exp-dark` block to get the white-on-ink version automatically.
- Keep clear space around it ≥ the cap-height of the wordmark.
- Never recolour the body letters; only the echo may be re-tinted via `accent` (rare).
- Pair with the mono eyebrow label (`.exp-mono-label`) for lockups.
