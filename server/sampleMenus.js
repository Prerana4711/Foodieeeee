// Sample menus for when Swiggy doesn't share a restaurant's real menu.
// Config-driven: each restaurant gets the sections that match its cuisines.
// The UI labels these clearly as sample menus.

// [name, price in ₹, veg?, description]
const SECTIONS = {
  pizza: ["Pizzas", [
    ["Margherita Pizza", 239, true, "Classic tomato sauce, mozzarella and fresh basil."],
    ["Farmhouse Pizza", 399, true, "Onion, capsicum, tomato and mushroom."],
    ["Paneer Tikka Pizza", 429, true, "Tandoori paneer, onion and mint mayo."],
    ["Chicken Pepperoni Pizza", 489, false, "Spiced chicken pepperoni with extra cheese."],
    ["Garlic Breadsticks", 129, true, "Baked fresh with garlic butter and herbs."],
  ]],
  pasta: ["Pastas & Italian", [
    ["Penne Arrabbiata", 249, true, "Spicy tomato and garlic sauce."],
    ["White Sauce Pasta", 269, true, "Creamy béchamel with sweet corn and herbs."],
    ["Chicken Alfredo", 319, false, "Fettuccine in a parmesan cream sauce."],
  ]],
  burger: ["Burgers", [
    ["Classic Veg Burger", 99, true, "Crispy veg patty, lettuce and burger sauce."],
    ["Paneer Royale Burger", 179, true, "Grilled paneer with peri peri mayo."],
    ["Crispy Chicken Burger", 189, false, "Crunchy chicken fillet with spicy mayo."],
    ["Double Cheese Burger", 219, false, "Two patties, two cheese slices."],
    ["Peri Peri Fries", 119, true, "Golden fries tossed in peri peri seasoning."],
  ]],
  northIndian: ["North Indian", [
    ["Paneer Butter Masala", 279, true, "Cottage cheese in a rich tomato and butter gravy."],
    ["Dal Makhani", 229, true, "Black lentils slow-cooked overnight with cream."],
    ["Butter Chicken", 329, false, "Tandoori chicken in a velvety makhani gravy."],
    ["Butter Naan", 55, true, "Soft tandoor bread brushed with butter."],
    ["Jeera Rice", 149, true, "Basmati rice tempered with cumin."],
  ]],
  thali: ["Thalis", [
    ["Mini Veg Thali", 179, true, "Dal, one sabzi, rice, two rotis and salad."],
    ["Deluxe Veg Thali", 269, true, "Paneer sabzi, dal, rice, rotis, raita and sweet."],
    ["Gujarati Thali", 249, true, "Kadhi, shaak, dal, rice, rotli, farsan and sweet."],
  ]],
  gujarati: ["Gujarati Specials", [
    ["Khaman Dhokla", 89, true, "Steamed gram flour cake with green chutney."],
    ["Methi Thepla (4)", 99, true, "Spiced fenugreek flatbreads with pickle."],
    ["Khandvi", 109, true, "Gram flour rolls tempered with mustard seeds."],
  ]],
  biryani: ["Biryani", [
    ["Veg Dum Biryani", 219, true, "Fragrant basmati and vegetables cooked on dum."],
    ["Chicken Dum Biryani", 289, false, "Hyderabadi-style, with salan and raita."],
    ["Mutton Biryani", 379, false, "Tender mutton layered with saffron rice."],
    ["Burani Raita", 59, true, "Yoghurt with roasted garlic."],
  ]],
  kebab: ["Tandoor & Kebabs", [
    ["Paneer Tikka", 249, true, "Char-grilled paneer with peppers and onion."],
    ["Chicken Seekh Kebab", 279, false, "Minced chicken kebabs from the tandoor."],
    ["Tandoori Chicken (Half)", 299, false, "Marinated overnight, smoky and juicy."],
  ]],
  chinese: ["Chinese", [
    ["Veg Hakka Noodles", 169, true, "Wok-tossed noodles with vegetables."],
    ["Veg Manchurian Gravy", 189, true, "Vegetable dumplings in a spicy soy sauce."],
    ["Chilli Paneer Dry", 219, true, "Crispy paneer with peppers and spring onion."],
    ["Chicken Fried Rice", 209, false, "Egg, chicken and spring onion."],
    ["Veg Spring Rolls", 149, true, "Crispy rolls with a sweet chilli dip."],
  ]],
  southIndian: ["South Indian", [
    ["Masala Dosa", 129, true, "Crisp dosa with potato masala, sambar and chutney."],
    ["Idli Sambar (3)", 89, true, "Soft steamed idlis with sambar."],
    ["Medu Vada (2)", 89, true, "Crispy lentil doughnuts."],
    ["Onion Uttapam", 119, true, "Thick dosa topped with onion and chillies."],
  ]],
  snacks: ["Snacks & Street Food", [
    ["Pav Bhaji", 139, true, "Buttery bhaji with two toasted pavs."],
    ["Vada Pav (2)", 59, true, "Mumbai's favourite, with dry garlic chutney."],
    ["Surti Locho", 79, true, "Soft steamed gram flour with sev and chutney."],
    ["Samosa (2)", 49, true, "Flaky pastry with spiced potato filling."],
    ["Pani Puri (6)", 49, true, "With tangy mint water and sweet chutney."],
  ]],
  chaat: ["Chaat", [
    ["Dahi Bhalla", 99, true, "Lentil dumplings in sweet curd with chutneys."],
    ["Aloo Tikki Chaat", 99, true, "Crisp potato patties with chole and chutneys."],
  ]],
  sweets: ["Sweets", [
    ["Kaju Katli (250 g)", 299, true, "Cashew fudge with silver leaf."],
    ["Gulab Jamun (2)", 69, true, "Warm, soaked in cardamom syrup."],
    ["Rasmalai (2)", 99, true, "Soft chenna in saffron milk."],
    ["Motichoor Ladoo (250 g)", 199, true, "Made with pure ghee."],
  ]],
  desserts: ["Desserts", [
    ["Choco Lava Cake", 109, true, "Warm cake with a molten chocolate centre."],
    ["Walnut Brownie", 129, true, "Fudgy brownie with toasted walnuts."],
    ["Blueberry Cheesecake", 189, true, "Creamy, baked, with blueberry compote."],
  ]],
  bakery: ["Bakery & Cafe", [
    ["Butter Croissant", 129, true, "Flaky, all-butter, baked daily."],
    ["Chocolate Waffle", 179, true, "Belgian waffle with dark chocolate."],
    ["Cappuccino", 149, true, "Double shot with steamed milk."],
    ["Cold Coffee", 159, true, "Blended with ice cream."],
  ]],
  healthy: ["Subs, Wraps & Salads", [
    ["Veggie Delite Sub", 199, true, "Fresh vegetables on multigrain bread."],
    ["Paneer Tikka Wrap", 219, true, "Grilled paneer, onion and mint sauce."],
    ["Chicken Teriyaki Sub", 269, false, "Sweet-glazed chicken with crisp veggies."],
    ["Greek Salad Bowl", 229, true, "Cucumber, olives, feta and lemon dressing."],
  ]],
  rolls: ["Rolls & Chicken", [
    ["Paneer Kathi Roll", 149, true, "Spiced paneer in a flaky paratha."],
    ["Chicken Zinger Roll", 179, false, "Crispy chicken, lettuce and mayo."],
    ["Hot Wings (4)", 199, false, "Spicy fried chicken wings."],
  ]],
  beverages: ["Beverages & Ice Cream", [
    ["Fresh Lime Soda", 69, true, "Sweet, salted or mixed."],
    ["Mango Shake", 119, true, "Made with Alphonso pulp."],
    ["Chocolate Sundae", 129, true, "Vanilla ice cream, chocolate sauce and nuts."],
    ["Masala Chaas", 49, true, "Spiced buttermilk."],
  ]],
};

// Which sections fit which cuisine words (lower-case, partial matches).
const MATCHERS = [
  [/pizza/, "pizza"], [/pasta|italian/, "pasta"], [/burger|american/, "burger"],
  [/north indian|punjabi|mughlai/, "northIndian"], [/thali|combo/, "thali"], [/gujarati/, "gujarati"],
  [/biryani/, "biryani"], [/tandoor|kebab|shawarma|seafood|meat/, "kebab"], [/chinese/, "chinese"],
  [/south indian/, "southIndian"], [/snack|street|fast food/, "snacks"], [/chaat/, "chaat"],
  [/sweet/, "sweets"], [/dessert/, "desserts"], [/bakery|cafe|coffee|waffle/, "bakery"],
  [/sandwich|salad|wrap|healthy/, "healthy"], [/roll/, "rolls"], [/beverage|juice|ice cream|shake/, "beverages"],
];

const sampleMenu = (restaurant) => {
  const words = (restaurant.cuisines || []).map((c) => c.toLowerCase());
  const keys = [];
  for (const word of words) {
    for (const [pattern, key] of MATCHERS) {
      if (pattern.test(word) && !keys.includes(key)) keys.push(key);
    }
  }
  if (!keys.length) keys.push("snacks", "beverages");
  return keys.slice(0, 4).map((key) => {
    const [title, items] = SECTIONS[key];
    return {
      title,
      items: items
        // Pure-veg restaurants get only veg dishes.
        .filter(([, , veg]) => veg || !restaurant.veg)
        .map(([name, price, veg, description], i) => ({
          id: `${restaurant.id}-${key}-${i}`,
          name,
          price,
          veg,
          description,
          imageId: "",
          rating: null,
        })),
    };
  }).filter((s) => s.items.length);
};

module.exports = { sampleMenu };
