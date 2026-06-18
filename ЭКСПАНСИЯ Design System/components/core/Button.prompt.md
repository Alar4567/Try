The brand action button — hard-edged, confident. Use `accent` for the single primary CTA on a view, `primary` (solid ink) for standard actions, `secondary` for outline, `ghost` for low-emphasis.

```jsx
<Button variant="accent" size="lg">Запросить доступ</Button>
<Button variant="primary">Подробнее</Button>
<Button variant="secondary">Документация</Button>
<Button variant="ghost" size="sm">Отмена</Button>
```

Variants: `accent` (orange, collapsing hard shadow on press), `primary` (ink→orange on hover), `secondary` (outline→fill), `ghost`. Sizes: `sm` / `md` / `lg`. Props: `block`, `disabled`, `as`/`href` for links. Only one `accent` button per view.
