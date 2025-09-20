// authConfig.ts
import { Platform } from 'react-native';

export const createMSALClient = () => {
  if (Platform.OS === "web") {
    const { PublicClientApplication } = require("@azure/msal-browser");
    return new PublicClientApplication({
      auth: {
        clientId: "dd8a3171-2c00-4634-a456-31f97fe75b1d",
        authority: "https://login.microsoftonline.com/92b22203-ef86-4ce0-8bb6-1b42b4f9966f",
        redirectUri: "http://localhost:19006",
      },
      cache: {
        cacheLocation: "localStorage",
        storeAuthStateInCookie: true,
      },
    });
  } else {
    const { MSALClient } = require("react-native-msal");
    return new MSALClient({
      clientId: "dd8a3171-2c00-4634-a456-31f97fe75b1d",
      authority: "https://login.microsoftonline.com/92b22203-ef86-4ce0-8bb6-1b42b4f9966f",
    });
  }
};