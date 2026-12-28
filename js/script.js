const formData = JSON.parse(window.localStorage.getItem("data")) || []
const form = document.querySelector("form")
form.addEventListener("submit", (event) => {

  event.preventDefault()
  const form = new FormData(event.target)
  const data = Object.fromEntries(form.entries())
  data.merk = form.getAll("merk")

  formData.push(data)
  window.localStorage.setItem("data", JSON.stringify(formData))
  window.location.href = "result.html"
  form.reset()
})
