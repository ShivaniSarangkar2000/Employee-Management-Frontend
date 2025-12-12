import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AddEmployee from './AddEmployee';
import EditEmployee from './EditEmployee';

function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [editingEmployee, setEditingEmployee] = useState(null);

  const fetchEmployees = () => {
    axios.get('http://localhost:8080/api/employees')
      .then(response => setEmployees(response.data))
      .catch(error => console.error(error));
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleDelete = (id) => {
    if(window.confirm("Are you sure you want to delete this employee?")) {
      axios.delete(`http://localhost:8080/api/employees/${id}`)
        .then(() => fetchEmployees())
        .catch(error => console.error(error));
    }
  };

  const handleEditClick = (employee) => {
    setEditingEmployee(employee);
  };

  const handleCancelEdit = () => {
    setEditingEmployee(null);
  };

  return (
    <div>
      <h2>Employee Management</h2>
      {!editingEmployee && <AddEmployee fetchEmployees={fetchEmployees} />}
      {editingEmployee && (
        <EditEmployee
          employee={editingEmployee}
          fetchEmployees={fetchEmployees}
          cancelEdit={handleCancelEdit}
        />
      )}
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Email</th><th>Department</th><th>Salary</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map(emp => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.name}</td>
              <td>{emp.email}</td>
              <td>{emp.department}</td>
              <td>{emp.salary}</td>
              <td className="actions">
  <button onClick={() => handleEditClick(emp)}>Edit</button>
  <button className="delete" onClick={() => handleDelete(emp.id)}>Delete</button>
</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeList;
