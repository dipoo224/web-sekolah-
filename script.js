const header = document.getElementById("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 20) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});
document.getElementById("formDaftar").addEventListener("submit", function(event) {
    event.preventDefault();

    let nama = document.getElementById("nama").value;
    let asal = document.getElementById("asal").value;
    let email = document.getElementById("email").value;
    let jurusan = document.getElementById("jurusan").value;

    let hasil = document.getElementById("hasil");

    hasil.innerHTML = "Terima kasih " + nama + 
    ", pendaftaran kamu untuk jurusan " + jurusan + 
    " berhasil dikirim.";

    hasil.style.color = "green";

    this.reset();
});


// DOKUMENTASI 4 PRESTASI UTAMA

const dataPrestasi = [
    {
        judul: "Juara 1 Lomba Robotik",
        foto: [
            "foto/prestasi/lomba robotik 1.jpg",
            "foto/prestasi/lomba robotik 2.jpg",
            "foto/prestasi/lomba robotik 3.jpg",
            "foto/prestasi/lomba robotik 4.jpg",
            "foto/prestasi/lomba robotik 5.jpg"
        ]
    },
    {
        judul: "Juara 2 Lomba Desain Web",
        foto: [
            "foto/prestasi/lomba desain 1.jpg",
            "foto/prestasi/lomba desain 2.jpg",
            "foto/prestasi/lomba desain 3.jpg",
            "foto/prestasi/lomba desain 4.jpg",
            "foto/prestasi/lomba desain 5.jpg"
        ]
    },
    {
        judul: "Juara 1 Lomba Short Movie",
        foto: [
            "foto/prestasi/lomba movie 1.jpg",
            "foto/prestasi/lomba movie 2.jpg",
            "foto/prestasi/lomba movie 3.jpg",
            "foto/prestasi/lomba movie 4.jpg",
            "foto/prestasi/lomba movie 5.jpg"
        ]
    },
    {
        judul: "Juara 3 Lomba Coding",
        foto: [
            "foto/prestasi/lomba coding 1.jpg",
            "foto/prestasi/lomba coding 2.jpg",
            "foto/prestasi/lomba coding 3.jpg",
            "foto/prestasi/lomba coding 4.jpg",
            "foto/prestasi/lomba coding 5.jpg"
        ]
    }
];

// Membuka dokumentasi ketika kartu diklik
document.querySelectorAll("#prestasi .pres").forEach((kartu, index) => {
    kartu.style.cursor = "pointer";

    kartu.addEventListener("click", function() {
        const modal = document.getElementById("modalPrestasi");
        const judul = document.getElementById("judulPrestasi");
        const galeri = document.getElementById("galeriPrestasi");

        judul.textContent = dataPrestasi[index].judul;
        galeri.innerHTML = "";

        dataPrestasi[index].foto.forEach((src) => {
            const gambar = document.createElement("img");
            gambar.src = src;
            gambar.alt = dataPrestasi[index].judul;
            galeri.appendChild(gambar);
        });

        modal.style.display = "flex";
    });
});

// Menutup dokumentasi
function tutupPrestasi() {
    document.getElementById("modalPrestasi").style.display = "none";
}

