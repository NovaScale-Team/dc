# CloudLinux Node.js Setup Guide for `dicord_n4v`

## 1. Main Configuration
Update your CloudLinux settings to match your new `dashboard` + `bot` structure:

| Field | Value | Reason |
| :--- | :--- | :--- |
| **Node.js version** | **20.x** (recommended) | Required for Discord.js v14. |
| **Application mode** | **Production** | |
| **Application root** | `dicord_n4v` | Ensure you zipped the *contents* of your folder, not the folder itself, or adjust path. |
| **Application URL** | *[Select Domain]* | The dashboard will be accessible here. |
| **Application startup file** | `dashboard/server.js` | **CHANGED:** Points to your dashboard server which starts the bot. |
| **Passenger log file** | `logs/passenger.log` | |

## 2. Environment Variables (New!)
You can now add these variables in the "Environment variables" section to secure your bot. The code has been updated to use them if present.

| Name | Value | Description |
| :--- | :--- | :--- |
| **TOKEN** | `Your_Secret_Bot_Token` | Replaces `config.token`. **Highly Recommended** |
| **BOT_ID** | `1452639288159371274` | Replaces `config.bot-id` |
| **OWNER_ID** | `1399504058846416927` | Replaces `config.sahip` |
| **PREFIX** | `/` | Optional prefix override |

## 3. "package.json is required" Error
If you see this error:
1.  Ensure `package.json` is in the **Application root** directory. 
2.  If you set App Root to `dicord_n4v`, make sure `dicord_n4v/package.json` exists.
3.  **Pro Tip:** In CloudLinux File Manager, verify the structure is:
    *   `/home/n4vorg/dicord_n4v/package.json`
    *   `/home/n4vorg/dicord_n4v/index.js`
    *   `/home/n4vorg/dicord_n4v/dashboard/server.js`

## 4. Final Steps
1.  Click **"Run NPM Install"** (only works if package.json is detected).
2.  Click **"Start App"**.
3.  Go to your **Application URL** to see the Dashboard.
4.  The bot should start automatically via the dashboard (or check the Dashboard's "Status" API).
