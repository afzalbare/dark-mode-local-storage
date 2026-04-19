const btn = document.getElementById("toggle");

// console.log(btn);


if (localStorage.getItem("theme") ==="dark") {
  document.body.classList.add("dark");
}

// console.log(localStorage.getItem("theme"));

btn.onclick = () => {
  document.body.classList.toggle("dark");
  
  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
    // console.log("dark mode enabled");
  } else {
    localStorage.setItem("theme", "light");
    // console.log("light mode enabled");
  }
};

