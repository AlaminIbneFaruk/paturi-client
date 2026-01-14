import { useContext } from 'react';
import { AuthContext } from '../Context/createContext';

const useAuth = () => {
  const authInfo= useContext(AuthContext);
  return authInfo;
};

export default useAuth;