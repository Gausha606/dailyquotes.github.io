const quoteOutput = document.querySelector(".quoteOutput");
const quoteAuthorOutput = document.querySelector(".quoteAuthorOutput");
const newQuoteBtn = document.querySelector(".newQuoteBtn");
const copyQuoteBtn = document.querySelector(".copyQuoteBtn");

async function getQuote() {
  try {
    let respone = await fetch(
      "https://motivational-spark-api.vercel.app/api/quotes/random/1",
    );
    if (!respone.ok) throw new Error("something went wrong");
    let data = await respone.json();
    return data;
  } catch (err) {
    console.error(err);
  }
}

async function getData() {
  let quoteObject = await getQuote();
  if (quoteObject) UpdateUI(quoteObject);
}

function UpdateUI(quoteObject) {
  quoteOutput.innerText = `"${quoteObject[0].quote}"`;
  quoteAuthorOutput.innerText = `~ ${quoteObject[0].author}`;
}

getData();

newQuoteBtn.addEventListener("click", async () => {
  quoteOutput.innerText = '"Fetching Quote"';
  quoteAuthorOutput.innerText = '"Fetching Author"';
  newQuoteBtn.disabled = true;
  let quoteObject = await getQuote();
  if (quoteObject) UpdateUI(quoteObject);
  newQuoteBtn.disabled = false;
});

copyQuoteBtn.addEventListener("click", () => {
  navigator.clipboard.writeText(quoteOutput.innerText);
});

