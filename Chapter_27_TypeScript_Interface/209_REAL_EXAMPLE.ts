interface BasePageInterface {
    url: string;
    title: string;
}
interface LoginPageInterface extends BasePageInterface {
    usernameSelector: string;
    passwordSelector: string;
    loginButtonSelector: string;
    performLogin?: () => void;
    baseURL?: string;
    login?: () => void;
    navigate?: () => void;
}
interface FreeTrialPageInterface extends BasePageInterface {
    usernameSelector: string;
    submitButtonSelector: string;
    baseURL?: string;
}

let loginPage: LoginPageInterface = {
    url: "/login",
    title: "Login Page",
    usernameSelector: "#username",
    passwordSelector: "#password",
    loginButtonSelector: "#login-btn",
    baseURL: "https://example.com",
    login: () => { console.log('performing login'); },
    navigate: () => { console.log('navigating to login'); },
}

let freeTrialPage: FreeTrialPageInterface = {
    url: "/free-trial",
    title: "Free Page",
    usernameSelector: "#username",
    submitButtonSelector: "#submit",
}

console.log("URL:", loginPage.url);
console.log("Title:", loginPage.title);
console.log("Username field:", loginPage.usernameSelector);

console.log(" ------- ");


console.log("URL:", freeTrialPage.url);
console.log("Title:", freeTrialPage.title);
console.log("Username field:", freeTrialPage.usernameSelector);