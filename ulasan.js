const scriptURL = "https://script.google.com/macros/s/AKfycbygaySfqBIBjSSCBXhtZ8vIjjvhopIYnEkoRdOhzDS8gkA7sKOquud9E3Q1D3N0yTNT/exec";

    document.getElementById("formUlasan").addEventListener("submit", e => {
    e.preventDefault();

    const formData = new FormData(e.target);

    fetch(scriptURL, {
    method: "POST",
    body: JSON.stringify(Object.fromEntries(formData))
    })
    .then(res => alert("Ulasan berhasil dikirim!"))
    .catch(err => alert("Error"));
    });