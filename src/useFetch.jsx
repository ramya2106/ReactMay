import {useState, useEffect} from 'react';
import axios from 'axios';
function useFetch(url){
    const [data,setData] = useState([]);
    const [loading,setLoading] = useState(true);
    const [error,setError] = useState('');

    useEffect(()=>{
        const fetchData = async()=>{
            try{
                setLoading(true);
                const res = await axios.get(url);
                // const data = await res.json();
                setData(res.data);
            } catch(err){
                setError(err.message);
            } finally{
                setLoading(false);
            }
        }
        fetchData();
    },[url])

    return {data, loading, error}
}

export default useFetch;