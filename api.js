const API = "https://69932a578f29113acd4034fb.mockapi.io/add"

async function getUsers(search = "") {
  try {
    const { data } = await axios.get(API, {
      params: search ? { search } : {}
    })
    return data
  } catch (error) {
    console.error(error)
    throw error
  }
}


async function addUser(user) {
  try {
    const { data } = await axios.post(API, user)
    return data
  } catch (error) {
    console.error(error)
    throw error
  }
}

async function editUser(id, user) {
  try {
    const { data } = await axios.put(`${API}/${id}`, user)
    return data
  } catch (error) {
    console.error(error)
    throw error
  }
}

async function deleteUser(id) {
  try {
    const { data } = await axios.delete(`${API}/${id}`)
    return data
  } catch (error) {
    console.error(error)
    throw error
  }
}

export { getUsers, addUser, editUser, deleteUser }