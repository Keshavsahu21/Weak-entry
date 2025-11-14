const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const weeks = ["All", "1st", "2nd", "3rd", "4th", "5th"];
const tbody = document.querySelector("#calendarTable tbody");
const halfWorkingCheckbox = document.getElementById("halfWorkingCheckbox");

let activeDropdown = null; 

function createDropdown() {
  const select = document.createElement("select");
  select.className = "dropdown";
  select.innerHTML = `
    <option value="Full Day">Full Day</option>
    <option value="1st Half">1st Half</option>
    <option value="2nd Haf">2nd Half</option>
  `;
  return select;
}

function renderTable(showDropdowns = false) {
  tbody.innerHTML = "";

  days.forEach((day) => {
    const tr = document.createElement("tr");
    const dayCell = document.createElement("td");
    dayCell.textContent = day;
    tr.appendChild(dayCell);

    
    const checkboxes = [];

    for (let i = 0; i < 6; i++) {
      const td = document.createElement("td");
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.className = "day-checkbox";
      td.appendChild(checkbox);

      
      let dropdown = null;
      if (showDropdowns) {
        dropdown = createDropdown();
        dropdown.style.display = "none";
        td.appendChild(dropdown);

        checkbox.addEventListener("change", () => {
          
          if (activeDropdown && activeDropdown !== dropdown) {
            activeDropdown.style.display = "none";
          }

          if (checkbox.checked) {
            dropdown.style.display = "block";
            activeDropdown = dropdown;
          } else {
            dropdown.style.display = "none";
            if (activeDropdown === dropdown) activeDropdown = null;
          }
        });
      }

      td.classList.add("cell");
      tr.appendChild(td);
      checkboxes.push(checkbox);
    }

    const allCheckbox = checkboxes[0];
    allCheckbox.addEventListener("change", () => {
      const state = allCheckbox.checked;
      for (let i = 1; i < checkboxes.length; i++) {
        checkboxes[i].checked = state;
      }
    });

    tbody.appendChild(tr);
  });
}

renderTable(false);

halfWorkingCheckbox.addEventListener("change", (e) => {
  renderTable(e.target.checked);
});
