

let subjects = [
    { id: 1, subject: "Lập trình C", status: "Đang hoạt động", created_at: "2025-03-01T00:00:00.000Z" },
    { id: 2, subject: "Lập trình Frontend voi ReactJS", status: "Ngừng hoạt động", created_at: "2022-03-01T00:00:00.000Z" },
    { id: 3, subject: "Lập trình Backend với Spring boot", status: "Đang hoạt động", created_at: "2022-03-01T00:00:00.000Z" },
    { id: 4, subject: "Lập trình Frontend voi VueJS", status: "Ngừng hoạt động", created_at: "2022-03-01T00:00:00.000Z" },
    { id: 5, subject: "Cấu trúc dữ liệu và giải thuật", status: "Ngừng hoạt động", created_at: "2022-03-01T00:00:00.000Z" },
    { id: 6, subject: "Phần tích và thiết kế hệ thống", status: "Ngừng hoạt động", created_at: "2026-05-01T00:00:00.000Z" },
    { id: 7, subject: "Toán cao cấp", status: "Đang hoạt động", created_at: "2024-04-01T00:00:00.000Z" },
    { id: 8, subject: "Tiếng Anh chuyên ngành", status: "Ngừng hoạt động", created_at: "2022-04-01T00:00:00.000Z" },
];

let currentPage = 1;
let itemPerPage = 4;
let idUpdate;


const saveDataSubject = () => {
    localStorage.setItem("subjects_list", JSON.stringify(subjects));
};
const getDataSubject = () => {
    return JSON.parse(localStorage.getItem("subjects_list")) || subjects;
};



// Phân trang 
const getPaginatedData = (data) => {
    let start = (currentPage - 1) * itemPerPage;
    let end = start + itemPerPage;
    return data.slice(start, end);
};
const renderPagination = (data) => {
    const pagination = document.querySelector(".pagination");
    pagination.innerHTML = "";
    const totalPage = Math.ceil(data.length / itemPerPage);

    const prevBtn = document.createElement("button");
    prevBtn.innerHTML = `<i class="fa-solid fa-arrow-left"></i>`;
    prevBtn.onclick = () => { if(currentPage > 1){ currentPage--; renderSubject(data); } };
    pagination.appendChild(prevBtn);

    for(let i=1; i<=totalPage; i++){
        const btn = document.createElement("button");
        btn.innerText = i;
        if(i === currentPage) btn.classList.add("active");
        btn.onclick = () => { currentPage = i; renderSubject(data); };
        pagination.appendChild(btn);
    }

    const nextBtn = document.createElement("button");
    nextBtn.innerHTML = `<i class="fa-solid fa-arrow-right"></i>`;
    nextBtn.onclick = () => { if(currentPage < totalPage){ currentPage++; renderSubject(data); } };
    pagination.appendChild(nextBtn);
};



//Hiển thị môn học 
const tbody = document.getElementById("tbody");
const renderSubject = (list) => {
    if(!list){
        list = getDataSubject();
    }
    tbody.innerHTML = "";

    const dataRender = getPaginatedData(list);

    dataRender.forEach((s) => {
        const tr = document.createElement("tr");
        const statusType = s.status === "Đang hoạt động"
            ? `<span class="status-tag active">● Đang hoạt động</span>`
            : `<span class="status-tag inactive">● Ngừng hoạt động</span>`;
        tr.innerHTML = `
            <td>${s.subject}</td>
            <td>${statusType}</td>
            <td class="actions">
                <button class="btn-delete-subject" onClick="handleDeleteSubject(${s.id})"><i class="fa-regular fa-trash-can delete"></i></button>
                <button class="btn-edit-subject" onClick="handleUpdateSubject(${s.id})"><i class="fa-solid fa-pencil edit"></i></button>
            </td>
        `;
        tbody.appendChild(tr);
    });

    renderPagination(list);
};



//Xóa môn 
const overlayConfirmDeleteSubject = document.getElementById("overlay-confirm-delete-subject"); 
const nameSubjectDelete = document.getElementById("name-subject-delete");
const overlayDeleteSuccess = document.getElementById("overlay-notification-delete-success-subject");

const btnConfirmDelete = document.getElementById("btn-confirm-delete");
const btnCancleDelete = document.getElementById("btn-cancle-delete");
const exitDeleteSuccess = document.getElementById("exit-delete-success");

const handleDeleteSubject = (id) => {
    const subjectWantDelete = subjects.find(s => s.id === id);
    if(!subjectWantDelete) {
        return;
    }
    nameSubjectDelete.innerText = subjectWantDelete.subject;
    overlayConfirmDeleteSubject.style.display = "flex";
    overlayConfirmDeleteSubject.setAttribute("data-delete-id", id);
};

btnConfirmDelete.addEventListener("click", () => {
    const idDelete = Number(overlayConfirmDeleteSubject.getAttribute("data-delete-id"));
    subjects = subjects.filter(s => s.id !== idDelete);
    saveDataSubject();

    const totalPage = Math.ceil(subjects.length / itemPerPage);
    if(currentPage > totalPage) currentPage = totalPage || 1;

    renderSubject();
    overlayConfirmDeleteSubject.style.display = "none";
    overlayConfirmDeleteSubject.removeAttribute("data-delete-id");
    overlayDeleteSuccess.style.display = "flex";
});
btnCancleDelete.addEventListener("click", () => {
    overlayConfirmDeleteSubject.style.display = "none";
    overlayConfirmDeleteSubject.removeAttribute("data-delete-id");
});
exitDeleteSuccess.addEventListener("click", () => overlayDeleteSuccess.style.display = "none");



// Thêm môn học
const btnAddNewSubject = document.getElementById("btn-add-new-subject");
const overlayAdd = document.getElementById("overlay-add-new-subject");
const formAdd = document.getElementById("form-add-new-subject");
const inputAdd = document.getElementById("name-new-subject");
const errorAdd = document.getElementById("errorNameAdd");

const btnCancelAdd = document.getElementById("cancelBtnAdd");
const closeAdd = document.getElementById("closeModalAdd");

btnAddNewSubject.addEventListener("click", () => overlayAdd.style.display = "flex");

formAdd.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = inputAdd.value.trim();
    const status = document.querySelector('input[name="statusAdd"]:checked').value;

    if(name === ""){
        errorAdd.style.display = "block";
        inputAdd.classList.add("input-error");
        errorAdd.innerText = "Tên môn học không được để trống!";
        return;
    }

    subjects = getDataSubject();
    const isDuplicate = subjects.some(s => s.subject.toLowerCase() === name.toLowerCase());
    if(isDuplicate){
        Swal.fire({ icon: "error", title: "Lỗi", text: "Tên môn học đã tồn tại!" });
        return;
    }

    const newSubject = {
        id: Date.now(), 
        subject: name, 
        status, 
        created_at: new Date().toISOString()
    };

    subjects.push(newSubject);
    saveDataSubject();
    renderSubject();
    closeAddForm();
    Swal.fire({ 
        icon: "success", 
        title: "Thành công", 
        text: "Thêm môn học thành công!", 
        timer: 1000 
    });
});

const closeAddForm = () => {
    overlayAdd.style.display = "none";
    formAdd.reset();
    inputAdd.classList.remove("input-error");
    errorAdd.style.display = "none";
};
btnCancelAdd.addEventListener("click", closeAddForm);
closeAdd.addEventListener("click", closeAddForm);

//  Sửa môn học 
const overlayEditForm = document.getElementById("overlay-edit");
const formEdit = document.getElementById("form-edit-subject"); 
const inputEdit = document.getElementById("name-edit-subject");
const errorEdit = document.getElementById("errorNameEdit");
const btnCancelEdit = document.getElementById("cancelBtnEdit");
const closeEditBtn = document.getElementById("closeModalEdit");

const handleUpdateSubject = (id) => {
    const subject = subjects.find(s => s.id === id);
    if(!subject) return;

    overlayEditForm.style.display = "flex";
    inputEdit.value = subject.subject;

    overlayEditForm.querySelectorAll('input[name="statusEdit"]').forEach(r => 
        r.checked = r.value === subject.status
    );

    idUpdate = id;
};

formEdit.addEventListener("submit", (e) => {
    e.preventDefault();
    let name = inputEdit.value.trim();
    let status = overlayEditForm.querySelector('input[name="statusEdit"]:checked').value;

    if(name === ""){
        errorEdit.style.display = "block";
        errorEdit.innerText = "Tên môn học không được để trống!";
        return;
    }
    errorEdit.style.display = "none";

    subjects = getDataSubject();
    const isDuplicate = subjects.some(s => s.subject.toLowerCase() === name.toLowerCase() && s.id !== idUpdate);
    if(isDuplicate){
        Swal.fire({ icon: "error", title: "Lỗi", text: "Tên môn học đã tồn tại!" });
        return;
    }

    const index = subjects.findIndex(s => s.id === idUpdate);
    if(index !== -1){
        subjects[index].subject = name;
        subjects[index].status = status;
    }

    saveDataSubject();
    renderSubject();
    overlayEditForm.style.display = "none";
    inputEdit.value = "";
    idUpdate = null;
    Swal.fire({ icon: "success", title: "Cập nhật thành công!" });
});

btnCancelEdit.addEventListener("click", () => {
    overlayEditForm.style.display = "none";
    inputEdit.value = "";
    errorEdit.style.display = "none";
    idUpdate = null;
});
closeEditBtn.addEventListener("click", () => {
    overlayEditForm.style.display = "none";
    inputEdit.value = "";
    errorEdit.style.display = "none";
    idUpdate = null;
});


// Tìm kiếm 
const inputNameSubjectWantSearch = document.getElementById("search-subject");
const searchSubjectByName = () => {
    currentPage = 1;
    const name = inputNameSubjectWantSearch.value.trim().toLowerCase();
    if(name === "") { renderSubject(); return; }
    const result = getDataSubject().filter(s => s.subject.toLowerCase().includes(name));
    renderSubject(result);
};
inputNameSubjectWantSearch.addEventListener("input", searchSubjectByName);



// Sắp xếp 
const optionSort = document.getElementById("sort-select");
const handleSort = () => {
    let dataSort = getDataSubject(); 

    if(optionSort.value === "nameAtoZ"){
        dataSort = dataSort.sort((a,b) => a.subject.localeCompare(b.subject));
    } else if(optionSort.value === "nameZtoA"){
        dataSort = dataSort.sort((a,b) => b.subject.localeCompare(a.subject));
    } else if(optionSort.value === "dateOtoN"){
        dataSort = dataSort.sort((a,b) => new Date(a.created_at) - new Date(b.created_at));
    } else if(optionSort.value === "dateNtoO"){
        dataSort = dataSort.sort((a,b) => new Date(b.created_at) - new Date(a.created_at));
    } else if(optionSort.value === "active"){
        dataSort = dataSort.filter(s => s.status.toLowerCase() === "đang hoạt động");
    } else if(optionSort.value === "inactive"){
        dataSort = dataSort.filter(s => s.status.toLowerCase() === "ngừng hoạt động");
    }

    
    currentPage = 1; 
    renderSubject(dataSort); 
};
optionSort.addEventListener("change", handleSort);


if(!localStorage.getItem("subjects_list")){
    saveDataSubject();
} 
renderSubject();