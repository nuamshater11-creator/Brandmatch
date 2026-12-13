// Influencers page: sample data and filter
const influencers = [
    { name: "Sara", category: "Fashion", followers: "120K", price: 300, trust: 92 },
    { name: "Omar", category: "Food", followers: "85K", price: 220, trust: 88 },
    { name: "Lina", category: "Tech", followers: "60K", price: 180, trust: 90 },
    { name: "Ahmed", category: "Tech", followers: "150K", price: 400, trust: 84 },
    { name: "Mona", category: "Food", followers: "45K", price: 120, trust: 95 }
];

const list = document.getElementById("list");
const category = document.getElementById("category");

function showInfluencers() {
    list.innerHTML = influencers
        .filter(i => category.value === "All" || i.category === category.value)
        .map(i => `<article>
            <h2>${i.name}</h2>
            <p>${i.category} - ${i.followers} followers</p>
            <p>Price: $${i.price} | Trust Score: ${i.trust}%</p>
        </article>`)
        .join("");
}

if (list) {
    category.addEventListener("change", showInfluencers);
    showInfluencers();
}

// Contact page: form message (demo only, nothing is sent)
const form = document.getElementById("signup");

if (form) {
    form.addEventListener("submit", event => {
        event.preventDefault();
        document.getElementById("done").textContent = "Thank you! Your request was received (demo).";
        form.reset();
    });
}
