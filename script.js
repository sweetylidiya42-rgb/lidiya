document.getElementById("year").textContent = new Date().getFullYear();

// Fade sections in while scrolling
if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const watcher = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) e.target.classList.add("show");
  }));
  document.querySelectorAll("main > section:not(.hero)").forEach(s => watcher.observe(s));
}

// Inside the Claude preview, plain download links are blocked, so save the file this way instead.
// On your computer or GitHub Pages the normal link is used.
const resumeData = "JVBERi0xLjQKJZOMi54gUmVwb3J0TGFiIEdlbmVyYXRlZCBQREYgZG9jdW1lbnQgKG9wZW5zb3VyY2UpCjEgMCBvYmoKPDwKL0YxIDIgMCBSIC9GMiAzIDAgUgo+PgplbmRvYmoKMiAwIG9iago8PAovQmFzZUZvbnQgL0hlbHZldGljYSAvRW5jb2RpbmcgL1dpbkFuc2lFbmNvZGluZyAvTmFtZSAvRjEgL1N1YnR5cGUgL1R5cGUxIC9UeXBlIC9Gb250Cj4+CmVuZG9iagozIDAgb2JqCjw8Ci9CYXNlRm9udCAvSGVsdmV0aWNhLUJvbGQgL0VuY29kaW5nIC9XaW5BbnNpRW5jb2RpbmcgL05hbWUgL0YyIC9TdWJ0eXBlIC9UeXBlMSAvVHlwZSAvRm9udAo+PgplbmRvYmoKNCAwIG9iago8PAovQ29udGVudHMgOCAwIFIgL01lZGlhQm94IFsgMCAwIDU5NS4yNzU2IDg0MS44ODk4IF0gL1BhcmVudCA3IDAgUiAvUmVzb3VyY2VzIDw8Ci9Gb250IDEgMCBSIC9Qcm9jU2V0IFsgL1BERiAvVGV4dCAvSW1hZ2VCIC9JbWFnZUMgL0ltYWdlSSBdCj4+IC9Sb3RhdGUgMCAvVHJhbnMgPDwKCj4+IAogIC9UeXBlIC9QYWdlCj4+CmVuZG9iago1IDAgb2JqCjw8Ci9QYWdlTW9kZSAvVXNlTm9uZSAvUGFnZXMgNyAwIFIgL1R5cGUgL0NhdGFsb2cKPj4KZW5kb2JqCjYgMCBvYmoKPDwKL0F1dGhvciAoXChhbm9ueW1vdXNcKSkgL0NyZWF0aW9uRGF0ZSAoRDoyMDI2MTIyOTEzNDAzMyswMCcwMCcpIC9DcmVhdG9yIChcKHVuc3BlY2lmaWVkXCkpIC9LZXl3b3JkcyAoKSAvTW9kRGF0ZSAoRDoyMDI2MTIyOTEzNDAzMyswMCcwMCcpIC9Qcm9kdWNlciAoUmVwb3J0TGFiIFBERiBMaWJyYXJ5IC0gXChvcGVuc291cmNlXCkpIAogIC9TdWJqZWN0IChcKHVuc3BlY2lmaWVkXCkpIC9UaXRsZSAoTGlkaXlhIFJlc3VtZSkgL1RyYXBwZWQgL0ZhbHNlCj4+CmVuZG9iago3IDAgb2JqCjw8Ci9Db3VudCAxIC9LaWRzIFsgNCAwIFIgXSAvVHlwZSAvUGFnZXMKPj4KZW5kb2JqCjggMCBvYmoKPDwKL0ZpbHRlciBbIC9BU0NJSTg1RGVjb2RlIC9GbGF0ZURlY29kZSBdIC9MZW5ndGggMTAzNQo+PgpzdHJlYW0KR2F1MEJoZklMMiY6V2ZHZkxPWmNcWCJlKmg3JiVfL1kwOHQoMiomUVk0blNrIW43TTEtZC89YHBLYnM2UmcpVkhqK0NiSz0/Z3VEckg+VUYjWG5HMm1ecSpPU0VLRCxNPyc/MzA3Zz9oNiUwOTBxPDRGX0ghISgkQEVNLS5WSEpkPEUkP1EpUTo7OUwxOCxSMSZDTGpwSjZAbFkpIzdTXi9UJmltImQ0JjsuSUFbTS8uTj5OLTZwUzhOM0FMQzQ4bzxQWUU2TVBoZ1YrYidWRm1kLmhcIi81bl5fYmtEa2JfMGE6J086dCpfW3BpPTk7SUxVZEgrXmVCWiMlVFtecFM3MUVjQjokXzVASEEyNGEjVUdSVkpoL29RdHBXMTRhZSJoWWlxcWNZbDpMZ1VbRCRCLUVnQCZxJioyMysvKCFzJSspZiVzJUFtRnA8cUNLZStoMi8lWXVxaztbUyxNbj43UmcvN29wJiNkb0ssOSlQamkqUDhsT0JcXWJISUhgdFFKQl0oVyk5VE5IdDZWSTFRa3RNUGxZaT5FPzUjXj5OJT5xQmxUWDFVYicsJHIyaTdYREchcDM2OCskPDNFRiFMNzlebktXcT8uR1pCTSkjUCEoQ05yU203b2oiUyllNFhTXWpiUTdeMmImSUQnPlRkOmhYTzo6VCxeXktdWF9DdDcxQjg/QGpOQHA8UGBtTzhNISJVSFJcSk5jPiQ8QWY0ckhGXy1LZVpPUUhgVWA/QUooQzFvVmJSNWs5QkVGKixnJSxBRWczQFw6bUtocVtlKTAvQWkqYS5kVCRORSZXKiNLLDw8PUB1QissdGxuK2sncil1TUtkbTRsTlhAOFNCXGJCai5kQEhpX0Y0REdiKjcyJ0hXMGUoPmI9VVlcaFFdXVJGMSluMj5jRypQY0tyI2lIYFxualF0ZEQxMGdOKScuRW1uPDMkJFw+cWw2YlAwRDNndD9nTSMmcERhRiwqOUVlJFxgX0FpdVVtNyElPSlZQy1bOG8yZGwjNFBYY1NYOjI7YVdxYypqPDRaIUg+bS1Va2tqVk5pLTpfI1M/WSpaWkZWaSpfOGE3cSpkNk5eRl5YXVcralAwQk9UNGNYalpDXz46WVZORi1VLCNoRD8yKm9fXylbKUApLHQ0ZTlAWlNsJ2FlcHAlZzg6Pk5cKS1vPjlTLnBAITpiRkduYE9SKDhEWks5cDosTmM4cm9pR1pkUl44RyssU1NPQk5QbU1BLGdwLVFyPm9BYzhaOWghO0tGSjYvVi42RU5IVSttTzE/KEA8aFtVLjJYS1ltNVREJCZBSiE3cjQjWjF1YSpXWClFP21yVldROidHLXBDTUU+MkRqP0RhbzowOCxJMFdLKSw0NX4+ZW5kc3RyZWFtCmVuZG9iagp4cmVmCjAgOQowMDAwMDAwMDAwIDY1NTM1IGYgCjAwMDAwMDAwNjEgMDAwMDAgbiAKMDAwMDAwMDEwMiAwMDAwMCBuIAowMDAwMDAwMjA5IDAwMDAwIG4gCjAwMDAwMDAzMjEgMDAwMDAgbiAKMDAwMDAwMDUyNCAwMDAwMCBuIAowMDAwMDAwNTkyIDAwMDAwIG4gCjAwMDAwMDA4NzIgMDAwMDAgbiAKMDAwMDAwMDkzMSAwMDAwMCBuIAp0cmFpbGVyCjw8Ci9JRCAKWzxjNzMxMzJkYmZhYTc4MTdjMmNkMjEzNWUzMWQ1MTE2Yz48YzczMTMyZGJmYWE3ODE3YzJjZDIxMzVlMzFkNTExNmM+XQolIFJlcG9ydExhYiBnZW5lcmF0ZWQgUERGIGRvY3VtZW50IC0tIGRpZ2VzdCAob3BlbnNvdXJjZSkKCi9JbmZvIDYgMCBSCi9Sb290IDUgMCBSCi9TaXplIDkKPj4Kc3RhcnR4cmVmCjIwNTcKJSVFT0YK";
if (window.claude && window.claude.use) {
  window.claude.use("downloads").then(downloads => {
    if (!downloads) return;
    document.querySelectorAll("a[download]").forEach(link => link.addEventListener("click", e => {
      e.preventDefault();
      const bytes = Uint8Array.from(atob(resumeData), c => c.charCodeAt(0));
      downloads.save({ filename: "Lidiya_Resume.pdf", data: new Blob([bytes], { type: "application/pdf" }) })
        .catch(() => { link.textContent = "Download didn’t start. Try again"; });
    }));
  });
}

// Light / dark mode: follows the device at first, then remembers your choice
const themeButton = document.getElementById("theme");
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeButton.textContent = theme === "dark" ? "☀️ Light" : "🌙 Dark";
}
let saved;
try { saved = localStorage.getItem("theme"); } catch (e) {}
setTheme(saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
themeButton.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  setTheme(next);
  try { localStorage.setItem("theme", next); } catch (e) {}
});
