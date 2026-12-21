# SS Silk & Saree Mall – Website

Online saree shop for **SS Silk & Saree Mall**.

**Live site:** https://ss-silk-saree-mall.amplify.app
**Hosting:** AWS Amplify (region: Asia Pacific – Mumbai, `ap-south-1`)
**Sign-in:** Amazon Cognito
**Code:** this GitHub repository, branch `main`

> Steps marked **(check)** are written from what this project uses, not from a recording of how it was set up. Compare them with your AWS console and correct them if your screens differ.

---

## 1. What is in this repository

| File | What it does |
|---|---|
| `index.html` | The whole page: layout, styles (desktop and phone), sign-in screen, bag panel, checkout screens. |
| `script.js` | Product list, filters and search, shopping bag, checkout, payment and WhatsApp order logic. Shop settings are at the very top. |
| `payment-qr.png` | The shop's UPI QR code, shown on the online payment screen. |
| `README.md` | This guide. |

There is **no build step**. The files are the finished website, so Amplify only has to copy them.

## 2. What the website does

1. **Sign-in gate.** Visitors must sign up / sign in (Amazon Cognito) before they see the shop.
2. **Collections and shop.** Silk, Bridal, Designer and Cotton sarees, with filters and search.
3. **Bag.** "Add to Bag" puts sarees in the bag. The bag icon opens a panel with photos, quantity + / −, Remove and a subtotal. The bag is saved in the browser, so it survives a refresh.
4. **Checkout.** The customer enters name, mobile number, address and PIN code, then picks a payment method:
   - **Cash on Delivery:** the "Order complete!" screen shows an order number, the amount to pay on delivery and an estimated delivery date (7 days later).
   - **Online Payment:** shows the amount, the UPI QR code and **Pay with PhonePe** / **Pay with Google Pay** buttons. After paying, the customer taps **I have paid**.
5. **Order to WhatsApp.** Placing an order opens WhatsApp with the full order typed out, addressed to the shop's number. The customer taps send.
6. **Phone friendly.** The layout changes for phones: two products per row, compact header, full-screen bag.

---

## 3. How this website was created on AWS Amplify (step by step)

### Step 1 – Put the code on GitHub
1. Sign in to https://github.com.
2. Click **+** (top right) → **New repository**.
3. Name: `SS-SILK-SAREE-MALL_WEBSITE` → **Create repository**.
4. Click **uploading an existing file**, drag in `index.html` and `script.js`, then click **Commit changes**.
   (This is why many commits are called "Add files via upload".)

### Step 2 – Create the Amplify app and connect GitHub
1. Sign in to the AWS console: https://console.aws.amazon.com.
2. At the top right, choose the region **Asia Pacific (Mumbai) ap-south-1**.
3. Search for **Amplify** and open it.
4. Click **Create app** (or **Deploy an app**).
5. Choose **GitHub** as the source, then click **Next**.
6. A GitHub window opens. Click **Authorize AWS Amplify**, then install the **AWS Amplify** GitHub app. Under **Repository access**, choose **Only select repositories** → `SS-SILK-SAREE-MALL_WEBSITE` → **Install & Authorize**.
7. Back in Amplify, pick the repository **Saibukyanaik/SS-SILK-SAREE-MALL_WEBSITE** and the branch **main**, then click **Next**.

### Step 3 – Build settings (check)
1. App name: `ss-silk-saree-mall`.
2. This is a plain HTML site, so there is nothing to build. If Amplify asks for build settings, use this:
   ```yaml
   version: 1
   frontend:
     phases:
       build:
         commands: []
     artifacts:
       baseDirectory: /
       files:
         - '**/*'
     cache:
       paths: []
   ```
3. Click **Next**, then **Save and deploy**.

### Step 4 – First deployment
1. Amplify downloads the code from GitHub and publishes it. This takes under a minute.
2. When the status says **Succeeded**, the site is live at
   **https://ss-silk-saree-mall.amplify.app**.

### Step 5 – Set up sign-in with Amazon Cognito (check)
1. In the AWS console (same Mumbai region), search for **Cognito** and open it.
2. Click **Create user pool**.
3. Application type: **Single-page application (SPA)**. Name the app client.
4. Sign-in options: **Email** (and phone, if you want it).
5. **Return URL / Allowed callback URL:** `https://ss-silk-saree-mall.amplify.app`
6. Click **Create**.
7. Open the new user pool and note two things:
   - **Domain:** the address of the Cognito sign-in page (looks like `https://ap-south-1xxxx.auth.ap-south-1.amazoncognito.com`).
   - **App client ID:** under **App clients**.
8. Under **App clients** → your client → **Login pages**, check:
   - OAuth grant type: **Authorization code grant**.
   - Scopes: **email**, **openid**, **phone**.
   - The callback URL from step 5.
9. Put the domain and client ID into `index.html`:
   - the `href` of the **Sign up / Sign in** link (near the top of `<body>`)
   - `COGNITO_DOMAIN` and `CLIENT_ID` in the sign-in script at the bottom of the file
   - `REDIRECT_URI` must be exactly the callback URL from step 5
10. Commit the change on GitHub; Amplify deploys it.

How sign-in works: the visitor clicks **Sign up / Sign in**, signs up or signs in on the Cognito page (with an email verification code for new users), and is sent back to the site. The site swaps the code for a sign-in token and opens the shop. The token lasts for that browser tab.

### Step 6 – Connect GitHub to Claude (for code changes made with Claude)
1. Open https://claude.ai/connect-github and connect your GitHub account.
2. Install the **Claude** GitHub app on `SS-SILK-SAREE-MALL_WEBSITE`.
3. Claude then pushes changes to a separate branch (not `main`) for you to review.

---

## 4. How to update the website (normal way)

1. A change is made on a **separate branch** (for example `claude/...`), so the live site is not touched.
2. On GitHub, open **Pull requests** and open the pull request.
3. Look at **Files changed**. If it looks right, click **Merge pull request** → **Confirm merge**.
4. Amplify should start a new deployment by itself when `main` changes.
5. Check in Amplify → your app → **Deployments**. Wait for **Succeeded**.
6. Open the live site and press **Ctrl + Shift + R** (or pull down to refresh on a phone).

### If Amplify did not deploy by itself
1. Amplify → **ss-silk-saree-mall** → **Deployments** → **Create deployment** → environment **production**, branch **main** → confirm.
2. If that fails at the **source** step, check GitHub → **Settings** → **Applications** → **Installed GitHub Apps** → **AWS Amplify** → **Configure**. Make sure this repository is selected, then click **Save** and try again.
3. If it still fails with "internal error", use the zip upload below, and try the GitHub deployment again later.

### Zip upload (backup way)
1. Put `index.html`, `script.js` and `payment-qr.png` **directly** in a zip file, not inside a folder.
   (On Windows: select the 3 files → right-click → **Send to** → **Compressed (zipped) folder**.)
2. Amplify → **Deployments** → **Create deployment** → **Upload a zip file**.
3. Environment: **production**. Choose **My files contain built assets**.
4. Upload the zip and wait for **Succeeded**.
5. If the site then says "not found", the files were inside a folder in the zip. Zip again with the files at the top.

---

## 5. Shop settings (top of `script.js`)

| Setting | Meaning | Current value |
|---|---|---|
| `UPI_ID` | UPI ID used by the PhonePe / Google Pay buttons | from the shop QR code |
| `UPI_NAME` | Name shown in the payment app | `Bukya Naik` |
| `QR_IMAGE` | QR image file shown on the payment screen | `payment-qr.png` |
| `WHATSAPP_NUMBER` | Number that receives orders (country code + number, digits only) | `918367210747` |
| `DELIVERY_DAYS` | Days added to today for the estimated delivery date | `7` |

**To change the QR code:** replace `payment-qr.png` with the new image (same file name), and update `UPI_ID` to match it.

**To add or change sarees:** edit the `products` list in `script.js`. Each saree has `id` (unique number), `name`, `category` (`Silk`, `Bridal`, `Designer` or `Cotton`), `detail`, `price` (rupees, numbers only), `tag` and `image` (a picture link).

---

## 6. Testing checklist (on a phone)

1. Open the site → sign in.
2. Add 2 sarees → open the bag → change quantity → check the subtotal.
3. **Checkout** → fill in the details → **Cash on Delivery** → **Place order**.
   - "Order complete!" appears with the order number and delivery date.
   - WhatsApp opens with the order for the shop number.
4. Repeat with **Online Payment**:
   - the QR code shows
   - **Pay with PhonePe** / **Pay with Google Pay** open the app with the amount
   - **I have paid** → confirmation → WhatsApp.

## 7. Things to know

- **No server.** An order only reaches the shop if the customer sends the WhatsApp message.
- **"I have paid" is not proof.** Always check the UPI app for the money before shipping.
- **QR scan amount.** Customers who scan the QR code type the amount themselves. The PhonePe / Google Pay buttons fill it in.
- **The UPI ID includes a mobile number**, so anyone who scans the QR code can see it. A business (merchant) UPI ID avoids this.
- **Product photos** are links to other websites. If a link stops working, a backup photo is shown. For best results, upload your own photos to the repository and link to those.
