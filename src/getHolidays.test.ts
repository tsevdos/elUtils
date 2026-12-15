import { getHolidays } from "./getHolidays";

describe("getHolidays", () => {
  // Test for a year with known fixed and movable holiday dates
  it("returns correct Greek holidays for 2023 (greek language)", () => {
    const holidays = getHolidays("2023");

    const expectedHolidays = [
      { date: "2023-01-01", name: "Πρωτοχρονιά" },
      { date: "2023-01-06", name: "Θεοφάνεια" },
      { date: "2023-02-27", name: "Καθαρά Δευτέρα" },
      { date: "2023-03-25", name: "Ευαγγελισμός της Θεοτόκου" },
      { date: "2023-04-14", name: "Μεγάλη Παρασκευή" },
      { date: "2023-04-17", name: "Δευτέρα του Πάσχα" },
      { date: "2023-05-01", name: "Εργατική Πρωτομαγιά" },
      { date: "2023-06-05", name: "Αγίου Πνεύματος" },
      { date: "2023-08-15", name: "Κοίμηση της Θεοτόκου" },
      { date: "2023-10-28", name: "Ημέρα του Όχι" },
      { date: "2023-12-25", name: "Χριστούγεννα" },
      { date: "2023-12-26", name: "Επόμενη των Χριστουγέννων" },
    ];

    expect(holidays).toEqual(expectedHolidays);
  });

  it("returns correct Greek holidays for 2026 (greek language)", () => {
    const holidays = getHolidays("2026");

    const expectedHolidays = [
      { date: "2026-01-01", name: "Πρωτοχρονιά" },
      { date: "2026-01-06", name: "Θεοφάνεια" },
      { date: "2026-02-23", name: "Καθαρά Δευτέρα" },
      { date: "2026-03-25", name: "Ευαγγελισμός της Θεοτόκου" },
      { date: "2026-04-10", name: "Μεγάλη Παρασκευή" },
      { date: "2026-04-13", name: "Δευτέρα του Πάσχα" },
      { date: "2026-05-01", name: "Εργατική Πρωτομαγιά" },
      { date: "2026-06-01", name: "Αγίου Πνεύματος" },
      { date: "2026-08-15", name: "Κοίμηση της Θεοτόκου" },
      { date: "2026-10-28", name: "Ημέρα του Όχι" },
      { date: "2026-12-25", name: "Χριστούγεννα" },
      { date: "2026-12-26", name: "Επόμενη των Χριστουγέννων" },
    ];

    expect(holidays).toEqual(expectedHolidays);
  });

  it("returns correct Greek holidays for 2023 (english language)", () => {
    const holidays = getHolidays("2023", { locale: "en" });

    const expectedHolidays = [
      { date: "2023-01-01", name: "New Year's Day" },
      { date: "2023-01-06", name: "Epiphany" },
      { date: "2023-02-27", name: "Clean Monday" },
      { date: "2023-03-25", name: "Annunciation" },
      { date: "2023-04-14", name: "Good Friday" },
      { date: "2023-04-17", name: "Easter Monday" },
      { date: "2023-05-01", name: "Labour Day" },
      { date: "2023-06-05", name: "Pentecost" },
      { date: "2023-08-15", name: "Assumption of Mary" },
      { date: "2023-10-28", name: "Ohi Day" },
      { date: "2023-12-25", name: "Christmas Day" },
      { date: "2023-12-26", name: "Boxing Day" },
    ];

    expect(holidays).toEqual(expectedHolidays);
  });

  // Movable holiday dates checked against published Orthodox Easter dates
  it.each([
    [
      "1960",
      "leap year where Clean Monday falls on February 29",
      ["1960-02-29", "1960-04-15", "1960-04-18", "1960-06-06"],
    ],
    ["2010", "earliest possible Easter (April 4)", ["2010-02-15", "2010-04-02", "2010-04-05", "2010-05-24"]],
    ["1983", "latest possible Easter (May 8)", ["1983-03-21", "1983-05-06", "1983-05-09", "1983-06-27"]],
    ["1900", "past century year that is not a leap year", ["1900-03-05", "1900-04-20", "1900-04-23", "1900-06-11"]],
    [
      "2100",
      "future century year where the Julian calendar offset grows",
      ["2100-03-15", "2100-04-30", "2100-05-03", "2100-06-21"],
    ],
  ])(
    "returns correct movable holidays for %s (%s)",
    (year, _description, [cleanMonday, goodFriday, easterMonday, pentecost]) => {
      const holidays = getHolidays(year, { locale: "en" });

      expect(holidays).toEqual(
        expect.arrayContaining([
          { date: cleanMonday, name: "Clean Monday" },
          { date: goodFriday, name: "Good Friday" },
          { date: easterMonday, name: "Easter Monday" },
          { date: pentecost, name: "Pentecost" },
        ]),
      );
    },
  );

  it("keeps Labour Day when it falls on Easter Sunday (2016)", () => {
    const holidays = getHolidays("2016", { locale: "en" });

    expect(holidays.filter(({ date }) => date.startsWith("2016-05-0"))).toEqual([
      { date: "2016-05-01", name: "Labour Day" },
      { date: "2016-05-02", name: "Easter Monday" },
    ]);
  });

  it("returns both Labour Day and Easter Monday when they share a date (2000)", () => {
    const holidays = getHolidays("2000", { locale: "en" });

    expect(holidays).toHaveLength(12);
    expect(holidays.filter(({ date }) => date === "2000-05-01")).toEqual([
      { date: "2000-05-01", name: "Labour Day" },
      { date: "2000-05-01", name: "Easter Monday" },
    ]);
  });
});
