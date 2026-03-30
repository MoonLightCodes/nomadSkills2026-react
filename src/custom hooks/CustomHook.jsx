import React, { useEffect, useState } from "react";

const useApiFetch = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(url);
        const result = await res.json();
        console.log({ result });
        setData(result);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [url]);

  return { data, loading, error };
};

const ToDoList = ({ data }) => {
  return (
    <div>
      {data?.map((ele) => (
        <div key={ele.id}>
          <p className={data.completed ? "line-through" : ""}>{ele.title}</p>
        </div>
      ))}
    </div>
  );
};

const CustomHook = () => {
  const { data, loading, error } = useApiFetch(
    "https://jsonplaceholder.typicode.com/todos",
  );
  console.log("rendring");
  return <ToDoList data={data} />;
  return (
    <div>
      {loading && <p>Loading ....</p>}
      {error ? <p>Error: {error.message}</p> : <ToDoList data={data} />}
    </div>
  );
};

export default CustomHook;
