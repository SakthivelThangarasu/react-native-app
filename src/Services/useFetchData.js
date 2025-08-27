// Services/useFetchData.js
import { useState, useEffect } from "react";
import { getData, getOneData } from "../Services/apiRequest";


/**
 * A custom hook to fetch data from the server.
 * 
 * @param {string} url - The url to fetch data from.
 * @param {string} id - The id to fetch a single data.
 * @param {boolean} singleData - Whether to fetch a single data or not.
 * @param {array} dependencies - The dependencies to run the effect.
 * @param {boolean} includeDependencies - Whether to include the dependencies in the effect or not.
 * @returns {object} - An object with data, loading, and error properties.
 */
// const useFetchData = (
//   url,
//   id,
//   singleData = false,
//   dependencies = [],
//   includeDependencies = true
// ) => {
//   const [data, setData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchData = async () => {
//       if (singleData) {
//         if (!id) return;
//         setData(null);
//       }
//       setLoading(true);
//       try {
//         let response;
//         if (id) {
//           response = await getData(url, id);
//         } else {
//           console.log("Running get one ")
//           response = await getOneData(url);
//         }
//         setData(response?.data);
//       } catch (err) {
//         setError(err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     if (!includeDependencies) return;


//     if (url != "null" && url != "undefined") fetchData();
//   }, [id, url, ...dependencies]);

//   return { data, loading, error };
// };


const useFetchData = (
  url,
  id,
  singleData = false,
  dependencies = [],
  includeDependencies = true
) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        let response;
        if (singleData && id) {
          response = await getOneData(url, id); // ✅ fixed
        } else {
          response = await getData(url); // ✅ fixed
        }
        setData(response?.data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    if (includeDependencies && url) fetchData();
  }, [id, url, ...dependencies]);

  return { data, loading, error };
};

export default useFetchData;
