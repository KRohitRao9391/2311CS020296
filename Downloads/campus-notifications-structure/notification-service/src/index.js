import { fetchNotifications } from "./api/notifications.js";

async function main() {

    const notifications = await fetchNotifications();

    console.log(`Fetched ${notifications.length} notifications`);

}

main();