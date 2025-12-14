fetch("data/news.json")
  .then(response => response.json())
  .then(newsList => {
    const container = document.getElementById("news-container");
    container.innerHTML = "";

    newsList.forEach(news => {
      const card = document.createElement("div");
      card.className = "news-card";

      // 썸네일
      if (news.image) {
        const img = document.createElement("img");
        img.src = news.image;
        img.className = "thumbnail";
        card.appendChild(img);
      }

      // 제목
      const title = document.createElement("h2");
      title.innerText = news.title;

      // 요약
      const summary = document.createElement("p");
      summary.innerText = news.summary;

      card.onclick = function () {
        window.location.href = "article.html?id=" + news.id;
      };

      card.appendChild(title);
      card.appendChild(summary);
      container.appendChild(card);
    });
  });
