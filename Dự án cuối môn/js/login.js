///////////////////////////////
// ĐĂNG NHẬP

const getData = () => {
    return JSON.parse(localStorage.getItem("listAccounts")) || [];
};


let inputEmailLogin = document.getElementById("input-email-login");
let inputPasswordLogin = document.getElementById("input-password-login");
const btnSubmitLogin = document.getElementById("btn-submit-login");

let errorEmailLogin = document.getElementById("error-email-login");
let errorPasswordLogin = document.getElementById("error-password-login");

btnSubmitLogin.addEventListener("click", (e) => {
    e.preventDefault();
    let accounts = getData();

    let emailLogin = inputEmailLogin.value.trim();
    let passwordLogin = inputPasswordLogin.value.trim();

    //valid
    if(emailLogin == ""){
        inputEmailLogin.classList.add("border-input-error");
        errorEmailLogin.innerText = "Email không được để trống";
        return;
    }else{
        inputEmailLogin.classList.remove("border-input-error");
        errorEmailLogin.innerText = "";
    }

    if(passwordLogin == "") {
        inputPasswordLogin.classList.add("border-input-error");
        errorPasswordLogin.innerText = "Mật khẩu không được để trống";
        return;
    }else{
        inputPasswordLogin.classList.remove("border-input-error");
        errorPasswordLogin.innerText = "";
    }

    //Tìm tài khoản đã tồn tại hay chưa
    const findAccount = accounts.find((account) => {
        return account.email === emailLogin;
    });
    if(!findAccount){
        Swal.fire({
            icon: "error",
            title: "Lỗi",
            text: "Email không đúng!",  
            timer: 1000
        });
        
    }else if(findAccount.password !== passwordLogin){
        Swal.fire({
            icon: "error",
            title: "Lỗi",
            text: "Mật khẩu không đúng!",  
            timer: 1000
        });
        
    }else{



        Swal.fire({
            position: "top-end",
            icon: "success",
            title: "Đăng nhập tài khoản thành công!",
            showConfirmButton: false,
            timer: 1000
        }).then(() => {
            window.location.href = "../pages/home-page.html";
        });
    }

});


