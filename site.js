const languagePicker = document.querySelector("[data-language]");
const supported = Object.keys(dayWithinCopy);
const parameter = new URL(location.href).searchParams.get("lang");
const browserLanguage = navigator.languages.map((locale) => {
  const lower = locale.toLowerCase();
  if (lower.startsWith("zh")) return /hans|cn|sg/.test(lower) ? "zh-Hans" : "zh-Hant";
  return lower.split("-")[0];
}).find((locale) => supported.includes(locale));

function renderLanguage(language) {
  const copy = dayWithinCopy[language];
  document.documentElement.lang = language;
  languagePicker.value = language;
  for (const element of document.querySelectorAll("[data-copy]")) {
    element.textContent = copy[element.dataset.copy];
  }
  for (const link of document.querySelectorAll("a[href]")) {
    const url = new URL(link.href);
    url.searchParams.set("lang", language);
    link.href = url.href;
  }
  document.title = "DayWithin · " + copy[document.querySelector(".policy") ? "privacy" : "title.guide"];
}

languagePicker.addEventListener("change", () => {
  const url = new URL(location.href);
  url.searchParams.set("lang", languagePicker.value);
  if (location.protocol !== "file:") history.replaceState(null, "", url);
  renderLanguage(languagePicker.value);
});

renderLanguage(supported.includes(parameter) ? parameter : browserLanguage ?? "zh-Hant");
