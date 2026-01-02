import express from "express";
import { dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

const app = express();
const port = 3000;
var day = "";
var message = "";

app.use(express.urlencoded({ extended: true }));


function getDayMessage(req, res, next) {
    const today = new Date();
    let numberDay = today.getDay();
    if (numberDay === 5 || numberDay === 6) {
        day = "the weekend";
        message = "it's time to have fun!";
    }else {
        day = "a weekday";
        message = "it's time to work hard!";
    }
    next();
}

app.use(getDayMessage);

app.get("/", (req, res) => {
    res.render("index.ejs", {
        dayType: day,
        advice: message,
    });
});

app.listen(port, () => {
    console.log(`Listening on port ${port}`);
});