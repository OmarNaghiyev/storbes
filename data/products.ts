export type Category =
  | "All"
  | "Drinks"
  | "Sweets"
  | "Deli Meats"
  | "Dairy & Cheese"
  | "Seafood"
  | "Other";

export interface Product {
  id: number;
  name: string;
  nameLocal: string;
  category: Exclude<Category, "All">;
  description: string;
  image: string;
}

export const categories: Category[] = [
  "All",
  "Drinks",
  "Sweets",
  "Deli Meats",
  "Dairy & Cheese",
  "Seafood",
  "Other",
];

// PLACEHOLDER: product data — update names, descriptions, and images with real inventory
export const products: Product[] = [
  {
    id: 1,
    name: "Kvas",
    nameLocal: "Квас",
    category: "Drinks",
    description: "Traditional fermented bread beverage with a rich, slightly tangy flavor.",
    image: "/images/products/placeholder.jpg",
  },
  {
    id: 2,
    name: "Tarhun",
    nameLocal: "Тархун",
    category: "Drinks",
    description: "Classic tarragon-flavored sparkling soft drink.",
    image: "/images/products/placeholder.jpg",
  },
  {
    id: 3,
    name: "Halva",
    nameLocal: "Халва",
    category: "Sweets",
    description: "Crumbly sesame or sunflower confection — sweet and satisfying.",
    image: "/images/products/placeholder.jpg",
  },
  {
    id: 4,
    name: "Syrki",
    nameLocal: "Сырки",
    category: "Sweets",
    description: "Glazed curd cheese bars, often with chocolate coating.",
    image: "/images/products/placeholder.jpg",
  },
  {
    id: 5,
    name: "Doctor's Sausage",
    nameLocal: "Докторская колбаса",
    category: "Deli Meats",
    description: "Classic cooked sausage with a mild, savory flavor.",
    image: "/images/products/placeholder.jpg",
  },
  {
    id: 6,
    name: "Salo",
    nameLocal: "Сало",
    category: "Deli Meats",
    description: "Traditional salt-cured pork fat — a Ukrainian staple.",
    image: "/images/products/placeholder.jpg",
  },
  {
    id: 7,
    name: "Condensed Milk",
    nameLocal: "Сгущёнка",
    category: "Dairy & Cheese",
    description: "Sweetened condensed milk — great on its own or as a filling.",
    image: "/images/products/placeholder.jpg",
  },
  {
    id: 8,
    name: "Farmer Cheese (Tvorog)",
    nameLocal: "Творог",
    category: "Dairy & Cheese",
    description: "Fresh dry cottage cheese, versatile for cooking or eating plain.",
    image: "/images/products/placeholder.jpg",
  },
  {
    id: 9,
    name: "Ryazhenka",
    nameLocal: "Ряженка",
    category: "Dairy & Cheese",
    description: "Fermented baked milk with a creamy, caramel-like taste.",
    image: "/images/products/placeholder.jpg",
  },
  {
    id: 10,
    name: "Herring in Brine",
    nameLocal: "Сельдь в рассоле",
    category: "Seafood",
    description: "Salt-cured Atlantic herring — a classic Eastern European table staple.",
    image: "/images/products/placeholder.jpg",
  },
  {
    id: 11,
    name: "Pelmeni",
    nameLocal: "Пельмени",
    category: "Other",
    description: "Siberian meat-filled dumplings, frozen and ready to cook.",
    image: "/images/products/placeholder.jpg",
  },
  {
    id: 12,
    name: "Varenyky",
    nameLocal: "Вареники",
    category: "Other",
    description: "Ukrainian boiled dumplings filled with potato, cheese, or fruit.",
    image: "/images/products/placeholder.jpg",
  },
];
