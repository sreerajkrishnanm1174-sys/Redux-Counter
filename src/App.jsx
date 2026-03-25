import { useDispatch, useSelector } from "react-redux";
import { decrement, increment } from "./redux/features/reducer";
import { store } from "./redux/store/store";

function App() {
  const count = useSelector((state) => state.counter);
  const dispatch = useDispatch();

  return (
    <>
       
      <section className=" h-screen flex justify-center items-center bg-amber-90 ">
        <div className="w-fit h-fit flex gap-2  p-10  bg-amber-50 border-2 border-amber-500 rounded-2xl">
          <button
            className="px-10 py-5  bg-amber-200  text-2xl hover:scale-110 "
            type="button"
            onClick ={() => dispatch(increment())}
          >
            +
          </button>
          <div className="px-10 py-5  bg-amber-200 text-2xl">{count}</div>
          <button
            className="px-10 py-5  bg-amber-200 text-2xl hover:scale-110"
            type="button"
            onClick={() => dispatch(decrement())}
          >
            -
          </button>
        </div>
      </section>
    </>
  );
}

export default App;
