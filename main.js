
window.addEventListener("load", function () {

  
  if (!localStorage.getItem("welcome")) {
  
      alert("🎮 Chào mừng bạn đến với GameZone!");
  
      localStorage.setItem("welcome", "true");
  }
  
  
  });
  
  
  
  let views =
  Number(localStorage.getItem("views")) || 0;
  
  views++;
  
  localStorage.setItem("views", views);
  
  const viewsElement =
  document.getElementById("views");
  
  if (viewsElement) {
  
  
  viewsElement.innerText = views;
  
  
  }
  
  
  function updateClock() {
  
  
  const now = new Date();
  
  const clock =
      document.getElementById("clock");
  
  if (clock) {
  
      clock.innerText =
          now.toLocaleString("vi-VN");
  }
  
  
  }
  
  setInterval(updateClock, 1000);
  
  updateClock();
  
  
  
  const totalGameElement =
  document.getElementById("tongGame");
  
  if (totalGameElement) {
  
  
  const total =
      document.querySelectorAll(".game-card")
          .length;
  
  totalGameElement.innerText = total;
  
  
  }
  
  
  
  const randomGameElement =
  document.getElementById("randomGame");
  
  if (randomGameElement) {
  
  
  const games = [
  
      "ELDEN RING",
  
      "Sekiro: Shadows Die Twice",
  
      "Forza Horizon 6",
  
      "Resident Evil Requiem",
  
      "Assassin's Creed Syndicate",
  
      "Devil May Cry 5"
  ];
  
  const random =
      games[
          Math.floor(
              Math.random() * games.length
          )
      ];
  
  randomGameElement.innerText =
      "🔥 Game đề xuất: " + random;
  
  
  }
  
 
  
  const searchInput =
  document.getElementById("searchInput");
  
  if (searchInput) {
  
  
  searchInput.addEventListener(
      "keyup",
      function () {
  
          const keyword =
              this.value.toLowerCase();
  
          const cards =
              document.querySelectorAll(
                  ".game-card"
              );
  
          cards.forEach(card => {
  
              const title =
                  card.querySelector("h3")
                      .innerText
                      .toLowerCase();
  
              if (
                  title.includes(keyword)
              ) {
  
                  card.style.display =
                      "block";
  
              } else {
  
                  card.style.display =
                      "none";
              }
  
          });
  
      }
  );
  
  
  }
  
  
  
  const topBtn =
  document.getElementById("topBtn");
  
  if (topBtn) {
  
  
  window.addEventListener(
      "scroll",
      function () {
  
          if (
              window.scrollY > 300
          ) {
  
              topBtn.style.display =
                  "block";
  
          } else {
  
              topBtn.style.display =
                  "none";
          }
  
      }
  );
  
  topBtn.addEventListener(
      "click",
      function () {
  
          window.scrollTo({
  
              top: 0,
  
              behavior: "smooth"
          });
  
      }
  );
  
  
  }
  