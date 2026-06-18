/* @ds-bundle: {"format":3,"namespace":"DesignSystem_952502","components":[{"name":"Logo","sourcePath":"brand/Logo.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Checkbox","sourcePath":"components/core/Checkbox.jsx"},{"name":"Input","sourcePath":"components/core/Input.jsx"},{"name":"MonoLabel","sourcePath":"components/core/MonoLabel.jsx"},{"name":"Switch","sourcePath":"components/core/Switch.jsx"}],"sourceHashes":{"brand/Logo.jsx":"438723419db0","components/core/Badge.jsx":"901494facd34","components/core/Button.jsx":"4fc60f280d68","components/core/Card.jsx":"8232e27a244a","components/core/Checkbox.jsx":"b48141cd3dd8","components/core/Input.jsx":"af5afe1a5f16","components/core/MonoLabel.jsx":"9bbc1ea2dd2f","components/core/Switch.jsx":"6a312b8b94dc","ui_kits/site/site.app.js":"4ea9969005e2"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.DesignSystem_952502 = window.DesignSystem_952502 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// brand/Logo.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * EXPANSIA / EXPANSE AI wordmark.
 *
 * Cyrillic (lang="ru"): ЭКСПАНСИЯ — the penultimate И carries an offset orange
 * "expansion echo" that reads as a doubled И → a nod to ИИ (AI).
 * Latin (lang="en"): EXPANSIA AI — A and I are axially-symmetric, so the word's
 * trailing "IA", reflected across an orange axis, reads as the "AI" descriptor.
 *
 * Body letters follow --text-strong, so the mark inverts automatically inside
 * a .exp-dark container (white on ink). Only the echo / "AI" uses the accent.
 */
function Logo({
  lang = 'ru',
  size = 40,
  accent,
  className = '',
  style = {},
  ...rest
}) {
  const isEn = lang === 'en';
  const echoColor = accent || 'var(--orange-500)';
  const root = {
    fontFamily: 'var(--font-display)',
    fontWeight: 900,
    fontSize: typeof size === 'number' ? `${size}px` : size,
    letterSpacing: 'var(--ls-tighter)',
    textTransform: 'uppercase',
    lineHeight: 1,
    whiteSpace: 'nowrap',
    color: 'var(--text-strong)',
    display: 'inline-flex',
    alignItems: 'baseline',
    userSelect: 'none',
    ...style
  };
  if (isEn) {
    const axis = {
      display: 'inline-block',
      width: '0.06em',
      minWidth: '2px',
      alignSelf: 'stretch',
      background: echoColor,
      margin: '0 0.17em'
    };
    const refl = {
      display: 'inline-block',
      transform: 'scaleX(-1)',
      color: echoColor
    };
    return /*#__PURE__*/React.createElement("span", _extends({
      className: `exp-logo ${className}`,
      style: root,
      "aria-label": "EXPANSIA AI"
    }, rest), "EXPANS", /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'inline-block'
      }
    }, "IA"), /*#__PURE__*/React.createElement("span", {
      "aria-hidden": "true",
      style: axis
    }), /*#__PURE__*/React.createElement("span", {
      "aria-hidden": "true",
      style: refl
    }, "IA"));
  }
  const pair = {
    position: 'relative',
    zIndex: 1,
    marginLeft: '0.34em'
  };
  const echo = {
    position: 'absolute',
    left: '-0.34em',
    top: '-0.05em',
    color: echoColor,
    zIndex: -1,
    pointerEvents: 'none'
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    className: `exp-logo ${className}`,
    style: root,
    "aria-label": "\u042D\u041A\u0421\u041F\u0410\u041D\u0421\u0418\u042F"
  }, rest), "\u042D\u041A\u0421\u041F\u0410\u041D\u0421", /*#__PURE__*/React.createElement("span", {
    style: pair
  }, /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: echo
  }, "\u0418"), "\u0418"), "\u042F");
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "brand/Logo.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Compact status / category label in mono type. */
function Badge({
  variant = 'outline',
  dot = false,
  className = '',
  children,
  ...rest
}) {
  const cls = ['exp-badge', variant !== 'outline' ? `exp-badge--${variant}` : '', className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement("span", _extends({
    className: cls
  }, rest), dot && /*#__PURE__*/React.createElement("span", {
    className: "exp-badge__dot"
  }), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** EXPANSIA button. Brutalist: hard border, square-ish radius, collapsing hard shadow on the accent CTA. */
function Button({
  variant = 'primary',
  size = 'md',
  block = false,
  as,
  className = '',
  children,
  ...rest
}) {
  const Tag = as || (rest.href ? 'a' : 'button');
  const cls = ['exp-btn', `exp-btn--${variant}`, `exp-btn--${size}`, block ? 'exp-btn--block' : '', className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement(Tag, _extends({
    className: cls
  }, rest), children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Brutalist surface card. `hard` adds the offset shadow; `interactive` lifts on hover. */
function Card({
  variant = 'hard',
  interactive = false,
  as: Tag = 'div',
  className = '',
  children,
  ...rest
}) {
  const cls = ['exp-card', variant === 'flat' ? 'exp-card--flat' : '', variant === 'hard' ? 'exp-card--hard' : '', interactive ? 'exp-card--interactive' : '', className].filter(Boolean).join(' ');
  return /*#__PURE__*/React.createElement(Tag, _extends({
    className: cls
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Checkbox with accent fill + check glyph. */
function Checkbox({
  label,
  className = '',
  id,
  ...rest
}) {
  const cid = id || `exp-cb-${Math.random().toString(36).slice(2, 8)}`;
  return /*#__PURE__*/React.createElement("label", {
    className: `exp-check ${className}`,
    htmlFor: cid
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "checkbox",
    id: cid
  }, rest)), /*#__PURE__*/React.createElement("span", {
    className: "exp-check__box"
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 20 20",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M4 10.5l4 4 8-9",
    stroke: "currentColor",
    strokeLinecap: "square",
    strokeLinejoin: "miter"
  }))), label && /*#__PURE__*/React.createElement("span", {
    className: "exp-check__label"
  }, label));
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/core/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Labelled text input. Pass `label` for a stacked mono label, `invalid` for the error state. */
function Input({
  label,
  invalid = false,
  hint,
  id,
  className = '',
  ...rest
}) {
  const inputId = id || (label ? `exp-in-${Math.random().toString(36).slice(2, 8)}` : undefined);
  const input = /*#__PURE__*/React.createElement("input", _extends({
    id: inputId,
    className: ['exp-input', invalid ? 'exp-input--invalid' : '', className].filter(Boolean).join(' '),
    "aria-invalid": invalid || undefined
  }, rest));
  if (!label && !hint) return input;
  return /*#__PURE__*/React.createElement("div", {
    className: "exp-field"
  }, label && /*#__PURE__*/React.createElement("label", {
    className: "exp-field__label",
    htmlFor: inputId
  }, label), input, hint && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--fs-caption)',
      color: invalid ? 'var(--red-500)' : 'var(--text-faint)'
    }
  }, hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Input.jsx", error: String((e && e.message) || e) }); }

// components/core/MonoLabel.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Signature mono eyebrow label with an accent tick. */
function MonoLabel({
  tick = true,
  className = '',
  children,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    className: `exp-label ${className}`
  }, rest), tick && /*#__PURE__*/React.createElement("span", {
    className: "exp-label__tick"
  }, "\u258D"), children);
}
Object.assign(__ds_scope, { MonoLabel });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/MonoLabel.jsx", error: String((e && e.message) || e) }); }

// components/core/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Toggle switch. Controlled via `checked`/`onChange` or uncontrolled. */
function Switch({
  label,
  className = '',
  id,
  ...rest
}) {
  const sid = id || `exp-sw-${Math.random().toString(36).slice(2, 8)}`;
  return /*#__PURE__*/React.createElement("label", {
    className: `exp-switch ${className}`,
    htmlFor: sid
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "checkbox",
    id: sid
  }, rest)), /*#__PURE__*/React.createElement("span", {
    className: "exp-switch__track"
  }, /*#__PURE__*/React.createElement("span", {
    className: "exp-switch__thumb"
  })), label && /*#__PURE__*/React.createElement("span", {
    className: "exp-switch__label"
  }, label));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Switch.jsx", error: String((e && e.message) || e) }); }

// ui_kits/site/site.app.js
try { (() => {
/* ЭКСПАНСИЯ — landing UI kit. Renders against the real design-system CSS
   (styles.css → core.css). Production sites should mount the bundled
   components from window.DesignSystem_952502; here we use their classes
   directly so the kit previews standalone. */

const {
  useState,
  useEffect
} = React;

/* ---- Brand wordmark (mirrors brand/Logo.jsx) ---- */
function Logo({
  size = 26,
  lang = 'ru'
}) {
  const en = lang === 'en';
  const head = en ? 'EXPANS' : 'ЭКСПАНС';
  const ii = en ? 'I' : 'И';
  const tail = en ? 'A' : 'Я';
  return /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: size,
      letterSpacing: '-0.04em',
      textTransform: 'uppercase',
      lineHeight: 1,
      whiteSpace: 'nowrap',
      color: 'var(--text-strong)',
      display: 'inline-flex',
      alignItems: 'baseline',
      userSelect: 'none'
    }
  }, head, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      zIndex: 1,
      marginLeft: '0.34em'
    }
  }, /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      left: '-0.34em',
      top: '-0.05em',
      color: 'var(--orange-500)',
      zIndex: -1
    }
  }, ii), ii), tail);
}
function Icon({
  name,
  size = 16,
  color,
  style
}) {
  return /*#__PURE__*/React.createElement("i", {
    "data-lucide": name,
    style: {
      width: size,
      height: size,
      color,
      ...style
    }
  });
}

/* ---- Nav ---- */
function Nav({
  onAccess
}) {
  return /*#__PURE__*/React.createElement("nav", {
    className: "nav"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap nav__in"
  }, /*#__PURE__*/React.createElement("a", {
    href: "#top"
  }, /*#__PURE__*/React.createElement(Logo, null)), /*#__PURE__*/React.createElement("div", {
    className: "nav__links"
  }, /*#__PURE__*/React.createElement("a", {
    href: "#research"
  }, "\u0418\u0441\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u043D\u0438\u044F"), /*#__PURE__*/React.createElement("a", {
    href: "#publications"
  }, "\u041F\u0443\u0431\u043B\u0438\u043A\u0430\u0446\u0438\u0438"), /*#__PURE__*/React.createElement("a", {
    href: "#lab"
  }, "\u041B\u0430\u0431\u043E\u0440\u0430\u0442\u043E\u0440\u0438\u044F"), /*#__PURE__*/React.createElement("a", {
    href: "#careers"
  }, "\u041A\u0430\u0440\u044C\u0435\u0440\u0430")), /*#__PURE__*/React.createElement("button", {
    className: "exp-btn exp-btn--accent exp-btn--sm",
    onClick: onAccess
  }, "\u0417\u0430\u043F\u0440\u043E\u0441\u0438\u0442\u044C \u0434\u043E\u0441\u0442\u0443\u043F")));
}

/* ---- Hero ---- */
function Hero({
  onAccess
}) {
  return /*#__PURE__*/React.createElement("header", {
    className: "hero",
    id: "top"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hero__grid"
  }), /*#__PURE__*/React.createElement("span", {
    className: "corner corner--tr wrap",
    style: {
      left: 'auto',
      right: 'var(--gutter)',
      maxWidth: 'none'
    }
  }, "R&D \xB7 LAB-02 \xB7 \u041C\u041E\u0421\u041A\u0412\u0410"), /*#__PURE__*/React.createElement("div", {
    className: "wrap hero__in"
  }, /*#__PURE__*/React.createElement("span", {
    className: "exp-label"
  }, /*#__PURE__*/React.createElement("span", {
    className: "exp-label__tick"
  }, "\u258D"), "\u0424\u0440\u043E\u043D\u0442\u0438\u0440-\u043B\u0430\u0431\u043E\u0440\u0430\u0442\u043E\u0440\u0438\u044F \xB7 \u043F\u0443\u0442\u044C \u043A AGI"), /*#__PURE__*/React.createElement("h1", null, "\u041C\u0430\u0448\u0438\u043D\u044B,\xA0\u0447\u0442\u043E \u043F\u043E\u043D\u0438\u043C\u0430\u044E\u0442 \u043C\u0438\u0440"), /*#__PURE__*/React.createElement("p", {
    className: "lead"
  }, "\u042D\u041A\u0421\u041F\u0410\u041D\u0421\u0418\u042F \u2014 \u0438\u0441\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u0441\u043A\u0430\u044F \u043B\u0430\u0431\u043E\u0440\u0430\u0442\u043E\u0440\u0438\u044F \u043D\u0430 \u0444\u0440\u043E\u043D\u0442\u0438\u0440\u0435 \u043C\u0438\u0440\u043E\u0432\u044B\u0445 \u043C\u043E\u0434\u0435\u043B\u0435\u0439, \u0432\u043E\u043F\u043B\u043E\u0449\u0451\u043D\u043D\u043E\u0433\u043E \u0438\u043D\u0442\u0435\u043B\u043B\u0435\u043A\u0442\u0430 \u0438 \u0432\u044B\u0447\u0438\u0441\u043B\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0439 \u0438\u043D\u0436\u0435\u043D\u0435\u0440\u0438\u0438. \u041C\u044B \u0441\u0442\u0440\u043E\u0438\u043C \u0441\u0438\u0441\u0442\u0435\u043C\u044B, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u043F\u043E\u043D\u0438\u043C\u0430\u044E\u0442 \u0444\u0438\u0437\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043C\u0438\u0440 \u2014 \u0438 \u0434\u0435\u0439\u0441\u0442\u0432\u0443\u044E\u0442 \u0432 \u043D\u0451\u043C."), /*#__PURE__*/React.createElement("div", {
    className: "hero__cta"
  }, /*#__PURE__*/React.createElement("button", {
    className: "exp-btn exp-btn--accent exp-btn--lg",
    onClick: onAccess
  }, "\u0417\u0430\u043F\u0440\u043E\u0441\u0438\u0442\u044C \u0434\u043E\u0441\u0442\u0443\u043F ", /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-right",
    size: 18
  })), /*#__PURE__*/React.createElement("a", {
    className: "exp-btn exp-btn--secondary exp-btn--lg",
    href: "#research"
  }, "\u0427\u0438\u0442\u0430\u0442\u044C \u0438\u0441\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u043D\u0438\u0435"))));
}

/* ---- Research ---- */
const AREAS = [{
  no: '01',
  t: 'Мировые модели',
  d: 'Обучаемые модели динамики реальности: предсказание, планирование и симуляция физического мира в латентном пространстве.',
  tag: 'World Models',
  status: 'Активно'
}, {
  no: '02',
  t: 'Воплощённый ИИ',
  d: 'Агенты, которые воспринимают, рассуждают и действуют в реальной среде — от манипуляции до автономной навигации.',
  tag: 'Embodied AI',
  status: 'Активно'
}, {
  no: '03',
  t: 'Вычислительная инженерия',
  d: 'Инфраструктура обучения на пределе масштаба: распределённый трейнинг, инференс и собственные ускорители.',
  tag: 'Compute',
  status: 'Набор'
}];
function Research() {
  return /*#__PURE__*/React.createElement("section", {
    className: "band",
    id: "research"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap"
  }, /*#__PURE__*/React.createElement("div", {
    className: "head"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "exp-label"
  }, /*#__PURE__*/React.createElement("span", {
    className: "exp-label__tick"
  }, "\u258D"), "\u0418\u0441\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u0441\u043A\u0430\u044F \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u0430"), /*#__PURE__*/React.createElement("h2", null, "\u0422\u0440\u0438 \u0444\u0440\u043E\u043D\u0442\u0438\u0440\u0430,", /*#__PURE__*/React.createElement("br", null), "\u043E\u0434\u043D\u0430 \u0442\u0440\u0430\u0435\u043A\u0442\u043E\u0440\u0438\u044F")), /*#__PURE__*/React.createElement("p", null, "\u041C\u044B \u043A\u043E\u043D\u0446\u0435\u043D\u0442\u0440\u0438\u0440\u0443\u0435\u043C\u0441\u044F \u043D\u0430 \u043D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u044F\u0445, \u0433\u0434\u0435 \u0444\u0443\u043D\u0434\u0430\u043C\u0435\u043D\u0442\u0430\u043B\u044C\u043D\u044B\u0439 \u043F\u0440\u043E\u0440\u044B\u0432 \u043D\u0430\u043F\u0440\u044F\u043C\u0443\u044E \u043F\u0440\u0438\u0431\u043B\u0438\u0436\u0430\u0435\u0442 \u0443\u043D\u0438\u0432\u0435\u0440\u0441\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u043D\u0442\u0435\u043B\u043B\u0435\u043A\u0442.")), /*#__PURE__*/React.createElement("div", {
    className: "rgrid"
  }, AREAS.map(a => /*#__PURE__*/React.createElement("article", {
    key: a.no,
    className: "exp-card exp-card--hard exp-card--interactive rcard"
  }, /*#__PURE__*/React.createElement("span", {
    className: "rcard__no"
  }, a.no, " / 03"), /*#__PURE__*/React.createElement("h3", null, a.t), /*#__PURE__*/React.createElement("p", null, a.d), /*#__PURE__*/React.createElement("div", {
    className: "rcard__foot"
  }, /*#__PURE__*/React.createElement("span", {
    className: "exp-badge"
  }, a.tag), /*#__PURE__*/React.createElement("span", null, a.status, " ", /*#__PURE__*/React.createElement("span", {
    className: "arr",
    style: {
      display: 'inline-flex'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-up-right",
    size: 14
  })))))))));
}

/* ---- Telemetry band ---- */
const STATS = [{
  n: '48',
  s: 'Исследователей'
}, {
  n: '12',
  s: 'Публикаций / год'
}, {
  n: '5K',
  s: 'GPU в кластере',
  em: true
}, {
  n: '99.98',
  s: '% uptime обучения'
}];
function Telemetry() {
  return /*#__PURE__*/React.createElement("section", {
    className: "band band--dark exp-dark",
    id: "lab"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap"
  }, /*#__PURE__*/React.createElement("div", {
    className: "head",
    style: {
      marginBottom: 56
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "exp-label"
  }, /*#__PURE__*/React.createElement("span", {
    className: "exp-label__tick"
  }, "\u258D"), "\u0422\u0435\u043B\u0435\u043C\u0435\u0442\u0440\u0438\u044F \u043B\u0430\u0431\u043E\u0440\u0430\u0442\u043E\u0440\u0438\u0438"), /*#__PURE__*/React.createElement("h2", {
    style: {
      color: '#fff'
    }
  }, "\u041C\u0430\u0441\u0448\u0442\u0430\u0431 \u043A\u0430\u043A", /*#__PURE__*/React.createElement("br", null), "\u0438\u0441\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u0441\u043A\u0438\u0439 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442")), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'var(--ink-400)'
    }
  }, "\u0421\u043E\u0431\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F \u0432\u044B\u0447\u0438\u0441\u043B\u0438\u0442\u0435\u043B\u044C\u043D\u0430\u044F \u0438\u043D\u0444\u0440\u0430\u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0430 \u2014 \u0443\u0441\u043B\u043E\u0432\u0438\u0435 \u0440\u0430\u0431\u043E\u0442\u044B \u043D\u0430 \u0444\u0440\u043E\u043D\u0442\u0438\u0440\u0435, \u0430 \u043D\u0435 \u0441\u0442\u0430\u0442\u044C\u044F \u0440\u0430\u0441\u0445\u043E\u0434\u043E\u0432.")), /*#__PURE__*/React.createElement("div", {
    className: "telem"
  }, STATS.map((x, i) => /*#__PURE__*/React.createElement("div", {
    className: "telem__cell",
    key: i
  }, /*#__PURE__*/React.createElement("div", {
    className: "telem__n"
  }, x.em ? /*#__PURE__*/React.createElement("em", null, x.n) : x.n), /*#__PURE__*/React.createElement("div", {
    className: "telem__l"
  }, x.s))))));
}

/* ---- Publications ---- */
const PUBS = [{
  d: '2026.05',
  t: 'Latent World Models for Long-Horizon Planning',
  tag: 'World Models'
}, {
  d: '2026.03',
  t: 'Sim-to-Real Transfer без разметки среды',
  tag: 'Embodied AI'
}, {
  d: '2026.01',
  t: 'Масштабирование инференса на собственных ускорителях',
  tag: 'Compute'
}, {
  d: '2025.11',
  t: 'Эмерджентное планирование в воплощённых агентах',
  tag: 'Embodied AI'
}];
function Publications() {
  return /*#__PURE__*/React.createElement("section", {
    className: "band",
    id: "publications",
    style: {
      paddingTop: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap"
  }, /*#__PURE__*/React.createElement("div", {
    className: "head"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "exp-label"
  }, /*#__PURE__*/React.createElement("span", {
    className: "exp-label__tick"
  }, "\u258D"), "\u041F\u0443\u0431\u043B\u0438\u043A\u0430\u0446\u0438\u0438"), /*#__PURE__*/React.createElement("h2", null, "\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0435 \u0440\u0430\u0431\u043E\u0442\u044B")), /*#__PURE__*/React.createElement("a", {
    className: "exp-btn exp-btn--ghost exp-btn--sm",
    href: "#"
  }, "\u0412\u0441\u0435 \u043F\u0443\u0431\u043B\u0438\u043A\u0430\u0446\u0438\u0438 ", /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-right",
    size: 15
  }))), /*#__PURE__*/React.createElement("div", null, PUBS.map((p, i) => /*#__PURE__*/React.createElement("a", {
    className: "pub",
    href: "#",
    key: i
  }, /*#__PURE__*/React.createElement("span", {
    className: "pub__date"
  }, p.d), /*#__PURE__*/React.createElement("span", {
    className: "pub__title"
  }, p.t), /*#__PURE__*/React.createElement("span", {
    className: "pub__tag exp-badge"
  }, p.tag), /*#__PURE__*/React.createElement("span", {
    className: "pub__arr"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-up-right",
    size: 18
  })))))));
}

/* ---- CTA band ---- */
function CtaBand({
  onAccess
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: "cta-band",
    id: "careers"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap cta-band__in"
  }, /*#__PURE__*/React.createElement("h2", null, "\u0420\u0430\u0431\u043E\u0442\u0430\u0439\u0442\u0435 \u043D\u0430", /*#__PURE__*/React.createElement("br", null), "\u0444\u0440\u043E\u043D\u0442\u0438\u0440\u0435"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      maxWidth: 420
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      color: 'var(--ink-900)',
      fontSize: 17,
      lineHeight: 1.5,
      fontWeight: 500
    }
  }, "\u041C\u044B \u0438\u0449\u0435\u043C \u0438\u0441\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u0442\u0435\u043B\u0435\u0439 \u0438 \u0438\u043D\u0436\u0435\u043D\u0435\u0440\u043E\u0432, \u0433\u043E\u0442\u043E\u0432\u044B\u0445 \u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0438 \u0440\u0435\u0448\u0430\u0442\u044C \u0437\u0430\u0434\u0430\u0447\u0438, \u0443 \u043A\u043E\u0442\u043E\u0440\u044B\u0445 \u0435\u0449\u0451 \u043D\u0435\u0442 \u0443\u0447\u0435\u0431\u043D\u0438\u043A\u0430."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "exp-btn exp-btn--primary exp-btn--lg",
    onClick: onAccess
  }, "\u041E\u0442\u043A\u0440\u044B\u0442\u044B\u0435 \u043F\u043E\u0437\u0438\u0446\u0438\u0438"), /*#__PURE__*/React.createElement("a", {
    className: "exp-btn exp-btn--secondary exp-btn--lg",
    href: "#",
    style: {
      borderColor: 'var(--ink-900)'
    }
  }, "\u041D\u0430\u043F\u0438\u0441\u0430\u0442\u044C \u043D\u0430\u043C")))));
}

/* ---- Footer ---- */
function Footer() {
  return /*#__PURE__*/React.createElement("footer", {
    className: "exp-dark"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap"
  }, /*#__PURE__*/React.createElement("div", {
    className: "foot__top"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 320
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    size: 30
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'var(--ink-400)',
      fontSize: 14,
      lineHeight: 1.55,
      marginTop: 18
    }
  }, "\u0418\u0441\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u0441\u043A\u0430\u044F \u043B\u0430\u0431\u043E\u0440\u0430\u0442\u043E\u0440\u0438\u044F \u043C\u0438\u0440\u043E\u0432\u044B\u0445 \u043C\u043E\u0434\u0435\u043B\u0435\u0439, \u0432\u043E\u043F\u043B\u043E\u0449\u0451\u043D\u043D\u043E\u0433\u043E \u0438\u043D\u0442\u0435\u043B\u043B\u0435\u043A\u0442\u0430 \u0438 \u043F\u0443\u0442\u0438 \u043A AGI.")), /*#__PURE__*/React.createElement("div", {
    className: "foot__cols"
  }, /*#__PURE__*/React.createElement("div", {
    className: "foot__col"
  }, /*#__PURE__*/React.createElement("h4", null, "\u0418\u0441\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u043D\u0438\u044F"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "\u041C\u0438\u0440\u043E\u0432\u044B\u0435 \u043C\u043E\u0434\u0435\u043B\u0438"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "\u0412\u043E\u043F\u043B\u043E\u0449\u0451\u043D\u043D\u044B\u0439 \u0418\u0418"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "\u0412\u044B\u0447\u0438\u0441\u043B\u0435\u043D\u0438\u044F")), /*#__PURE__*/React.createElement("div", {
    className: "foot__col"
  }, /*#__PURE__*/React.createElement("h4", null, "\u041B\u0430\u0431\u043E\u0440\u0430\u0442\u043E\u0440\u0438\u044F"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "\u041E \u043D\u0430\u0441"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "\u041F\u0443\u0431\u043B\u0438\u043A\u0430\u0446\u0438\u0438"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "\u041A\u0430\u0440\u044C\u0435\u0440\u0430")), /*#__PURE__*/React.createElement("div", {
    className: "foot__col"
  }, /*#__PURE__*/React.createElement("h4", null, "\u041A\u043E\u043D\u0442\u0430\u043A\u0442"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "press@expansia.ai"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "research@expansia.ai"), /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, "\u041C\u043E\u0441\u043A\u0432\u0430")))), /*#__PURE__*/React.createElement("div", {
    className: "foot__bottom"
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 2026 \u042D\u041A\u0421\u041F\u0410\u041D\u0421\u0418\u042F / EXPANSIA"), /*#__PURE__*/React.createElement("span", null, "R&D \xB7 LAB-02 \xB7 55.7558\xB0 N, 37.6173\xB0 E"))));
}

/* ---- Access modal ---- */
function AccessModal({
  onClose
}) {
  const [sent, setSent] = useState(false);
  return /*#__PURE__*/React.createElement("div", {
    className: "ov",
    onClick: onClose
  }, /*#__PURE__*/React.createElement("div", {
    className: "modal",
    style: {
      position: 'relative'
    },
    onClick: e => e.stopPropagation()
  }, /*#__PURE__*/React.createElement("button", {
    className: "modal__x",
    onClick: onClose,
    "aria-label": "\u0417\u0430\u043A\u0440\u044B\u0442\u044C"
  }, "\xD7"), sent ? /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      padding: '20px 4px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 52,
      height: 52,
      background: 'var(--orange-500)',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: '2px solid var(--ink-900)',
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 26,
    color: "var(--ink-900)"
  })), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 800,
      fontSize: 24,
      margin: '0 0 8px',
      letterSpacing: '-.02em'
    }
  }, "\u0417\u0430\u044F\u0432\u043A\u0430 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0430"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: 'var(--ink-500)',
      fontSize: 14,
      lineHeight: 1.5,
      margin: 0
    }
  }, "\u041C\u044B \u0441\u0432\u044F\u0436\u0435\u043C\u0441\u044F \u0441 \u0432\u0430\u043C\u0438 \u043F\u043E \u0440\u0430\u0431\u043E\u0447\u0435\u0439 \u043F\u043E\u0447\u0442\u0435 \u0432 \u0442\u0435\u0447\u0435\u043D\u0438\u0435 \u043D\u0435\u0441\u043A\u043E\u043B\u044C\u043A\u0438\u0445 \u0434\u043D\u0435\u0439.")) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
    className: "exp-label"
  }, /*#__PURE__*/React.createElement("span", {
    className: "exp-label__tick"
  }, "\u258D"), "\u0414\u043E\u0441\u0442\u0443\u043F \u043A \u043B\u0430\u0431\u043E\u0440\u0430\u0442\u043E\u0440\u0438\u0438"), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 800,
      fontSize: 26,
      margin: '12px 0 22px',
      letterSpacing: '-.02em'
    }
  }, "\u0417\u0430\u043F\u0440\u043E\u0441\u0438\u0442\u044C \u0434\u043E\u0441\u0442\u0443\u043F"), /*#__PURE__*/React.createElement("form", {
    onSubmit: e => {
      e.preventDefault();
      setSent(true);
    },
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "exp-field"
  }, /*#__PURE__*/React.createElement("label", {
    className: "exp-field__label"
  }, "\u0418\u043C\u044F"), /*#__PURE__*/React.createElement("input", {
    className: "exp-input",
    required: true,
    placeholder: "\u0418\u043C\u044F \u0424\u0430\u043C\u0438\u043B\u0438\u044F"
  })), /*#__PURE__*/React.createElement("div", {
    className: "exp-field"
  }, /*#__PURE__*/React.createElement("label", {
    className: "exp-field__label"
  }, "\u0420\u0430\u0431\u043E\u0447\u0430\u044F \u043F\u043E\u0447\u0442\u0430"), /*#__PURE__*/React.createElement("input", {
    className: "exp-input",
    type: "email",
    required: true,
    placeholder: "you@company.com"
  })), /*#__PURE__*/React.createElement("div", {
    className: "exp-field"
  }, /*#__PURE__*/React.createElement("label", {
    className: "exp-field__label"
  }, "\u041D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0438\u043D\u0442\u0435\u0440\u0435\u0441\u0430"), /*#__PURE__*/React.createElement("input", {
    className: "exp-input",
    placeholder: "World Models / Embodied AI / Compute"
  })), /*#__PURE__*/React.createElement("label", {
    className: "exp-check",
    style: {
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    required: true
  }), /*#__PURE__*/React.createElement("span", {
    className: "exp-check__box"
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 20 20",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M4 10.5l4 4 8-9",
    stroke: "currentColor",
    strokeLinecap: "square"
  }))), /*#__PURE__*/React.createElement("span", {
    className: "exp-check__label"
  }, "\u0421\u043E\u0433\u043B\u0430\u0441\u0435\u043D \u043D\u0430 \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0443 \u0434\u0430\u043D\u043D\u044B\u0445")), /*#__PURE__*/React.createElement("button", {
    type: "submit",
    className: "exp-btn exp-btn--accent exp-btn--md",
    style: {
      marginTop: 6
    }
  }, "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0437\u0430\u044F\u0432\u043A\u0443")))));
}

/* ---- App ---- */
function App() {
  const [access, setAccess] = useState(false);
  const open = () => setAccess(true);
  useEffect(() => {
    if (window.lucide) window.lucide.createIcons();
  });
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Nav, {
    onAccess: open
  }), /*#__PURE__*/React.createElement(Hero, {
    onAccess: open
  }), /*#__PURE__*/React.createElement(Research, null), /*#__PURE__*/React.createElement(Telemetry, null), /*#__PURE__*/React.createElement(Publications, null), /*#__PURE__*/React.createElement(CtaBand, {
    onAccess: open
  }), /*#__PURE__*/React.createElement(Footer, null), access && /*#__PURE__*/React.createElement(AccessModal, {
    onClose: () => setAccess(false)
  }));
}
ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(App, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/site/site.app.js", error: String((e && e.message) || e) }); }

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.MonoLabel = __ds_scope.MonoLabel;

__ds_ns.Switch = __ds_scope.Switch;

})();
