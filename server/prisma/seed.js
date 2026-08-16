const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

// Kenyan-flavored catalog: 55 products across several categories for pagination demos
const products = [
  { name: "Ketepa Tea", price: 300, category: "Beverages", description: "Classic Kenyan black tea leaves." },
  { name: "Tusker Lager", price: 250, category: "Beverages", description: "Iconic Kenyan lager beer." },
  { name: "Dawa Hot Drink Mix", price: 450, category: "Beverages", description: "Ginger, lemon, and honey drink mix." },
  { name: "Java House Coffee Beans", price: 1200, category: "Beverages", description: "Medium roast AA coffee beans." },
  { name: "Fresh Passion Juice", price: 180, category: "Beverages", description: "Chilled passion fruit juice." },
  { name: "Brookside Fresh Milk 1L", price: 120, category: "Dairy", description: "Pasteurized whole milk." },
  { name: "Premier Yoghurt", price: 80, category: "Dairy", description: "Vanilla flavoured drinking yoghurt." },
  { name: "Buttercup Margarine", price: 220, category: "Dairy", description: "Cooking and spreading margarine." },
  { name: "Happy Cow Cheese", price: 350, category: "Dairy", description: "Processed cheese wedges." },
  { name: "Fresha Sour Cream", price: 190, category: "Dairy", description: "Thick sour cream for cooking." },
  { name: "Ugali Flour 2kg", price: 280, category: "Grains", description: "Fine maize meal for ugali." },
  { name: "Pishori Rice 1kg", price: 320, category: "Grains", description: "Aromatic Kenyan pishori rice." },
  { name: "Ndengu Green Grams", price: 200, category: "Grains", description: "Dried green grams for stew." },
  { name: "Kamande Lentils", price: 240, category: "Grains", description: "Red lentils for soups and stews." },
  { name: "Chapati Flour 2kg", price: 310, category: "Grains", description: "Soft wheat flour for chapati." },
  { name: "Sukuma Wiki Bundle", price: 50, category: "Produce", description: "Fresh kale leaves." },
  { name: "Ripe Avocado", price: 40, category: "Produce", description: "Creamy Hass avocado." },
  { name: "Tomatoes 1kg", price: 100, category: "Produce", description: "Fresh cooking tomatoes." },
  { name: "Onions 1kg", price: 90, category: "Produce", description: "Red onions for stews." },
  { name: "Bananas Bunch", price: 150, category: "Produce", description: "Sweet ripe bananas." },
  { name: "Nyama Choma Mix", price: 850, category: "Meat", description: "Marinated goat meat ready to grill." },
  { name: "Chicken Drumsticks", price: 650, category: "Meat", description: "Fresh chicken drumsticks pack." },
  { name: "Beef Mince 500g", price: 480, category: "Meat", description: "Lean minced beef." },
  { name: "Tilapia Fillet", price: 700, category: "Meat", description: "Fresh tilapia fish fillets." },
  { name: "Sausages Pack", price: 350, category: "Meat", description: "Breakfast beef sausages." },
  { name: "Omo Detergent 1kg", price: 420, category: "Household", description: "Laundry washing powder." },
  { name: "Morning Fresh Soap", price: 90, category: "Household", description: "Antibacterial bar soap." },
  { name: "Kiwi Shoe Polish", price: 150, category: "Household", description: "Black shoe polish cream." },
  { name: "Scotch Brite Sponge", price: 60, category: "Household", description: "Kitchen scrubbing sponge." },
  { name: "Vim Dishwashing Paste", price: 130, category: "Household", description: "Lemon dishwashing paste." },
  { name: "Maasai Blanket", price: 1800, category: "Fashion", description: "Warm shuka-style blanket." },
  { name: "Kitenge Shirt", price: 2500, category: "Fashion", description: "Hand-printed kitenge shirt." },
  { name: "Akala Sandals", price: 900, category: "Fashion", description: "Recycled-tire sole sandals." },
  { name: "Beaded Necklace", price: 1200, category: "Fashion", description: "Traditional Maasai beadwork." },
  { name: "Kikoy Towel", price: 1500, category: "Fashion", description: "Cotton kikoy beach towel." },
  { name: "Solar Lamp", price: 2200, category: "Electronics", description: "Rechargeable LED solar lamp." },
  { name: "Power Bank 10000mAh", price: 2800, category: "Electronics", description: "Portable phone charger." },
  { name: "USB Extension Cable", price: 450, category: "Electronics", description: "2-metre USB charging cable." },
  { name: "Bluetooth Earphones", price: 1800, category: "Electronics", description: "Wireless earbuds with case." },
  { name: "Phone Holder Mount", price: 650, category: "Electronics", description: "Car dashboard phone holder." },
  { name: "Mandazi Mix", price: 180, category: "Bakery", description: "Ready flour mix for mandazi." },
  { name: "Bread Loaf", price: 70, category: "Bakery", description: "Soft white sandwich bread." },
  { name: "Samosa Pastry Sheets", price: 200, category: "Bakery", description: "Thin pastry for samosas." },
  { name: "Chocolate Cake Slice", price: 250, category: "Bakery", description: "Rich chocolate cake portion." },
  { name: "Coconut Biscuits", price: 160, category: "Bakery", description: "Crispy coconut cookies pack." },
  { name: "Football Size 5", price: 1500, category: "Sports", description: "Training football for grass pitches." },
  { name: "Yoga Mat", price: 2200, category: "Sports", description: "Non-slip exercise yoga mat." },
  { name: "Skipping Rope", price: 400, category: "Sports", description: "Adjustable fitness skipping rope." },
  { name: "Water Bottle 1L", price: 550, category: "Sports", description: "BPA-free sports water bottle." },
  { name: "Gym Towel", price: 700, category: "Sports", description: "Absorbent microfibre gym towel." },
  { name: "Storybook: Anansi Tales", price: 850, category: "Books", description: "Illustrated African folk tales." },
  { name: "Swahili Phrase Book", price: 600, category: "Books", description: "Everyday Kiswahili phrases." },
  { name: "Cookbook: Kenyan Classics", price: 1400, category: "Books", description: "Recipes from across Kenya." },
  { name: "Notebook A5", price: 250, category: "Books", description: "Ruled softcover notebook." },
  { name: "Colouring Pencils Set", price: 480, category: "Books", description: "12-colour pencil set for kids." },
];

async function main() {
  // Clear then insert so re-seeding is idempotent for demos
  await prisma.product.deleteMany();
  await prisma.product.createMany({ data: products });
  const total = await prisma.product.count();
  console.log(`Seeded ${total} products.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
