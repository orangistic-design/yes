const params = new URLSearchParams(window.location.search);
const id = params.get("id");

fetch("data/news.json")
  .then(response => response.json())
  .then(newsList => {
    const article = newsList.find(n => n.id == id);

    if (!article) return;

    document.getElementById("title").innerText = article.title;
    document.getElementById("content").innerText = article.content;

    if (article.image) {
      const img = document.createElement("img");
      img.src = article.image;
      img.style.width = "100%";
      img.style.margin = "20px 0";

      document.getElementById("title").after(img);
    }
  });
