Text input with the brand's hard-edged border and an accent hard-shadow on focus.

```jsx
<Input label="Рабочая почта" placeholder="you@company.com" />
<Input label="Токен" invalid hint="Неверный формат" defaultValue="xxx" />
```

Pass `label` for a stacked mono label, `hint` for helper/error text, `invalid` for the error state. Forwards all native input props.
