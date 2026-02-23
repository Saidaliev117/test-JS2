let box = document.querySelector(".box")
let form = document.querySelector(".form")
let submit = document.querySelector(".submit")
let idx = null

let users = JSON.parse(localStorage.getItem("users")) || [
    {
        id: 1,
        name: "name",
        job: "job",
        age: 25,
        salary: 1000,
        status: false
    }
]

function SaveLocalStorage() {
    localStorage.setItem("users", JSON.stringify(users))
}

function deleteUsers(id) {
    users = users.filter((e) => e.id != id)
    SaveLocalStorage()
    showUsers()
}

form.onsubmit = (event) => {
    event.preventDefault()

    let obj = {
        id: idx ? idx : Date.now(),
        name: form["name"].value,
        job: form["job"].value,
        age: form["age"].value,
        salary: form["salary"].value,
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

function showUsers() {
    box.innerHTML = ""

    users.forEach((e) => {
        let tr = document.createElement("tr")

        let tdName = document.createElement("td")
        let tdJob = document.createElement("td")
        let tdAge = document.createElement("td")
        let tdSalary = document.createElement("td")
        let tdStatus = document.createElement("td")
        let tdAction = document.createElement("td")

        let checkbox = document.createElement("input")
        checkbox.type = "checkbox"
        checkbox.checked = e.status 

        checkbox.onclick = () => {
            users = users.map((el) => {
                if (el.id == e.id) {
                    return { ...el, status: !el.status }
                }
                return el
            })
            SaveLocalStorage()
            showUsers()
        }

        let btnDelete = document.createElement("button")
        let btnEdit = document.createElement("button")

        btnDelete.innerHTML = "Delete"
        btnEdit.innerHTML = "Edit"

        btnDelete.onclick = () => deleteUsers(e.id)
        btnEdit.onclick = () => editUser(e)

        tdName.innerHTML = e.name
        tdJob.innerHTML = e.job
        tdAge.innerHTML = e.age
        tdSalary.innerHTML = e.salary
        tdStatus.innerHTML = e.status ? "Active" : "Inactive"

        tdAction.append(btnEdit, btnDelete, checkbox)

        tr.append(tdName, tdJob, tdAge, tdSalary, tdStatus, tdAction)

        box.append(tr)
    })
}

showUsers()