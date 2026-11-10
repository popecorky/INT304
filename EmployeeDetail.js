import React from 'react';
import { useParams } from 'react-router-dom';
import './EmployeeForm.css';

function EmployeeDetail(props) {

  const { id } = useParams();


  const employee = props.employees.find(
    (employee) => employee.EmployeeId === parseInt(id, 10)
  );
  const { EmployeeId, name, email, title, department } = employee || {}; // fallback if employee is undefined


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
