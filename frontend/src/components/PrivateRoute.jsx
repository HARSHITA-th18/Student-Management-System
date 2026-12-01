import ProtectedRoute from './ProtectedRoute';

export default function PrivateRoute({ children, roles, allowedRoles }) {
  return <ProtectedRoute roles={roles || allowedRoles}>{children}</ProtectedRoute>;
}