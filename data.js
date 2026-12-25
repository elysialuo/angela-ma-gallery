// ============================================================
//  EDIT THIS FILE to change the artworks.
//  Everything marked PLACEHOLDER is a guess and should be replaced.
// ============================================================

const SITE = {
  artistName: "Angela Ma",
  tagline: "Watercolours and paper collage",
  city: "Hong Kong",
  email: "hello@example.com",            // PLACEHOLDER: contact email
  instagram: "",                         // optional, e.g. "https://instagram.com/..."
  currency: "HKD",
  locale: "en-HK",
  // Where the proceeds go.
  beneficiary: "h.land",
  beneficiaryUrl: "https://h.land",
  beneficiaryInfoUrl: "https://h.land/blog/1572", // h.land about / terms page
  charityNo: "",                         // PLACEHOLDER: h.land charity registration number
  proceedsNote: "Angela Ma is the founder of h.land.",
};

// Gallery: every artwork shown on the site. size/year are optional (blank = hidden).
// Mediums are guessed from the photos; please check.
const ARTWORKS = [
  { id: "a1", title: "Voyage (Immanuel)",   year: 2023, date: "7 Mar 2023",  medium: "Paper collage and watercolour", size: "", image: "images/voyage.jpg" },
  { id: "a2", title: "Pink Lily",           year: 2022, date: "8 Dec 2022",  medium: "Watercolour", size: "", verse: "Psalm 27:5", image: "images/pink-lily.jpg" },
  { id: "a3", title: "Yellow Field",        year: 2021, date: "13 Sep 2021", medium: "Paper collage and watercolour", size: "", verse: "Psalm 143:8", image: "images/yellow-field.jpg" },
  { id: "a4", title: "Flower Dec",          year: "",   date: "",            medium: "Watercolour", size: "", image: "images/flower-dec.jpg" },
  { id: "a5", title: "St. Neots Garden",    year: 2023, date: "3 Nov 2023",  medium: "Watercolour", size: "", verse: "Joshua 1:3", place: "James Court, St. Neots", image: "images/st-neots-garden.jpg" },
  { id: "a6", title: "St. Neots Garden II", year: 2023, date: "30 Oct 2023", medium: "Watercolour", size: "", place: "James Court, St. Neots", image: "images/st-neots-garden-2.jpg" },
  { id: "a7", title: "St. Neots Garden III",year: 2023, date: "7 Nov 2023",  medium: "Watercolour", size: "", verse: "Psalm 121:7", place: "James Court, St. Neots", image: "images/st-neots-garden-3.jpg" },
];

