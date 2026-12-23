// Hiện năm hiện tại ở chân trang
 document.getElementById("nam").textContent = new Date().getFullYear();

// Bật / tắt menu trên điện thoại
const nutMenu = document.getElementById("nut-menu");
const menu = document.getElementById("menu");
nutMenu.addEventListener("click", function () {
  menu.classList.toggle("hien");
  nutMenu.setAttribute("aria-expanded", menu.classList.contains("hien"));
});
// Đóng menu sau khi chọn một mục
menu.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    menu.classList.remove("hien");
    nutMenu.setAttribute("aria-expanded", "false");
  });
});
