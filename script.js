document.getElementById('simpanBtn').addEventListener('click', function () {

    const nama = document.getElementById('nama').value;
    const kursus = document.getElementById('kursus').value;
    const email = document.getElementById('email').value;

    document.getElementById('result').innerHTML = `
        <h3>Profil Pelajar</h3>
        <p><b>Nama:</b> ${nama}</p>
        <p><b>Kursus:</b> ${kursus}</p>
        <p><b>Email:</b> ${email}</p>
    `;
});
