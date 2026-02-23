import { getUsers, addUser, editUser, deleteUser } from "./api.js"
const box = document.querySelector(".box")
const form = document.querySelector(".form")
const submit = document.querySelector(".submit")

let idx = null

async function showUser() {
    const users = await getUsers();
    box.innerHTML = ""

    users.forEach((e) => {
        let tr = document.createElement("tr")

        let tdname = document.createElement("td")
        let tdjob = document.createElement("td")
        let tdrole = document.createElement("td")
        let tdstatus = document.createElement("td")
        let tdaction = document.createElement("td")

        tdname.textContent = e.name
        tdjob.textContent = e.job
        tdrole.textContent = e.role
        tdstatus.textContent = e.status ? "Active" : "Inactive"

        let checkbox = document.createElement("input")
        checkbox.type = "checkbox"
        checkbox.checked = e.status

        checkbox.onclick = async () => {
            await editUser(e.id, { ...e, status: !e.status })
            showUser();
        };

        let btnEdit = document.createElement("button")
        btnEdit.textContent = "Edit"
        btnEdit.onclick = () => 
            editUsers(e)

        let btnDelete = document.createElement("button")
        btnDelete.textContent = "Delete"
        btnDelete.onclick = async () => {
            await deleteUser(e.id)
            showUser();
        };

        tdaction.append(btnEdit, btnDelete, checkbox)
        tr.append(tdname, tdjob, tdrole, tdstatus, tdaction)
        box.append(tr)
    });
}

function editUsers(e) {
    idx = e.id
    submit.innerHTML = "Add Edit"

    form["name"].value = e.name
    form["job"].value = e.job
    form["role"].value = e.role
    form["status"].value = e.status ? "true" : "false"
}

form.onsubmit = async (event) => {
    event.preventDefault();

    let obj = {
        name: form["name"].value,
        job: form["job"].value,
        role: form["role"].value,
        status: form["status"].value == "true"
    };

    if (idx) {
        await editUser(idx, obj)
        submit.innerHTML = "Add"
        idx = null
    } else {
        await addUser(obj)
    }

    form.reset();
    showUser();
};

showUser();