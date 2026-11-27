
function addStudent() {
    let name = document.getElementById("name").value;
    let dept = document.getElementById("dept").value;

    if (name === "" || dept === "") {
        alert("Please enter all details");
        return;
    }

    let li = document.createElement("li");

    li.textContent = name + " - " + dept;

    document.getElementById("studentList").appendChild(li);

    document.getElementById("name").value = "";
    document.getElementById("dept").value = "";
}
