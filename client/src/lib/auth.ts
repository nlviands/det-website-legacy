import { Configuration } from "@azure/msal-browser";

export const msalConfig: Configuration = {
  auth: {
    clientId: "18784798-ac13-456f-943a-5b9d17b84a7e",
    authority: "https://login.microsoftonline.com/e3dcf6a7-7dd6-4d03-9369-13b6255931a5",
    redirectUri: "https://c11a6619-816c-4a03-a38b-7d0e2424bb45-00-3jc1upiyc8rer.janeway.replit.dev/admin",
  },
  cache: {
    cacheLocation: "sessionStorage",
    storeAuthStateInCookie: false,
  },
};

export const loginRequest = {
  scopes: ["User.Read", "Group.Read.All"]
};