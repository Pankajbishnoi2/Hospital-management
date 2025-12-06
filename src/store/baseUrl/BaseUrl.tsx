import axios from 'axios'

const token = localStorage.getItem("token")

const BaseUrl = axios.create({
    baseURL: "https://projects-api-prd-v1.codedonor.in/api",
    headers: {
        Authorization: token ? `Bearer ${token}` : undefined
    }
})

export default BaseUrl;