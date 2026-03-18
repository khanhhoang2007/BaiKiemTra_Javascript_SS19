// Hàm khi click
let registerElement = () => {
  // Lấy giá trị của name
  let inputName = document.getElementById("contact-name");
  let valueName = inputName.value;
  // Lấy giá trị của username
  let inputUsername = document.getElementById("contact-username");
  let valueUsername = inputUsername.value;
  // Lấy giá trị của password
  let inputPassword = document.getElementById("contact-password");
  let valuePassword = inputPassword.value;
  // Lấy giá trị của repeatPassword
  let inputRepeatPassword = document.getElementById("contact-repeatPassword");
  let valueRepeatPassword = inputRepeatPassword.value;

  localStorage.setItem("name", valueName);
  localStorage.setItem("username", valueUsername);
  localStorage.setItem("password", valuePassword);
  localStorage.setItem("repeatPassword", valueRepeatPassword);

  let displayName = localStorage.getItem("name");
  let displayUsername = localStorage.getItem("username");
  let displayPassword = localStorage.getItem("password");
  let displayRepeatPassword = localStorage.getItem("repeatPassword");

  //  Kiểm tra
  if (
    valueName === "" ||
    valueUsername === "" ||
    valuePassword === "" ||
    valueRepeatPassword === ""
  ) {
    alert("Không được để trống");
  } else if (valueUsername.length < 4) {
    alert("Tên đăng nhập phải có tối đa 4 kí tự");
  } else if (valuePassword.length <= 6) {
    alert("Mật khẩu phải có ít nhất 6 ký tự");
  } else if (valueRepeatPassword != valuePassword) {
    alert("Xác nhận mật phải giống mật khẩu");
  } else {
    alert("Đăng ký thành công");
  }
};
