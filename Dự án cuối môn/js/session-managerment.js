let sessions = [
    { id: 1, subject: "HTML", lesson_name: "Session 1 - Tổng quan về HTML", time: 45, status: "Đã hoàn thành", created_at: "2022-03-01T00:00:00.000Z"},
    { id: 2, subject: "HTML", lesson_name: "Session 02 - Thẻ Inline và Block", time: 60, status: "Chưa hoàn thành", created_at: "2022-03-01T00:00:00.000Z"},
    { id: 3, subject: "HTML", lesson_name: "Session 03 - Form và Table", time: 40, status: "Đã hoàn thành", created_at: "2022-03-01T00:00:00.000Z"},
    { id: 4, subject: "CSS", lesson_name: "Session 04 - CSS cơ bản", time: 45, status: "Chưa hoàn thành", created_at: "2022-03-01T00:00:00.000Z"},
    { id: 5, subject: "CSS", lesson_name: "Session 05  - CSS layout", time: 60, status: "Chưa hoàn thành", created_at: "2022-03-01T00:00:00.000Z"},
    { id: 6, subject: "CSS", lesson_name: "Session 06 - CSS Flex box", time: 45, status: "Chưa hoàn thành", created_at: "2022-03-01T00:00:00.000Z"},
    { id: 7, subject: "Lập trình C cơ bản", lesson_name: "Session 12 - Con trỏ trong C", time: 45, status: "Đã hoàn thành", created_at: "2022-03-01T00:00:00.000Z"},
    { id: 8, subject: "Lập trình C cơ bản", lesson_name: "Session 15 - Đọc và ghi file", time: 60, status: "Chưa hoàn thành", created_at: "2022-03-01T00:00:00.000Z"}
];

let idUpdate;

const saveDataSession = () => {
    localStorage.setItem("sessions_list", JSON.stringify(sessions));

};

const getDataSession = () => {
    return JSON.parse(localStorage.getItem("sessions_list")) || sessions;
};


// Hiển thị bài học
const tbody = document.getElementById("lesson-table-body");
const renderSession = (listSession) => {
    if(!listSession){
        listSession = getDataSession();
    }

    tbody.innerHTML = "";

    listSession.forEach((s) => {
        const tr = document.createElement("tr");
        const statusType = s.status === "Đã hoàn thành"
            ? `<span class="badge badge-success">● Đã hoàn thành</span>`
            : `<span class="badge badge-danger">● Chưa hoàn thành</span>`;
        tr.innerHTML = `
            <td><input type="checkbox" class="row-checkbox" ></td>
            <td>${s.lesson_name}</td>
            <td>${s.time}</td>
            <td>${statusType}</td>
            <td class="actions">
                <button class="btn-icon btn-delete" onclick="handleDeleteSession(${s.id})"><i class="fa-regular fa-trash-can"></i></button>
                <button class="btn-icon btn-edit" onclick="handleUpdateSession(${s.id}")><i class="fa-solid fa-pen"></i></button>
            </td>
        `;
        tbody.appendChild(tr);
    });
    
};
if (!localStorage.getItem("sessions_list")) {
    saveDataSession();
}
renderSession();

//Xóa
// ===== DOM =====
const overlayConfirmDeleteSession = document.getElementById("overlay-confirm-delete-subject"); 
const nameSessionDelete = document.getElementById("name-subject-delete");

const btnConfirmDelete = document.getElementById("btn-confirm-delete");
const btnCancleDelete = document.getElementById("btn-cancle-delete");

const overlayDeleteSuccess = document.getElementById("overlay-notification-delete-success-subject");
const exitDeleteSuccess = document.getElementById("exit-delete-success");

// ===== BIẾN =====
let idDelete = null;

// ===== MỞ MODAL =====
const handleDeleteSession = (id) => {
    const sessionWantDelete = sessions.find(s => s.id === id);
    if (!sessionWantDelete) return;

    nameSessionDelete.innerText = sessionWantDelete.lesson_name;
    overlayConfirmDeleteSession.style.display = "flex";

    idDelete = id;
};

// ===== XÁC NHẬN XÓA =====
btnConfirmDelete.addEventListener("click", () => {
    if (idDelete === null) return;

    sessions = sessions.filter(s => s.id !== idDelete);

    saveDataSession();
    renderSession();

    overlayConfirmDeleteSession.style.display = "none";
    overlayDeleteSuccess.style.display = "flex";

    idDelete = null;
});

// ===== HỦY =====
btnCancleDelete.addEventListener("click", () => {
    overlayConfirmDeleteSession.style.display = "none";
    idDelete = null;
});


exitDeleteSuccess.addEventListener("click", () => {
    overlayDeleteSuccess.style.display = "none";
});