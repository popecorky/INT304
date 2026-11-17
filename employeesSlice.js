import { createSlice } from '@reduxjs/toolkit';

const loadEmployees = () => {
  const saved = localStorage.getItem('employees');
  return saved ? JSON.parse(saved) : [];
};

const employeesSlice = createSlice({
  name: 'employees',
  initialState: loadEmployees(),
  reducers: {
    addEmployee: (state, action) => {
      state.push({ ...action.payload, EmployeeId: Date.now() });
    },
    deleteEmployees: (state, action) => {
      return state.filter((employee) => !action.payload.includes(employee.EmployeeId));
    },
  },
});

export const { addEmployee, deleteEmployees } = employeesSlice.actions;
export default employeesSlice.reducer;
