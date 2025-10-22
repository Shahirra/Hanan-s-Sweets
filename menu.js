fetch("menu.json")
  .then(res => res.json())
  .then(data => {
    const container = document.getElementById("menuContainer");
    let allItems = [];
    data.menu.forEach(cat => cat.items.forEach(item => allItems.push(item)));

    let visibleCount = 10;

    function renderItems(count) {
      container.innerHTML = "";
      allItems.slice(0, count).forEach(item => {
        const card = document.createElement("div");
        card.className = "bg-amber-50 shadow rounded-xl p-4 text-center hover:shadow-lg transition";
        card.innerHTML = `
          <img src="${item.image}" alt="${item.name}" class="w-full h-40 object-cover rounded-lg mb-3">
          <h3 class="text-lg font-semibold text-rose-700">${item.name}</h3>
          <p class="text-sm text-stone-600 mb-2">${item.description}</p>
          <p class="font-bold text-stone-800">${item.price}</p>
        `;
        container.appendChild(card);
      });
    }

    renderItems(visibleCount);

    const btn = document.getElementById("showMoreBtn");
    btn.addEventListener("click", () => {
      visibleCount += 10;
      if (visibleCount >= allItems.length) {
        visibleCount = allItems.length;
        btn.style.display = "none";
      }
      renderItems(visibleCount);
    });
  })
  .catch(err => console.error("Error loading menu:", err));
