// Sample inventory. Replace with the client's listings or a CRM feed, keeping the same shape.
export const communities = [
  { name: 'Palm Jumeirah', image: 'palm', note: 'Beachfront villas and private shoreline' },
  { name: 'Dubai Marina', image: 'marina-basin', note: 'Towers around a working yacht harbour' },
  { name: 'Downtown Dubai', image: 'downtown', note: 'Apartments within a walk of the Burj Khalifa' },
  { name: 'Emirates Hills', image: 'lake-aerial', note: 'Large plots beside lakes and fairways' },
  { name: 'Dubai Hills Estate', image: 'villa-palms', note: 'New family villas around a central park' },
  { name: 'Jumeirah', image: 'villa-lawn', note: 'Low-rise streets close to the open beach' },
]

export const types = ['Villa', 'Apartment', 'Penthouse', 'Townhouse']

export const properties = [
  {
    slug: 'frond-villa-with-private-beach',
    notes: {
      good: ["Morning sun reaches the pool and the main living room", "The sliding doors open the whole ground floor to the garden"],
      know: ["The beach is shared at the edges with both neighbours", "The lower terrace needs new decking within a year or two"],
    },
    tags: ['Waterfront', 'Private pool'],
    title: 'Frond villa with private beach',
    status: 'buy', type: 'Villa', community: 'Palm Jumeirah',
    price: 38500000, beds: 5, baths: 6, area: 7150,
    images: ['villa-pool', 'living-white', 'bed-light', 'living-glass'],
    text: 'A rebuilt villa on the quieter side of the frond. The main living room opens fully to the pool, and the pool steps down to the sand.',
    features: ['Private beach access', 'Heated infinity pool', 'Four-car garage', 'Staff quarters', 'Vacant on transfer'],
  },
  {
    slug: 'courtyard-villa-on-the-park',
    notes: {
      good: ["The courtyard stays shaded and usable at midday", "Bedrooms face the park, away from the road"],
      know: ["The street side is close to a school run in the mornings", "The third parking space is tight for a large car"],
    },
    tags: ['Family home'],
    title: 'Courtyard villa on the park',
    status: 'buy', type: 'Villa', community: 'Dubai Hills Estate',
    price: 21900000, beds: 5, baths: 6, area: 6480,
    images: ['villa-palms', 'living-glass', 'bed-light', 'living-sun'],
    text: 'Two pale volumes around a planted courtyard, with bedrooms facing the park and a shaded entrance on the street side.',
    features: ['Direct park access', 'Double-height entrance', 'Show kitchen and back kitchen', 'Lift', 'Covered parking for three'],
  },
  {
    slug: 'high-floor-apartment-over-the-marina',
    notes: {
      good: ["Two open sides, so there is a breeze and a view from every room", "Very quiet with the windows closed"],
      know: ["Lifts are slow at peak times", "Ask about the service charge, which is above average for the area"],
    },
    tags: ['Waterfront', 'Skyline view'],
    title: 'High-floor apartment over the marina',
    status: 'buy', type: 'Apartment', community: 'Dubai Marina',
    price: 6750000, beds: 3, baths: 4, area: 2240,
    images: ['marina', 'living-sun', 'bed-skyline', 'marina-basin'],
    text: 'A corner plan with the harbour on one side and open sea on the other. The kitchen and bathrooms were renewed recently.',
    features: ['Corner position', 'Full marina view', 'Two parking spaces', 'Resident pool and gym', 'Tram stop nearby'],
  },
  {
    slug: 'lakeside-estate-emirates-hills',
    notes: {
      good: ["Mature trees give real privacy from the water", "The guest house works as a separate home"],
      know: ["The house is large to run, so budget for staff and cooling", "Two bathrooms still have their original fittings"],
    },
    tags: ['Waterfront', 'Private pool'],
    title: 'Lakeside estate',
    status: 'buy', type: 'Villa', community: 'Emirates Hills',
    price: 64000000, beds: 7, baths: 9, area: 14200,
    images: ['villa-lagoon', 'lake-aerial', 'living-white', 'bed-skyline'],
    text: 'A wide plot at the end of a private road, with mature planting down to the water and separate guest accommodation.',
    features: ['Lake frontage', 'Guest house', 'Home cinema', 'Gated community security', 'Mature garden'],
  },
  {
    slug: 'penthouse-facing-the-burj',
    notes: {
      good: ["The view is direct, with no tower in between", "The terrace is deep enough to dine on"],
      know: ["Fireworks nights bring road closures around the building", "Dark bedroom finishes will not suit everyone"],
    },
    tags: ['Skyline view'],
    title: 'Penthouse facing the Burj',
    status: 'buy', type: 'Penthouse', community: 'Downtown Dubai',
    price: 27400000, beds: 4, baths: 5, area: 5320,
    images: ['bed-skyline', 'downtown', 'living-sun', 'living-glass'],
    text: 'A full upper floor with a wraparound terrace. The principal rooms look straight across to the Burj Khalifa.',
    features: ['Private lift lobby', 'Wraparound terrace', 'Burj Khalifa view', 'Three parking spaces', 'Concierge'],
  },
  {
    slug: 'garden-townhouse-by-the-sea',
    notes: {
      good: ["An end unit, so there is light on three sides", "You can walk to the beach without crossing a main road"],
      know: ["The lawn is shared, so it is lively at weekends", "Kitchen appliances are not included"],
    },
    tags: ['Family home'],
    title: 'Garden townhouse by the sea',
    status: 'rent', type: 'Townhouse', community: 'Jumeirah',
    price: 620000, beds: 4, baths: 5, area: 3650,
    images: ['villa-lawn', 'living-white', 'bed-light'],
    text: 'An end-of-row home on a communal lawn, a few minutes on foot from the beach. Available unfurnished on an annual contract.',
    features: ['Beach within walking distance', 'Shared lawn and pool', 'Roof terrace', 'Two parking spaces', 'Pets considered'],
  },
  {
    slug: 'white-villa-with-sheltered-pool',
    notes: {
      good: ["The covered terrace makes the garden useful for most of the year", "Maintenance is included and the landlord responds quickly"],
      know: ["The pool has no fence, which matters with small children", "The rent is quoted for one or two cheques"],
    },
    tags: ['Private pool', 'Family home'],
    title: 'White villa with sheltered pool',
    status: 'rent', type: 'Villa', community: 'Dubai Hills Estate',
    price: 980000, beds: 5, baths: 6, area: 5900,
    images: ['villa-white', 'living-sun', 'bed-light', 'villa-terrace'],
    text: 'A bright family house with a deep covered terrace, so the garden stays usable through most of the year.',
    features: ['Private pool', 'Covered outdoor dining', 'Landscaped garden', 'Maintenance included', 'Close to schools'],
  },
  {
    slug: 'furnished-apartment-marina-promenade',
    notes: {
      good: ["Good furniture, ready to move into the same day", "A calm bedroom at the back of the building"],
      know: ["The promenade is busy until late on weekends", "One parking space only"],
    },
    tags: ['Waterfront'],
    title: 'Furnished apartment on the promenade',
    status: 'rent', type: 'Apartment', community: 'Dubai Marina',
    price: 285000, beds: 2, baths: 3, area: 1480,
    images: ['living-sun', 'marina-yachts', 'bed-light'],
    text: 'A calm, fully furnished two-bedroom directly above the marina walk, ready to move into.',
    features: ['Fully furnished', 'Balcony over the water', 'One parking space', 'Resident gym', 'Flexible cheques'],
  },
  {
    slug: 'waterfront-residences',
    notes: {
      good: ["Only four homes on each floor", "Balconies run the full width of the living room"],
      know: ["The plot next door may be built on later", "Handover dates can move, so plan for some delay"],
    },
    tags: ['Waterfront'],
    title: 'Waterfront residences',
    status: 'off-plan', type: 'Apartment', community: 'Dubai Marina',
    price: 3200000, beds: 2, baths: 3, area: 1390,
    images: ['marina-yachts', 'living-glass', 'bed-skyline'],
    handover: 'Q4 2028', plan: [10, 50, 40],
    text: 'A slim tower on one of the last open plots by the harbour, with large balconies and only four homes on each floor.',
    features: ['Four homes per floor', 'Full-width balconies', 'Rooftop pool', 'Staged payment plan'],
  },
  {
    slug: 'park-edge-villas',
    notes: {
      good: ["Every plot faces the park, not another house", "The side garden is shaded by the building itself"],
      know: ["Interior choices close early in construction", "Nearby plots will still be building at handover"],
    },
    tags: ['Private pool', 'Family home'],
    title: 'Park-edge villas',
    status: 'off-plan', type: 'Villa', community: 'Dubai Hills Estate',
    price: 9800000, beds: 4, baths: 5, area: 4300,
    images: ['villa-stone', 'living-white', 'bed-light'],
    handover: 'Q2 2029', plan: [20, 55, 25],
    text: 'A small group of stone-clad villas facing the park, each with a private pool and a shaded side garden.',
    features: ['Private pool in every home', 'Park frontage', 'Choice of interiors', 'Staged payment plan'],
  },
  {
    slug: 'boulevard-tower',
    notes: {
      good: ["The living rooms are planned around the skyline view", "Shops and the metro are within a short walk"],
      know: ["Lower floors look onto the road", "Hotel-style services raise the yearly charge"],
    },
    tags: ['Skyline view'],
    title: 'Boulevard tower',
    status: 'off-plan', type: 'Apartment', community: 'Downtown Dubai',
    price: 2450000, beds: 1, baths: 2, area: 860,
    images: ['creek', 'living-glass', 'bed-skyline'],
    handover: 'Q1 2028', plan: [10, 60, 30],
    text: 'One- to three-bedroom homes above the boulevard, planned so that every living room has a skyline view.',
    features: ['Skyline views', 'Hotel-style services', 'Pool deck', 'Staged payment plan'],
  },
]

export const collections = [
  { tag: 'Waterfront', title: 'On the water', note: 'Beach, lake and marina frontage', image: 'marina-basin' },
  { tag: 'Private pool', title: 'With a private pool', note: 'Villas with a garden of their own', image: 'villa-white' },
  { tag: 'Skyline view', title: 'Above the city', note: 'High floors facing the Burj Khalifa', image: 'bed-skyline' },
  { tag: 'Family home', title: 'Room for a family', note: 'Four bedrooms or more, near parks', image: 'villa-lawn' },
]

export const statuses = [
  { id: 'buy', label: 'Buy' },
  { id: 'rent', label: 'Rent' },
  { id: 'off-plan', label: 'Off-plan' },
]
