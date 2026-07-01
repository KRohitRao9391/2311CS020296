import axios from "axios";
import config from "../config.js";

export async function fetchNotifications() {
    try {
        const response = await axios.get(config.API_URL, {
            headers: {
                Authorization: "client-id 12345"}
        });

        return response.data.notifications;
    } catch (error) {
        console.error("API Error:", error.response?.status || error.message);
        return [];
    }

}