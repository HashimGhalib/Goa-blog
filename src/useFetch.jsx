import { useState, useEffect } from "react";


export function useFetch(url) {
    const [data, setData] = useState(null);
    const [isPending, setPending] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const abortCont = new AbortController()

        setTimeout(() => {
            fetch(url)
            .then(resp => {
                if(!resp.ok){
                    throw Error("could not fetch data for that  resource")
                }
                return resp.json()
            })
            .then(blogs => {
                setPending(false);
                setData(blogs)
                setError(null)
                })
            .catch(err => { 
                if (err.name === "AbortError") {
                    console.log("fetch aborted");
                } else {
                    setPending(false);
                    setError(err.message);
                }
                
            });
        }, 1000);
        console.log("use effect ran");

        return () => abortCont.abort() // clean-up function

    }, [url]);
    return { data, isPending, error }
}

// export default useFetch;