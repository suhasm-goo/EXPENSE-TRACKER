
import Signup from './components/Signup';
import Login from './components/Login';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Dashboard from './components/Dashboard';
import AddExpense from './components/AddExpense';
import ManageExpense from './components/ManageExpense';
import ExpenseReport from './components/ExpenseReport';
import ChangePassword from './components/ChangePassword';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/signup'          element={<Signup />} />
          <Route path='/login'           element={<Login />} />
          <Route path='/'                element={<Home />} />
          <Route path='/dashboard'       element={<Dashboard />} />
          <Route path='/add_expense'     element={<AddExpense />} />
          <Route path='/manage_expense'  element={<ManageExpense />} />
          <Route path='/expense_report'  element={<ExpenseReport />} />
          <Route path='/change_password' element={<ChangePassword />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
