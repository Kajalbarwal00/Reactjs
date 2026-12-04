import { useState , useEffect } from 'react';
function Clock(){
    const [time, setTime] = useState(() => new Date());
    useEffect(() => {
        const timer = setInterval(() => {
            setTime(new Date());
        }, 1000);
        return () => {
            clearInterval(timer);
        };
    }, []);

    return (
        <>
            <h1>digital clock</h1>
            <h2>{time.toLocaleDateString()}</h2>
            <p>{time.toLocaleTimeString()}</p>
        </>
    );
}
export default Clock;