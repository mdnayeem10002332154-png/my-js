(function () {
  // আগের UI থাকলে সরিয়ে দাও
  const old = document.getElementById("my-demo-trader");
  if (old) old.remove();

  // Main button
  const box = document.createElement("div");
  box.id = "my-demo-trader";

  Object.assign(box.style, {
    position: "fixed",
    right: "15px",
    bottom: "100px",
    zIndex: "999999",
    fontFamily: "Arial, sans-serif"
  });

  const button = document.createElement("button");

  Object.assign(button.style, {
    width: "65px",
    height: "65px",
    borderRadius: "50%",
    border: "3px solid white",
    background: "#7c3aed",
    color: "white",
    fontSize: "25px",
    fontWeight: "bold",
    cursor: "pointer",
    boxShadow: "0 4px 15px rgba(0,0,0,.4)"
  });

  button.innerHTML = "⚡";

  const panel = document.createElement("div");

  Object.assign(panel.style, {
    display: "none",
    position: "absolute",
    right: "0",
    bottom: "75px",
    width: "220px",
    padding: "15px",
    borderRadius: "12px",
    background: "#111827",
    color: "white",
    textAlign: "center",
    boxShadow: "0 5px 25px rgba(0,0,0,.5)"
  });

  panel.innerHTML = `
    <div style="font-size:18px;font-weight:bold;margin-bottom:10px">
      ⚡ DEMO SIGNAL
    </div>
    <div id="demo-status" style="font-size:15px">
      Ready
    </div>
    <div id="demo-result" style="
      font-size:28px;
      font-weight:bold;
      margin-top:12px;
    "></div>
  `;

  box.appendChild(panel);
  box.appendChild(button);
  document.body.appendChild(box);

  button.onclick = function () {
    panel.style.display = "block";

    const status = document.getElementById("demo-status");
    const result = document.getElementById("demo-result");

    result.innerHTML = "";
    button.disabled = true;
    button.style.opacity = "0.6";

    let count = 3;

    status.innerHTML = "🔍 Analyzing... " + count;

    const timer = setInterval(function () {
      count--;

      if (count > 0) {
        status.innerHTML = "🔍 Analyzing... " + count;
      } else {
        clearInterval(timer);

        // DEMO ONLY — random prediction
        const signal = Math.random() > 0.5 ? "UP ⬆" : "DOWN ⬇";

        status.innerHTML = "Analysis complete";

        result.innerHTML = signal;
        result.style.color =
          signal.startsWith("UP") ? "#22c55e" : "#ef4444";

        button.disabled = false;
        button.style.opacity = "1";
      }
    }, 1000);
  };
})();
