# DateUtils

> The **`dateUtils`** module provides functions for retrieving date-related data such as days, months, quarters, and eras. It also includes a function for fetching Greek holidays for a specific year.

Returned arrays and holiday objects are frozen at runtime and readonly in TypeScript. To modify a result,
make a copy first: use `[...getDays()]` for day names or `getHolidays("2026").map((holiday) => ({ ...holiday }))`
for holidays.

## Table of Contents

- [**getDays()**](#getDays)
- [**getMonths()**](#getMonths)
- [**getQuarters()**](#getQuarters)
- [**getEras()**](#getEras)
- [**getHolidays()**](#getHolidays)

---

### getDays()<a id='getDays'></a>

**Description**: Retrieves an array of localized day names.

**Parameters:**

**`options`** (optional): An object specifying the options for retrieval.

- **`locale`** (optional, default: "el"): The locale for the day names ("el" for Greek, "en" for English).
- **`format`** (optional, default: "full"): The format of the day names ("full", "short", or "min").

**Return Type**: A readonly array of day names based on the specified format.

```js
getDays({ locale: "en", format: "short" }); // ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
```

---

### getMonths()<a id='getMonths'></a>

**Description**: Retrieves an array of localized month names.

**Parameters:**

**`options`** (optional): An object specifying the options for retrieval.

- **`locale`** (optional, default: "el"): The locale for the month names ("el" for Greek, "en" for English).
- **`format`** (optional, default: "full"): The format of the month names ("full", "short", "min", or "alternative").

The `"alternative"` format uses the genitive form in Greek (for example, `Ιανουαρίου`).
In English it is the same as `"full"`.

**Return Type**: A readonly array of month names based on the specified format.

```js
getMonths({ locale: "el", format: "alternative" })[0]; // "Ιανουαρίου"
```

---

### getQuarters()<a id='getQuarters'></a>

**Description**: Retrieves an array of localized quarter names.

**Parameters:**

**`options`** (optional): An object specifying the options for retrieval.

- **`locale`** (optional, default: "el"): The locale for the quarter names ("el" for Greek, "en" for English).
- **`format`** (optional, default: "full"): The format of the quarter names ("full" or "short").

**Return Type**: A readonly array of quarter names based on the specified format.

```js
getQuarters({ locale: "en", format: "short" }); // ["Q1", "Q2", "Q3", "Q4"]
```

---

### getEras()<a id='getEras'></a>

**Description**: Retrieves an array of localized era names.

**Parameters:**

**`options`** (optional): An object specifying the options for retrieval.

- **`locale`** (optional, default: "el"): The locale for the era names ("el" for Greek, "en" for English).
- **`format`** (optional, default: "full"): The format of the era names ("full" or "short").

**Return Type**: A readonly array of era names based on the specified format.

```js
getEras({ locale: "en", format: "short" }); // ["BC", "AD"]
```

---

### getHolidays()<a id='getHolidays'></a>

**Description**: Retrieves an array of Greek holidays.

**Parameters:**

**`year`** (`string`): The year for which to calculate Greek holidays, for example `"2026"`.

**`options`** (optional): An object specifying the options for retrieval.

- **`locale`** (optional, default: "el"): The locale for the holiday names ("el" for Greek, "en" for English).

**Return Type**: A readonly array of fixed-date and movable holidays, sorted by date. Each holiday includes:

- `date`: A string representing the date of the holiday in the format `YYYY-MM-DD`.
- `name`: The name of the holiday in Greek or English based on the specified locale.

```js
getHolidays("2026", { locale: "en" })[0]; // { date: "2026-01-01", name: "New Year's Day" }
```
