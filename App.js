import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import EmployeeForm from './EmployeeForm';
import EmployeeList from './EmployeeList';
import EmployeeDetail from './EmployeeDetail';
import { addEmployee } from './employeesSlice';

function App() {
  const employees = useSelector((state) => state.employees);
  const dispatch = useDispatch();

  const saveData = () => {
    localStorage.setItem('employees', JSON.stringify(employees));
  };

  return (
    <BrowserRouter>
      <div className="App">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <EmployeeForm onSubmit={(employee) => dispatch(addEmployee(employee))} />
                <EmployeeList />
                <button onClick={saveData}>Save Data</button>
              </>
            }
          />
          <Route path="/employees/:id" element={<EmployeeDetail />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
