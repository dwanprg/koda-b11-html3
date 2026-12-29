const table = $("#data")
const formData = JSON.parse(window.localStorage.getItem("data")) || []

function td(text) {
  const td = $("<td>")
  td.text(text)
  return td
}

formData.forEach((data, index) => {

  const tr = $("<tr>").addClass("even:bg-purple-100 hover:bg-gray-300")

  tr.append(td(index + 1 + "."), td(data.name), td(data.age))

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
  tr.find("td").addClass("py-2 px-2 border border-black text-center")
  tr.find("td:eq(1)").removeClass("text-center").addClass("text-left pl-3.5 capitalize")
  table.append(tr)
});
