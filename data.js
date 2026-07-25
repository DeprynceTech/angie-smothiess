/* =========================================================
   ANGIE BEVERAGES & SALADS — MENU DATA
   Extracted from the uploaded menu posters. Prices in UGX.
   ========================================================= */

const CATEGORY_META = {
  salads:     { label: "Signature Salads",  icon: "🥗", blurb: "Crisp, colourful bowls built fresh to order." },
  breakfast:  { label: "Healthy Breakfast", icon: "🍳", blurb: "Slow mornings deserve nourishing starts." },
  smoothies:  { label: "Signature Smoothies", icon: "🍓", blurb: "Fruit-forward blends, cold-pressed comfort." },
  shakes:     { label: "Protein Shakes",    icon: "💪", blurb: "Fuel for training days and busy weeks." },
  juices:     { label: "Fresh Juices",      icon: "🥤", blurb: "100% natural. No preservatives. Pure goodness." },
  detox:      { label: "Detox Shots",       icon: "🍋", blurb: "Small bottles, concentrated wellness." },
};

// Reliable, reusable food photography (Unsplash CDN) — cycled per category
// so every product shows a genuine, premium photo. A graceful gradient +
// emoji fallback covers any image that fails to load client-side.
const IMG = {
  salad: [
    "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=900&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=900&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1512852939750-1305098529bf?w=900&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=900&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=900&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1626200419199-391ae4be7a41?w=900&q=80&auto=format&fit=crop",
  ],
  breakfast: [
    "https://images.unsplash.com/photo-1494859802809-d69c584f3b7c?w=900&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1517673400267-0251440c45dc?w=900&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=900&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1506084868230-bb9d95c24759?w=900&q=80&auto=format&fit=crop",
  ],
  smoothie: [
    "https://images.unsplash.com/photo-1553530666-ba11a90bb0ae?w=900&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=900&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1502741338009-cac2772e18bc?w=900&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=900&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1638176066666-ffb2f013c7dd?w=900&q=80&auto=format&fit=crop",
  ],
  shake: [
    "https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=900&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1594007654729-407eedc4be65?w=900&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1571844305095-1e70b30a6fe4?w=900&q=80&auto=format&fit=crop",
  ],
  juice: [
    "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=900&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=900&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1600718374662-0483d2b9da44?w=900&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=900&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1560526860-1f9fa46ba9a1?w=900&q=80&auto=format&fit=crop",
  ],
  detox: [
    "https://images.unsplash.com/photo-1615887023544-ec909f60cfd0?w=900&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=900&q=80&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1544252890-c3f4a4d4bb03?w=900&q=80&auto=format&fit=crop",
  ],
};

let uid = 0;
const nextId = (slug) => `${slug}-${(++uid)}`;

function build(list, category, imgSet) {
  return list.map((item, i) => ({
    id: item.slug || nextId(category),
    category,
    image: imgSet[i % imgSet.length],
    ...item,
  }));
}

const SALADS = build([
  { name: "Classic Garden Salad", price: 22000, desc: "Lettuce, iceberg and rocket leaves tossed with cucumber, cherry tomatoes, red onions, carrots and avocado.", ingredients: ["Lettuce", "Iceberg", "Rocket leaves", "Cucumber", "Cherry tomatoes", "Red onions", "Carrots", "Avocado", "Salad dressing"] },
  { name: "Classic Caesar Salad", price: 25000, desc: "Romaine lettuce with shaved Parmesan, golden croutons and our house Caesar dressing.", ingredients: ["Romaine lettuce", "Parmesan cheese", "Croutons", "Caesar dressing"] },
  { name: "Potato Salad", price: 22000, desc: "Boiled potatoes with celery, fresh herbs, red onions, dill pickles, boiled eggs and avocado.", ingredients: ["Boiled potatoes", "Celery", "Fresh herbs", "Red onions", "Dill pickles", "Boiled eggs", "Avocado", "Salad dressing"] },
  { name: "Pasta Salad", price: 32000, desc: "Fusilli pasta with cherry tomatoes, orange, basil, almond nuts, boiled eggs and sesame seeds, finished with grilled beef fillet and Parmesan.", ingredients: ["Fusilli pasta", "Scallion", "Cherry tomatoes", "Orange", "Basil", "Almond nuts", "Boiled eggs", "Sesame seeds", "Grilled beef fillet", "Parmesan cheese", "Salad dressing"] },
  { name: "Thai Beef Salad", price: 30000, desc: "Lettuce, cilantro and parsley with cucumber, cherry tomatoes, red onions, carrots, avocado and grilled beef fillet.", ingredients: ["Lettuce", "Cilantro", "Parsley", "Cucumber", "Cherry tomatoes", "Red onions", "Carrots", "Avocado", "Grilled beef fillet", "Salad dressing"] },
  { name: "Halloumi Salad", price: 25000, desc: "Lettuce with red onions, cherry tomatoes, cucumber, red bell pepper, carrots, nectarine, basil, chives and walnuts, topped with grilled halloumi.", ingredients: ["Lettuce", "Red onions", "Cherry tomatoes", "Cucumber", "Red bell pepper", "Carrots", "Nectarine", "Basil", "Chives", "Walnuts", "Halloumi cheese", "Salad dressing"] },
  { name: "Caprese & Avocado Salad", price: 25000, desc: "Fresh mozzarella with tomatoes, basil leaves and avocado.", ingredients: ["Mozzarella cheese", "Tomatoes", "Basil leaves", "Avocado", "Salad dressing"] },
  { name: "Rainbow Salad", price: 25000, desc: "Purple cabbage, carrots, cucumber, sweet corn, apples, avocado, boiled eggs and cherry tomatoes.", ingredients: ["Purple cabbage", "Carrots", "Cucumber", "Sweet corn", "Apples", "Avocado", "Boiled eggs", "Cherry tomatoes", "Salad dressing"] },
  { name: "Seafood Salad", price: 40000, desc: "A generous mix with quinoa, cherry tomatoes and red onions, layered with shrimp, calamari, salmon and avocado.", ingredients: ["Salad mix", "Parsley", "Quinoa", "Cherry tomatoes", "Red onions", "Shrimp", "Calamari", "Salmon", "Avocado", "Salad dressing"] },
  { name: "Quinoa Salad", price: 28000, desc: "Quinoa with bell peppers, carrots, cucumber, red onions, cherry tomatoes, parsley, avocado and chickpeas.", ingredients: ["Quinoa", "Bell peppers", "Carrots", "Cucumber", "Red onions", "Cherry tomatoes", "Parsley", "Avocado", "Chick peas", "Salad sauce"] },
  { name: "Chicken Broccoli Salad", price: 30000, desc: "Broccoli and salad mix with beans, herbs, pomegranate and walnuts, topped with grilled chicken breast.", ingredients: ["Broccoli", "Salad mix", "Beans", "Herbs", "Pomegranate", "Walnuts", "Grilled chicken breast", "Salad dressing"] },
  { name: "Chick Pea Salad", price: 25000, desc: "Chickpeas with salad mix, cherry tomatoes, red onions, cucumber, radish, lemon zest, feta and avocado.", ingredients: ["Chick peas", "Salad mix", "Cherry tomatoes", "Red onions", "Cucumber", "Radish", "Lemon peel zest", "Feta cheese", "Avocado", "Salad dressing"] },
  { name: "Texas Salad", price: 30000, desc: "Rocket leaves, basil and lettuce with cherry tomatoes, sweet corn, olives and feta, topped with grilled chicken breast.", ingredients: ["Rocket leaves", "Basil", "Lettuce", "Cherry tomatoes", "Sweet corn", "Olives", "Feta cheese", "Grilled chicken breast", "Salad dressing"] },
], "salads", IMG.salad);

const BREAKFAST = build([
  { name: "Fruit Parfait", price: 18000, desc: "Layers of Greek yogurt, blueberry jam and crunchy granola with fresh fruit, honey and almond nuts.", ingredients: ["Greek yogurt", "Blueberry jam", "Granola", "Fresh fruits", "Honey", "Almond nuts"] },
  { name: "Oat Meal", price: 17000, desc: "Warm oats topped with blueberries, strawberries, banana, almond nuts, pumpkin seeds and coconut flakes.", ingredients: ["Oats", "Blueberries", "Strawberries", "Bananas", "Almond nuts", "Pumpkin seeds", "Coconut flakes"] },
  { name: "Chai Seed Pudding Parfait", price: 20000, desc: "Chia pudding layered with Greek yogurt, mango puree, granola, blueberries, strawberries and dragon fruit.", ingredients: ["Chia pudding", "Blueberries", "Greek yogurt", "Mango puree", "Granola", "Strawberries", "Dragon fruit"] },
  { name: "Breakfast Power Bowl", price: 22000, desc: "Boiled eggs and avocado over mixed greens with mixed fruits and toasted cereal bread.", ingredients: ["Boiled eggs", "Avocado", "Mixed fruits", "Mixed greens", "Toasted cereal bread"] },
  { name: "Muesli", price: 17000, desc: "Plain or mixed-berry yogurt with muesli cereal, almond nuts, fresh fruits and honey.", ingredients: ["Plain / mixed berry yogurt", "Muesli cereal", "Almond nuts", "Fruits", "Honey"] },
  { name: "Fruit Salad", price: 22000, desc: "A generous bowl of all kinds of fresh seasonal fruits.", ingredients: ["Seasonal fruit medley"] },
], "breakfast", IMG.breakfast);

const SMOOTHIES = build([
  { name: "Mixed Berry Smoothie", price: 20000, desc: "Blackberries, blueberries, strawberries, gooseberries and cranberries blended with Greek yogurt, milk of choice and honey.", ingredients: ["Blackberries", "Blueberries", "Strawberries", "Goose berries", "Crane berries", "Greek yogurt", "Milk (choice)", "Honey", "Peanut butter (optional)"] },
  { name: "Green Power Smoothie", price: 18000, desc: "Spinach, kale, celery, pineapple and apple with banana, mint and Moringa, blended with almond milk and dates.", ingredients: ["Spinach", "Kale", "Celery", "Pineapple", "Apple", "Banana", "Mint", "Moringa", "Chai seeds", "Greek yogurt", "Almond milk", "Almond nuts", "Dates", "Honey"] },
  { name: "Tropical Smoothie", price: 19000, desc: "Banana, mango, pineapple, apple and strawberry with beetroot and oats, blended with Greek yogurt and dates.", ingredients: ["Banana", "Mango", "Pineapple", "Apple", "Strawberry", "Mint", "Beetroot", "Oats", "Milk (choice)", "Greek yogurt", "Dates", "Honey", "Peanut butter"] },
  { name: "Strawberry & Banana Smoothie", price: 17000, desc: "Strawberries and banana blended with coconut milk, Greek yogurt and honey.", ingredients: ["Strawberries", "Banana", "Coconut milk", "Greek yogurt", "Honey"] },
  { name: "Beetroot & Banana Smoothie", price: 15000, desc: "Beetroot and banana blended with plain yogurt, dates and milk of choice.", ingredients: ["Beetroot", "Banana", "Plain yogurt", "Dates", "Milk (choice)"] },
  { name: "Banana Smoothie", price: 15000, desc: "Banana blended with oats, yogurt, dates, peanut butter and honey.", ingredients: ["Banana", "Milk (choice)", "Oats", "Yogurt", "Dates", "Peanut butter", "Honey"] },
  { name: "Mango & Banana Smoothie", price: 15000, desc: "Mango and banana blended with yogurt, dates and honey.", ingredients: ["Mango", "Banana", "Milk (choice)", "Yogurt", "Dates", "Honey"] },
], "smoothies", IMG.smoothie);

const SHAKES = build([
  { name: "Mixed Berry Shake", price: 23000, desc: "Mixed berries and dates blended with banana, Greek yogurt, almond milk, peanut butter and protein powder.", ingredients: ["Mixed berries", "Dates", "Bananas", "Greek yogurt", "Almond milk", "Peanut butter", "Protein powder"] },
  { name: "Green Power Shake", price: 22000, desc: "Spinach, kale and celery with mint, apple and chia seeds, blended with banana, pineapple, Moringa and protein powder.", ingredients: ["Spinach", "Kale", "Celery", "Mint", "Apple", "Chai seeds", "Banana", "Pineapple", "Dates", "Almond or coconut milk", "Moringa", "Honey", "Protein powder"] },
  { name: "Tropical Protein Shake", price: 25000, desc: "Oats and chia seeds with Moringa, banana, pineapple, apple and berries, blended with Greek yogurt and protein shake.", ingredients: ["Oats", "Raw egg (optional)", "Chai seeds", "Moringa", "Banana", "Pineapple", "Apple", "Berries", "Mint", "Dates", "Greek yogurt", "Almond or coconut milk", "Peanut butter", "Protein shake"] },
], "shakes", IMG.shake);

const JUICES = build([
  { name: "Orange", price: 13000, desc: "Freshly pressed, 100% natural orange juice.", ingredients: ["Fresh orange"] },
  { name: "Apple", price: 12000, desc: "Freshly pressed, 100% natural apple juice.", ingredients: ["Fresh apple"] },
  { name: "Mixed Berry Juice", price: 17000, desc: "A vibrant pressed blend of mixed berries.", ingredients: ["Mixed berries"] },
  { name: "Soursop & Coconut Juice", price: 12000, desc: "Soursop pressed with coconut water for a smooth tropical sip.", ingredients: ["Soursop", "Coconut water"] },
  { name: "Kiwi Lemonade", price: 15000, desc: "Kiwi-infused fresh lemonade.", ingredients: ["Kiwi", "Lemon"] },
  { name: "Strawberry Lemonade", price: 15000, desc: "Strawberry-infused fresh lemonade.", ingredients: ["Strawberry", "Lemon"] },
  { name: "Mango, Passion & Carrot Juice", price: 10000, desc: "Mango and passion fruit pressed with carrot.", ingredients: ["Mango", "Passion fruit", "Carrot"] },
  { name: "Beetroot & Mango", price: 10000, desc: "Earthy beetroot balanced with sweet mango.", ingredients: ["Beetroot", "Mango"] },
  { name: "Pawpaw & Mango", price: 10000, desc: "Pawpaw and mango pressed together.", ingredients: ["Pawpaw", "Mango"] },
  { name: "Tropical Juice", price: 10000, desc: "A house blend of tropical fruits.", ingredients: ["Tropical fruit blend"] },
  { name: "Pineapple Mint", price: 10000, desc: "Pineapple juice finished with fresh mint.", ingredients: ["Pineapple", "Mint"] },
], "juices", IMG.juice);

const DETOX = build([
  { name: "Green Shots", price: 18000, desc: "Green apples, celery, cucumber and spinach with ginger, lemon juice and coconut water. Sold in sets of six.", ingredients: ["Green apples", "Celery", "Cucumber", "Spinach", "Moringa (optional)", "Ginger", "Lemon juice", "Coconut water"] },
  { name: "Red Shots", price: 18000, desc: "Beetroot and red apples with cranberry, ginger, lemon, hibiscus and pineapple. Sold in sets of six.", ingredients: ["Beetroot", "Red apples", "Cranberry", "Ginger", "Lemon", "Hibiscus", "Pineapple"] },
  { name: "Orange Shots (Retinol)", price: 18000, desc: "Orange, apple and tangerine with lemon, ginger, turmeric and carrots. Sold in sets of six.", ingredients: ["Orange", "Apples", "Tangerine", "Lemon", "Ginger", "Turmeric", "Carrots"] },
], "detox", IMG.detox);

const PRODUCTS = [...SALADS, ...BREAKFAST, ...SMOOTHIES, ...SHAKES, ...JUICES, ...DETOX];

const DRESSINGS = [
  { name: "Lemon Dressing", icon: "🍋" },
  { name: "Caesar Dressing", icon: "🧀" },
  { name: "Balsamic Dressing", icon: "🍶" },
  { name: "Peanut Butter Dressing", icon: "🥜" },
  { name: "Herby Yogurt Dressing", icon: "🌿" },
  { name: "Green Goddess Dressing", icon: "🥬" },
  { name: "Thai Dressing", icon: "🌶️" },
  { name: "Honey & Mustard Dressing", icon: "🍯" },
  { name: "Orange Vinaigrette Dressing", icon: "🍊" },
  { name: "Creamy Vinaigrette Dressing", icon: "🥛" },
];

const ADDONS = [
  { group: "Cheese", icon: "🧀", items: [
    { name: "Feta", price: 7000 },
    { name: "Halloumi", price: 9000 },
    { name: "Mozzarella", price: 7000 },
    { name: "Parmesan", price: 12000 },
  ]},
  { group: "Eggs", icon: "🥚", items: [{ name: "Boiled Egg", price: 5000 }] },
  { group: "Avocado", icon: "🥑", items: [{ name: "Avocado", price: 4000 }] },
  { group: "Chicken", icon: "🍗", items: [{ name: "Grilled Chicken", price: 13000 }] },
  { group: "Beef", icon: "🥩", items: [{ name: "Grilled Beef Fillet", price: 11000 }] },
  { group: "Salmon", icon: "🐟", items: [{ name: "Salmon", price: 21000 }] },
];

const CONTACT = {
  phone: "+256758990778",
  whatsapp: "+256772002928",
  whatsappDigits: "256772002928",
  tagline: "Fresh. Healthy. Delicious.",
};
