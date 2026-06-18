Binary toggle; the track fills accent-orange when on.

```jsx
<Switch label="Телеметрия" defaultChecked />
<Switch checked={on} onChange={e => setOn(e.target.checked)} />
```

Forwards native checkbox props. Pass `label` for a trailing caption.
