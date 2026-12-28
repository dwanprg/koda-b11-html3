const table = document.getElementById("data")
const formData = JSON.parse(window.localStorage.getItem("data")) || []

function td(text) {
  const td = document.createElement("td")
  td.textContent = text
  return td
}

formData.forEach((data, index) => {

  const tr = document.createElement("tr")

  tr.append(td(index + 1 + "."))
  tr.append(td(data.name))
  tr.append(td(data.age))
  if (data.gender === "l") {
    tr.append(td("L"))
  } else {
    tr.append(td("p"))
  }
  if (data.smoke === "t") {
    tr.append(td("No"))
  } else {
    tr.append(td("Yes"))
  }

  const allMerk = ["ggf", "ls", "m", "e"]

  allMerk.forEach((merk) => {
    if (data.smoke === "t") {
      tr.append(td("No"))
    } else {
      if (data.merk.includes(merk)) {
        tr.append(td("Yes"))
      } else {
        tr.append(td("No"))
      }
    }
  })
  table.append(tr)
});
