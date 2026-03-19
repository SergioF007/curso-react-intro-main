import React from 'react';
import {TodoIcon} from '../TodoIcon/TodoIcon';

function CompleteIcon({completed, onComplete}) {
    return (
        <TodoIcon 
            type="check"
            color="green"
        />
    )
}

export { CompleteIcon };