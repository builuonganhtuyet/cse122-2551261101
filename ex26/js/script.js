const form = document.getElementById("frmClb");
const ketQua = document.getElementById("ketQua");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const hoTen = document.getElementById("hoTen").value.trim();
  const maSv = document.getElementById("maSv").value.trim();
  const lop = document.getElementById("lop").value;
  const kyNangChon = document.querySelector('input[name="kn"]:checked');
  const kyNang = kyNangChon ? kyNangChon.value : "";

  ketQua.textContent = `Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${kyNang}`;
  ketQua.classList.remove("d-none");
});

form.addEventListener("reset", () => {
  ketQua.textContent = "";
  ketQua.classList.add("d-none");
});