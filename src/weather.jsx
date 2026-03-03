import { useState, useEffect } from 'react'

export function Weather() {
    const apiKey = import.meta.env.VITE_API_KEY;
    const [apiQuery, setApiQuery] = useState("")
    const [debounceStatus, setDebounceStatus] = useState(false)
    const [apiResult, setApiResult] = useState({})
    const [loadingStatus, setLoadingStatus] = useState(true)
    const [errorResponse, setErrorResponse] = useState(null)

    useEffect(() => {
        setTimeout(() => {
            if (debounceStatus) {
                setDebounceStatus(false)
            } else {
                setDebounceStatus(true)
            }
        }, 500)
    }, [apiQuery])

    useEffect(() => {
        if (!apiQuery) return;

        const fetchData = async () => {
            try {
                setLoadingStatus(true);
                setErrorResponse(null);
                
                const data = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${apiQuery}?key=${apiKey}`)
                if (!data.ok) {
                    throw new Error("Failed to fetch");
                }

                const result = await data.json();
                setApiResult(result);
            } catch (err) {
                setErrorResponse(err.message);
            } finally {
                setLoadingStatus(false);
            } 
        }
        
        fetchData()
    }, [debounceStatus]);

    console.log(apiResult.days)

    return <>
    <div className='row'>
        <form action="">
            <input onChange={(e) => setApiQuery(e.target.value)} value={apiQuery} type="text" placeholder="Enter location address or latitude, longitude" />
        </form>
        <p>{apiResult.resolvedAddress}</p>
    </div>
    

    <div className='display-card'>
        <table>
            <tr>
                <th>
                    DateTime
                </th>
                <th>
                    Temperature
                </th>
                <th>
                    Wind Speed
                </th>
                <th>
                    Likelyhood of Rain
                </th>
                <th>
                    General Weather
                </th>
            </tr>
                {loadingStatus ? "Waiting Data..." : (errorResponse ? errorResponse : apiResult.days.map((d) => {
                    return ( 
                    <tr>
                        <td>
                            {d.datetime}
                        </td>
                        <td>
                            {d.temp}
                        </td>
                        <td>
                            {d.windspeed}
                        </td>
                        <td>
                            {d.precipprob}
                        </td>
                        <td>
                            {d.conditions}
                        </td>
                    </tr>
                    )
                }))}
               
        </table>
        
    </div>
    </>
}