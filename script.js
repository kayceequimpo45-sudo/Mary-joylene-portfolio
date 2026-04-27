function showTip() {
  const tips = [
    "🔒 Use strong, unique passwords for each account.",
    "📱 Enable two-factor authentication whenever possible.",
    "🛡️ Keep your software and operating system updated.",
    "🚫 Avoid clicking suspicious links in emails.",
    "💾 Back up important files regularly to secure storage.",
    "🌐 Use a VPN when connecting to public Wi-Fi."
  ];

  const randomTip = tips[Math.floor(Math.random() * tips.length)];
  document.getElementById("security-tip").textContent = randomTip;
}
