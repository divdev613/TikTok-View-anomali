# TikTok View Automation

This project uses Puppeteer to automate watching TikTok videos.

## Setup

1.  **Install `proot-distro`:**

    ```bash
    pkg install proot-distro
    ```

2.  **Install Alpine Linux:**

    ```bash
    proot-distro install alpine
    ```

3.  **Login to Alpine:**

    ```bash
    proot-distro login alpine
    ```

4.  **Install dependencies:**

    ```bash
    apk add chromium nodejs npm
    ```

5.  **Clone the repository:**

    ```bash
    git clone https://github.com/divdev613/TikTok-View-anomali.git
    ```

6.  **Navigate to the project directory:**

    ```bash
    cd TikTok-View-anomali
    ```

7.  **Install npm packages:**

    ```bash
    npm install
    ```

## Usage

1.  **Login to Alpine:**

    ```bash
    proot-distro login alpine
    ```

2.  **Navigate to the project directory:**

    ```bash
    cd /root/TikTok-View-anomali
    ```

3.  **Run the script:**

    ```bash
    node index.js
    ```

## Customize

To change the TikTok video URL, edit the `index.js` file and modify the following line:

```javascript
await page.goto('https://vt.tiktok.com/ZSUvx8Jo4/');
```
