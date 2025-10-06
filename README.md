# Weels Support App

This is an [Expo](https://expo.dev) project with Azure Function backend for email support integration.

## Features

- Cross-platform support form (Web, iOS, Android)
- Microsoft Teams chat integration (web only)
- Email support via Azure Functions and Microsoft Graph API
- Form validation and error handling

## Get Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
EXPO_PUBLIC_API_ENDPOINT=https://weels-app-email.azurewebsites.net/api/app_email
```

### 3. Start the App

```bash
npx expo start
```

In the output, you'll find options to open the app in:
- [Development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go)

You can start developing by editing files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

---

## Azure Backend Setup

The support email feature uses Azure Functions with Microsoft Graph API to send emails from your company's Office 365 account.

### Prerequisites

- Azure subscription
- Office 365 account with valid mailbox (e.g., `hello@weels.ai`)
- Admin access to Azure AD

### Part 1: Azure AD App Registration

#### Step 1: Register Application

1. Go to [Azure Portal](https://portal.azure.com)
2. Navigate to **Azure Active Directory** → **App registrations**
3. Click **+ New registration**
4. Fill in:
   - **Name**: `Weels Support Email Service`
   - **Supported account types**: `Accounts in this organizational directory only`
   - **Redirect URI**: Leave blank
5. Click **Register**

#### Step 2: Copy Credentials

From the **Overview** page, copy:
- **Application (client) ID** → Your `AZURE_CLIENT_ID`
- **Directory (tenant) ID** → Your `AZURE_TENANT_ID`

#### Step 3: Create Client Secret

1. Go to **Certificates & secrets**
2. Click **+ New client secret**
3. Description: `Support Email Secret`
4. Expiration: 24 months
5. Click **Add**
6. **IMMEDIATELY COPY THE VALUE** → Your `AZURE_CLIENT_SECRET`
   - ⚠️ You can only see this once!

#### Step 4: Grant API Permissions

1. Go to **API permissions**
2. Click **+ Add a permission**
3. Choose **Microsoft Graph**
4. Choose **Application permissions** (NOT Delegated)
5. Search and add: `Mail.Send`
6. Click **Add permissions**
7. Click **✓ Grant admin consent for [Your Organization]**
8. Confirm

### Part 2: Azure Function Setup

#### Step 1: Create Function App

1. In Azure Portal, click **+ Create a resource**
2. Search for **Function App**
3. Fill in:
   - **Function App name**: `weels-app-email` (must be globally unique)
   - **Runtime stack**: Node.js
   - **Version**: 20 LTS
   - **Region**: Choose nearest to your users
   - **Plan type**: Consumption (Serverless)
4. Click **Review + create** → **Create**

#### Step 2: Configure Environment Variables

1. Go to your Function App
2. Navigate to **Configuration** (under Settings)
3. Click **+ New application setting** for each:

| Name | Value |
|------|-------|
| `AZURE_CLIENT_ID` | Your app client ID from Step 2 |
| `AZURE_CLIENT_SECRET` | Your client secret from Step 3 |
| `AZURE_TENANT_ID` | Your tenant ID from Step 2 |
| `SENDER_EMAIL` | `hello@weels.ai` |
| `RECIPIENT_EMAIL` | `hello@weels.ai` |

4. Click **Save** at the top
5. Click **Continue** when prompted about restart

#### Step 3: Deploy Function Code

1. In Function App, go to **Functions**
2. Click **+ Create**
3. Choose **Develop in portal**
4. Template: **HTTP trigger**
5. Name: `app_email`
6. Authorization level: **Anonymous**
7. Click **Create**
8. Go to **Code + Test**
9. Replace content with the backend code (see `azure-function/index.js`)
10. Click **Save**

#### Step 4: Add Dependencies

Create a new file `package.json` in the function:

```json
{
  "name": "support-function",
  "version": "1.0.0",
  "dependencies": {
    "@microsoft/microsoft-graph-client": "^3.0.7",
    "isomorphic-fetch": "^3.0.0"
  }
}
```

Azure will automatically install dependencies.

#### Step 5: Enable CORS

1. Go to **CORS** (under API section)
2. Add allowed origins:
   - For local dev: `http://localhost:8081`
   - For production: Your production URL
3. Click **Save**

### Part 3: Testing

#### Test with Azure Portal

1. Go to **Functions** → **app_email**
2. Click **Code + Test**
3. Click **Test/Run**
4. Body:
```json
{
  "name": "Test User",
  "email": "test@example.com",
  "message": "This is a test"
}
```
5. Click **Run**

#### Test with cURL

```bash
curl -X POST https://weels-app-email.azurewebsites.net/api/app_email \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@test.com","message":"Testing"}'
```

Expected response:
```json
{
  "success": true,
  "message": "Support request sent successfully"
}
```

---

## Project Structure

```
.
├── app/                    # Main application code
│   ├── support.tsx        # Support page with form
│   └── components/        # Reusable components
├── azure-function/        # Backend code (deploy to Azure)
│   ├── index.js          # Main function handler
│   └── package.json      # Dependencies
├── .env.local            # Environment variables (create this)
└── README.md             # This file
```

---

## Troubleshooting

### Error: "Failed to get access token"
- Verify `AZURE_CLIENT_ID`, `AZURE_CLIENT_SECRET`, `AZURE_TENANT_ID` in Function App Configuration
- Check client secret hasn't expired

### Error: "Insufficient privileges"
- Ensure `Mail.Send` permission has admin consent granted
- Wait 5-10 minutes for permissions to propagate

### Error: "Invalid recipient"
- Verify `SENDER_EMAIL` is a valid mailbox in your Office 365 organization
- Account must have Exchange Online license

### CORS errors
- Add your frontend URL to CORS settings in Function App
- For local dev, add `http://localhost:8081`

### Emails not arriving
- Check spam/junk folder
- Verify `RECIPIENT_EMAIL` is correct
- Check Azure Function logs: **Functions** → **app_email** → **Monitor**

---

## Learn More

### Expo Resources
- [Expo documentation](https://docs.expo.dev/)
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/)

### Azure Resources
- [Azure Functions documentation](https://docs.microsoft.com/azure/azure-functions/)
- [Microsoft Graph API](https://docs.microsoft.com/graph/)

---

## Community

- [Expo on GitHub](https://github.com/expo/expo)
- [Discord community](https://chat.expo.dev)

---

## Security Notes

- Never commit `.env.local` to version control
- Store Azure credentials securely
- Use separate email for sending (e.g., `noreply@weels.ai`)
- Monitor function logs regularly
- Set calendar reminder for client secret expiration

---

## Cost Estimate

**Azure Function (Consumption Plan):**
- First 1 million executions/month: FREE
- Estimated cost for 1,000 support emails/month: ~$0.00

**Microsoft 365:** Included in existing subscription

---

## Support

For issues or questions:
1. Check Azure Function logs in Azure Portal
2. Verify all environment variables are set correctly
3. Ensure API permissions are granted with admin consent
4. Check that sender email has a valid mailbox

---

## License

This project is part of Weels.