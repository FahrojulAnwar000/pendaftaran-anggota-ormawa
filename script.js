document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registrationForm");
  const message = document.getElementById("formMessage");
  const submitBtn = document.getElementById("submitBtn");
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  // Navigasi mobile: tombol membuka dan menutup menu.
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "×" : "☰";
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    });
  });

  // Memeriksa email dan seluruh kolom wajib sebelum data diproses.
  function showMessage(type, text) {
    message.className = "form-message " + type;
    message.textContent = text;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    message.className = "form-message";
    message.textContent = "";

    if (!form.checkValidity()) {
      form.reportValidity();
      showMessage(
        "error",
        "Periksa kembali formulir. Semua kolom wajib diisi dengan format yang benar.",
      );
      return;
    }

    const data = {
      nama: document.getElementById("fullName").value.trim(),
      nim: document.getElementById("nim").value.trim(),
      email: document.getElementById("email").value.trim(),
      programStudi: document.getElementById("studyProgram").value,
      alasan: document.getElementById("reason").value.trim(),
      tanggalDaftar: new Date().toLocaleString("id-ID"),
    };

    // Demo penyimpanan lokal. Untuk penggunaan nyata, hubungkan ke backend/database.
    try {
      const registrations = JSON.parse(
        localStorage.getItem("ormawaRegistrations") || "[]",
      );
      registrations.push(data);
      localStorage.setItem(
        "ormawaRegistrations",
        JSON.stringify(registrations),
      );
      showMessage(
        "success",
        `Pendaftaran berhasil, ${data.nama}! Data tersimpan pada browser ini. Panitia dapat menghubungi kamu melalui ${data.email}.`,
      );
      form.reset();
      submitBtn.innerHTML = "Pendaftaran Terkirim <span>✓</span>";
      window.setTimeout(() => {
        submitBtn.innerHTML = "Kirim Pendaftaran <span>↗</span>";
      }, 2500);
    } catch (error) {
      showMessage(
        "error",
        "Penyimpanan browser tidak tersedia. Coba gunakan browser lain atau aktifkan penyimpanan lokal.",
      );
    }
  });
});
