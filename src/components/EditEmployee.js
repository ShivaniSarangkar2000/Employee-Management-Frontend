import React, { useState } from 'react';
import axios from 'axios';

function EditEmployee({ employee, fetchEmployees, cancelEdit }) {
  const [name, setName] = useState(employee.name);
  const [email, setEmail] = useState(employee.email);
  const [department, setDepartment] = useState(employee.department);
  const [salary, setSalary] = useState(employee.salary);

  const handleUpdate = (e) => {
    e.preventDefault();
    axios.put(`http://localhost:8080/api/employees/${employee.id}`, {
      name,
      email,
      department,
      salary: Number(salary)
    })
    .then(() => {
      fetchEmployees();
      cancelEdit();
    })
    .catch(error => console.error(error));
  };

  return (
    <form onSubmit={handleUpdate} style={{ marginBottom: '20px' }}>
      <h3>Edit Employee</h3>
      <input type="text" value={name} onChange={e => setName(e.target.value)} required />
      <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
      <input type="text" value={department} onChange={e => setDepartment(e.target.value)} required />
      <input type="number" value={salary} onChange={e => setSalary(e.target.value)} required />
      <button type="submit">Update</button>
      <button type="button" onClick={cancelEdit}>Cancel</button>
    </form>
  );
}

export default EditEmployee;
