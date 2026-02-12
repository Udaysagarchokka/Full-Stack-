const user = {
    name: "Lucky",
    city: "Chennai",
    skill: "JavaScript"
};

const { name, city, skill } = user;

const colors = ["Red", "Green", "Blue"];

const [firstColor, secondColor] = colors;

document.getElementById("user-display").textContent =
    "Name: " + name + ", City: " + city + ", Skill: " + skill;

document.getElementById("color-display").textContent =
    "First Color: " + firstColor + ", Second Color: " + secondColor;
