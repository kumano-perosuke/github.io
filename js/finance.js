import * as cheerio from 'cheerio';

async function scrapeStaticPage() {
  const url = 'https://www.google.com/finance/quote/NI225:INDEXNIKKEI'; // スクレイピングしたいURL

  try {
    // 1. Fetch APIでHTMLを取得
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTPエラー: ${response.status}`);
    const html = await response.text();

    // 2. cheerioにHTMLを読み込ませる
    const $ = cheerio.load(html);

    // 3. 欲しい要素を抽出（例: 全てのh2タグのテキスト）
    //$('h2').each((index, element) => {
    //  console.log(`H2見出し: ${$(element).text().trim()}`);
    //});

    // （例: 全てのリンクのURL）
    //$('a').each((index, element) => {
    //  const link = $(element).attr('href');
    //  if (link) console.log(`リンク: ${link}`);
    //});

    html = '';

    $('LhDNu').each((index, element) => {
        html = html + $(element).text().trim();
      //console.log(`LhDNu: ${$(element).text().trim()}`);
    });

    document.getElementById('news').innerHTML = html;

  } catch (error) {
    console.error('スクレイピング中にエラーが発生しました:', error);
  }
}
//document.getElementById('news').textContent = 'test';
scrapeStaticPage();
