'use client'
import React, {createContext, useContext, useEffect,useState} from "react";
import { useRouter, usePathname } from "next/navigation";

const AuthContext = createContext(null);

export function AuthProvider ({children}:{children: React.ReactNode}) {
    const [user,setUser] = useState(null);
    const [loading,setLoading] = useState<boolean>(true);
    const router =  useRouter();
    const pathname = usePathname();

    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
        router.push('/');
    }

    useEffect(() => {
        const token = localStorage.getItem('token');
        const isStaticPublicPage = ['/','/signup','/forgot-password'].includes(pathname);
        const isResetPasswordPage = pathname.startsWith('/reset-password');

        const isPublicPage = isResetPasswordPage || isStaticPublicPage;
        if (!isPublicPage && !token){
            router.push('/')
        }else if (token && isPublicPage){
            router.push('/dashboard')
        }
        setLoading(false);
    },[pathname])

    return(
        <AuthContext.Provider value={{user, setUser, logout, loading}}>
            {!loading && children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext)
