const form = document.getElementById("bilgiformu"); //form değişkenine htmlde id bilgiformu olan formu atadık

form.addEventListener("mousemove", (event) => {
    const alan = form.getBoundingClientRect();
    const x = event.clientX - alan.left - alan.width / 2;
    const y = event.clientY - alan.top - alan.height / 2;

    form.style.transform = `translate(${x / 15}px, ${y / 15}px)`;
});

form.addEventListener("mouseleave", () => {
    form.style.transform = "translate(0, 0)";
});


form.addEventListener("submit", (event) => { //buton gönderdiğinde şu event çalışsın
   event.preventDefault();  //butona tıklanınca sayfanın yenilenmesini engelledik
   const ad = document.getElementById("ad").value;  // value ile htmlde id ad olan değeri ad değişkenine atadık
   const eposta = document.getElementById("eposta").value;
   const sifre = document.getElementById("sifre").value;

   if(sifre.length < 8){ //şifrenin doğruluğunu kontrol edebiliriz
    alert("şifre en az 8 karakter olmalı")
    return;
   }


   const sonuc = document.getElementById("sonuc");
   sonuc.textContent = "Ad: " + ad + "\n E-posta: " + eposta + "\nŞifre: " + sifre;
   sonuc.style.display = "block"; //css de none olan değeri butona tıklanınca görünür yaptık
   console.log("ad : " + ad + " email : " + eposta)
})