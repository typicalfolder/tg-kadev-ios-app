import { useContext } from 'react';
import { ProxyContext } from './ProxyProvider';

export const useProxy = () => {
    const context = useContext(ProxyContext);
    if (!context) {
        throw new Error('useProxy must be used within ProxyProvider');
    }
    return context;
};
