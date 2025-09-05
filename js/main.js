var nameInput = document.getElementById("Name");
var urlInput = document.getElementById("URL");
var sitesList = JSON.parse(localStorage.getItem("Sites")) || [];
var titleRegex = /\w{3,20}/;
var urlRegex =
  /[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)/;
displayData();

function handelData() {
  webSites = {
    title: nameInput.value,
    siteUrl: urlInput.value,
  };

  if (titleRegex.test(nameInput.value) && urlRegex.test(urlInput.value)) {
    sitesList.push(webSites);
    localStorage.setItem("Sites", JSON.stringify(sitesList));
    reset();
    displayData();
  } else {
    let modal = new bootstrap.Modal(document.getElementById("errorModal"));
    modal.show();
  }
}

function displayData() {
  var temp = "";
  for (var i = 0; i < sitesList.length; i++) {
    temp +=
      `<tr>
         <td>` +
      (i + 1) +
      `</td>
            <td>` +
      sitesList[i].title +
      `</td>
            <td><button class="visit"><a target="_blank" href="https://` +
      sitesList[i].siteUrl +
      `"><i class="fa-solid fa-eye"></i> Visit</button></a> </td>
            <td><button onclick="deleteData(` +
      i +
      `)" class="delete btn btn-danger"><i class="fa-solid fa-trash del"></i> Delete</button></td>
      </tr>`;
  }

  document.getElementById("tableData").innerHTML = temp;
}

function deleteData(index) {
  sitesList.splice(index, 1);
  localStorage.setItem("Sites", JSON.stringify(sitesList));
  displayData();
}

function reset() {
  nameInput.value = "";
  urlInput.value = "";
}

function validateSiteData() {
  if (titleRegex.test(nameInput.value)) {
    nameInput.classList.add("is-valid");
    nameInput.classList.remove("is-invalid");
  } else {
    nameInput.classList.add("is-invalid");
    nameInput.classList.remove("is-valid");
  }
}

function validatUrl() {
  if (urlRegex.test(urlInput.value)) {
    urlInput.classList.add("is-valid");
    urlInput.classList.remove("is-invalid");
  } else {
    urlInput.classList.add("is-invalid");
    urlInput.classList.remove("is-valid");
  }
}
