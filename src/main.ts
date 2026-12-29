const container = document.querySelector("#root");

if (!container) {
    throw new Error("Missing #root element in index.html");
}

const p = document.createElement("p");
p.textContent = "Four Invent";
p.className = "message";

container.append(p);
