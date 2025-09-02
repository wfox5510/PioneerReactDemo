import { useEffect, useState } from "react";

function App() {
  const [state, setState] = useState([]); //解釋命名規則

  useEffect(()=>{
    console.log("組件已經更新")　
  },[state]) //解釋依賴陣列

  return (
    // {
    //   Element:span
    //   content:"test"
    //   class:"text-xl"
    // }
    <section className="flex flex-col items-center">
      <h1 className="p-6 text-3xl text-emerald-600">ReactDemo</h1>
      <div>
        <span>目前的輸入為:{state}</span>
      </div>
      <button
        className="bg-blue-400 p-4"
        onClick={() => {
          setState(state);
        }}
      >
        正確的渲染
      </button>
      <button
        className="bg-red-400 p-4"
        onClick={() => {
          console.log(state);
        }}
      >
        錯誤的渲染
      </button>
    </section>
  );
}
export default App;
