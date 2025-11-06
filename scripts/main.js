// Row texts
for (let i = 0; i < 5; i++) {
  const row = document.createElement("h3");
  row.style.backgroundColor = `hsl(${150 + i * 10} 100% 50%)`;
  row.style.fontSize = `${(i + 1) * 8}px`;
  row.innerText = `Rad ${i + 1}`;
  row.classList.add("row");
  document.body.appendChild(row);
}

// Create main container
const mainContainer = document.createElement("div");
mainContainer.classList.add("container");
document.body.appendChild(mainContainer);

// Create inner containers
const contentContainers = [];

for (let i = 0; i < 3; i++) {
  const contentContainer = document.createElement("ul");
  contentContainers.push(contentContainer);

  mainContainer.appendChild(contentContainers[i]);
}

//create first list
for (let i = 0; i < 10; i++) {
  const listItem = document.createElement("li");
  listItem.innerText = i;
  contentContainers[0].appendChild(listItem);
  i % 2 === 0
    ? listItem.classList.add("blackBackground")
    : listItem.classList.add("whiteBackground");

  if (i === 4) {
    listItem.style.backgroundColor = "rgba(0,0,0,0)";
  }
}

//create second list
for (let i = 9; i >= 0; i--) {
  const listItem = document.createElement("li");
  listItem.innerText = i;
  contentContainers[1].appendChild(listItem);
  i % 2 === 0
    ? listItem.classList.add("blackBackground")
    : listItem.classList.add("whiteBackground");

  if (i === 8) {
    listItem.style.backgroundColor = "rgba(0,0,0,0)";
  }
}

//create third list
for (let i = 0; i < 10; i++) {
  const texts = [
    "ett",
    "två",
    "tre",
    "fyra",
    "fem",
    "sex",
    "sju",
    "åtta",
    "nio",
    "tio",
  ];
  const listItem = document.createElement("li");
  listItem.innerText = texts[i];
  contentContainers[2].appendChild(listItem);
  i % 2 === 0
    ? listItem.classList.add("blackBackground")
    : listItem.classList.add("whiteBackground");

  if (i === 5) {
    listItem.style.backgroundColor = "rgba(0,0,0,0)";
  }
}
