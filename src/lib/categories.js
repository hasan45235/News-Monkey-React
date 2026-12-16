// Single source of truth for the news sections used across the app.
export const CATEGORIES = [
  { id: "general", label: "Top Stories", blurb: "The biggest headlines from across the US." },
  { id: "business", label: "Business", blurb: "Markets, companies and the economy." },
  { id: "technology", label: "Technology", blurb: "Gadgets, software, AI and the internet." },
  { id: "science", label: "Science", blurb: "Discoveries, space and the natural world." },
  { id: "health", label: "Health", blurb: "Medicine, wellbeing and public health." },
  { id: "sports", label: "Sports", blurb: "Scores, stories and big moments." },
  { id: "entertainment", label: "Entertainment", blurb: "Film, TV, music and culture." },
];

export const getCategory = (id) => CATEGORIES.find((c) => c.id === id);
