import { Configuration } from "@azure/msal-browser";

export const msalConfig: Configuration = {
  auth: {
    clientId: "18784798-ac13-456f-943a-5b9d17b84a7e",
    authority: "https://login.microsoftonline.com/0746f4cd-a5bd-40e9-a551-44f9aaa8c329",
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