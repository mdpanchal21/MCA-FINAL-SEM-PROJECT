
import React, { createContext, useContext, useState, useEffect } from 'react';
import { toast } from 'sonner';
import {registerApi,loginApi,logoutApi, isMeApi, updateAdminApi, deleteAdminApi} from "../api/auth.tsx";

type User = {
  id: string;
  name: string;
  email: string;
  emailNotificationsEnabled: boolean;
};

type AuthContextType = {
  user: User | null;
  isLoading: boolean;
  isAuthChecking: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  isAuthenticated: boolean;
  updateUser: (updatedUser: User) => Promise<boolean>;
  deleteUser: () => Promise<boolean>;
};

const AuthContext = createContext<AuthContextType | null>(null);

//export AuthContext using useContext and make it custome hook 
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isAuthChecking, setIsAuthChecking] = useState(true);

  const getErrorMessage = (error: unknown, fallback: string): string => {
    if (error instanceof Error && error.message) {
      return error.message;
    }

    return fallback;
  };

  useEffect(() => {
    //checked user is Logged in or not if yes then set user details in user(setUser)
    isMeApi()
      .then((response)=>{
        setUser({
          id: response.id,
          name: response.name,
          email:response.email,
          emailNotificationsEnabled: response.emailNotificationsEnabled !== false,
        });
      }).catch(()=>{
        console.log("something want wrong");
      }).finally(()=>{
        setIsAuthChecking(false);
      });

  }, []);
 
  //done
  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    
    try {
      const response = await loginApi({
        email,password
      });
      
      const newUser = {
        id: response.id,
        name: response.name,
        email: response.email,
        emailNotificationsEnabled: response.emailNotificationsEnabled !== false,
      };
      
      setUser(newUser);
      localStorage.setItem('pocketplus_user', JSON.stringify(newUser));
      toast.success('Logged in successfully');
      return true;
    } catch (error: unknown) {
      toast.error(getErrorMessage(error, 'Failed to login'));
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  //done
  const register = async (name: string, email: string, password: string): Promise<boolean> => {
    if (!email.includes('@') || password.length < 6 || !name.trim()) {
      toast.error('Invalid registration information');
      return false;
    }

    setIsLoading(true);
    try {
      await registerApi({
        name,email,password
      });
      
      toast.success('Account created successfully');
      return true;
    } catch (error: unknown) {
      console.error('Registration error:', error);
      toast.error(getErrorMessage(error, 'Failed to create account'));
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  //done
  const logout = async() => {
    try {
      await logoutApi();
      setUser(null);
      toast.success('Logged out successfully');
    } catch (error: unknown) {
      toast.success('Logged out faild');
    }
  };

  // Add the missing updateUser method
  const updateUser = async (updatedUser: User): Promise<boolean> => {
    setIsLoading(true);
    try {
     await updateAdminApi({
      name:updatedUser.name,
      email:updatedUser.email,
      emailNotificationsEnabled: updatedUser.emailNotificationsEnabled,
     });
     
      setUser(updatedUser);
      toast.success('Profile updated successfully');
      return true;
    } catch (error: unknown) {
      toast.error(getErrorMessage(error, 'Failed to update profile'));
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  // Add the missing deleteUser method
  const deleteUser = async (): Promise<boolean> => {
    setIsLoading(true);
    try {
      await deleteAdminApi();
      setUser(null);
      toast.success('Account deleted successfully');
      return true;
    } catch (error: unknown) {
      toast.error(getErrorMessage(error, 'Failed to delete account'));
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthChecking,
        login,
        register,
        logout,
        isAuthenticated: !!user,
        updateUser,
        deleteUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
