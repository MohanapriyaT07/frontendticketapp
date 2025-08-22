import { BrowserRouter, Routes, Route } from "react-router-dom";
import UserLogin from "./components/UserLogin";
import UserRegister from "./components/UserRegister";
import AdminLogin from "./components/AdminLogin";
import MovieList from "./components/MovieList";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<UserLogin />} />
        <Route path="/user/register" element={<UserRegister/>} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/movies" element={<MovieList />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
