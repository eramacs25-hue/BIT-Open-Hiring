const temperature = document.querySelector("#temperature");
const humidity = document.querySelector("#humidity");
const air = document.querySelector("#air");
const historyList = document.querySelector("#history");
const updated = document.querySelector("#updated");

function generateReading() {
  const reading = {
    temperature: (22 + Math.random() * 10).toFixed(1),
    humidity: Math.round(40 + Math.random() * 35),
    air: Math.round(25 + Math.random() * 100)
  };

  temperature.textContent = reading.temperature;
  humidity.textContent = reading.humidity;
  air.textContent = reading.air;

  const time = new Date().toLocaleTimeString();
  const item = document.createElement("li");
  item.textContent = `${time} — ${reading.temperature} °C, ${reading.humidity}% humidity, AQI ${reading.air}`;
  historyList.prepend(item);

  while (historyList.children.length > 5) {
    historyList.removeChild(historyList.lastChild);
  }
  updated.textContent = `Last sample generated at ${time}.`;
}

document.querySelector("#refresh").addEventListener("click", generateReading);
generateReading();
