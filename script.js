const quotes = [
  "Wszystko mogę w Tym, który mnie umacnia.",
  "U Boga bowiem żadna rzecz nie będzie niemożliwa.",
  "Jeżeli Bóg z nami, któż przeciwko nam?",
  "Pan jest moim pasterzem, nie brak mi niczego.",
  "Miłość nigdy nie ustaje.",
  "Wszystko, co czynicie, niech się dokonuje w miłości!"
  
];

const button = document.getElementById("button");
const quoteText = document.getElementById("quote");

button.addEventListener("click", function () {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  quoteText.innerText = quotes[randomIndex];
});