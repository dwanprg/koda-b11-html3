const formData = JSON.parse(window.localStorage.getItem("data")) || []
$("#form").on("submit", function (e) {
  e.preventDefault()

  const data = { merk: [] }
  $(this).serializeArray().forEach((item) => {
    if (item.name === "merk") {
      data.merk.push(item.value)
    } else {
      data[item.name] = item.value
    }
  });

  if (data.smoke === "t") {
    data.merk = []
  }

  formData.push(data)
  window.localStorage.setItem("data", JSON.stringify(formData))
  this.reset()
  window.location.href = "result.html"
})
