import axios from "axios";
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";

export const authService = {
    async login(credentials: any) {
        const response = await axios.post(`${API_URL}/auth/login`,credentials);
        if (response.data.token){
            localStorage.setItem('token',response.data.token);
        }
        return response.data;
    },

    async signup(userData:any){
        const response = await axios.post(`${API_URL}/auth/signup`,userData);
        if (response.data.token){
            localStorage.setItem('token',response.data.token);
        }

        return response.data;
    },

    async forgotPassword(email:string){
        return await axios.post(`${API_URL}/auth/forgotpassword`, { email });
    },
    async resetPassword(token:string, passwordData:{password: string}){
        const response = await axios.patch(`${API_URL}/auth/resetpassword/${token}`, passwordData);
        if (response.data.token) {
            localStorage.setItem('token', response.data.token);
        }
        return response.data;
    },


    logout(){
        localStorage.removeItem('token');
        window.location.href = '/login'
    },

    getToken(){
        return localStorage.getItem('token');
    }
}

