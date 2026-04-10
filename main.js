let input = "";

// SECRET TRIGGER: TYPE 001
document.addEventListener("keydown", (e) => {
  input += e.key;

  if (input.includes("001")) {
    activateTrapdoor();
    input = "";
  }
});

function activateTrapdoor() {
  const clinical = document.getElementById("clinicalUI");
  const vip = document.getElementById("vipUI");

  // Phase 2 → Phase 3 transition
  clinical.classList.add("burn");

  setTimeout(() => {
    clinical.style.display = "none";
    vip.classList.add("showVIP");
  }, 2000);
}