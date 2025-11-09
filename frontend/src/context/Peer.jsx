import React from 'react';

const PeerContext = React.createContext(null)

export const PeerProvider = (props) => {
    return <PeerContext.Provider>
        {props.children}
    </PeerContext.Provider>
}