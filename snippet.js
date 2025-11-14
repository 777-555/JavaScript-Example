<!-- A simple table structure to display the dynamic data -->

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Update Table Example</title>
</head>
<body>

  <h2>Dynamic Table Update</h2>
  <table id="dataTable" border="1">
    <thead>
      <tr>
        <th>Name</th>
        <th>Age</th>
        <th>City</th>
      </tr>
    </thead>
    <tbody>
      <!-- This section populated dynamically -->
    </tbody>
  </table>

  <!-- Input fields for user to add new rows -->
  <input type="text" id="nameInput" placeholder="Enter Name" />
  <input type="number" id="ageInput" placeholder="Enter Age" />
  <input type="text" id="cityInput" placeholder="Enter City" />
  <button onclick="addRow()">Add Row</button>

  <script>
    // The addRow function is triggered when the "Add Row" button is clicked
    function addRow() {

      const name = document.getElementById('nameInput').value;
      const age = document.getElementById('ageInput').value;
      const city = document.getElementById('cityInput').value;

      // If all fields are filled, proceed to add the new row
      if (name && age && city) {

        const table = document.getElementById('dataTable').getElementsByTagName('tbody')[0];

        const row = table.insertRow();

        row.insertCell(0).textContent = name;  
        row.insertCell(1).textContent = age; 
        row.insertCell(2).textContent = city; 

        // After the row is added, clear the input fields for the next entry
        document.getElementById('nameInput').value = '';
        document.getElementById('ageInput').value = '';
        document.getElementById('cityInput').value = '';
      } else {
        alert("Please fill in all fields.");
      }
    }
  </script>

</body>
</html>
