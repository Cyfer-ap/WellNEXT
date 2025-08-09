// export default function App() {
//   return (
//     <div className="min-h-screen grid place-items-center bg-slate-100">
//       <div className="p-8 rounded-2xl shadow-lg bg-white">
//         <h1 className="text-4xl font-extrabold text-sky-600">Tailwind is ON ✅</h1>
//         <p className="mt-2 text-slate-600">If this isn’t blue & large, the plugin or CSS import isn’t wired.</p>
//       </div>
//     </div>
//   )
// }
//


import React from 'react';

function App() {
  return (
    <div className="flex items-center justify-center h-screen bg-gray-200">
      <div className="text-center p-8 bg-white rounded-lg shadow-xl max-w-xs mx-auto">
        <h1 className="text-4xl font-bold text-blue-500 mb-4">Tailwind is Working!</h1>
        <p className="text-gray-700">This is a test to check if Tailwind CSS is applied properly in React.</p>
      </div>
    </div>
  );
}

export default App;
