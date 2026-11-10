import React, { useState } from 'react';
import { BrowserRouter, Switch, Route } from 'react-router-dom';
import EmployeeForm from './EmployeeForm';
import EmployeeList from './EmployeeList';
import EmployeeDetail from './EmployeeDetail';

function App() {
  // start from whatever is already saved in local storage, if anything
  const [employees, setEmployees] = useState(() => {
    const saved = localStorage.getItem('employees');
    return saved ? JSON.parse(saved) : [];
  });

  // add a new employee to the employees array, assigning it a unique id
  const addEmployee = (employee) => {
    const employeeWithId = { ...employee, EmployeeId: Date.now() };
    setEmployees([...employees, employeeWithId]);
  };

  // save the employees array to local storage
  const saveData = () => {
    localStorage.setItem('employees', JSON.stringify(employees));
  };

  return (
    <BrowserRouter>
      <div className="App">
        <Switch>
          <Route path="/employees/:id">
            <EmployeeDetail employees={employees} />
          </Route>
          <Route exact path="/">
            <EmployeeForm onSubmit={addEmployee} />
            <EmployeeList employees={employees} />
            <button onClick={saveData}>Save Data</button>
          </Route>
        </Switch>
      </div>
    </BrowserRouter>
  );
}

export default App;
