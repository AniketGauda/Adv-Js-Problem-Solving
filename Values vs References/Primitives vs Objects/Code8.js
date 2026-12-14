// Problem - IV

let settings = { theme: "light" };
const getTheme = () => settings.theme;
const saved = settings;

settings.theme = "dark";
console.log(getTheme(), saved.theme);   // dark dark

settings = { theme: "blue" };
console.log(getTheme(), saved.theme);   // blue dark