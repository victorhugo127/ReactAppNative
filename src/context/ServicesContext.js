import React, { createContext, useState, useEffect } from "react";
import { saveFavorites, getFavorites } from "../services/dataService";

export const ServicesContext = createContext();

export function ServicesProvider({ children }) {

const [services, setServices] = useState([
  {
    id: "1",
    title: "Website Development",
    category: "Web",
    price: 1500,
    rating: 5,
    description: "Professional and responsive websites.",
    favorite: false,
  },
  {
    id: "2",
    title: "Mobile App Development",
    category: "Mobile",
    price: 3000,
    rating: 4,
    description: "Android and iOS mobile applications.",
    favorite: false,
  },

  {
    id: "3",
    title: "E-commerce Platform",
    category: "Web",
    price: 2800,
    rating: 5,
    description: "Online stores with payment integration.",
    favorite: false,
  },
  {
    id: "4",
    title: "UI/UX Design",
    category: "Design",
    price: 1200,
    rating: 4,
    description: "Modern and user-friendly interfaces.",
    favorite: false,
  },
  {
    id: "5",
    title: "API Development",
    category: "Backend",
    price: 2000,
    rating: 5,
    description: "Secure and scalable REST APIs.",
    favorite: false,
  },
  {
    id: "6",
    title: "System Maintenance",
    category: "Support",
    price: 800,
    rating: 4,
    description: "Bug fixes and system updates.",
    favorite: false,
  },
  {
    id: "7",
    title: "Cloud Deployment",
    category: "DevOps",
    price: 1800,
    rating: 5,
    description: "Deploy applications to cloud servers.",
    favorite: false,
  },
]);

  useEffect(() => {
    loadFavorites();
  }, []);

  async function loadFavorites() {
    const favorites = await getFavorites();

    setServices((prev) =>
      prev.map((service) => ({
        ...service,
        favorite: favorites.includes(service.id),
      }))
    );
  }

  async function toggleFavorite(service) {
    const updated = services.map((item) =>
      item.id === service.id
        ? { ...item, favorite: !item.favorite }
        : item
    );

    setServices(updated);

    const favoritesIds = updated
      .filter((s) => s.favorite)
      .map((s) => s.id);

    await saveFavorites(favoritesIds);
  }

  async function clearAllFavorites() {

  const updated = services.map(service => ({
    ...service,
    favorite: false
  }));

  setServices(updated);

  await saveFavorites([]);
}


  return (
    <ServicesContext.Provider
      value={{ services, toggleFavorite, clearAllFavorites }}
    >
      {children}
    </ServicesContext.Provider>
  );
}
