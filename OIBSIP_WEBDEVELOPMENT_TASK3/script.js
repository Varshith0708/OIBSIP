function convert() {
  let value = document.getElementById("temp").value;
  let unit = document.getElementById("unit").value;
  let result;

  if (value === "") {
    document.getElementById("result").innerText = "Enter a value!";
    return;
  }

  value = parseFloat(value);

  if (unit === "C") {
    result = (value * 9/5) + 32 + " °F";
  } else if (unit === "F") {
    result = (value - 32) * 5/9 + " °C";
  } else {
    result = value + 273.15 + " K";
  }

  document.getElementById("result").innerText = result;
}