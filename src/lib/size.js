// Listings are kept in square feet, as they are published in Dubai, and shown in square metres.
export const SQFT_PER_M2 = 10.7639

export const metres = (sqft) => `${Math.round(sqft / SQFT_PER_M2).toLocaleString('en-US')} m²`
export const metresAndFeet = (sqft) => `${metres(sqft)} is ${sqft.toLocaleString('en-US')} sq ft`
