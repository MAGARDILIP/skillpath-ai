import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { setCredentials, setLoading, logout } from "../store/slices/authSlice";
import { loginUser, registerUser, logoutUser } from "../api/authApi";

const useAuth = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, isAuthenticated, loading } = useSelector((state) => state.auth);

  const register = async (formData) => {
    dispatch(setLoading(true));
    try {
      const res = await registerUser(formData);
      dispatch(setCredentials(res.data.data));
      toast.success("Account created successfully!");
      navigate("/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
    } finally {
      dispatch(setLoading(false));
    }
  };

  const login = async (formData) => {
    dispatch(setLoading(true));
    try {
      const res = await loginUser(formData);
      dispatch(setCredentials(res.data.data));
      toast.success("Welcome back!");
      navigate("/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    } finally {
      dispatch(setLoading(false));
    }
  };

  const handleLogout = async () => {
    try {
      await logoutUser();
    } finally {
      dispatch(logout());
      navigate("/login");
      toast.success("Logged out successfully");
    }
  };

  return { user, isAuthenticated, loading, register, login, handleLogout };
};

export default useAuth;