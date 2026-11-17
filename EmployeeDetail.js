import React from 'react';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import './EmployeeForm.css';

function EmployeeDetail() {
  const { id } = useParams();
  const employees = useSelector((state) => state.employees);

  const employee = employees.find(
    (employee) => employee.EmployeeId === parseInt(id, 10)
  );
  const { EmployeeId, name, email, title, department } = employee || {};

  return (
    <div className="employee-detail">
      <table>
        <tbody>
          <tr>
            <td><label>Employee ID: </label></td>
            <td>{EmployeeId}</td>
          </tr>
          <tr>
            <td><label>Name: </label></td>
            <td>{name}</td>
          </tr>
          <tr>
            <td><label>Email: </label></td>
            <td>{email}</td>
          </tr>
          <tr>
            <td><label>Job Title: </label></td>
            <td>{title}</td>
          </tr>
          <tr>
            <td><label>Department: </label></td>
            <td>{department}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeDetail;
