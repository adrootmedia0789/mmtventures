export const siteConfig = {
  name: "MMT Ventures",
  legalName: "MMT VENTURES, LLC",
  domain: "mmtventure.com",
  email: "marketing@mmtventure.com",
  phone: "+1 (866) 447-6150",
  phoneTel: "+18664476150",
  address: {
    street: "70 S Val Vista Dr Ste A3-418",
    city: "Gilbert",
    state: "AZ",
    zip: "85296",
    country: "USA",
  },
  promoCode: "FLY25",
  url: "https://mmtventure.com",
  social: {
    facebook: "#",
    instagram: "#",
  },
} as const;

export function getFullAddress(): string {
  const { street, city, state, zip } = siteConfig.address;
  return `${street}, ${city}, ${state} ${zip}`;
}
