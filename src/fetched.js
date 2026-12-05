// import { useEffect, useState } from "react";

// export default function useFetched(url) {
//     const [data, setData] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState(null);

//     useEffect(() => {
//         const getData = async () => {
//             try {
//                 setError(null);
//                 setLoading(true);
//                 const response = await fetch(url);
//                 if (!response.ok) {
//                     throw new Error(`Error status: ${response.status}`);
//                 }
//                 const jsonData = await response.json();
//                 setData(jsonData);
//             } catch (error) {
//                 setError(error);
//             } finally {
//                 setLoading(false);
//             }
//         };
//         getData();
//     }, [url]);

//     return { data, loading, error };
// }