export function slugify(str) {
  return str
    .toLowerCase()
    .replace(/['']/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function drinkSlug(drink) {
  return `${slugify(drink.name)}/${slugify(drink.style)}-${slugify(drink.size)}`;
}

export function categorySlug(cat) {
  return slugify(cat);
}

export function getCategories(DB) {
  return [...new Set(DB.map(d => d.cat))];
}

export function getDrinksByCategory(DB, cat) {
  return DB.filter(d => d.cat === cat);
}

export function getUniqueNames(DB, cat) {
  const items = DB.filter(d => d.cat === cat);
  return [...new Set(items.map(d => d.name))];
}

export function calColor(cal) {
  if (cal === 0) return '#1a6b4a';
  if (cal <= 200) return '#2e8b57';
  if (cal <= 400) return '#e8a020';
  if (cal <= 600) return '#d07020';
  return '#c83030';
}

export function formatCat(cat) {
  const map = {
    'Dutch Faves': 'Dutch Faves',
    'Coffee Classics': 'Coffee Classics',
    'Rebel Energy': 'Rebel Energy',
    'Chai': 'Chai',
    'Freeze': 'Freeze',
    'Dutch Cocoa': 'Dutch Cocoa',
    'Tea': 'Tea',
    'Lemonade': 'Lemonade',
    'Sparkling Soda': 'Sparkling Soda',
    'Shakes': 'Shakes',
    'Smoothie': 'Smoothies',
    "Poppin' Boba": "Poppin' Boba",
    'Protein Coffee': 'Protein Coffee',
  };
  return map[cat] || cat;
}

export function catDescription(cat) {
  const map = {
    'Dutch Faves': 'The signature Dutch Bros drinks — including the Golden Eagle, Annihilator, Kicker, Caramelizer, and more. Full nutrition facts for every size and style.',
    'Coffee Classics': 'Americanos, lattes, mochas, and espresso classics. Clean, straightforward coffee with full calorie and caffeine data.',
    'Rebel Energy': 'Dutch Bros Rebel energy drinks — flavored, blended, and zero sugar options. Calories, sugar, and caffeine for every variation.',
    'Chai': 'Chai lattes and chai-based drinks in hot and iced styles. Full sugar and caffeine breakdown.',
    'Freeze': 'Blended Freeze drinks — the richest, most indulgent items on the Dutch Bros menu. Nutrition facts for every flavor.',
    'Dutch Cocoa': 'Hot chocolate and cocoa-based drinks. Caffeine-free options with full calorie and sugar data.',
    'Tea': 'Black and green teas, zero sugar options, hot and iced. Light, low-calorie choices with caffeine data.',
    'Lemonade': 'Classic and flavored lemonades — caffeine-free, refreshing, available in multiple sizes.',
    'Sparkling Soda': 'Sparkling sodas including zero sugar options. Caffeine-free with full nutrition facts.',
    'Shakes': 'Thick, blended milkshake-style drinks. Calorie and sugar data for every flavor and size.',
    'Smoothie': 'Fruit smoothies — naturally sweet, caffeine-free. Surprisingly high in sugar, so worth checking before ordering.',
    "Poppin' Boba": "Dutch Bros drinks with popping boba. Nutrition facts including the boba base.",
    'Protein Coffee': 'High-protein espresso drinks — 22 to 43g of protein per serving. Nutrition facts for the full Protein Coffee lineup.',
  };
  return map[cat] || `Full nutrition facts for all Dutch Bros ${cat} drinks — calories, sugar, caffeine, and more.`;
}
