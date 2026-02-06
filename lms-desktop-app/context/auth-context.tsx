'use client'
import React, {createContext, useContext, useEffect,useState} from "react";
import { useRouter, usePathname } from "next/navigation";
import { authService } from "@/utils/auth-service";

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
       const intializeAuth = async () => {
            const token = localStorage.getItem('token');
            const isStaticPublicPage = ['/','/signup','/forgot-password'].includes(pathname);
            const isResetPasswordPage = pathname.startsWith('/reset-password');
            const isPublicPage = isResetPasswordPage || isStaticPublicPage;

            if (token){
                try{
                    const userData = await authService.getMe();
                    setUser(userData);
                    if (isPublicPage){
                        router.push('/dashboard');
                    }
                }catch(err){
                    console.log("Auth Validation Failed",err);
                    localStorage.removeItem('token');
                    setUser(null);
                    if (!isPublicPage) router.push('/');
                }

            }else{
                if(!isPublicPage){
                    router.push('/')
                }
            }
            setLoading(false);
       }
       intializeAuth();

    },[pathname])

    return(
        <AuthContext.Provider value={{user, setUser, logout, loading}}>
            {loading ? (
                <div className="h-screen w-screen flex items-center justify-center bg-white">
                     <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-black"></div>
                </div>
            ) : (
                children
            ) }
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext)
