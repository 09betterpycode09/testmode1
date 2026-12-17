// import { Routes, Route } from "react-router-dom";
// import Home from "./Home";
// export default function App() {
//   return (
//     <Routes>
//       <Route path="/" element={<Home />} />
//     </Routes>
//   );
// }

// import axios from "axios";
// import { useState, useEffect } from "react";

// export default function App() {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     axios
//       .get("https://dummyjson.com/users")
//       .then((res) => {
//         setUsers(res.data.users);
//       })
//       .catch((err) => {
//         setError(err.message);
//       })
//       .finally(() => {
//         setLoading(false);
//       });
//   }, []);

//   if (loading) {
//     return <p className="text-center">Loading...</p>;
//   }

//   if (error) {
//     return <p className="text-center">Error: {error}</p>;
//   }

//   return (
//     <div className="bg-gray-800">
//       <h1 className="text-cyan-400 text-6xl text-center pt-8 text-shadow-blue-500 text-shadow-lg">Users</h1>
//       <ul className="text-center">
//         {users.map((user) => (
//           <li key={user.id} className="text-center inline-block p-5">
//             <div className="mt-5 mb-5 p-12 border-cyan-400 border w-3xl bg-cyan-400 shadow-2xl rounded-4xl opacity-75 hover:opacity-100 hover:scale-110  transition-all hover:shadow-blue-500">
//               <p className="text-white">Name – {user.firstName}</p>
//               <p className="text-white">Surname – {user.lastName}</p>
//               <p className="text-white">Email – {user.email}</p>
//             </div>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }
// // // // //
// import  { useEffect, useState } from 'react';
// import axios from 'axios';
// export default function Home() {

//   const [name, setName] = useState("")
//   const [email, setEmail] = useState("")
//   const [datas, setDatas] = useState([])

//   async function getData(){
//           await  axios.get("https://hello-world-2fc07-default-rtdb.asia-southeast1.firebasedatabase.app/online.json")
//       .then((res)=>{
//        setDatas(Object.entries(res.data || {}));
//       }).catch((err)=>{
//         console.log(err, "xatolik yuz berdi");
//       })
//   }

//  useEffect(()=>{
//     getData()
//   },[])

//   async function postData(e){
//           e.preventDefault()

//           const newObj ={
//             id: Date.now(),
//             name: name,
//             email: email
//           }

//           try{
//               const res = await axios.post("https://hello-world-2fc07-default-rtdb.asia-southeast1.firebasedatabase.app/online.json", newObj)
//               setDatas([...datas, [res.data.name, newObj]])
//               getData()

//                setEmail("")
//               setName("")
//           }catch(err){
//               console.log(err);

//           }
//   }

//   async function deleteUser(id){
//       try{
//         const res = await axios.delete(`https://hello-world-2fc07-default-rtdb.asia-southeast1.firebasedatabase.app/online/${id}.json`)
//            setDatas(datas.filter(([userId]) => userId !== id));

//       }catch(err){
//         console.log(err);

//       }
//   }

//   return (
//     <div>
//       <h1 className='text-blue-400 text-8xl'>Users</h1>

//      <form action="" onSubmit={postData} className=''>
//       <input className='border border-black rounded-2xl px-2 py-1.5 ml-7 mt-3 text-black' type="text" value={name} onChange={(e)=> setName(e.target.value)} /> <br />
//       <input className='border border-black rounded-2xl px-2 py-1.5 mx-7 mt-5 text-black' type="text" value={email} onChange={(e)=> setEmail(e.target.value)} /> <br />
//       <button type='submit' className='border border-blue-500 text-white bg-blue-500 py-1 px-13 mt-5 ml-7 text-3xl rounded-3xl hover:-translate-y-2 transition hover:shadow-blue-500 shadow-2xl active:translate-y-2 active:shadow-none'>submit</button>
//      </form>

//      <ul className='text-3xl text-black mt-10'>
//       {datas.map(([id, data])=>(
//         <li key={id}>{data.name} -- {data.email}
//         <button className='bg-red-400 py-3 px-4 text-white rounded-3xl hover:-translate-y-2 transition hover:shadow-red-400 shadow-2xl active:translate-y-2 active:shadow-none ml-4' onClick={()=> deleteUser(id)}>del</button>
//         </li>
//       ))}
//      </ul>
//     </div>
//   )
// }

// import { createContext, useState } from "react"
// import Home from "./Home"
// import Foot from "./Foot"

// export const RuslanContext = createContext()

// export default function App1() {

//   let [arr, setArr]= useState([
//     {id: 1, name:"Ruslan okasi", age: 15, school: 1},
//     {id: 2, name:"Ruslan ukasi", age: 14, school: 1},
//     {id: 3, name:"Ruslan uzi", age: 13, school: 1}
//   ])

//   return (
//     <div>

// <RuslanContext.Provider value={{arr, setArr}}>
//   <Home/>
//   <Foot/>
// </RuslanContext.Provider>

//     </div>
//   )
// }

// import LanguageProvider from "./LanguageContext";
// import Header from "./Header";
// import Home from "./Home";
// import Foot from "./Foot";
// export default function App() {
//   return (
//     <LanguageProvider>
//       <Header />
//       <Home />
//       <Foot />
//     </LanguageProvider>
//   );
// }

// import Home from "./Home";

// export function reducer(state, action) {
//   switch (action.type) {
//     case "increment":
//       return { count: state.count + 1 };
//     case "decrement":
//       return { count: state.count - 1 };
//     case "multiply":
//       return { count: state.count * 2 };
//     case "divide":
//       return { count: state.count / 2 };
//     case "set":
//       return { count: action.payload };
//     case "reset":
//       return { count: 0 };
//     default:
//       return state;
//   }
// }

// export default function App() {
//   return (
//     <div>
//       <Home />
//     </div>
//   );
// }

// import { useReducer } from "react";
// import Home from "./Home";

// // Велюлар
// const initialState = {
//   title: "",
//   desc: "",
//   todos: [],
// };

// // Редюсер
// function reducer(state, action) {
//   switch (action.type) {
//     case "SET_TITLE":
//       return { ...state, title: action.payload };
//     case "SET_DESC":
//       return { ...state, desc: action.payload };
//     case "ADD_TODO":
//       return {
//         ...state,
//         todos: [...state.todos, action.payload],
//         title: "",
//         desc: "",
//       };
//     case "DELETE_TODO":
//       return {
//         ...state,
//         todos: state.todos.filter((todo) => todo.id !== action.payload),
//       };
//     case "EDIT_TODO":
//       return {
//         ...state,
//         todos: state.todos.map((todo) =>
//           todo.id === action.payload.id
//             ? {
//                 ...todo,
//                 title: action.payload.title,
//                 desc: action.payload.desc,
//               }
//             : todo
//         ),
//       };
//     case "EDIT_TODO_TITLE":
//       return {
//         ...state,
//         todos: state.todos.map((todo) =>
//           todo.id === action.payload.id
//             ? { ...todo, title: action.payload.title }
//             : todo
//         ),
//       };
//     case "EDIT_TODO_DESC":
//       return {
//         ...state,
//         todos: state.todos.map((todo) =>
//           todo.id === action.payload.id
//             ? { ...todo, desc: action.payload.desc }
//             : todo
//         ),
//       };
//     default:
//       return state;
//   }
// }
// // // // //
// export default function App() {
//   // Диспетч
//   const [state, dispatch] = useReducer(reducer, initialState);
//   // Addddd чтоб ишимни осонлаштиргани кк
//   const Adding = () => {
//     if (!state.title.trim()) return;
//     dispatch({
//       type: "ADD_TODO",
//       payload: { id: Date.now(), title: state.title, desc: state.desc },
//     });
//   };
//   return (
//     <div className="bg-gray-200 min-h-screen flex flex-col items-center justify-start">
//       {/* Общий кантейнер */}
//       <div className="border border-gray-300 rounded-4xl shadow-amber-400 shadow-2xl p-5 w-96 mt-10 text-center bg-white">
//         {/* #Birinchi – input */}
//         <h1 className="mt-5 text-3xl">Name</h1>
//         <input
//           type="text"
//           value={state.title}
//           className=" mt-5 w-80 border border-gray-300 rounded-md p-2 hover:-translate-y-2 transition hover:shadow-amber-400 hover:shadow-lg"
//           onChange={(e) =>
//             dispatch({ type: "SET_TITLE", payload: e.target.value })
//           }
//         />{" "}
//         <br />
//         {/* #Ikkinchi – input */}
//         <h1 className="mt-5 text-3xl">SurName</h1>
//         <input
//           type="text"
//           value={state.desc}
//           className=" mt-5 w-80 border border-gray-300 rounded-md p-2 hover:-translate-y-2 transition hover:shadow-amber-400 hover:shadow-lg"
//           onChange={(e) =>
//             dispatch({ type: "SET_DESC", payload: e.target.value })
//           }
//         />{" "}
//         <br />
//         {/* #Btn – add килишга кк */}
//         <button
//           onClick={Adding}
//           className="mt-10 w-80 btn bg-amber-500 py-3 px-4 rounded-full transition hover:scale-110 active:scale-90 hover:-translate-y-2 active:translate-y-1 hover:shadow-amber-500 hover:shadow-lg active:shadow-none"
//         >
//           Add
//         </button>
//       </div>
//       <ul className="mt-10 w-96 text-center bg-white border border-gray-300 rounded-4xl shadow-amber-400 shadow-2xl p-5">
//         {/* ТОДО ичидаги тхт */}
//         {state.todos.map((todo) => (
//           <li
//             key={todo.id}
//             className="mt-5 text-2xl border-b border-gray-300 pb-2"
//           >
//             {todo.title}
//             {todo.desc && <span> –– {todo.desc}</span>}
//           </li>
//         ))}
//       </ul>
//       <Home todos={state.todos} dispatch={dispatch} />
//     </div>
//   );
// }
// import { useCallback, useState } from "react";
// export default function App() {
//   const [todos, setTodos] = useState([]);
//   const [name, setName] = useState("");
//   const AddTodo = useCallback(() => {
//     if (!name.trim()) return;
//     setTodos([...todos, { id: Date.now(), name }]);
//     setName("");
//   }, [name, todos]);
//   const DelTodo = useCallback(
//     (id) => {
//       setTodos(todos.filter((todo) => todo.id !== id));
//     },
//     [todos]
//   );
//   const EditTodo = useCallback(
//     (id, newName) => {
//       setTodos(
//         todos.map((todo) =>
//           todo.id === id ? { ...todo, name: newName } : todo
//         )
//       );
//     },
//     [todos]
//   );
//   return (
//     <div className="bg-gray-200 min-h-screen flex flex-col items-center justify-start">
//       <div className="border border-gray-300 rounded-4xl shadow-amber-400 shadow-2xl p-5 w-96 mt-10 text-center bg-white">
//         <h1 className="mt-5 text-3xl">TO-DO – Qo'wiw</h1>
//         <input
//           type="text"
//           value={name}
//           className=" mt-5 w-80 border border-gray-300 rounded-md p-2 hover:-translate-y-2 transition hover:shadow-amber-400 hover:shadow-lg"
//           onChange={(e) => setName(e.target.value)}
//         />
//         <br />
//         <button
//           onClick={AddTodo}
//           className="mt-10 w-80 btn bg-amber-500 py-3 px-4 rounded-full transition hover:scale-110 active:scale-90 hover:-translate-y-2 active:translate-y-1 hover:shadow-amber-500 hover:shadow-lg active:shadow-none"
//         >
//           Qo'w
//         </button>
//       </div>
//       <ul className="mt-10 w-96 text-center bg-white border border-gray-300 rounded-4xl shadow-amber-400 shadow-2xl p-5">
//         {todos.map((todo) => (
//           <li
//             key={todo.id}
//             className="mt-5 text-2xl border-b border-gray-300 pb-2 flex justify-between items-center"
//           >
//             {todo.name}
//             <div>
//               <button
//                 onClick={() => DelTodo(todo.id)}
//                 className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition hover:scale-110 hover:-translate-y-1 active:scale-90 active:translate-y-1 hover:shadow-red-500 hover:shadow-lg active:shadow-none ml-4"
//               >
//                 Delete
//               </button>
//               <button
//                 onClick={() => {
//                   const newName = prompt("Enter new name:", todo.name);
//                   if (newName) EditTodo(todo.id, newName);
//                 }}
//                 className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition hover:scale-110 hover:-translate-y-1 active:scale-90 active:translate-y-1 hover:shadow-blue-500 hover:shadow-lg active:shadow-none ml-4"
//               >
//                 Edit
//               </button>
//             </div>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// Country Game by Dior -- api restcountries.com
// import { useEffect, useState} from "react";
// const val = prompt("Enter a country name:") || "Tajikistan";

// const App = () => {
//   const [country, setCountry] = useState(null);
//   useEffect(() => {
//     fetch(`https://api.restcountries.com/countries/v5?q=${val}`, {
//       headers: {
//         Authorization: "Bearer rc_live_1dce873580234842a475f8640d286a17",
//       },
//     })
//       .then(function (response) {
//         return response.json();
//       })
//       .then(function (data) {
//         setCountry(data.data.objects[0]);
//       })
//       .catch(function (error) {
//         console.error("Error fetching country data:", error);
//       });
//   }, []);

//   if (!country) {
//     return <div>Loading...</div>;
//   }

//   return (
//     <div>
//       <h1>{country.names.common}</h1>
//       <img src={country.flag.url_png} alt={`Flag of ${country.names.common}`} />
//     </div>
//   );
// };
// export default App;

// import useCounter from "./counter.js";
// import useFetched from "./fetched.js";

// const URL_POSTS = "https://jsonplaceholder.typicode.com/users";

// export default function App() {
//     const { count, increment, decrement } = useCounter();
//     const { data: posts, loading, error } = useFetched(URL_POSTS);

//     return (
//         <div>
//         <h1 className="ml-12 text-6xl">{count}</h1>
//         <button className="px-5 py-3 border m-2 rounded-3xl" onClick={increment}>+</button>
//         <button className="px-5 py-3 border m-2 rounded-3xl" onClick={decrement}>-</button>

//         <h2 className="text-center text-3xl">Users:</h2>

//         {loading && <p>Загрузка...</p>}
//         {error && <p>ERRORRR!!!: {error.message}</p>}

//         {!loading && !error && (
//         <ul>
//             {posts.map((itm) => (
//             <li key={itm.id}>
//                 <span>{itm.name}---</span>
//                 <span>{itm.email}</span>
//             </li>
//             ))}
//         </ul>
//         )}
//     </div>
//     );
// }

// Modal

// export default function App() {
//   return (
//     <>
//       <div className="min-h-screen min-w-screen bg-gray-200 flex flex-col items-center justify-center">
//         <button
//           className="mt-10 w-80 btn bg-amber-500 py-3 px-4 rounded-full transition hover:scale-110 active:scale-90 hover:-translate-y-2 active:translate-y-1 hover:shadow-amber-500 hover:shadow-lg active:shadow-none"
//           onClick={() => {
//             const modal = document.getElementById("myModal");
//             modal.style.display = "block";
//           }}
//         >
//           Open Modal
//         </button>

//         <div
//           id="myModal"
//           className="fixed z-10 overflow-y-auto hidden w-full h-full top-0 left-0 bg-black bg-opacity-50"
//           onClick={(e) => {
//             if (e.target.id === "myModal") {
//               e.target.style.display = "none";
//             }
//           }}
//         >
//           <div className="flex items-center justify-center min-h-screen">
//             <div className="bg-white rounded-3xl hover:shadow-amber-300 transition shadow-xs p-8 w-full max-w-md">
//               <h2 className="text-2xl mb-4">This is a Modal</h2>
//               <p className="mb-4">You can put any content here.</p>
//               <button
//                 className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition hover:scale-110 hover:-translate-y-1 active:scale-90 active:translate-y-1 hover:shadow-red-500 hover:shadow-lg active:shadow-none"
//                 onClick={() => {
//                   const modal = document.getElementById("myModal");
//                   modal.style.display = "none";
//                 }}
//               >
//                 Close Modal
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// import axios from "axios";
// import { useEffect, useState } from "react";

// const url =
//   "https://hello-world-2fc07-default-rtdb.asia-southeast1.firebasedatabase.app";

// export default function App() {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [data, setData] = useState([]);
//   const [editingId, setEditingId] = useState(null);

//   const getUsers = async () => {
//     try {
//       const res = await axios.get(`${url}/users.json`);
//       setData(Object.entries(res.data || {}));
//     } catch (error) {
//       console.error("Xatolik yuz berdi!!!", error);
//     }
//   };

//   useEffect(() => {
//     getUsers();
//   }, []);

//   const resetForm = () => {
//     setName("");
//     setEmail("");
//     setEditingId(null);
//   };

//   const saveUser = async (e) => {
//     e.preventDefault();
//     if (!name.trim() || !email.trim()) return;

//     const user = { name: name.trim(), email: email.trim() };

//     try {
//       if (editingId) {
//         await axios.patch(`${url}/users/${editingId}.json`, user);
//       } else {
//         await axios.post(`${url}/users.json`, user);
//       }
//       resetForm();
//       await getUsers();
//     } catch (error) {
//       console.error("Xatolik yuz berdi!!!", error);
//     }
//   };

//   const delUser = async (id) => {
//     try {
//       await axios.delete(`${url}/users/${id}.json`);
//       if (id === editingId) resetForm();
//       await getUsers();
//     } catch (error) {
//       console.error("Xatolik yuz berdi!!!", error);
//     }
//   };

//   const Edit = (id, user) => {
//     setEditingId(id);
//     setName(user.name);
//     setEmail(user.email);
//   };

//   return (
//     <div>
//       <h1 className="text-3xl text-center w-2xl">Hello</h1>

//       <form onSubmit={saveUser}>
//         <input
//           className="border border-black rounded-2xl px-2 py-1.5 ml-7 mt-3 text-black"
//           type="text"
//           placeholder="Name"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//         />
//         <input
//           className="border border-black rounded-2xl px-2 py-1.5 mx-7 mt-5 text-black"
//           type="text"
//           placeholder="Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//         />
//         <button
//           className="bg-red-600 rounded-2xl py-3 px-4 text-white hover:scale-105 active:scale-95 hover:-translate-y-2 active:translate-y-2 transition"
//           type="submit"
//         >
//           {editingId ? "Save" : "Add"}
//         </button>
//       </form>

//       <ul className="ml-7 mt-5">
//         {data.map(([id, user]) => (
//           <li key={id}>
//             {user.name} - {user.email}
//             <button
//               type="button"
//               className="bg-red-500 px-4 py-3 hover:scale-105 active:scale-95 transition rounded-2xl text-white ml-4 hover:-translate-y-2 active:translate-y-2"
//               onClick={() => delUser(id)}
//             >
//               Del
//             </button>
//             <button
//               type="button"
//               className="bg-blue-500 px-4 py-3 hover:scale-105 active:scale-95 transition rounded-2xl text-white ml-4 hover:-translate-y-2 active:translate-y-2"
//               onClick={() => handleEdit(id, user)}
//             >
//               Edit
//             </button>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// import { useEffect, useState } from "react";
// import axios from "axios";

// const url_link =
//   "https://hello-world-2fc07-default-rtdb.asia-southeast1.firebasedatabase.app";

// const getData = async () => {
//   try {
//     const res = await axios.get(`${url_link}/users.json`);
//     const data = res.data;
//     return Object.entries(data || {});
//   } catch (error) {
//     console.error("Xatolik yuz berdi!!!", error);
//     return [];
//   }
// };

// const postData = async (user) => {
//   try {
//     await axios.post(`${url_link}/users.json`, user);
//   } catch (error) {
//     console.error("Xatolik yuz berdi!!!", error);
//   }
// };

// const deleteData = async (id) => {
//   try {
//     await axios.delete(`${url_link}/users/${id}.json`);
//   } catch (error) {
//     console.error("Xatolik yuz berdi!!!", error);
//   }
// };

// const updateData = async (id, user) => {
//   try {
//     await axios.patch(`${url_link}/users/${id}.json`, user);
//   } catch (error) {
//     console.error("Xatolik yuz berdi!!!", error);
//   }
// };

// const getUserById = async (id) => {
//   try {
//     const res = await axios.get(`${url_link}/users/${id}.json`);
//     return res.data;
//   } catch (error) {
//     console.error("Xatolik yuz berdi!!!", error);
//     return null;
//   }
// };

// export default function App() {
//   const [users, setUsers] = useState([]);
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [edit, setEdit] = useState(null);

//   const LoadingUsers = async () => {
//     const data = await getData();
//     setUsers(data);
//   };

//   useEffect(() => {
//     LoadingUsers();
//   }, []);

//   const Sub = async (e) => {
//     e.preventDefault();

//     if (name === "" || email === "") {
//       alert("Заполните все поля");
//       return;
//     }

//     const user = { name: name, email: email };

//     if (edit) {
//       await updateData(edit, user);
//       setEdit(null);
//     } else {
//       await postData(user);
//     }

//     setName("");
//     setEmail("");
//     LoadingUsers();
//   };

//   const Del = async (id) => {
//     await deleteData(id);
//     LoadingUsers();
//   };

//   const Edit = async (id) => {
//     const user = await getUserById(id);

//     if (user) {
//       setName(user.name);
//       setEmail(user.email);
//       setEdit(id);
//     }
//   };

//   return (
//     <div className="bg-gray-100 min-h-screen">
//       <header className="bg-black text-white p-4 text-center">
//         <h1 className="text-2xl font-2xl">
//           Hello! <br /> good to see you!
//         </h1>
//       </header>

//       <div className="text-center p-10 ">
//         <h2 className="text-3xl font-light">Hello, You Are Welcome!</h2>
//         <p className="mt-3">Here you can add anything!</p>
//       </div>

//       <div className="max-w-md mx-auto p-4">
//         <form onSubmit={Sub} className="flex flex-col gap-3">
//           <input
//             type="text"
//             placeholder="Имя"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             className="border p-2 rounded-3xl"
//           />
//           <input
//             type="email"
//             placeholder="Email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             className="border p-2 rounded-3xl"
//           />
//           <button type="submit" className="bg-blue-500 text-white p-2 rounded-3xl hover:-translate-y-2 active:translate-y-2 transition">
//             {edit ? "Сохранить" : "Добавить"}
//           </button>
//         </form>

//         <div className="mt-6">
//           {users.map(([id, user]) => (
//             <div key={id} className="border p-3 rounded-3xl mb-3">
//               <p className="font-bold">{user.name}</p>
//               <p>{user.email}</p>
//               <button
//                 onClick={() => Edit(id)}
//                 className="bg-green-500 hover:-translate-y-2 active:translate-y-2 transition text-white px-3 py-1 rounded-3xl mr-2 mb-2 mt-2"
//               >
//                 Edit
//               </button>
//               <button
//                 onClick={() => Del(id)}
//                 className="bg-red-500 hover:-translate-y-2 active:translate-y-2 transition text-white px-3 py-1 rounded-3xl"
//               >
//                 Del
//               </button>
//             </div>
//           ))}
//         </div>
//       </div>
//       <footer className="bg-gray-800 text-white text-center p-4 mt-10">
//         <p>®2026™</p>
//       </footer>
//     </div>
//   );
// }

// import axios from "axios";
// import { useEffect, useState } from "react";
// const url =
//   "https://my-pro-ef35d-default-rtdb.asia-southeast1.firebasedatabase.app/queue.json";
// export default function App() {
//   const [form, setForm] = useState({
//     firstName: "",
//     lastName: "",
//     wish: "",
//   });
//   const [count, setCount] = useState(0);
//   const [loading, setLoading] = useState(false);
//   const [message, setMessage] = useState("");
//   const load = async () => {
//     try {
//       const res = await axios.get(url);
//       setCount(res.data ? Object.keys(res.data).length : 0);
//     } catch {
//       console.log("Ошибка загрузки!");
//     }
//   };
//   useEffect(() => {
//     load();
//   }, []);
//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!form.firstName.trim() || !form.lastName.trim()) {
//       setMessage("Заполните имя и фамилию!");
//       return;
//     }
//     setLoading(true);
//     setMessage("");

//     try {
//       await axios.post(url, {
//         firstName: form.firstName.trim(),
//         lastName: form.lastName.trim(),
//         wish: form.wish.trim(),
//         createdAt: Date.now(),
//       });

//       await load();

//       setMessage(`${form.firstName}, вы записаны!`);
//       setForm({ firstName: "", lastName: "", wish: "" });
//     } catch {
//       setMessage("Ошибка записи! Попробуйте ещё раз!");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const scrollTo = (id) => {
//     document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
//   };

//   return (
//     <div className="min-h-screen overflow-hidden bg-emerald-950 text-white">
//       <header className="sticky top-0 z-50 border-b border-white/10 bg-emerald-950/95 backdrop-blur-xl">
//         <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
//           <h1 className="text-3xl h-10"></h1>

//           <div className="flex gap-2 text-sm sm:gap-5">
//             <button
//               onClick={() => scrollTo("home")}
//               className="hover:text-amber-300"
//             >
//               Главная
//             </button>
//             <button
//               onClick={() => scrollTo("info")}
//               className="hover:text-amber-300"
//             >
//               Информация
//             </button>
//             <button
//               onClick={() => scrollTo("join")}
//               className="hover:text-amber-300"
//             >
//               Запись
//             </button>
//             <button
//               onClick={() => scrollTo("faq")}
//               className="hover:text-amber-300"
//             >
//               FAQ
//             </button>
//           </div>
//         </nav>
//       </header>

//       <main className="mx-auto max-w-6xl space-y-28 px-5 py-20">
//         <section id="home" className="flex flex-col items-center text-center">
//           <div className="mb-6 text-8xl"></div>

//           <p className="mb-4 text-sm font-semibold uppercase tracking-[0.4em] text-amber-300">
//             Christmas Magic
//           </p>

//           <h1 className="max-w-3xl bg-gradient-to-r from-red-300 via-amber-200 to-yellow-500 bg-clip-text text-5xl font-black leading-tight text-transparent sm:text-7xl">
//             Очередь к Санта Клаусу
//           </h1>

//           <p className="mt-6 max-w-xl text-lg text-white/60">
//             Загадайте желание, получите свой номер и станьте частью новогоднего
//             чуда!
//           </p>

//           <div className="mt-10 flex flex-wrap justify-center gap-5">
//             <div className="rounded-3xl border border-white/10 bg-white/10 p-6 shadow-xl">
//               <p className="text-4xl font-bold text-amber-300">
//                 {Math.ceil(
//                   (new Date(new Date().getFullYear() + 1, 0, 1) - new Date()) /
//                     86400000
//                 )}
//               </p>
//               <p className="mt-2 text-sm text-white/60">Дней до Нового года</p>
//             </div>

//             <div className="rounded-3xl border border-white/10 bg-white/10 p-6 shadow-xl">
//               <p className="text-4xl font-bold text-amber-300">{count}</p>
//               <p className="mt-2 text-sm text-white/60">В очереди</p>
//             </div>
//           </div>

//           <button
//             onClick={() => scrollTo("join")}
//             className="mt-10 rounded-full bg-red-600 px-9 py-4 font-bold shadow-xl shadow-red-950/40 transition hover:scale-105 hover:bg-red-500"
//           >
//             Записаться сейчас ✨
//           </button>
//         </section>

//         <section id="info">
//           <div className="mb-10 text-center">
//             <p className="text-sm font-semibold uppercase tracking-widest text-amber-300">
//               Everything you need
//             </p>
//             <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
//               Всё о встрече 🎄
//             </h2>
//           </div>

//           <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
//             <div className="rounded-3xl border border-white/10 bg-white/10 p-6">
//               <div className="mb-4 text-4xl">🕙</div>
//               <h3 className="mb-2 text-xl font-bold text-amber-200">Время</h3>
//               <p className="text-sm leading-6 text-white/60">
//                 Каждый день с 10:00 до 18:00.
//               </p>
//             </div>

//             <div className="rounded-3xl border border-white/10 bg-white/10 p-6">
//               <div className="mb-4 text-4xl">📍</div>
//               <h3 className="mb-2 text-xl font-bold text-amber-200">Место</h3>
//               <p className="text-sm leading-6 text-white/60">
//                 В тёплом зале у главной ёлки.
//               </p>
//             </div>

//             <div className="rounded-3xl border border-white/10 bg-white/10 p-6">
//               <div className="mb-4 text-4xl">🎁</div>
//               <h3 className="mb-2 text-xl font-bold text-amber-200">С собой</h3>
//               <p className="text-sm leading-6 text-white/60">
//                 Возьмите хорошее настроение и свою новогоднюю мечту!
//               </p>
//             </div>
//           </div>
//         </section>

//         <section id="join" className="mx-auto max-w-lg">
//           <div className="rounded-3xl border border-amber-300/20 bg-white/10 p-7 shadow-2xl sm:p-10">
//             <div className="mb-8 text-center">
//               <div className="text-5xl"></div>
//               <h2 className="mt-4 text-3xl font-bold">Запись в очередь</h2>
//               <p className="mt-2 text-sm text-white/50">
//                 Начните своё новогоднее приключение
//               </p>
//             </div>

//             <form onSubmit={handleSubmit} className="space-y-4">
//               <input
//                 name="firstName"
//                 value={form.firstName}
//                 onChange={handleChange}
//                 placeholder="Ваше имя"
//                 maxLength={30}
//                 required
//                 className="w-full rounded-xl border border-white/10 bg-white/10 p-4 text-white outline-none placeholder:text-white/50 focus:border-amber-400"
//               />

//               <input
//                 name="lastName"
//                 value={form.lastName}
//                 onChange={handleChange}
//                 placeholder="Ваша фамилия"
//                 maxLength={30}
//                 required
//                 className="w-full rounded-xl border border-white/10 bg-white/10 p-4 text-white outline-none placeholder:text-white/50 focus:border-amber-400"
//               />

//               <textarea
//                 name="wish"
//                 value={form.wish}
//                 onChange={handleChange}
//                 placeholder="Ваша новогодняя мечта..."
//                 maxLength={120}
//                 rows={3}
//                 className="w-full resize-none rounded-xl border border-white/10 bg-white/10 p-4 text-white outline-none placeholder:text-white/50 focus:border-amber-400"
//               />

//               <button
//                 disabled={loading}
//                 type="submit"
//                 className="w-full rounded-xl bg-red-600 py-4 font-bold shadow-lg shadow-red-950/30 transition hover:bg-red-500 disabled:opacity-50"
//               >
//                 {loading ? "Отправка..." : "Зарегистрироваться "}
//               </button>
//             </form>

//             {message && (
//               <p className="mt-5 rounded-xl border border-amber-300/20 bg-amber-300/10 p-4 text-center text-sm text-amber-200">
//                 {message}
//               </p>
//             )}
//           </div>
//         </section>

//         <section id="faq" className="mx-auto max-w-2xl">
//           <h2 className="mb-8 text-center text-3xl font-bold">
//             Частые вопросы
//           </h2>

//           <div className="space-y-3">
//             <details className="rounded-2xl border border-white/10 bg-white/10 p-5">
//               <summary className="cursor-pointer font-semibold text-amber-200">
//                 🎄 Нужно ли приходить заранее?
//               </summary>
//               <p className="mt-4 text-sm text-white/60">
//                 Да, лучше прийти немного раньше.
//               </p>
//             </details>

//             <details className="rounded-2xl border border-white/10 bg-white/10 p-5">
//               <summary className="cursor-pointer font-semibold text-amber-200">
//                 🎄 Можно записать нескольких детей?
//               </summary>
//               <p className="mt-4 text-sm text-white/60">
//                 Да, заполните форму отдельно для каждого.
//               </p>
//             </details>

//             <details className="rounded-2xl border border-white/10 bg-white/10 p-5">
//               <summary className="cursor-pointer font-semibold text-amber-200">
//                 🎄 Что если не успею прийти?
//               </summary>
//               <p className="mt-4 text-sm text-white/60">
//                 Можно записаться повторно.
//               </p>
//             </details>
//           </div>
//         </section>
//       </main>

//       <footer className="border-t border-white/10 bg-black/20 py-10 text-center">
//         <div className="mb-3 text-3xl">🎄 ✨ 🎁</div>
//         <p className="font-semibold text-amber-200">С Новым годом!</p>
//         <p className="mt-2 text-sm text-white/40">
//           Пусть ваши мечты сбудутся 
//         </p>
//       </footer>
//     </div>
//   );
// }

export default function App() {
  return (
    <div>
        <h1>Hello, world!</h1>
    </div>
  )
}
