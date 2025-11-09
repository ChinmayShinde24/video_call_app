import React, { useEffect } from 'react'
import { useSocket } from '../context/Socket';

const Room = () => {

    const {socket} = useSocket();

    const handleNewUserJoined = (data) => {
        const {emailId} = data
        console.log('Join user',emailId)
        console.log('data',data)
    }

    useEffect(()=>{
        socket.on('user-joined' , handleNewUserJoined)
    },[socket])

    return(
        <div>
            Room page
        </div>
    )
}
export default Room;