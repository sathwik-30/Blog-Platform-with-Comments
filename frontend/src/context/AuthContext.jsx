import { createContext,useState } from "react";

export const AuthContext=createContext();

function AuthProvider({children})
{
    const [a,b]=useState(
        localStorage.getItem("token")||""
    );

    const login=(c)=>
    {
        localStorage.setItem(
            "token",
            c
        );

        b(c);
    };

    const logout=()=>
    {
        localStorage.removeItem(
            "token"
        );

        b("");
    };

    return(
        <AuthContext.Provider
            value={{
                token:a,
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export default AuthProvider;