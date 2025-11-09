import React, { useMemo, useEffect } from 'react';
import { io } from 'socket.io-client';

const SocketContext = React.createContext(null);

export const useSocket = () => {
    return React.useContext(SocketContext);
}

export const SocketProvider = (props) => {
    const socket = useMemo(() => io('http://localhost:8001', {
        withCredentials: true,
        transports: ['websocket']
    }), []);

    // Add connection logging for debugging
    useEffect(() => {
        console.log('Socket Provider mounted');
        
        const handleConnect = () => {
            console.log('Socket connected:', socket.id);
        };
        
        const handleDisconnect = () => {
            console.log('Socket disconnected');
        };

        socket.on('connect', handleConnect);
        socket.on('disconnect', handleDisconnect);

        return () => {
            socket.off('connect', handleConnect);
            socket.off('disconnect', handleDisconnect);
        };
    }, [socket]);

    return (
        <SocketContext.Provider value={{ socket }}>
            {props.children}
        </SocketContext.Provider>
    );
};