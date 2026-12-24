const gioChuc   = document.getElementById("gio-chuc");
const gioDonVi  = document.getElementById("gio-donvi");
const phutChuc  = document.getElementById("phut-chuc");
const phutDonVi = document.getElementById("phut-donvi");
const giayChuc  = document.getElementById("giay-chuc");
const giayDonVi = document.getElementById("giay-donvi");
const dsHaiCham = document.querySelectorAll(".hai-cham");
const loiChao   = document.getElementById("loi-chao");

function hienSo(the, so) {
    the.src = "images/0" + so + ".gif";
    the.alt = "Số " + so;
}

function hienCapSo(theChuc, theDonVi, n) {
    hienSo(theChuc, Math.floor(n / 10));
    hienSo(theDonVi, n % 10);
}

function layLoiChao(gio) {
    if (gio >= 5 && gio < 11)  return "Chào buổi sáng";
    if (gio >= 11 && gio < 13) return "Chào buổi trưa";
    if (gio >= 13 && gio < 18) return "Chào buổi chiều";
    return "Chào buổi tối";
}