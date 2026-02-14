const recipes = [
    {
        name: "Pasta",
        ingredients: ["Noodles", "Tomato Sauce", "Cheese"]
    },
    {
        name: "Sandwich",
        ingredients: ["Bread", "Butter", "Vegetables"]
    }
];

const container = document.getElementById("recipe-container");

recipes.forEach(recipe => {
    const div = document.createElement("div");
    div.classList.add("recipe");

    div.innerHTML = `
        <h3>${recipe.name}</h3>
        <p>${recipe.ingredients.join(", ")}</p>
    `;

    container.appendChild(div);
});
