import { CheckData, GetData } from "./api.js"

const box = document.querySelector(".box")
const search = document.querySelector(".search")
const statusFilter = document.querySelector(".statusFilter")

statusFilter.onchange = async (event) => {
    let value = event.target.value
    let data = await GetData()
    let filterData = value
        ? data.filter((e) => e.status.toString() == value)
        : data
    showUser(filterData)
}

search.oninput = async (event) => {
    let value = event.target.value.toLowerCase()
    let data = await GetData()
    let filtered = data.filter(e =>
        e.name.toLowerCase().includes(value) ||
        e.email.toLowerCase().includes(value)
    )
    showUser(filtered)
}

export function showUser(data) {
    box.innerHTML = ""
    data.forEach((e) => {
        const tr = document.createElement("tr")

        tr.innerHTML = `
        <td>${e.id}</td>
        <td>${e.name}</td>
        <td>${e.email}</td>
        <td>${e.status ? "Online" : "Offline"}</td>
        <td>
        <button>edit</button>
        <button>delete</button>
        <input class="check" type="checkbox"/>
        </td>
        `

        let check = tr.querySelector(".check")
        check.checked = e.status

        check.onclick = async () => {
            let checkedData = { ...e, status: !e.status }
            await CheckData(checkedData)
            let data = await GetData()
            showUser(data)
        }

        box.appendChild(tr)
    })
}