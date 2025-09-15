import { appContext } from '@/contexts/AppContext'
import { useContext } from 'react'

const useApp = () => {
    const context = useContext(appContext);
    if (!context) {
        throw new Error('Appcontext used inside an App Provider');
    }
    return context;
}

export default useApp;