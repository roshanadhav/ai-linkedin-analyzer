import express from "express";
import cors from "cors";
import puppeteer from "puppeteer";
import dotenv from "dotenv";
import fs from "fs";
import path from "path";
dotenv.config();
const app = express();

app.use(
  cors({
    origin: "*",
  }),
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("Server is working properly");
});

app.post("/process", async (req, res) => {
  try {
    const { url } = req.body;

    const browser = await puppeteer.launch({
      headless: false,
      defaultViewport: null,
    });

    const page = await browser.newPage();

    // open linkedin login page
    await page.goto("https://www.linkedin.com/login", {
      waitUntil: "networkidle2",
    });

    // wait for email input
    await page.waitForSelector('input[type="email"]');

    // type email
    await page.type(
      'input[type="email"]',
      process.env.ID,

      {
        delay: 100,
      },
    );

    // type password
    await page.type('input[type="password"]', process.env.PASS, {
      delay: 100,
    });

    // click submit
    await page.click('button[data-litms-control-urn="login-submit"]');

    console.log("Logged In");

    // open target page
    await page.goto(url, {
      waitUntil: "domcontentloaded",
      timeout: 60000,
    });

    // scroll a bit
    // await page.evaluate(() => {
    //   window.scrollBy(0, window.innerHeight);
    // });

    // get html
    const html = await page.content();

    // create htmls folder path
    const dirPath = path.join(process.cwd(), "htmls");

    // create folder if not exists
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath);
    }

    // create file path
    const filePath = path.join(dirPath, `linkedin-profile-${Date.now()}.html`);

    // write html file
    fs.writeFileSync(filePath, html);

    console.log(`HTML saved at: ${filePath}`);

    await browser.close();

    res.json({
      success: true,
      html,
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

app.listen(8080, () => {
  console.log("Server listening on port 8080");
});
