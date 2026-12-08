import { getCountries, getCountryCallingCode, parsePhoneNumberFromString, type CountryCode } from "libphonenumber-js/max";

const names = new Intl.DisplayNames(["en"], { type: "region" });
const aliases: Record<string, CountryCode> = {
  "Cape Verde": "CV", "Congo": "CG", "Democratic Republic of the Congo": "CD",
  "Ivory Coast": "CI", "Czech Republic": "CZ", "Turkey": "TR",
  "United Republic": "TZ", "United Republic of Tanzania": "TZ", "Tanzania": "TZ",
  "South Korea": "KR", "Russia": "RU", "Vietnam": "VN", "Laos": "LA",
  "Syria": "SY", "Iran": "IR", "Bolivia": "BO", "Venezuela": "VE",
  "Taiwan": "TW", "Moldova": "MD", "Brunei": "BN", "Myanmar": "MM",
  "Hong Kong": "HK", "North Macedonia": "MK", "Palestine": "PS", "Eswatini": "SZ", "Czechia": "CZ", "Côte d’Ivoire": "CI", "United States": "US", "United Kingdom": "GB",
};
const regions = new Map(getCountries().map(code => [names.of(code), code]));

export function phoneCountry(country?: string): CountryCode | undefined {
  return country ? (Object.prototype.hasOwnProperty.call(aliases, country) ? aliases[country] : regions.get(country)) : undefined;
}
export function dialCode(country?: string): string {
  const region = phoneCountry(country);
  return region ? `+${getCountryCallingCode(region)}` : "";
}
export function countryWithDialCode(country: string): string {
  const code = dialCode(country);
  return code ? `${country} (${code})` : country;
}
export function normalizeCountryPhone(value: string, country: string, mobileOnly = true): string | undefined {
  const region = phoneCountry(country);
  const number = value.trim();
  if (!region || !/^\+?[0-9]{1,17}$/.test(number)) return undefined;
  const parsed = parsePhoneNumberFromString(number, { defaultCountry: region, extract: false });
  if (!parsed || parsed.country !== region || !parsed.isValid()) return undefined;
  // Reject international prefixes entered without a leading +, or silently discarded extra digits.
  if (number.startsWith("+")) {
    if (parsed.number !== number) return undefined;
  } else if (parsed.nationalNumber !== number && parsed.formatNational().replace(/\D/g, "") !== number) {
    return undefined;
  }
  const type = parsed.getType();
  if (mobileOnly && type !== "MOBILE" && type !== "FIXED_LINE_OR_MOBILE") return undefined;
  return parsed.number;
}
