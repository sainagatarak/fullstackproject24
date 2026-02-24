import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [role, setRole] = useState('user'); // 'user' or 'admin'
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [user, setUser] = useState({
        name: 'Guest',
        email: '',
        avatar: '👤',
    });

    const toggleRole = () => {
        setRole((prev) => (prev === 'user' ? 'admin' : 'user'));
    };

    const login = (userData) => {
        setUser({
            name: userData.name || 'User',
            email: userData.email || '',
            avatar: '👤',
        });
        setIsLoggedIn(true);
    };

    const logout = () => {
        setUser({ name: 'Guest', email: '', avatar: '👤' });
        setIsLoggedIn(false);
        setRole('user');
    };

    const isAdmin = role === 'admin';

    return (
        <AuthContext.Provider value={{ role, user, isAdmin, isLoggedIn, toggleRole, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
