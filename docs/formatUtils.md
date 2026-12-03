# FormatUtils

The `formatUtils` API formats numbers and weights.

## Table of Contents

- [**formatNumber()**](#formatNumber)
- [**formatWeight()**](#formatWeight)

---

### formatNumber()<a id='formatNumber'></a>

Formats a number using [`Intl.NumberFormat`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat).

**Parameters:**

- **`value`** (`number | bigint`): The number to format.
- **`options`** (optional): An `Intl.NumberFormatOptions` object with an additional `locale` property.
  - **`locale`** (`string | string[]`, default: `"el-GR"`): A locale or ordered list of locale fallbacks.
  - All other options are passed to `Intl.NumberFormat`, including `style`, `currency` and `maximumFractionDigits`.

**Return Type**: `string`. Invalid locales or options can throw errors from `Intl.NumberFormat`.

```js
formatNumber(1234567.89); // "1.234.567,89"
formatNumber(1234.56, { locale: "en-US", style: "currency", currency: "USD" }); // "$1,234.56"
```

---

### formatWeight()<a id='formatWeight'></a>

Formats a weight value with a localized unit name or symbol.

**Parameters:**

- **`value`** (`number`): The weight value.
- **`options`** (optional):
  - **`type`** (default: `"pound"`): One of `"pound"`, `"centigram"`, `"carat"`, `"dram"`, `"gram"`, `"grain"`, `"hectogram"`, `"kilogram"`, `"kilonewton"`, `"milligram"`, `"nanogram"`, `"ounce"` or `"ton"`.
  - **`locale`** (`"el" | "en"`, default: `"el"`): The unit's language.
  - **`format`** (`"full" | "short"`, default: `"full"`): The full unit name or short symbol.
  - **`withInternational`** (`boolean`, default: `false`): Append the international symbol in parentheses. This option is not allowed with `"short"` format.

Full format uses the singular unit name only when `value` is exactly `1`; otherwise it uses the plural.

**Return Type**: `string`.

```js
formatWeight(1, { type: "kilogram", locale: "en" }); // "1 kilogram"
formatWeight(2, { type: "kilogram", locale: "en", withInternational: true }); // "2 kilograms (kg)"
formatWeight(2, { type: "kilogram", format: "short" }); // "2 kg"
```
