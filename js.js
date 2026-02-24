let box = document.querySelector(".box")
let form = document.querySelector(".form")
let submit = document.querySelector(".submit")
let selectAll = document.querySelector("#selectAll")
let deleteSelectedBtn = document.querySelector("#deleteSelected")

let infoDialog = document.getElementById("infoDialog")
let infoContent = document.getElementById("infoContent")
let closeDialog = document.getElementById("closeDialog")

closeDialog.onclick = () => infoDialog.close()

let idx = null

let users = JSON.parse(localStorage.getItem("users")) || []

function SaveLocalStorage() {
    localStorage.setItem("users", JSON.stringify(users))
}

function deleteUsers(id) {
    users = users.filter((e) => e.id != id)
    SaveLocalStorage()
    showUsers()
}

deleteSelectedBtn.onclick = () => {
    let checked = document.querySelectorAll(".rowCheckbox:checked")
    let ids = Array.from(checked).map(el => +el.dataset.id)
    users = users.filter(user => !ids.includes(user.id))
    SaveLocalStorage()
    showUsers()
}

selectAll.onclick = () => {
    document.querySelectorAll(".rowCheckbox")
        .forEach(cb => cb.checked = selectAll.checked)
}

form.onsubmit = (event) => {
    event.preventDefault()

    let obj = {
        id: idx ? idx : Date.now(),
        name: form["name"].value,
        job: form["job"].value,
        age: +form["age"].value,
        salary: +form["salary"].value,
        status: form["status"].value == "true"
    }

    if (idx) {
        users = users.map((e) => e.id == idx ? obj : e)
        submit.innerHTML = "Add User"
        idx = null
    } else {
        users.push(obj)
    }

    SaveLocalStorage()
    form.reset()
    showUsers()
}

function editUser(e) {
    idx = e.id
    submit.innerHTML = "Save Edit"
    form["name"].value = e.name
    form["job"].value = e.job
    form["age"].value = e.age
    form["salary"].value = e.salary
    form["status"].value = e.status ? "true" : "false"
}

function showInfo(user) {
    infoContent.innerHTML = `
        <p><b>ID:</b> ${user.id}</p>
        <p><b>Name:</b> ${user.name}</p>
        <p><b>Job:</b> ${user.job}</p>
        <p><b>Age:</b> ${user.age}</p>
        <p><b>Salary:</b> ${user.salary}</p>
        <p><b>Status:</b> ${user.status ? "Active" : "Inactive"}</p>
    `
    infoDialog.showModal()
}

function showUsers() {
    box.innerHTML = ""

    users.forEach((e) => {
        let tr = document.createElement("tr")
        let tdCheck = document.createElement("td")
        let tdName = document.createElement("td")
        let tdJob = document.createElement("td")
        let tdAge = document.createElement("td")
        let tdSalary = document.createElement("td")
        let tdStatus = document.createElement("td")
        let tdAction = document.createElement("td")

        let rowCheckbox = document.createElement("input")
        rowCheckbox.type = "checkbox"
        rowCheckbox.className = "rowCheckbox"
        rowCheckbox.dataset.id = e.id
        tdCheck.append(rowCheckbox)

        let statusText = document.createElement("span")
        statusText.style.cursor = "pointer"
        statusText.innerText = e.status ? "Active" : "Inactive"

        statusText.onclick = () => {
            users = users.map(el => {
                if (el.id == e.id) {
                    return { ...el, status: !el.status }
                }
                return el
            })
            SaveLocalStorage()
            showUsers()
        }

        tdStatus.append(statusText)

        let btnDelete = document.createElement("button")
        let btnEdit = document.createElement("button")
        let btnInfo = document.createElement("button")

        btnDelete.innerText = "Delete"
        btnEdit.innerText = "Edit"
        btnInfo.innerText = "Info"

        btnDelete.onclick = () => deleteUsers(e.id)
        btnEdit.onclick = () => editUser(e)
        btnInfo.onclick = () => showInfo(e)

        tdName.innerText = e.name
        tdJob.innerText = e.job
        tdAge.innerText = e.age
        tdSalary.innerText = e.salary
        tdAction.append(btnEdit, btnDelete, btnInfo)

        tr.append(tdCheck, tdName, tdJob, tdAge, tdSalary, tdStatus, tdAction)
        box.append(tr)
    })
}

showUsers()