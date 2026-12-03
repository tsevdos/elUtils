# ValidationUtils

The `validationUtils` API validates Greek postal codes, VAT numbers, AMKA numbers and phone numbers. These checks do not verify that an identifier has actually been issued or is currently in use, except that postal codes are checked against the library's data.

## Table of Contents

- [**isValidPostalCode()**](#isValidPostalCode)
- [**validatePostalCode()**](#validatePostalCode) (deprecated)
- [**isValidVATNumber()**](#isValidVATNumber)
- [**validateVATNumber()**](#validateVATNumber) (deprecated)
- [**isValidAMKA()**](#isValidAMKA)
- [**validateAMKA()**](#validateAMKA) (deprecated)
- [**isValidMobilePhone()**](#isValidMobilePhone)
- [**isValidLandlinePhone()**](#isValidLandlinePhone)
- [**isValidPhone()**](#isValidPhone)

---

### isValidPostalCode()<a id='isValidPostalCode'></a>

Checks whether a postal code exists in the library's postal-code data.

**Parameter**: `postalCode` (`string`) — the postal code to check. It must match the stored value exactly; spaces are not stripped.

**Return Type**: `boolean`.

```js
isValidPostalCode("17562"); // true
isValidPostalCode("12345"); // false
```

---

### validatePostalCode()<a id='validatePostalCode'></a>

**Deprecated:** Use [isValidPostalCode()](#isValidPostalCode) instead. This alias has the same `string` parameter and `boolean` return value and will be removed in a future version.

---

### isValidVATNumber()<a id='isValidVATNumber'></a>

Checks a Greek VAT number (AFM) for exactly nine numeric digits, a nonzero value and a valid checksum.

**Parameter**: `vatNumberInput` (`string | number`) — the VAT number. Use a string to preserve leading zeros.

**Return Type**: `boolean`.

```js
isValidVATNumber("011111111"); // true
isValidVATNumber("000000000"); // false
```

---

### validateVATNumber()<a id='validateVATNumber'></a>

**Deprecated:** Use [isValidVATNumber()](#isValidVATNumber) instead. This alias has the same `string | number` parameter and `boolean` return value and will be removed in a future version.

---

### isValidAMKA()<a id='isValidAMKA'></a>

Checks an AMKA for eleven digits, an encoded date and a valid Luhn checksum. An all-zero value is rejected. The date check interprets the two-digit year as 1900–1999, so dates such as 29 February 2000 are rejected even though they are valid birth dates.

**Parameter**: `amka` (`string | number`) — the AMKA number. Use a string to preserve leading zeros.

**Return Type**: `boolean`.

```js
isValidAMKA("01012488886"); // true
isValidAMKA("00000000000"); // false
```

---

### validateAMKA()<a id='validateAMKA'></a>

**Deprecated:** Use [isValidAMKA()](#isValidAMKA) instead. This alias has the same `string | number` parameter and `boolean` return value and will be removed in a future version.

---

### isValidMobilePhone()<a id='isValidMobilePhone'></a>

Checks a Greek mobile number. It accepts a ten-digit number beginning with `69`, optionally prefixed with `+30` or `0030`. Whitespace, dashes, parentheses and dots are ignored.

**Parameter**: `mobilePhone` (`string | number`) — the number to check.

**Return Type**: `boolean`.

```js
isValidMobilePhone("+30 691 234 5678"); // true
```

---

### isValidLandlinePhone()<a id='isValidLandlinePhone'></a>

Checks a ten-digit Greek landline number against the library's supported area codes: `210`, `231`, `261`, `281`, `241`, `224`, `282`, `242`, `266` and `265`. Whitespace, dashes, parentheses and dots are ignored.

**Parameters:**

- **`landLinePhone`** (`string | number`): The number to check.
- **`withPrefix`** (`boolean`, optional, default: `true`): Allows an optional `+30` or `0030` prefix. When `false`, prefixes are rejected.

**Return Type**: `boolean`.

```js
isValidLandlinePhone("+30 210 123 4567"); // true
isValidLandlinePhone("+302101234567", false); // false
```

---

### isValidPhone()<a id='isValidPhone'></a>

Checks whether a number passes either [isValidMobilePhone()](#isValidMobilePhone) or [isValidLandlinePhone()](#isValidLandlinePhone) with its default options.

**Parameter**: `phone` (`string | number`) — the number to check.

**Return Type**: `boolean`.
