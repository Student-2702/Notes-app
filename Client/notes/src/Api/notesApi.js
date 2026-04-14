import axios from "axios"

const BASE_URL = "http://localhost:3000/api/notes";

export const createNote = (data) => {
    return axios.post(BASE_URL, data);
}

export const fetchNotes = (search = "", tag = "", sort = "") => {
    return axios.get(`${BASE_URL}?search=${search}&tag=${tag}&sort=${sort}`);
};

export const deleteNotes = (id) => {
    return axios.delete(`${BASE_URL}/${id}`);
};

export const updateNotes = (id, data) => {
    return axios.put(`${BASE_URL}/${id}`, data);
}