let logout = document.getElementById("log-out");

logout.addEventListener("click", () => {
    Swal.fire({
        title: "Bạn chắc chắn muốn đăng xuất?",
        icon: "warning",
        showCancelButton: true,
        cancelButtonColor: "#6B7280",
        confirmButtonColor: "#3085d6",
        cancelButtonText: "Hủy",
        confirmButtonText: "Đăng xuất",
        reverseButtons: true
    }).then((result) => {
        if (result.isConfirmed){
            localStorage.removeItem("currentUser");
            Swal.fire({
                title: "Đã đăng xuất!",
                text: "Quay lại màn hình đăng nhập.",
                icon: "success",
                timer: 1000
            }).then(() => {
                window.location.href = `../pages/login.html`;
            });
        } 
    });
});
