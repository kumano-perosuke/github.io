const apiKey = 'e43d552d724c4e4e96592710c674aa15';
//const url = `https://newsapi.org{apiKey}`;
//const url = `https://newsapi.org{${apiKey}}`;
const url = `https://newsapi.org/v2/top-headlines?country=jp&apiKey=${apiKey}`;

console.log(url);
fetch(url)
  .then(response => response.json())
  .then(data => {
    //console.log(data.articles); // 記事の配列
    data.articles.forEach(article => {
      console.log(article.title); // 記事のタイトル
    });
  })
  .catch(error => console.error('エラー:', error));