function showGreeting() {
  const hour = new Date().getHours();
  let message = "";

  if (hour >= 5 && hour < 8) {
    message = "🌄 Good Morning!";
  } else if (hour >= 8 && hour < 12) {
    message = "🌅 Good Morning!";
  } else if (hour === 12) {
    message = "🌞 Good Noon!";
  } else if (hour > 12 && hour < 17) {
    message = "☀️ Good Afternoon!";
  } else if (hour >= 17 && hour < 19) {
    message = "🌇 Good Evening!";
  } else if (hour >= 19 && hour < 21) {
    message = "🌆 Good Evening!";
  } else {
    message = "🌃 Good Night!";
  }

  document.getElementById("greeting").textContent = message;
}

window.onload = showGreeting;
