const menuData = {
  starters: [
    {
      name: "Garlic Bread",
      price: "$8",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcgnosxlZoXEcCzdD5tL7QCCXhEIBfdvXXZ4Yt9nh9qZY0b1z_0eyKlbLeYiz3v7OOUkat2ijxL4UuK2crpd6tJ5F0lCwVFqOtkM1pmg&s=10",
    },

    {
      name: "Crispy Chicken Wings",
      price: "$12",
      image:
        "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?q=80&w=1974",
    },

    {
      name: "Tomato Soup",
      price: "$10",
      image:
        "https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=1974",
    },
  ],

  mainCourse: [
    {
      name: "Grilled Steak",
      price: "$25",
      image:
        "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1974",
    },

    {
      name: "Creamy Pasta",
      price: "$18",
      image:
        "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?q=80&w=1974",
    },

    {
      name: "Chicken Biryani",
      price: "$20",
      image:
        "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?q=80&w=1974",
    },

    {
      name: "Seafood Platter",
      price: "$30",
      image:
        "https://myfoodbook.com.au/sites/default/files/styles/schema_img/public/recipe_photo/Seafood%20with%20LHG%20Butter%20-%20PORTRAIT%20Fin_LOW_RES.jpg",
    },
  ],

  desserts: [
    {
      name: "Chocolate Dessert",
      price: "$12",
      image:
        "https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=80&w=1974",
    },

    {
      name: "Ice Cream Delight",
      price: "$9",
      image:
        "https://images.unsplash.com/photo-1567206563064-6f60f40a2b57?q=80&w=1974",
    },

    {
      name: "Cheese Cake",
      price: "$11",
      image:
        "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=1974",
    },
  ],
}

function MenuSection({ title, items }) {
  return (
    <div className="mb-20">
      <h2 className="text-4xl text-center text-yellow-400 mb-10">
        {title}
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {items.map((item, index) => (
          <div
            key={index}
            className="bg-zinc-900 rounded-xl overflow-hidden hover:scale-105 transition duration-300"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-64 object-cover"
            />

            <div className="p-5">
              <h3 className="text-2xl font-bold">
                {item.name}
              </h3>

              <p className="text-yellow-500 mt-2 text-lg">
                {item.price}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Menu() {
  return (
    <section className="p-10 bg-black text-white">
      <MenuSection
        title="Starters"
        items={menuData.starters}
      />

      <MenuSection
        title="Main Course"
        items={menuData.mainCourse}
      />

      <MenuSection
        title="Desserts"
        items={menuData.desserts}
      />
    </section>
  )
}