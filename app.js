const formularz = document.querySelector('#formularz');
const wynik = document.querySelector('#wynik');

function formatujZl(liczba) {
  return liczba.toLocaleString('pl-PL', { style: 'currency', currency: 'PLN' });
}

formularz.addEventListener('submit', (zdarzenie) => {
  zdarzenie.preventDefault(); // nie przeładowuj strony po kliknięciu „Policz”

  const godziny = Number(document.querySelector('#godziny').value);
  const stawkaStandardowa = Number(document.querySelector('#stawka-standardowa').value);
  const stawkaEkspresowa = Number(document.querySelector('#stawka-ekspresowa').value);
  wynik.textContent = '';
  wynik.classList.remove('blad');

  try {
    const ceny = obliczKoszty(godziny, stawkaStandardowa, stawkaEkspresowa);
    wynik.textContent =
      'Cena standardowa brutto +23% VAT (TAX): ' + formatujZl(ceny.cenaStandardowaBrutto) +
      '.\nCena ekspresowa brutto +23% VAT (TAX): ' + formatujZl(ceny.cenaEkspresowaBrutto) + '.';
  } catch (blad) {
    wynik.textContent = blad.message;
    wynik.classList.add('blad');
  }
});
