import React, { useState } from 'react';
import axios from 'axios';

function AddEmployee({ fetchEmployees }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState('');
  const [salary, setSalary] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:8080/api/employees', {
        name,
        email,
        department,
        salary: Number(salary)
      });
      setName('');
      setEmail('');
      setDepartment('');
      setSalary('');
      fetchEmployees();
    } catch (error) {
      console.error("Error adding employee:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
      <h3>Add Employee</h3>
      <input type="text" placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
      <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
      <input type="text" placeholder="Department" value={department} onChange={e => setDepartment(e.target.value)} required />
      <input type="number" placeholder="Salary" value={salary} onChange={e => setSalary(e.target.value)} required />
      <button type="submit">Add Employee</button>
    </form>
  );
}

export default AddEmployee;
