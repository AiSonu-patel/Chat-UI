import React, { useEffect, useState } from 'react'

export default function useTyping (delay = 1000) {
    const [isTyping, setIsTyping] = useState(false);

    useEffect(() => {
        if(!isTyping) return;

        const timer = setTimeout(() => {
            setIsTyping(false);
        }, delay);

        return () => clearTimeout(timer);
    }, [isTyping, delay]);

    function triggerTyping() {
        setIsTyping(true);
    };

    return {isTyping, triggerTyping};
};
