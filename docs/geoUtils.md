# GeoUtils

> The **`geoUtils`** module provides functions for accessing geographic and administrative data. All these data are available **both in greek and english languages**.

All returned arrays and objects, including nested data, are deeply frozen at runtime and readonly in TypeScript.
Results may share immutable snapshots. To modify data, create a mutable copy of every array and object you intend to change:

```ts
const cities = getCities().map((city) => ({
  ...city,
  coordinates: [...city.coordinates],
  relations: { ...city.relations },
}));
```

## Table of Contents

- [**getAdministrativeRegions()**](#getAdministrativeRegions)
- [**getAdministrativeRegionById()**](#getAdministrativeRegionById)
- [**getAdministrativeRegionByIsoCode()**](#getAdministrativeRegionByIsoCode)
- [**getAdministrativeUnits()**](#getAdministrativeUnits)
- [**getAdministrativeUnitById()**](#getAdministrativeUnitById)
- [**getMunicipalities()**](#getMunicipalities)
- [**getCities()**](#getCities)
- [**searchCityByName()**](#searchCityByName)
- [**getCityById()**](#getCityById)
- [**getCityAdministrativeDivision()**](#getCityAdministrativeDivision)
- [**getGeographicRegions()**](#getGeographicRegions)
- [**getGeographicRegionById()**](#getGeographicRegionById)
- [**getPrefectures()**](#getPrefectures)
- [**getPrefectureById()**](#getPrefectureById)
- [**getAllPostalCodes()**](#getAllPostalCodes)
- [**findByPostalCode()**](#findByPostalCode)
- [**getAllTaxOffices()**](#getAllTaxOffices)
- [**getTaxOfficeById()**](#getTaxOfficeById)
- [**getTaxOfficesByRegionId()**](#getTaxOfficesByRegionId)
- [**getTaxOfficesByUnitId()**](#getTaxOfficesByUnitId)
- [**getTaxOfficesByMunicipalityId()**](#getTaxOfficesByMunicipalityId)
- [**getTaxOfficesByPostalCode()**](#getTaxOfficesByPostalCode)
- [**searchTaxOffice()**](#searchTaxOffice)
- [**getCountries()**](#getCountries)
- [**searchCountryByName()**](#searchCountryByName)
- [**getCountry()**](#getCountry)

## Regions explanation

The geoUtils functions provide several kinds of geographic data:

1. [**Administrative regions (περιφέρειες) of Greece**](#administrative-regions). Use these functions if you want to work with the current administrative regions and their sub-divisions.
2. [**Geographic regions of Greece**](#geographic-regions). Use these functions to get the geographic regions.
3. [**Prefectures (νομοί ή νομαρχίες) of Greece**](#prefectures). Use these functions to access Greece old administrative division system.
4. [**Postal codes**](#postal-codes).

Below you can learn more details regarding all these available geo data.

## [Administrative regions (περιφέρειες) of Greece](https://en.wikipedia.org/wiki/Regions_of_Greece)<a id='administrative-regions'></a>

The [**Kallikratis Programme**](https://en.wikipedia.org/wiki/Kallikratis_Programme) is seperating Greece in 13 regions (14 including Mount Athos). Each region (περιφέρεια) is further divided into regional units (περιφερειακές ενότητες), and each regional unit is further divided into municipalities (δήμους).

In a nutshel you can find the below data (available both greek and english languages):

- 13 regions of Greece (14 including Mount Athos)
- 74 regional units of Greece (75 including the Mount Athos)
- 332 municipalities

The following illustrative structure shows one region, one unit and one municipality. You can select the nesting level you need:

```js
const region = {
  id: 2,
  iso31662: "GR-B",
  name: "Central Macedonia",
  seat: "Thessaloniki",
  units: [
    {
      id: 13,
      name: "Chalkidiki",
      seat: "Polygyros",
      region: { id: 2, iso31662: "GR-B" },
      carPlatesPattern: ["XK*", "MA*"],
      municipalities: [
        {
          id: 59,
          name: "Kassandra",
          seat: "Kassandreia",
          regionAndUnit: { regionId: 2, regionIso31662: "GR-B", unitId: 13 },
        },
      ],
    },
  ],
};
```

The functions dealing with the administrative regions (περιφέρειες) are listed below:

- [**getAdministrativeRegions()**](#getAdministrativeRegions)
- [**getAdministrativeRegionById()**](#getAdministrativeRegionById)
- [**getAdministrativeRegionByIsoCode()**](#getAdministrativeRegionByIsoCode)
- [**getAdministrativeUnits()**](#getAdministrativeUnits)
- [**getAdministrativeUnitById()**](#getAdministrativeUnitById)
- [**getMunicipalities()**](#getMunicipalities)

## [Cities of Greece](https://en.wikipedia.org/wiki/Geographic_regions_of_Greece)<a id='cities'></a>

Currently we have included 51 cities in total. The `relations` property links the old prefectures system and the current [**Kallikratis Programme**](https://en.wikipedia.org/wiki/Kallikratis_Programme).

Each city has the following structure:

```js
const city = {
  id: 1,
  name: "Athens",
  coordinates: [23.726247807017884, 37.97521056577561],
  relations: {
    regionId: 9,
    regionIso31662: "GR-I",
    unitId: 42,
    municipalityId: 193,
    prefectureId: 1,
  },
};
```

The functions dealing with the cities are listed below:

- [**getCities()**](#getCities)
- [**searchCityByName()**](#searchCityByName)
- [**getCityById()**](#getCityById)
- [**getCityAdministrativeDivision()**](#getCityAdministrativeDivision)

## [Geographic regions of Greece](https://en.wikipedia.org/wiki/Geographic_regions_of_Greece)<a id='geographic-regions'></a>

The geographic regions, separates Greece in 9 regions.

Each region has the following structure:

```js
const geographicRegion = {
  id: 1,
  name: "Epirus",
  seat: "Ioannina",
  administrativeRegions: [{ id: 4, iso31662: "GR-D" }],
};
```

The functions dealing with the geographic regions are listed below:

- [**getGeographicRegions()**](#getGeographicRegions)
- [**getGeographicRegionById()**](#getGeographicRegionById)

## [Prefectures (νομοί ή νομαρχίες) of Greece](https://en.wikipedia.org/wiki/Prefectures_of_Greece)<a id='prefectures'></a>

Before [**Kallikratis reform**](https://en.wikipedia.org/wiki/Kallikratis_Programme), which entered into force on 1 January 2011, prefectures were the main administrative division. Prefectures were dividing Greece in 54 units (55 including Mount Athos). Keep in mind that "Attica" was a huge / big "prefecture" (υπερ-νομαρχία) that consistent from 4 independent prefectures ("Athens Prefecture" / "Νομός Αθηνών", "East Attica" / "Νομός Ανατολικής Αττικής", "West Attica" / "Νομός Δυτικής Αττικής" and "Piraeus" / "Νομός Πειραιά").

Each prefecture has the following structure:

```js
const prefecture = {
  "id": 49,
  "name": "Aetolia-Acarnania",
  "seat": "Messolonghi",
  "regionAndUnit": {
    "regionId": 7,
    "regionIso31662": "GR-G",
    "unitId": 32
  }
};
```

The functions dealing with the prefectures are listed below:

- [**getPrefectures()**](#getPrefectures)
- [**getPrefectureById()**](#getPrefectureById)

## [Postal codes](https://en.wikipedia.org/wiki/Postal_codes_in_Greece)<a id='postal-codes'></a>

Finally you can fetch data about any administrative region, regional unit and prefecture, by providing a valid postal code. Keep in mind that postal codes better matched with `prefectures` entities, because there were available before Kallikratis reform. This package is trying to include data both for the administrative regions and regional units as well, so if you find any mistakes feel free to contribute either with a PR and / or with an issue.

For `schema` information please find information above.

The functions dealing with postal codes is listed below:

- [**getAllPostalCodes()**](#getAllPostalCodes)
- [**findByPostalCode()**](#findByPostalCode)

## API

### getAdministrativeRegions()<a id='getAdministrativeRegions'></a>

**Description**: Retrieves administrative regions data.

**Parameters:**

**`options`** (optional): An object specifying the options for retrieval.

- **`locale`** (optional, default: "el"): The locale for the administrative regions data ("el" for Greek, "en" for English).
- **`includeMountAthos`** (optional, default: false): Whether to include Mount Athos region.
- **`level`** (optional, default: "municipality"): The level of detail to retrieve ("region", "unit", or "municipality").

**Return Type**: A readonly array of regions. At `"region"` level, regions omit `units`; at `"unit"` level, units omit `municipalities`.

**Example:**

```javascript
// Get all regions in Greek (default)
const regions = getAdministrativeRegions();

// Get all regions in English with Mount Athos
const regionsEN = getAdministrativeRegions({
  locale: "en",
  includeMountAthos: true,
  level: "region",
});
```

---

### getAdministrativeRegionById()<a id='getAdministrativeRegionById'></a>

**Description**: Retrieves a single administrative region's data.

**Parameters:**

**`options`**: An object specifying the options for retrieval.

- **`id`** (`number`): The ID of the administrative region.
- **`locale`** (optional, default: "el"): The locale for the administrative region data ("el" for Greek, "en" for English).
- **`includeMountAthos`** (optional, default: false): Whether to include Mount Athos region.
- **`level`** (optional, default: "municipality"): The level of detail to retrieve ("region", "unit", or "municipality").

**Return Type**: A region, with nesting determined by `level` as described under [getAdministrativeRegions()](#getAdministrativeRegions), or `undefined` if not found.

**Example:**

```javascript
// Get region with id 2 in Greek
const region = getAdministrativeRegionById({ id: 2 });

// Get region with id 2 in English with municipalities
const regionEN = getAdministrativeRegionById({
  id: 2,
  locale: "en",
  level: "municipality",
});
```

---

### getAdministrativeRegionByIsoCode()<a id='getAdministrativeRegionByIsoCode'></a>

**Description**: Retrieves an administrative region by its ISO code.

**Parameters:**

**`options`**: An object specifying the options for retrieval.

- **`isocode`** (`string`): The ISO code (ISO 3166-2) of the administrative region.
- **`locale`** (optional, default: "el"): The locale for the administrative region data ("el" for Greek, "en" for English).
- **`includeMountAthos`** (optional, default: false): Whether to include Mount Athos region.
- **`level`** (optional, default: "municipality"): The level of detail to retrieve ("region", "unit", or "municipality").

**Return Type**: A region, with nesting determined by `level` as described under [getAdministrativeRegions()](#getAdministrativeRegions), or `undefined` if not found.

> On this [**table**](https://en.wikipedia.org/wiki/ISO_316-2:GR) you can find **ALL** the available `ISO_3166-2` region codes.

**Example:**

```javascript
// Get region by ISO code in Greek (default)
const region = getAdministrativeRegionByIsoCode({ isocode: "GR-A" });
// Returns the region with id 1.

// Get region by ISO code in English with municipalities
const regionEN = getAdministrativeRegionByIsoCode({
  isocode: "GR-A",
  locale: "en",
  level: "municipality",
});
// Returns the region with id 1 in English.
```

---

### getAdministrativeUnits()<a id='getAdministrativeUnits'></a>

**Description**: Retrieves regional units data.

**Parameters:**

**`options`** (optional): An object specifying the options for retrieval.

- **`locale`** (optional, default: "el"): The locale for the administrative units data ("el" for Greek, "en" for English).
- **`includeMountAthos`** (optional, default: false): Whether to include Mount Athos region.
- **`level`** (optional, default: "municipality"): The level of detail to retrieve ("unit" or "municipality").

**Return Type**: A readonly array of units. At `"unit"` level, units omit `municipalities`.

**Example:**

```javascript
// Get all units in Greek (default)
const units = getAdministrativeUnits();
// Returns: [{ id: 1, name: "Δράμας", ... }]

// Get units in English without Mount Athos
const unitsEN = getAdministrativeUnits({
  locale: "en",
  includeMountAthos: false,
  level: "unit",
});
// Returns: [{ id: 1, name: "Drama", ... }]
```

---

### getAdministrativeUnitById()<a id='getAdministrativeUnitById'></a>

**Description**: Retrieves a regional unit (`Unit`) by its ID.

**Parameters:**

**`options`**: An object specifying the options for retrieval.

- **`id`** (`number`): The ID of the administrative unit.
- **`locale`** (optional, default: "el"): The locale for the administrative unit data ("el" for Greek, "en" for English).
- **`includeMountAthos`** (optional, default: false): Whether to include Mount Athos region.
- **`level`** (optional, default: "municipality"): The level of detail to retrieve ("unit" or "municipality").

**Return Type**: A unit, with nesting determined by `level`, or `undefined` if not found.

**Example:**

```javascript
// Get unit by id in Greek (default)
const unit = getAdministrativeUnitById({ id: 13 });
// Returns the Chalkidiki regional unit in Greek.

// Get unit in English with municipalities
const unitEN = getAdministrativeUnitById({
  id: 13,
  locale: "en",
  level: "municipality",
});
// Returns: { id: 13, name: "Chalkidiki", ... }
```

---

### getMunicipalities()<a id='getMunicipalities'></a>

**Description**: Retrieves municipality data.

**Parameters:**

**`options`** (optional): An object specifying the options for retrieval.

- **`locale`** (optional, default: "el"): The locale for the municipality data ("el" for Greek, "en" for English).

**Return Type**: A readonly array of `Municipality` objects. Mount Athos is not included.

**Example:**

```javascript
// Get all municipalities in Greek (default)
const municipalities = getMunicipalities();
// Returns municipalities in Greek.

// Get municipalities in English
const municipalitiesEN = getMunicipalities({ locale: "en" });
// Returns municipalities in English.
```

---

### getCities()<a id='getCities'></a>

**Description**: Retrieves cities data.

**Parameters:**

**`options`** (optional): An object specifying the options for retrieval.

- **`locale`** (optional, default: "el"): The locale for the city data ("el" for Greek, "en" for English).

**Return Type**: A readonly array of `City` objects.

**Example:**

```javascript
// Get all cities in Greek (default)
const cities = getCities();
// Returns: [{ id: 1, name: "Αθήνα", ... }]

// Get cities in English
const citiesEN = getCities({ locale: "en" });
// Returns: [{ id: 1, name: "Athens", ... }]
```

---

### searchCityByName()<a id='searchCityByName'></a>

**Description**: Searches for cities by searchTerm in a specified locale.

**Parameters:**

**`options`**: An object specifying the options for retrieval.

- **`searchTerm`** (`string`, required): The substring to find in city names.
- **`locale`** (optional, default: "el"): The locale for the city data ("el" for Greek, "en" for English).

Greek searches ignore accents and selected punctuation; English searches are case-insensitive. An empty term matches all cities.

**Return Type**: A readonly array of `City` objects, or `null` if nothing matches.

**Example:**

```javascript
// Search cities in Greek (default)
const cities = searchCityByName({ searchTerm: "Αθήνα" });
// Returns matching Greek city names.

// Search cities in English
const citiesEN = searchCityByName({ searchTerm: "Athens", locale: "en" });
// Returns matching English city names.
```

---

### getCityById()<a id='getCityById'></a>

**Description**: Retrieves city by its ID.

**Parameters:**

**`options`**: An object specifying the options for retrieval.

- **`id`** (`number`): The ID of the city.
- **`locale`** (optional, default: "el"): The locale for the city data ("el" for Greek, "en" for English).

**Return Type**: A `City` object, or `undefined` if not found.

**Example:**

```javascript
// Get city by id in Greek (default)
const city = getCityById({ id: 1 });
// Returns Athens in Greek.

// Get city in English
const cityEN = getCityById({ id: 1, locale: "en" });
// Returns Athens in English.
```

---

### getCityAdministrativeDivision()<a id='getCityAdministrativeDivision'></a>

**Description**: Retrieves the requested administrative division associated with a city.

**Parameters:**

**`options`**: An object specifying the options for retrieval.

- **`cityId`** (`number`): The ID of the city.
- **`locale`** (optional, default: "el"): The locale for the city data ("el" for Greek, "en" for English).
- **`entity`** (`"region" | "unit" | "prefecture"`): The division to retrieve.

**Return Type**: A region without units, a unit without municipalities, or a prefecture; `undefined` if the city or division is not found.

**Example:**

```javascript
// Get city's region data in Greek (default)
const cityRegion = getCityAdministrativeDivision({ cityId: 1, entity: "region" });
// Returns the region of Attica.

// Get the city's regional unit in English
const cityUnitEN = getCityAdministrativeDivision({
  cityId: 1,
  locale: "en",
  entity: "unit",
});
// Returns the Central Athens regional unit.
```

---

### getGeographicRegions()<a id='getGeographicRegions'></a>

**Description**: Retrieves geographic regions data.

**Parameters:**

**`options`** (optional): An object specifying the options for retrieval.

- **`locale`** (optional, default: "el"): The locale for the geographic regions data ("el" for Greek, "en" for English).

**Return Type**: A readonly array of `GeographicRegion` objects.

**Example:**

```javascript
// Get all geographic regions in Greek (default)
const regions = getGeographicRegions();
// Returns: [{ id: 1, name: "Ήπειρος", ... }]

// Get geographic regions in English
const regionsEN = getGeographicRegions({ locale: "en" });
// Returns: [{ id: 1, name: "Epirus", ... }]
```

---

### getGeographicRegionById()<a id='getGeographicRegionById'></a>

**Description**: Retrieves a geographic region by its ID.

**Parameters:**

**`options`**: An object specifying the options for retrieval.

- **`id`** (`number`): The ID of the geographic region.
- **`locale`** (optional, default: "el"): The locale for the geographic region data ("el" for Greek, "en" for English).

**Return Type**: A `GeographicRegion` object, or `undefined` if not found.

**Example:**

```javascript
// Get geographic region by id in Greek (default)
const region = getGeographicRegionById({ id: 1 });
// Returns: { id: 1, name: "Ήπειρος", seat: "Ιωάννινα", ... }

// Get geographic region in English
const regionEN = getGeographicRegionById({ id: 1, locale: "en" });
// Returns: { id: 1, name: "Epirus", seat: "Ioannina", ... }
```

---

### getPrefectures()<a id='getPrefectures'></a>

**Description**: Retrieves prefectures data.

**Parameters:**

**`options`** (optional): An object specifying the options for retrieval.

- **`locale`** (optional, default: "el"): The locale for the prefectures data ("el" for Greek, "en" for English).
- **`includeMountAthos`** (optional, default: false): Whether to include Mount Athos prefecture.

**Return Type**: A readonly array of `Prefecture` objects.

**Example:**

```javascript
// Get all prefectures in Greek (default)
const prefectures = getPrefectures();
// Returns the prefectures in Greek.

// Get prefectures in English including Mount Athos
const prefecturesEN = getPrefectures({
  locale: "en",
  includeMountAthos: true,
});
// Returns the prefectures in English.
```

---

### getPrefectureById()<a id='getPrefectureById'></a>

**Description**: Retrieves a prefecture by its ID.

**Parameters:**

**`options`**: An object specifying the options for retrieval.

- **`id`** (`number`): The ID of the prefecture.
- **`locale`** (optional, default: "el"): The locale for the prefecture data ("el" for Greek, "en" for English).
- **`includeMountAthos`** (optional, default: false): Whether to include Mount Athos prefecture.

**Return Type**: A `Prefecture` object, or `undefined` if not found.

**Example:**

```javascript
// Get prefecture by id in Greek (default)
const prefecture = getPrefectureById({ id: 1 });
// Returns the Athens prefecture in Greek.

// Get prefecture in English
const prefectureEN = getPrefectureById({ id: 1, locale: "en" });
// Returns the Athens prefecture in English.
```

---

### getAllPostalCodes()<a id='getAllPostalCodes'></a>

**Description**: Retrieves all valid postal codes.

**Parameters:**

none

**Return Type**: A readonly array of postal-code strings.

**Example:**

```javascript
// Get all postal codes
const postalCodes = getAllPostalCodes();
// Returns the postal-code strings in the dataset.
```

---

### findByPostalCode()<a id='findByPostalCode'></a>

**Description**: Finds geographic entities (prefecture, region, or unit) by postal code.

**Parameters:**

**`postalCode`** (`string`): The postal code to search for.

**`options`** (optional): An object specifying additional options for retrieval.

- **`locale`** (default: "el"): The locale for the retrieved entity.
- **`entity`** (default: "prefecture"): The type of entity to retrieve ("prefecture", "region", or "unit").

**Return Type**: The corresponding `Prefecture`, region without units, or unit without municipalities; `undefined` if not found.

**Example:**

```javascript
// Find prefecture by postal code in Greek (default)
const result = findByPostalCode("10432");
// Returns the matching prefecture.

// Find region by postal code in English
const resultEN = findByPostalCode("10432", { locale: "en", entity: "region" });
// Returns: { id: 9, name: "Attica", ... }
```

---

### getAllTaxOffices()<a id='getAllTaxOffices'></a>

**Description**: Retrieves all tax offices.

**Parameters:**

**`options`** (optional): An object specifying additional options for retrieval.

- **`locale`** (default: "el"): The locale for the retrieved tax offices.

**Return Type**: A readonly array of `TaxOffice` objects.

**Example:**

```javascript
// Get all tax offices in Greek (default)
const taxOffices = getAllTaxOffices();
// Returns tax offices in Greek.

// Get all tax offices in English
const taxOfficesEN = getAllTaxOffices({ locale: "en" });
// Returns tax offices in English.
```

---

### getTaxOfficeById()<a id='getTaxOfficeById'></a>

**Description**: Retrieves a tax office by its ID.

**Parameters:**

**`options`** (required): An object specifying options for retrieval.

- **`id`** (`number`, required): The ID of the tax office to retrieve.
- **`locale`** (default: "el"): The locale for the retrieved tax office.

**Return Type**: The `TaxOffice` object corresponding to the given ID, or undefined if not found.

**Example:**

```javascript
// Get tax office by id in Greek (default)
const taxOffice = getTaxOfficeById({ id: 1 });
// Returns the Xanthi tax office in Greek.

// Get tax office in English
const taxOfficeEN = getTaxOfficeById({ id: 1, locale: "en" });
// Returns the Xanthi tax office in English.
```

---

### getTaxOfficesByRegionId()<a id='getTaxOfficesByRegionId'></a>

**Description**: Retrieves tax offices by their region ID.

**Parameters:**

**`options`** (required): An object specifying options for retrieval.

- **`id`** (`number`, required): The region ID to match.
- **`locale`** (default: "el"): The locale for the retrieved tax offices.

**Return Type**: A readonly array of matching `TaxOffice` objects, empty if none match.

**Example:**

```javascript
// Get tax offices by region id in Greek (default)
const taxOffices = getTaxOfficesByRegionId({ id: 9 });

// Get tax offices in English
const taxOfficesEN = getTaxOfficesByRegionId({ id: 9, locale: "en" });
```

---

### getTaxOfficesByUnitId()<a id='getTaxOfficesByUnitId'></a>

**Description**: Retrieves tax offices by their unit ID.

**Parameters:**

**`options`** (required): An object specifying options for retrieval.

- **`id`** (`number`, required): The unit ID to match.
- **`locale`** (default: "el"): The locale for the retrieved tax offices.

**Return Type**: A readonly array of matching `TaxOffice` objects, empty if none match.

**Example:**

```javascript
// Get tax offices by unit id in Greek (default)
const taxOffices = getTaxOfficesByUnitId({ id: 42 });

// Get tax offices in English
const taxOfficesEN = getTaxOfficesByUnitId({ id: 42, locale: "en" });
```

---

### getTaxOfficesByMunicipalityId()<a id='getTaxOfficesByMunicipalityId'></a>

**Description**: Retrieves tax offices by their municipality ID.

**Parameters:**

**`options`** (required): An object specifying options for retrieval.

- **`id`** (`number`, required): The municipality ID to match.
- **`locale`** (default: "el"): The locale for the retrieved tax offices.

**Return Type**: A readonly array of matching `TaxOffice` objects, empty if none match.

**Example:**

```javascript
// Get tax offices by municipality id in Greek (default)
const taxOffices = getTaxOfficesByMunicipalityId({ id: 193 });

// Get tax offices in English
const taxOfficesEN = getTaxOfficesByMunicipalityId({
  id: 193,
  locale: "en",
});
```

---

### getTaxOfficesByPostalCode()<a id='getTaxOfficesByPostalCode'></a>

**Description**: Retrieves tax offices that match the given postal code.

**Parameters:**

**`options`** (required): An object specifying options for retrieval.

- **`postalCode`** (`number`, required): The postal code to match. Unlike `findByPostalCode`, this function takes a number.
- **`locale`** (default: "el"): The locale for the retrieved tax offices.

**Return Type**: A readonly array of matching `TaxOffice` objects, empty if none match.

**Example:**

```javascript
// Get tax offices for postal code in Greek (default)
const taxOffices = getTaxOfficesByPostalCode({ postalCode: 11526 });

// Get tax offices in English
const taxOfficesEN = getTaxOfficesByPostalCode({
  postalCode: 11526,
  locale: "en",
});
```

---

### searchTaxOffice()<a id='searchTaxOffice'></a>

**Description**: Retrieves tax offices that match the given search term.

**Parameters:**

**`options`** (required): An object specifying options for retrieval.

- **`searchTerm`** (`string`, required): The substring to match in tax office names.
- **`locale`** (default: "el"): The locale for the retrieved tax offices.

Searches use Greek text normalization (including case-insensitive comparison). A blank or whitespace-only term returns an empty array.

**Return Type**: A readonly array of matching `TaxOffice` objects, or an empty array if nothing matches.

**Example:**

```javascript
// Search tax offices in Greek (default)
const results = searchTaxOffice({ searchTerm: "Αθηνών" });

// Search in English
const resultsEN = searchTaxOffice({
  searchTerm: "Athens",
  locale: "en",
});
```

---

### getCountries()<a id='getCountries'></a>

**Description**: Returns all the countries based on the provided options.

**Parameters:**

**`options`** (optional): An object containing the following properties:

- **`locale`** (default: "el"): The locale of the countries to return. Possible values: "el" | "en"

**Return Type**: A readonly array of `Country` objects containing names, ISO codes and other details.

**Example:**

```javascript
// Get all countries in Greek (default)
const countries = getCountries();

// Get all countries in English
const countriesEN = getCountries({ locale: "en" });
```

---

### searchCountryByName()<a id='searchCountryByName'></a>

**Description**: Searches for countries by name based on the provided search term. The search is performed on name, completeName, and officialName fields.

**Parameters:**

**`options`** (required): An object containing:

- **`searchTerm`** (`string`, required): The term to search for in country names.
- **`locale`** (optional, default: "el"): The locale for the country data ("el" for Greek, "en" for English).

Greek searches ignore accents and selected punctuation; English searches are case-insensitive. An empty term matches all countries.

**Return Type**: A readonly array of matching `Country` objects, or `null` if no matches are found.

**Example:**

```javascript
// Search countries in Greek (default)
const countries = searchCountryByName({ searchTerm: "Ελλάδα" });
// Returns Greece in Greek.

// Search countries in English
const countriesEN = searchCountryByName({ searchTerm: "Greece", locale: "en" });
// Returns Greece in English.
```

---

### getCountry()<a id='getCountry'></a>

**Description**: Retrieves a country by various identifiers (ID, ISO codes, or TLD).

**Parameters:**

**`options`** (required): An object containing:

- **`type`** (required): The type of identifier to use. One of:
  - "id": Country ID (for example, `"300"` for Greece)
  - "iso31661-a2": ISO 3166-1 alpha-2 code
  - "iso31661-a3": ISO 3166-1 alpha-3 code
  - "tld": Top Level Domain
- **`value`** (`string`, required): The value to search for (e.g., `"GR"` for Greece's alpha-2 code).
- **`locale`** (optional, default: "el"): The locale for the country data ("el" for Greek, "en" for English)

The identifier is matched exactly, including case.

**Return Type**: A `Country` object or `null` if not found.

**Example:**

```javascript
// Get country by ISO alpha-2 code in Greek (default)
const country = getCountry({ type: "iso31661-a2", value: "GR" });
// Returns Greece in Greek.

// Get country by ISO alpha-3 code in English
const countryEN = getCountry({
  type: "iso31661-a3",
  value: "GRC",
  locale: "en",
});
// Returns Greece in English.

// Get country by TLD
const countryByTLD = getCountry({ type: "tld", value: ".gr" });
// Returns Greece in Greek.
```
