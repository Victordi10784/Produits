import { useState } from "react";
const products = [
  {
    id: 1,
    name: "Tiramisu Maison",
    price: 8.5,
    stock: 5,
    description: "Dessert crémeux au café et mascarpone.",
  },
  {
    id: 2,
    name: "Tarte aux Fraises",
    price: 6.0,
    stock: 8,
    description:
      "Pâte sablée croustillante, crème pâtissière et fraises fraîches.",
  },
  {
    id: 3,
    name: "Fondant au Chocolat",
    price: 7.5,
    stock: 4,
    description: "Gâteau au chocolat noir avec un cœur coulant.",
  },
  {
    id: 4,
    name: "Cheesecake Citron",
    price: 7.0,
    stock: 6,
    description: "Cheesecake frais sur base de biscuits spéculoos.",
  },
  {
    id: 5,
    name: "Éclair au Café",
    price: 4.5,
    stock: 12,
    description: "Pâte à choux garnie d'une crème parfumée au café.",
  },
  {
    id: 6,
    name: "Macarons Assortis (x6)",
    price: 11.0,
    stock: 3,
    description: "Boîte de six macarons : vanille, framboise et pistache.",
  },
  {
    id: 7,
    name: "Crème Brûlée",
    price: 6.5,
    stock: 7,
    description: "Crème onctueuse à la vanille recouverte de sucre caramélisé.",
  },
  {
    id: 8,
    name: "Mousse au Chocolat",
    price: 5.5,
    stock: 10,
    description: "Mousse légère et aérienne au chocolat noir 70%.",
  },
  {
    id: 9,
    name: "Panna Cotta Fruits Rouges",
    price: 6.0,
    stock: 9,
    description:
      "Crème cuite italienne accompagnée d'un coulis de fruits rouges.",
  },
  {
    id: 10,
    name: "Mille-Feuille Vanille",
    price: 6.8,
    stock: 2,
    description:
      "Trois couches de pâte feuilletée croustillante et crème vanille.",
  },
];

export default function Counter() {
  const [quantity, setQuantity] = useState(1);

  // Logique pour gérer l'incrémentation de la quantité

  function handleClick() {
    setQuantity(quantity + 1);
  }

  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  return (
    <section className="container bg-gray-500 h-screen">
      <div className=" flex justify-center items-center">
        <button
          onClick={handleClick}
          className="p-6 mx-10 bg-blue-500 hover:bg-blue-700
       text-white font-bold py-2 px-4 rounded-lg "
        >
          {quantity} +
        </button>
      </div>

      <div className=" wrap flex justify-center items-center">
        <button
          onClick={handleDecrement}
          className="p-6 mx-10 bg-blue-500 hover:bg-blue-700
       text-white font-bold py-2 px-4 rounded-lg "
        >
          {quantity} -
        </button>
      </div>
    </section>
  );
}
