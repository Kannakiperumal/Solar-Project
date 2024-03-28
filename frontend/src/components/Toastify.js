import React, { useEffect } from 'react';
import { toast, ToastContainer } from 'react-toastify';

const ToastrFn = ({message, type}) => {

    useEffect(()=>{
        toast(message, {
            type: type
        })
    }, [])

    return (
        <div>
            <ToastContainer autoClose={2000} newestOnTop />
        </div>
    );
}

export default ToastrFn;