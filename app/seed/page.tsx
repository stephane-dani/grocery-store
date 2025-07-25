import { prisma } from "../../prisma/client";
import { Prisma } from "../generated/prisma";

const SeedPage = async () => {
  const count = await prisma.item.count();
  if (count > 0) return <h1>database already seeded</h1>;

  const seedAction = async () => {
    "use server";
    for (const category of categories) {
      const createdCategory = await prisma.category.create({
        data: {
          name: category.name,
          items: {
            create: category.items.map((item) => ({ ...item })),
          },
        },
      });

      console.log(`Created category: ${createdCategory.name}`);
    }
  };
  return (
    <form
      action={seedAction}
      className="h-screen flex justify-center items-center"
    >
      <button className=" px-3 rounded bg-blue-400 text-2xl text-white">
        Seed
      </button>
    </form>
  );
};

export default SeedPage;

const categories = [
  {
    name: "Fresh Produce",
    items: [
      {
        name: "Apples",
        src: "https://images.pexels.com/photos/1510392/pexels-photo-1510392.jpeg",
        quantity: 12,
        price: new Prisma.Decimal(3.99),
      },
      {
        name: "Bananas",
        src: "https://images.pexels.com/photos/365810/pexels-photo-365810.jpeg",
        quantity: 12,
        price: new Prisma.Decimal(6.99),
      },
      {
        name: "Tomatoes",
        src: "https://images.pexels.com/photos/96616/pexels-photo-96616.jpeg",
        quantity: 12,
        price: new Prisma.Decimal(4.99),
      },
      {
        name: "Lettuce",
        src: "https://images.pexels.com/photos/102123/pexels-photo-102123.jpeg",
        quantity: 12,
        price: new Prisma.Decimal(9.99),
      },
      {
        name: "Carrots",
        src: "https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg",
        quantity: 12,
        price: new Prisma.Decimal(2.99),
      },
    ],
  },
  {
    name: "Bakery",
    items: [
      {
        name: "Bread",
        src: "https://images.pexels.com/photos/461060/pexels-photo-461060.jpeg",
        quantity: 12,
        price: new Prisma.Decimal(5.0),
      },
      {
        name: "Croissant",
        src: "https://images.pexels.com/photos/3570/morning-breakfast-croissant.jpg",
        quantity: 12,
        price: new Prisma.Decimal(1.0),
      },
      {
        name: "Baguette",
        src: "https://images.pexels.com/photos/461060/pexels-photo-461060.jpeg",
        quantity: 12,
        price: new Prisma.Decimal(1.0),
      },
      {
        name: "Cake",
        src: "https://images.pexels.com/photos/140831/pexels-photo-140831.jpeg",
        quantity: 12,
        price: new Prisma.Decimal(10.0),
      },
      {
        name: "Muffin",
        src: "https://images.pexels.com/photos/3650438/pexels-photo-3650438.jpeg",
        quantity: 12,
        price: new Prisma.Decimal(3.99),
      },
    ],
  },
  {
    name: "Meat & Seafood",
    items: [
      {
        name: "Chicken Breast",
        src: "https://images.pexels.com/photos/5769384/pexels-photo-5769384.jpeg",
        quantity: 12,
        price: new Prisma.Decimal(12.0),
      },
      {
        name: "Ground Beef",
        src: "https://images.pexels.com/photos/128401/pexels-photo-128401.jpeg",
        quantity: 12,
        price: new Prisma.Decimal(15.99),
      },
      {
        name: "Salmon",
        src: "https://images.pexels.com/photos/842142/pexels-photo-842142.jpeg",
        quantity: 12,
        price: new Prisma.Decimal(20.0),
      },
      {
        name: "Shrimp",
        src: "https://images.pexels.com/photos/566344/pexels-photo-566344.jpeg",
        quantity: 12,
        price: new Prisma.Decimal(2.99),
      },
      {
        name: "Lamb Chops",
        src: "https://images.pexels.com/photos/323682/pexels-photo-323682.jpeg",
        quantity: 12,
        price: new Prisma.Decimal(13.99),
      },
    ],
  },
  {
    name: "Dairy & Eggs",
    items: [
      {
        name: "Milk",
        src: "https://images.pexels.com/photos/2198626/pexels-photo-2198626.jpeg",
        quantity: 12,
        price: new Prisma.Decimal(3.99),
      },
      {
        name: "Butter",
        src: "https://images.pexels.com/photos/94443/pexels-photo-94443.jpeg",
        quantity: 12,
        price: new Prisma.Decimal(2.0),
      },
      {
        name: "Cheddar Cheese",
        src: "https://images.pexels.com/photos/821365/pexels-photo-821365.jpeg",
        quantity: 12,
        price: new Prisma.Decimal(9.0),
      },
      {
        name: "Yogurt",
        src: "https://images.pexels.com/photos/3026801/pexels-photo-3026801.jpeg",
        quantity: 12,
        price: new Prisma.Decimal(2.0),
      },
      {
        name: "Eggs",
        src: "https://images.pexels.com/photos/518538/pexels-photo-518538.jpeg",
        quantity: 12,
        price: new Prisma.Decimal(3.99),
      },
    ],
  },
  {
    name: "Pantry",
    items: [
      {
        name: "Rice",
        src: "https://images.pexels.com/photos/723198/pexels-photo-723198.jpeg",
        quantity: 12,
        price: new Prisma.Decimal(4.0),
      },
      {
        name: "Pasta",
        src: "https://images.pexels.com/photos/1438672/pexels-photo-1438672.jpeg",
        quantity: 12,
        price: new Prisma.Decimal(2.99),
      },
      {
        name: "Flour",
        src: "https://images.pexels.com/photos/6287581/pexels-photo-6287581.jpeg",
        quantity: 12,
        price: new Prisma.Decimal(3.99),
      },
      {
        name: "Sugar",
        src: "https://images.pexels.com/photos/2523659/pexels-photo-2523659.jpeg",
        quantity: 12,
        price: new Prisma.Decimal(2.0),
      },
      {
        name: "Canned Tomatoes",
        src: "https://images.pexels.com/photos/27643480/pexels-photo-27643480.jpeg",
        quantity: 12,
        price: new Prisma.Decimal(7.0),
      },
    ],
  },
  {
    name: "Spices & Condiments",
    items: [
      {
        name: "Salt",
        src: "https://images.pexels.com/photos/2624400/pexels-photo-2624400.jpeg",
        quantity: 12,
        price: new Prisma.Decimal(1.0),
      },
      {
        name: "Black Pepper",
        src: "https://images.pexels.com/photos/112780/pexels-photo-112780.jpeg",
        quantity: 12,
        price: new Prisma.Decimal(3.99),
      },
      {
        name: "Paprika",
        src: "https://images.pexels.com/photos/4198715/pexels-photo-4198715.jpeg",
        quantity: 12,
        price: new Prisma.Decimal(1.99),
      },
      {
        name: "Ketchup",
        src: "https://images.pexels.com/photos/2734114/pexels-photo-2734114.jpeg",
        quantity: 12,
        price: new Prisma.Decimal(4.99),
      },
      {
        name: "Soy Sauce",
        src: "https://images.pexels.com/photos/3297364/pexels-photo-3297364.jpeg",
        quantity: 12,
        price: new Prisma.Decimal(3.99),
      },
    ],
  },
  {
    name: "Beverages",
    items: [
      {
        name: "Water",
        src: "https://images.pexels.com/photos/122803/pexels-photo-122803.jpeg",
        quantity: 12,
        price: new Prisma.Decimal(1.99),
      },
      {
        name: "Orange Juice",
        src: "https://images.pexels.com/photos/8679601/pexels-photo-8679601.jpeg",
        quantity: 12,
        price: new Prisma.Decimal(5.99),
      },
      {
        name: "Green Tea",
        src: "https://images.pexels.com/photos/1638280/pexels-photo-1638280.jpeg",
        quantity: 12,
        price: new Prisma.Decimal(9.0),
      },
      {
        name: "Coffee",
        src: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg",
        quantity: 12,
        price: new Prisma.Decimal(5.99),
      },
      {
        name: "Almond Milk",
        src: "https://images.pexels.com/photos/3735192/pexels-photo-3735192.jpeg",
        quantity: 12,
        price: new Prisma.Decimal(3.99),
      },
    ],
  },
  {
    name: "Snacks",
    items: [
      {
        name: "Chips",
        src: "https://images.pexels.com/photos/2214363/pexels-photo-2214363.jpeg",
        quantity: 12,
        price: new Prisma.Decimal(2.99),
      },
      {
        name: "Cookies",
        src: "https://images.pexels.com/photos/230325/pexels-photo-230325.jpeg",
        quantity: 12,
        price: new Prisma.Decimal(2.99),
      },
      {
        name: "Chocolate Bar",
        src: "https://images.pexels.com/photos/6167333/pexels-photo-6167333.jpeg",
        quantity: 12,
        price: new Prisma.Decimal(5.99),
      },
      {
        name: "nuts",
        src: "https://images.pexels.com/photos/1295572/pexels-photo-1295572.jpeg",
        quantity: 12,
        price: new Prisma.Decimal(12.99),
      },
      {
        name: "Popcorn",
        src: "https://images.pexels.com/photos/57043/pexels-photo-57043.jpeg",
        quantity: 12,
        price: new Prisma.Decimal(2.99),
      },
    ],
  },
  {
    name: "Household",
    items: [
      {
        name: "Toilet Paper",
        src: "https://images.pexels.com/photos/3958203/pexels-photo-3958203.jpeg",
        quantity: 12,
        price: new Prisma.Decimal(2.99),
      },
      {
        name: "Laundry Detergent",
        src: "https://images.pexels.com/photos/5217889/pexels-photo-5217889.jpeg",
        quantity: 12,
        price: new Prisma.Decimal(6.99),
      },
      {
        name: "Soap",
        src: "https://images.pexels.com/photos/3735149/pexels-photo-3735149.jpeg",
        quantity: 12,
        price: new Prisma.Decimal(1.99),
      },
      {
        name: "Trash Bags",
        src: "https://images.pexels.com/photos/1549528/pexels-photo-1549528.jpeg",
        quantity: 12,
        price: new Prisma.Decimal(4.99),
      },
    ],
  },
  {
    name: "Personal Care",
    items: [
      {
        name: "Shampoo",
        src: "https://images.pexels.com/photos/3872899/pexels-photo-3872899.jpeg",
        quantity: 12,
        price: new Prisma.Decimal(2.99),
      },
      {
        name: "Toothpaste",
        src: "https://images.pexels.com/photos/298611/pexels-photo-298611.jpeg",
        quantity: 12,
        price: new Prisma.Decimal(2.99),
      },
      {
        name: "Hand Soap",
        src: "https://images.pexels.com/photos/5938258/pexels-photo-5938258.jpeg",
        quantity: 12,
        price: new Prisma.Decimal(1.0),
      },
      {
        name: "Deodorant",
        src: "https://images.pexels.com/photos/5983407/pexels-photo-5983407.jpeg",
        quantity: 12,
        price: new Prisma.Decimal(7.0),
      },
    ],
  },
  {
    name: "Pet Supplies",
    items: [
      {
        name: "Dog Food",
        src: "https://images.pexels.com/photos/6568942/pexels-photo-6568942.jpeg",
        quantity: 12,
        price: new Prisma.Decimal(7.99),
      },
    ],
  },
];
