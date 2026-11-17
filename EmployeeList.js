import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { deleteEmployees } from './employeesSlice';
import './EmployeeForm.css';

function EmployeeList() {
  const employees = useSelector((state) => state.employees);
  const dispatch = useDispatch();
  const [selectedIds, setSelectedIds] = useState([]);
  const [departmentFilter, setDepartmentFilter] = useState('All');

  useEffect(() => {
    setSelectedIds((prev) =>
      prev.filter((id) => employees.some((employee) => employee.EmployeeId === id))
    );
  }, [employees]);

  const departments = Array.from(
    new Set(employees.map((employee) => employee.department).filter(Boolean))
  );

  const visibleEmployees =
    departmentFilter === 'All'
      ? employees
      : employees.filter((employee) => employee.department === departmentFilter);

  const toggleOne = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((selectedId) => selectedId !== id) : [...prev, id]
    );
  };

  const toggleAll = (event) => {
    const visibleIds = visibleEmployees.map((employee) => employee.EmployeeId);
    setSelectedIds((prev) =>
      event.target.checked
        ? Array.from(new Set([...prev, ...visibleIds]))
        : prev.filter((id) => !visibleIds.includes(id))
    );
  };

  const handleDelete = () => {
    dispatch(deleteEmployees(selectedIds));
    setSelectedIds([]);
  };

  const allSelected =
    visibleEmployees.length > 0 &&
    visibleEmployees.every((employee) => selectedIds.includes(employee.EmployeeId));

  return (
    <div className="employee-list">
      <h1>Employee List</h1>

      <select
        className="department-filter"
        value={departmentFilter}
        onChange={(event) => setDepartmentFilter(event.target.value)}
      >
        <option value="All">All Departments</option>
        {departments.map((department) => (
          <option key={department} value={department}>
            {department}
          </option>
        ))}
      </select>

      <label className="select-all">
        <input type="checkbox" checked={allSelected} onChange={toggleAll} />
        Select all
      </label>

      <ul>
        {visibleEmployees.map((employee) => (
          <li key={employee.EmployeeId} className="employee-card">
            <div
              className="employee-checkbox-zone"
              onClick={(event) => {
                event.preventDefault();
                toggleOne(employee.EmployeeId);
              }}
            >
              <input
                type="checkbox"
                checked={selectedIds.includes(employee.EmployeeId)}
                onChange={() => toggleOne(employee.EmployeeId)}
                onClick={(event) => event.stopPropagation()}
              />
            </div>
            <Link to={`/employees/${employee.EmployeeId}`} className="employee-card-link">
              <span className="employee-card-name">{employee.name}</span>
              <span className="employee-card-department">Dept. {employee.department}</span>
            </Link>
          </li>
        ))}
      </ul>

      <button
        className="delete-button"
        onClick={handleDelete}
        disabled={selectedIds.length === 0}
      >
        Delete Selected
      </button>
    </div>
  );
}

export default EmployeeList;
