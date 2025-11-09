import React, { useEffect, useState } from 'react';
import { useSocket } from '../context/Socket';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const { socket } = useSocket();
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [roomId, setRoomId] = useState('');

    // Debug socket connection
    useEffect(() => {
        console.log('Home component mounted');
        console.log('Socket connected:', socket?.connected);
        
        const handleConnect = () => {
            console.log('Socket connected in Home:', socket.id);
        };

        socket?.on('connect', handleConnect);
        
        return () => {
            socket?.off('connect', handleConnect);
        };
    }, [socket]);

    const handleRoomJoined = ({ roomId }) => {
        console.log('Navigating to room:', roomId);
        navigate(`/room/${roomId}`);
    };

    useEffect(() => {
        console.log('Setting up joined-room listener');
        socket?.on('joined-room', handleRoomJoined);
        
        return () => {
            socket?.off('joined-room', handleRoomJoined);
        };
    }, [socket, handleRoomJoined]);

    const handleRoomJoin = (e) => {
        e.preventDefault();
        if (!email || !roomId) {
            console.error('Email and Room ID are required');
            return;
        }
        console.log('Emitting join-room event with:', { email, roomId });
        socket.emit('join-room', { emailId: email, roomId });
    };
    

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                    <div className="p-8">
                        <div className="text-center mb-8">
                            <h1 className="text-3xl font-bold text-gray-800 mb-2">Video Connect</h1>
                            <p className="text-gray-600">Join or create a video call in seconds</p>
                        </div>
                        
                        <form onSubmit={handleRoomJoin} className="space-y-6">
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
                                    placeholder="your@email.com"
                                    value={email} 
                                    onChange={e => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                            
                            <div>
                                <label htmlFor="roomCode" className="block text-sm font-medium text-gray-700 mb-1">
                                    Room Code
                                </label>
                                <input
                                    type="text"
                                    id="roomCode"
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
                                    placeholder="Enter room code"
                                    value={roomId} 
                                    onChange={e => setRoomId(e.target.value)}
                                    required
                                />
                            </div>
                            
                            <button
                                type="submit"
                                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                                disabled={!email || !roomId}
                            >
                                Join Room
                            </button>
                        </form>
                        
                        <div className="mt-6 text-center">
                            <p className="text-sm text-gray-600">
                                Don't have a room? Just enter a code and we'll create one for you!
                            </p>
                        </div>
                    </div>
                    
                    <div className="bg-gray-50 px-8 py-4 text-center">
                        <p className="text-xs text-gray-500">
                            By joining, you agree to our Terms of Service and Privacy Policy
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;