 import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";


export default function NuPromoSite() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Todos");
  const [favorites, setFavorites] = useState([]);
  const [games, setGames] = useState([]);

  // Simulação de API (futuro: Steam/Epic)
  useEffect(() => {
    const fakeAPI = [
      { name: "GTA V", price: 59.9, promo: true, platform: "PC", image: "https://via.placeholder.com/300x150" },
      { name: "FIFA 24", price: 299.9, promo: false, platform: "Console", image: "https://via.placeholder.com/300x150" },
      { name: "Cyberpunk 2077", price: 99.9, promo: true, platform: "PC", image: "https://via.placeholder.com/300x150" },
      { name: "God of War Ragnarok", price: 349.9, promo: false, platform: "Console", image: "https://via.placeholder.com/300x150" },
      { name: "Minecraft", price: 129.9, promo: false, platform: "PC/Console", image: "https://via.placeholder.com/300x150" }
    ];

    setGames(fakeAPI);
  }, []);

  const toggleFavorite = (name) => {
    setFavorites((prev) =>
      prev.includes(name)
        ? prev.filter((f) => f !== name)
        : [...prev, name]
    );
  };

  const filteredGames = games
    .filter((game) =>
      game.name.toLowerCase().includes(search.toLowerCase())
    )
    .filter((game) =>
      filter === "Todos" ? true : game.platform.includes(filter)
    );

  return (
    <div className="p-6 bg-gray-900 min-h-screen text-white">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-4xl font-bold">NuPromo%</h1>
          <p className="text-gray-300">Promoções reais de jogos (R$)</p>
        </div>
      </div>

      <div className="flex gap-4 mb-6">
        <Input
          placeholder="Buscar jogos..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="text-black"
        />
        <select
          className="text-black px-2 rounded"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option>Todos</option>
          <option>PC</option>
          <option>Console</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {filteredGames.map((game, index) => (
          <motion.div key={index} whileHover={{ scale: 1.05 }}>
            <Card className="rounded-2xl shadow-lg bg-gray-800">
              <img src={game.image} alt={game.name} className="rounded-t-2xl" />
              <CardContent className="p-4">
                <h2 className="text-xl font-semibold">{game.name}</h2>
                <p className="text-gray-400">{game.platform}</p>
                <p className="text-lg mt-2">R$ {game.price.toFixed(2)}</p>

                {game.promo && (
                  <span className="text-green-400 font-bold">Promoção</span>
                )}

                <div className="flex gap-2 mt-3">
                  <Button className="w-full">Ver oferta</Button>
                  <Button
                    variant="outline"
                    onClick={() => toggleFavorite(game.name)}
                  >
                    {favorites.includes(game.name) ? "❤️" : "🤍"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {favorites.length > 0 && (
        <div className="mt-10">
          <h2 className="text-2xl mb-4">❤️ Favoritos</h2>
          <ul className="list-disc ml-6">
            {favorites.map((fav, i) => (
              <li key={i}>{fav}</li>
            ))}
          </ul>
        </div>
      )}

      <footer className="mt-10 text-center text-gray-500">
        <p>NuPromo% © 2026 - Comparador de preços</p>
      </footer>
    </div>
  );
}
