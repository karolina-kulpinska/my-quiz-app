export const categoriesData = [
    { 
      id: "all", 
      name: "Wszystkie kategorie", 
      icon: "🔥", 
      count: "500+", 
      description: "Losowe pytania ze wszystkich dziedzin" 
    },
    { 
      id: 1, 
      name: "Matematyka", 
      icon: "🔢", 
      count: 120,
      subcategories: [
        { id: 101, name: "Geometria" },
        { id: 102, name: "Algebra" },
        { id: 103, name: "Logika" }
      ]
    },
    { 
      id: 2, 
      name: "Języki Obce", 
      icon: "🌍", 
      count: 80,
      subcategories: [
        { id: 201, name: "Angielski" },
        { id: 202, name: "Niemiecki" }
      ]
    },
  ];