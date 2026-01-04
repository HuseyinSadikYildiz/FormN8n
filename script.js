const form = document.querySelector(".form");

/* =========================
   FAKE PLACEHOLDER + LIVE ERROR CLEAN
========================= */
document.querySelectorAll(".input-wrap").forEach(wrap => {
  const input = wrap.querySelector("input");
  const text = input.dataset.placeholder;
  const fake = wrap.querySelector(".fake-placeholder");
  const error = wrap.querySelector(".error");

  // Fake placeholder oluştur
  if (text && fake) {
    fake.innerHTML = "";
    text.split("").forEach((char, i) => {
      const span = document.createElement("span");
      span.textContent = char;
      span.style.transitionDelay = `${i * 30}ms`;
      fake.appendChild(span);
    });
  }

  // Focus / Blur animasyon
  input.addEventListener("focus", () => {
    wrap.classList.add("active");
  });

  input.addEventListener("blur", () => {
    if (!input.value) wrap.classList.remove("active");
  });

  // Yazınca hata temizle
  if (error) {
    input.addEventListener("input", () => {
      if (input.value.trim()) {
        error.textContent = "";
      }
    });
  }
});

/* =========================
   ÜRÜN INPUT MAX DEĞER KİLİDİ
========================= */
const productInputs = document.querySelectorAll(
  '.row.product input[type="number"]'
);
const productsError = document.querySelector(".products-error");

productInputs.forEach(input => {
  const match = input.dataset.placeholder?.match(/\d+/);
  const max = match ? parseInt(match[0], 10) : null;
  let lastValidValue = "";

  input.addEventListener("input", () => {
    if (input.value === "") {
      lastValidValue = "";
      return;
    }

    const val = Number(input.value);

    if (
      isNaN(val) ||
      val < 0 ||
      (max !== null && val > max)
    ) {
      input.value = lastValidValue;
    } else {
      lastValidValue = input.value;
    }

    // Ürün hatasını canlı temizle
    const oneFilled = Array.from(productInputs).some(
      i => i.value && Number(i.value) > 0
    );
    if (oneFilled) productsError.textContent = "";
  });
});

/* =========================
   FORM SUBMIT KONTROL
========================= */
form.addEventListener("submit", e => {
  e.preventDefault();
  let valid = true;

  // Text + Email kontrol
  document.querySelectorAll(
    '.input-wrap input[type="text"]:not([disabled]), .input-wrap input[type="email"]'
  ).forEach(input => {
    const error = input.parentElement.querySelector(".error");

    if (!input.value.trim()) {
      error.textContent = "Bu alan boş bırakılamaz";
      valid = false;
    } else {
      error.textContent = "";
    }
  });

  // Ürün kontrol (en az biri dolu)
  const oneFilled = Array.from(productInputs).some(
    i => i.value && Number(i.value) > 0
  );

  if (!oneFilled) {
    productsError.textContent = "En az bir ürün için değer girilmelidir";
    valid = false;
  } else {
    productsError.textContent = "";
  }

  // Her şey OK → yönlendir
  if (valid) {
    window.location.href = "https://www.youtube.com";
  }
});
