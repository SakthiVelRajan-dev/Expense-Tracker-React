'use client';

import { Router } from '@/constants/AppConstants';
import { useRouter } from 'next/navigation';
import { createContext, Dispatch, ReactNode, SetStateAction, useEffect, useState } from 'react';

type AppContextProps = {
    isAuthenticated: boolean;
    setIsAuthenticated: Dispatch<SetStateAction<boolean>>;
}

export const appContext = createContext({} as AppContextProps);

const AppProvider = ({ children }: {children: ReactNode}) => {
    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
    const router = useRouter();

    useEffect(() => {
        if (!isAuthenticated) {
            router.push(Router.LOGIN);
        }
    }, []);

    return (
        <appContext.Provider value={{
            isAuthenticated,
            setIsAuthenticated
        }}>
            {children}
        </appContext.Provider>
    )
};

export default AppProvider;
