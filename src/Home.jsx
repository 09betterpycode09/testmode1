// import { useRef, useState } from "react";
// import { Link, useNavigate } from "react-router-dom";

// export default function Home() {
//   const salom = useRef(null);
//   const [value, setValue] = useState("");

//   const [text, setText] = useState("");
//   const [arr, setArr] = useState([]);

//   function handel() {
//     setValue(salom.current.value);
//     console.log("refda sayt render buldi");
//     salom.current.value = "";
//   }
//   console.log("onchange sayt render buldi");

//   function handelChange() {
//     setArr([...arr, { id: Date.now(), text }]);
//     setText("");
//   }

//   const yul = useNavigate();
//   return (
//     <div>
//       <h1>Welcome to the Home Page</h1>

//       <Link to="/card">Card</Link>
//       <Link to="/footer">Footer</Link>
//       <Link to="/products">Products</Link>

//       <br />
//       <br />

//       <button
//         onClick={() => yul("/new")}
//         className="bg-amber-600 text-white px-4 py-2 rounded-md"
//       >
//         Go to New Page
//       </button>

//       <input
//         type="text"
//         className="border border-gray-300 rounded-md p-2"
//         ref={salom}
//       />
//       <button
//         onClick={handel}
//         className="bg-blue-500 text-white px-4 py-2 rounded-md ml-2"
//       >
//         Show Value
//       </button>
//       <h1>{value}</h1>

//       <input
//         type="text"
//         className="border border-gray-300 rounded-md p-2"
//         value={text}
//         onChange={(e) => setText(e.target.value)}
//       />
//       <button onClick={handelChange}>click me</button>

//       <ul>
//         {arr.map((t) => (
//           <li key={t.id}> {t.text} </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// import { useContext } from "react"
// import { RuslanContext } from "./App"

// export default function Home() {
//   const { arr } = useContext(RuslanContext)

//   return (
//     <div>
//       <h1>Списка</h1>
//       <ul>
//         {arr.map((item) => (
//           <li key={item.id}>
//             {item.name}, {item.age} yow, maktab {item.school}
//           </li>
//         ))}
//       </ul>
//     </div>
//   )
// }

// import { useContext } from "react";
// import { LanguageContext } from "./LanguageContext";
// export default function Home() {
//   const { language, texts } = useContext(LanguageContext);
//   return (
//     <div className="min-h-screen bg-gray-100 flex items-center justify-center">
//       <div className="max-w-xl text-center px-4">
//         <h1 className="text-4xl font-bold text-gray-800 mb-4">
//           {texts[language].welcome}
//         </h1>
//         <p className="text-lg text-gray-600">
//           {texts[language].desc}
//         </p>
//       </div>
//     </div>
//   );
// }

// import { useReducer } from "react";
// import { reducer } from "./App";

// const btn =
//   "text-3xl rounded-full bg-blue-800 py-3 px-6 font-medium text-white transition hover:bg-blue-500 hover:scale-105 active:scale-95";

// export default function Home() {
//   const [state, dispatch] = useReducer(reducer, { count: 0 });

//   return (
//     <div className="w-full h-screen bg-gray-200 flex flex-col items-center justify-center">
//       <h1 className="text-4xl">Calculator</h1>
//       <p className="mt-5 text-7xl">{state.count}</p>

//       <div className="mt-5 flex gap-3">
//         <button className={btn} onClick={() => dispatch({ type: "increment" })}>+</button>
//         <button className={btn} onClick={() => dispatch({ type: "decrement" })}>-</button>
//         <button className={btn} onClick={() => dispatch({ type: "multiply" })}>*</button>
//         <button className={btn} onClick={() => dispatch({ type: "divide" })}>/</button>
//         <button className={btn} onClick={() => dispatch({ type: "reset" })}>Reset</button>
//       </div>

//       <input
//         type="number"
//         className="mt-5 px-3 py-2 border border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-full"
//         value={state.count}
//         onChange={(e) =>
//           dispatch({ type: "set", payload: Number(e.target.value) })
//         }
//       />
//     </div>
//   );
// }

// export default function Home({ todos, dispatch }) {
//   return (
//     <div>
//       {todos.map((todo) => (
//         <div
//           key={todo.id}
//           className="w-full flex items-center justify-between transition rounded-md gap-5 mt-5 p-3"
//         >
//           <input
//             type="text"
//             value={todo.title}
//             className="w-32 p-2 rounded-md"
//             onChange={(e) =>
//               dispatch({
//                 type: "EDIT_TODO_TITLE",
//                 payload: { id: todo.id, title: e.target.value },
//               })
//             }
//           />

//           <input
//             type="text"
//             value={todo.desc}
//             className="w-32 p-2 rounded-md"
//             onChange={(e) =>
//               dispatch({
//                 type: "EDIT_TODO_DESC",
//                 payload: { id: todo.id, desc: e.target.value },
//               })
//             }
//           />

//           <button
//             className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition hover:scale-110 hover:-translate-y-1 active:scale-90 active:translate-y-1 hover:shadow-red-500 hover:shadow-lg active:shadow-none"
//             onClick={() => dispatch({ type: "DELETE_TODO", payload: todo.id })}
//           >
//             Delete
//           </button>
//         </div>
//       ))}
//     </div>
//   );
// }

const STEPS = [
    ['1', 'Войдите в кабинет', 'Зарегистрируйтесь по email и укажите телефон.'],
    ['2', 'Выберите время', 'Услуга, врач, дата и свободный час.'],
    ['3', 'Следите за статусом', 'Подтверждение и рекомендации врача появятся в кабинете.'],
  ];
  
  const COLORS = [
    'from-cyan-100 to-blue-100',
    'from-amber-100 to-orange-100',
    'from-emerald-100 to-teal-100',
    'from-violet-100 to-purple-100',
    'from-rose-100 to-pink-100',
    'from-sky-100 to-indigo-100',
  ];
  
  export default function Home({ services, children }) {
    return (
      <>
        <section className="bg-gradient-to-br from-cyan-700 via-indigo-700 to-fuchsia-700 text-white">
          <div className="container-page grid items-center gap-10 py-12 lg:grid-cols-2 lg:py-20">
            <div>
              <p className="text-6xl">🦷</p>
              <h1 className="mt-6 text-4xl font-extrabold sm:text-5xl">Здоровая улыбка начинается с удобной записи</h1>
              <p className="mt-4 max-w-md text-lg text-cyan-50">Запись к стоматологу, статус приёма и рекомендации врача в одном месте.</p>
              <ul className="mt-8 space-y-2">
                <li>👤 Пациентам: запись и история визитов</li>
                <li>🩺 Врачам: расписание и заметки</li>
                <li>⚙️ Администраторам: управление клиникой</li>
              </ul>
            </div>
            <div id="login" className="mx-auto w-full max-w-md scroll-mt-24 text-slate-900">{children}</div>
          </div>
        </section>
  
        <section id="services" className="container-page scroll-mt-24 py-12">
          <h2 className="text-3xl font-extrabold">Наши услуги</h2>
          <p className="mt-2 text-slate-500">Точный план лечения врач составит после осмотра.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <article key={service.name} className={`tile bg-gradient-to-br ${COLORS[index % COLORS.length]}`}>
                <p className="text-4xl">{service.icon}</p>
                <h3 className="mt-3 text-lg font-bold">{service.name}</h3>
                <p className="mt-1 text-sm text-slate-700">{service.text}</p>
              </article>
            ))}
          </div>
        </section>
  
        <section id="steps" className="container-page scroll-mt-24 pb-4">
          <h2 className="text-3xl font-extrabold">Как записаться</h2>
          <ol className="mt-6 grid gap-4 md:grid-cols-3">
            {STEPS.map(([number, title, text]) => (
              <li key={number} className="tile bg-white">
                <span className="flex size-10 items-center justify-center rounded-full bg-gradient-to-br from-cyan-600 to-fuchsia-600 font-bold text-white">{number}</span>
                <h3 className="mt-3 font-bold">{title}</h3>
                <p className="mt-1 text-sm text-slate-500">{text}</p>
              </li>
            ))}
          </ol>
        </section>
      </>
    );
  }