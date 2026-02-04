function calculateRate() {
  let vehicle = document.getElementById("vehicle").value;
  let rate = 0;

  if (vehicle === "sedan") rate = 3500;
  if (vehicle === "innova") rate = 5000;

  document.getElementById("result").innerHTML =
    "Estimated Rate: ₱" + rate + "<br>Driver Included";
}
