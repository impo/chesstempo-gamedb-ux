// Stylelint: correctness and this project's conventions. Formatting is
// Prettier's (npm run format).
export default {
  extends: ["stylelint-config-standard-scss"],
  plugins: ["stylelint-plugin-logical-css"],
  rules: {
    // Partials use the --ctux-* custom properties from _tokens.scss, never
    // raw colors (_tokens.scss is exempt, below).
    "color-no-hex": true,
    "color-named": "never",
    // Custom properties, declared or read: our own --ctux-*, BeerCSS's
    // private variables (--_size, --_input…), and the site's theme and
    // dialog variables listed here. A new site variable joins the list.
    "custom-property-pattern": [
      "^(ctux-[a-z0-9-]+|_[a-z]+|primary|secondary|tertiary|background|outline(-variant)?|surface-container-high|left|right)$",
      {
        message: (name) => `Custom property "${name}": ours use --ctux-; a site variable goes in stylelint.config.mjs`,
      },
    ],
    // Logical properties and values (width → inline-size…). Chrome has no
    // overflow-block / overflow-inline.
    "logical-css/require-logical-properties": [true, { ignore: ["overflow-x", "overflow-y"] }],
    "logical-css/require-logical-keywords": true,
    "logical-css/require-logical-units": true,
    // The site's class names are theirs (.Apage, .ct-pieceClass).
    "selector-class-pattern": null,
    "selector-type-no-unknown": [true, { ignore: ["custom-elements"] }],
    // Private (_name) Sass members are allowed.
    "scss/at-function-pattern": "^_?[a-z][a-z0-9-]*$",
    "scss/at-mixin-pattern": "^_?[a-z][a-z0-9-]*$",
    // Rules here match or outrank the site's on purpose; order follows
    // the page, not specificity.
    "no-descending-specificity": null,
    // Areas and tracks read better apart than as one grid-template.
    "declaration-block-no-redundant-longhand-properties": [true, { ignoreShorthands: ["grid-template"] }],
    // WCAG's luminance constants (_functions.scss) have five decimals.
    "number-max-precision": 5,
    // Blank lines are left to the author: a comment sits directly on the
    // declaration it explains.
    "at-rule-empty-line-before": null,
    "comment-empty-line-before": null,
    "custom-property-empty-line-before": null,
    "declaration-empty-line-before": null,
    "rule-empty-line-before": null,
    "scss/double-slash-comment-empty-line-before": null,
    "scss/dollar-variable-empty-line-before": null,
  },
  overrides: [{ files: ["src/_tokens.scss"], rules: { "color-no-hex": null } }],
};
