/* ===============================
   Product catalogue data
   Prices are in USD.
   =============================== */

const PRODUCTS = [
  {
    id: "choc-fudge",
    name: "Chocolate Fudge Cake",
    category: "cakes",
    price: 38.0,
    unit: "per cake (8 in)",
    tag: "Bestseller",
    desc: "Rich triple-layer chocolate sponge with silky fudge frosting and dark chocolate curls.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "red-velvet",
    name: "Red Velvet Cake",
    category: "cakes",
    price: 42.0,
    unit: "per cake (8 in)",
    tag: "Popular",
    desc: "Velvety cocoa sponge layered with tangy cream-cheese frosting and a hint of vanilla.",
    image: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "vanilla-berry",
    name: "Vanilla Berry Dream",
    category: "cakes",
    price: 40.0,
    unit: "per cake (8 in)",
    tag: "",
    desc: "Light vanilla bean sponge with fresh strawberries, raspberries and whipped cream.",
    image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "cupcake-box",
    name: "Gourmet Cupcake Box",
    category: "cupcakes",
    price: 24.0,
    unit: "box of 6",
    tag: "Party favourite",
    desc: "An assorted box of six handcrafted cupcakes in seasonal flavours with buttercream swirls.",
    image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "vanilla-cupcake",
    name: "Classic Vanilla Cupcakes",
    category: "cupcakes",
    price: 3.5,
    unit: "each",
    tag: "",
    desc: "Fluffy vanilla cupcakes topped with a generous swirl of vanilla buttercream and sprinkles.",
    image: "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "macarons",
    name: "French Macarons",
    category: "pastries",
    price: 18.0,
    unit: "box of 12",
    tag: "New",
    desc: "Delicate almond macarons in twelve pastel flavours with smooth ganache fillings.",
    image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "croissant",
    name: "Butter Croissants",
    category: "pastries",
    price: 3.0,
    unit: "each",
    tag: "",
    desc: "Flaky, golden all-butter croissants baked fresh every morning. Best served warm.",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "cheesecake",
    name: "New York Cheesecake",
    category: "cakes",
    price: 36.0,
    unit: "per cake (8 in)",
    tag: "",
    desc: "Dense, creamy baked cheesecake on a buttery biscuit base with a berry compote topping.",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "wedding-tier",
    name: "Custom Wedding Cake",
    category: "custom",
    price: 180.0,
    unit: "3-tier, serves 60",
    tag: "Made to order",
    desc: "Elegant multi-tier celebration cake, fully customised in flavour, design and decoration.",
    image: "https://images.unsplash.com/photo-1535254973040-607b474cb50d?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "birthday-custom",
    name: "Custom Birthday Cake",
    category: "custom",
    price: 55.0,
    unit: "per cake (10 in)",
    tag: "",
    desc: "Personalised birthday cake designed around your theme, colours and favourite flavours.",
    image: "https://images.unsplash.com/photo-1557925923-cd4648e211a0?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "brownies",
    name: "Fudgy Brownie Slab",
    category: "pastries",
    price: 16.0,
    unit: "box of 9",
    tag: "",
    desc: "Deeply chocolatey, gooey-centred brownies studded with chunks of Belgian chocolate.",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "donuts",
    name: "Glazed Donut Dozen",
    category: "pastries",
    price: 20.0,
    unit: "box of 12",
    tag: "",
    desc: "A dozen soft, hand-glazed ring donuts in a mix of classic and specialty toppings.",
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=600&q=80"
  }
];

const CATEGORIES = [
  { key: "all", label: "All" },
  { key: "cakes", label: "Cakes" },
  { key: "cupcakes", label: "Cupcakes" },
  { key: "pastries", label: "Pastries" },
  { key: "custom", label: "Custom" }
];
