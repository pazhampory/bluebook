const SHEET_URL =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vRsQSYkSv8_cZzXn9PORru_NcoXC0vhnEBmqB4RxWaUe-B0YQeyZb3u23naDE1GJPYY9XrEkuYaESBz/pub?gid=0&single=true&output=csv";

fetch(SHEET_URL)
  .then(res => res.text())
  .then(csv => {
    const rows = csv.trim().split("\n");
    const values = rows.find((r, i) => i > 0 && r.trim()).split(",");

    const target = values[0];
    const businessDone = values[1];

    const percentText = values[2];     // e.g. "75%"
    const percentNumber = parseFloat(percentText);

    const aqi = values[3];
    const aqiRank = values[4];

    document.getElementById("target").innerText = target;
    document.getElementById("done").innerText = businessDone;
    document.getElementById("percent").innerText = percentText;

    document.getElementById("progressBar").style.width =
      percentNumber + "%";

    document.getElementById("aqi").innerText = aqi;
    document.getElementById("aqiRank").innerText = aqiRank;

    const aqiEl = document.getElementById("aqi");
    if (aqi <= 50) aqiEl.style.color = "green";
    else if (aqi <= 100) aqiEl.style.color = "orange";
    else aqiEl.style.color = "red";
  })
  .catch(err => console.error("CSV fetch failed:", err));
