import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import AdminHome from '../pages/admin/AdminHome';
import ModeratorHome from '../pages/moderateurs/ModeratorHome';
import UserHome from '../pages/utilisateurs/UserHome';
import Login from '../pages/auth/Login';
import SignUp from '../pages/auth/SignUp';
import Utilisateurs from '../pages/admin/Utilisateurs';
import Participants from '../pages/admin/Participants';
import ForgotPassword from '../pages/auth/ForgotPassword';
import ConferenceUser from '../pages/utilisateurs/ConferenceUser';
import Sessions from '../pages/admin/Sessions';
import Conferences from '../pages/admin/Conferences';
import Conference from '../pages/moderateurs/Conferences';
import Session from '../pages/moderateurs/Sessions';
import Participant from '../pages/moderateurs/Participants';
import ProtectedRoute from './ProtectedRoute';
import ResetPassword from '../pages/auth/ResetPassword';
import VerifyCode from '../pages/auth/VerifyCode';

function Rout() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signUp" element={<SignUp />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/verify-code" element={<VerifyCode />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/admin_dashboard" element={<ProtectedRoute><AdminHome /></ProtectedRoute>}/>
        <Route path="/moderateur_dashboard" element={<ProtectedRoute><ModeratorHome /></ProtectedRoute>}/>
        <Route path="/user_dashboard" element={<ProtectedRoute><UserHome /></ProtectedRoute>}/>
        <Route path="/conference" element={<ProtectedRoute><Conferences /></ProtectedRoute>}/>
        <Route path="/conferences" element={<ProtectedRoute><Conference /></ProtectedRoute>}/>
        <Route path="/session" element={<ProtectedRoute><Sessions /></ProtectedRoute>}/>
        <Route path="/sessions" element={<ProtectedRoute><Session /></ProtectedRoute>}/>
        <Route path="/utilisateur" element={<ProtectedRoute><Utilisateurs /></ProtectedRoute>}/>
        <Route path="/participant" element={<ProtectedRoute><Participants /></ProtectedRoute>}/>
        <Route path="/participants" element={<ProtectedRoute><Participant /></ProtectedRoute>}/>
        <Route path="/conference_utilisateur" element={<ProtectedRoute><ConferenceUser /></ProtectedRoute>}/>
      </Routes>
    </Router>
  );
}

export default Rout;