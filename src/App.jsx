import { useState } from "react";

const App = () => {
  const [first, setfirst] = useState("");
  const [details, setdetails] = useState("");
  const [task, settask] = useState([]);

  const formSubmitted = (e) => {
    e.preventDefault();
    const copyTask = [...task];
    copyTask.push({ first, details });
    settask(copyTask);

    setfirst("");
    setdetails("");
  };
  function deleteNote(idx) {
    const copyTask = [...task];
    copyTask.splice(idx, 1);
    settask(copyTask);
  }
  return (
    <div className="min-h-screen bg-zinc-950 text-white font-sans flex items-center justify-center p-6">
      {/* Main Container holding BOTH Form (Left) and Notes (Right) */}
      <div className="flex flex-col lg:flex-row w-full max-w-6xl bg-zinc-900 rounded-2xl border border-zinc-800 shadow-2xl overflow-hidden">
        {/* --- LEFT SIDE: FORM --- */}
        <form
          onSubmit={(e) => {
            formSubmitted(e);
          }}
          className="flex w-full lg:w-1/2 flex-col gap-6 p-10"
        >
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight mb-1">
              New Note
            </h1>
            <p className="text-zinc-400 text-sm">
              Write down your ideas before you forget.
            </p>
          </div>

          <input
            className="px-5 py-3 w-full bg-zinc-950 border border-zinc-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all placeholder-zinc-500"
            type="text"
            placeholder="Enter notes heading"
            value={first}
            onChange={(e) => {
              setfirst(e.target.value);
            }}
          />

          <textarea
            className="px-5 py-3 h-32 w-full bg-zinc-950 border border-zinc-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all placeholder-zinc-500 resize-none"
            placeholder="Write details..."
            value={details}
            onChange={(e) => {
              setdetails(e.target.value);
            }}
          />

          {/* mt-auto pushes the button to the bottom if there is extra space */}
          <button
            type="submit"
            className="mt-auto bg-indigo-500 hover:bg-indigo-600 text-white font-semibold px-5 py-3 rounded-xl w-full transition-all duration-300 shadow-lg shadow-indigo-500/25 active:scale-95"
          >
            Add Note
          </button>
        </form>

        {/* --- RIGHT SIDE: RECENT NOTES --- */}
        {/* Added bg-zinc-900/50 for a slight background contrast from the left side */}
        <div className="w-full lg:w-1/2 lg:border-l border-zinc-800 p-10 flex flex-col bg-zinc-900/50">
          <h1 className="text-3xl font-extrabold tracking-tight mb-6 text-white">
            Recent Notes
          </h1>

          {/* Notes List Container */}
          {/* Added custom height and content-start to keep items aligned to the top */}
          <div className="flex flex-wrap gap-4 overflow-y-auto content-start h-[350px] pr-2">
            {/* Note Card 1 */}
            {task.map(function (elem, id) {
              return (
                <div
                  key={id}
                  className="relative h-48 w-[47%] sm:w-40 rounded-2xl bg-zinc-800 border border-zinc-700 p-4 hover:border-indigo-500 hover:bg-zinc-800/80 transition-all cursor-pointer shadow-md flex flex-col group"
                >
                  <button
                    onClick={(id) => {
                      deleteNote(id);
                    }}
                    className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white p-1.5 rounded-lg transition-all duration-200"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                      className="w-4 h-4"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-1.123c0-1.08-.783-1.993-1.85-2.067a48.107 48.107 0 0 0-3.7-.01c-1.067.074-1.85.987-1.85 2.067v1.123m9.96 0a48.109 48.109 0 0 1-3.707.01"
                      />
                    </svg>
                  </button>

                  <h3 className="font-bold text-zinc-200 group-hover:text-indigo-400 transition-colors line-clamp-1">
                    {elem.first}
                  </h3>
                  <p className="text-zinc-500 text-xs mt-1 mb-3">
                    April 29, 2026
                  </p>
                  <p className="text-zinc-400 text-sm line-clamp-4 leading-relaxed">
                    {elem.details}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
