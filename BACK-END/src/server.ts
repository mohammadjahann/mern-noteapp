import dns from "node:dns";
// تنظیم مستقیم DNS سرورها برای جلوگیری از تایم‌اوت SRV
dns.setServers(["1.1.1.1", "8.8.8.8"]);

import { configDotenv } from "dotenv";
import App from "./app.js";
import { conectDB } from "./config/db.js";

configDotenv();

conectDB().then(() => {

    App.listen(3000, () => {
        console.log('SERVER STARTED!!!');
    });

});

