let accounts = [];

let inputMiddlename = document.getElementById("input-middlename");
let inputName = document.getElementById("input-name");
let inputEmail = document.getElementById("input-email");
let inputPassword = document.getElementById("input-password");
let inputRePassword = document.getElementById("input-repassword")
let checkboxPolice = document.getElementById("agree-to-the-police");
const btnSubmitRegister = document.getElementById("btn-submit");

const saveData = () => {
    return localStorage.setItem("listAccounts", JSON.stringify(accounts));
};

const getData = () => {
    return JSON.parse(localStorage.getItem("listAccounts")) || [];
};


let errorMiddlename = document.getElementById("error-middlename");
let errorName = document.getElementById("error-name");
let errorEmail = document.getElementById("error-email");
let errorPassword = document.getElementById("error-password");
let errorRePassword = document.getElementById("error-repassword");

//Nút gửi đăng kí
btnSubmitRegister.addEventListener("click", (e) => {
    e.preventDefault();

    let middlename = inputMiddlename.value.trim();
    let name = inputName.value.trim();
    let email = inputEmail.value.trim();
    let password = inputPassword.value.trim();
    let repassword = inputRePassword.value.trim();

    // middlename
    if (middlename === "") {
        inputMiddlename.classList.add("border-input-error");
        errorMiddlename.innerText = "Họ tên đệm không được để trống";
        return;
    } else {
        inputMiddlename.classList.remove("border-input-error");
        errorMiddlename.innerText = "";
    }

    // name
    if (name === "") {
        inputName.classList.add("border-input-error");
        errorName.innerText = "Tên không được để trống";
        return;
    } else {
        inputName.classList.remove("border-input-error");
        errorName.innerText = "";
    }

    // email
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === "") {
        inputEmail.classList.add("border-input-error");
        errorEmail.innerText = "Email không được để trống";
        return;
    } else if (!regex.test(email)) {
        inputEmail.classList.add("border-input-error");
        errorEmail.innerText = "Email không đúng định dạng";
        return;
    } else {
        inputEmail.classList.remove("border-input-error");
        errorEmail.innerText = "";
    }

    // password
    if (password === "") {
        inputPassword.classList.add("border-input-error");
        errorPassword.innerText = "Mật khẩu không được để trống";
        return;
    } else if (password.length < 8) {
        inputPassword.classList.add("border-input-error");
        errorPassword.innerText = "Mật khẩu tối thiểu 8 ký tự";
        return;
    } else {
        inputPassword.classList.remove("border-input-error");
        errorPassword.innerText = "";
    }

    // repassword
    if (repassword === "") {
        inputRePassword.classList.add("border-input-error");
        errorRePassword.innerText = "Vui lòng nhập lại mật khẩu";
        return;
    } else if (repassword !== password) {
        inputRePassword.classList.add("border-input-error");
        errorRePassword.innerText = "Mật khẩu không khớp";
        return;
    } else {
        inputRePassword.classList.remove("border-input-error");
        errorRePassword.innerText = "";
    }

    // checkbox
    if (!checkboxPolice.checked) {
        Swal.fire({
            icon: "error",
            title: "Lỗi",
            text: "Vui lòng tích vào ô đồng ý chính sách và điều khoản!",
        }); 
        return;
    }

    accounts = getData();

    const duplicateAccount = accounts.find((account) => {
        return email === account.email 
    });
    if(duplicateAccount){
        Swal.fire({
            icon: "error",
            title: "Tài khoản đã tồn tại 😼",
            text: "Con mèo said NO! Lêu lêu cayyyy",
            width: 600,
            padding: "3em",
            color: "#716add",
            background: "#fff url('/images/trees.png')",
            timer: 3000,
            backdrop: `
                rgba(0,0,123,0.4)
                url("https://media.giphy.com/media/sIIhZliB2McAo/giphy.gif")
                center top
                no-repeat
            `
        });
        inputMiddlename.value = "";
        inputName.value = "";
        inputEmail.value = "";
        inputPassword.value = "";
        inputRePassword.value = "";
        checkboxPolice.checked = false;
        return;
    }

    const newAccount = {id: Date.now(), middlename, name, email, password, repassword};
    accounts.push(newAccount);
    saveData();
    
    Swal.fire({
        position: "top-end",
        icon: "success",
        title: "Đăng kí tài khoản thành công!",
        showConfirmButton: false,
        timer: 1000
    }).then(() => {
        window.location.href = "../pages/login.html";
    });
});



