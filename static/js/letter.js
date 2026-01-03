document.addEventListener("DOMContentLoaded", () => {

  const textElement = document.getElementById("typedText");

  const letterText = `
Joshna,

Ee letter nenu rayadam chaala kashtam anipinchindi.
Endukante nenu maatalo ekkuva chepalenu.
Kaani ee okka sari naa gundelo unna maatalanni
nenu nitho share cheskovali anipinchindi.

Mana first meet gurinchi ippatiki alochisthe
naa face meeda oka slow smile vastundi.
Appudu nenu ardham chesukoledu,
kaani appude naa life lo nuvvu oka part aipoyav.

Mana madhya distance unna kooda,
naa day start ayedi nee thought tho,
naa day end ayendi koda nee thought thone.
Nuvvu matladakakapoyina rojulu kooda,
naa gundelo nee voice play avuthunie untundi.

Joshna,
nuvvu naa weakness kadu,
naa strength.
Naa silence lo kooda
nee presence undi.

Future gurinchi alochinchi netho life long,
undadam kosam thakuva matladuthunna.
Kaani okkate cheppagalanu —
nee side lo nadavadam matram
nenu epudu vadulukonu.

Idi perfect letter kaakapovachu,
kaani idi naa heart nundi vachina nijam.

Always yours,
— Josh ❤️
  `.trim();

  let index = 0;
  const speed = 50; // typing speed

  function typeLetter() {
    if (index < letterText.length) {
      textElement.textContent += letterText.charAt(index);
      index++;
      setTimeout(typeLetter, speed);
    }
  }

  typeLetter();

});
