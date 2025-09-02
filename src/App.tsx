import { useEffect, useState } from "react";

function App() {
  let [state, setState] = useState(0); //解釋命名規則
  //const state
  //const setState = function()
  useEffect(() => {
    console.log("組件已經更新");
  }, [state]); //解釋依賴陣列

  return (
    // {
    //   type: "span",
    //   ref: null,
    //   props: {
    //     className: "foo",
    //     children: "Hello"
    //   },
    // }
    <section className="flex flex-col items-center">
      <h1 className="p-6 text-3xl text-emerald-600">ReactDemo</h1>
      <div>
        {/* JS邏輯直接處理HTML內容，透過{}表達JS的內容 */}
        <span>目前的輸入為:{state}</span>
      </div>
      <button
        className="bg-blue-400 p-4"
        onClick={() => {
          setState(state + 1);
        }}
      >
        正確的渲染
      </button>
      <button
        className={`${state ? "bg-red-400" : "bg-red-400"} p-4`}
        onClick={() => {
          state = state + 1;
          console.log(state);
        }}
      >
        錯誤的渲染
      </button>
    </section>
  );
}
export default App;
