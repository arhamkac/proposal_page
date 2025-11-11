import './App.css'

function App() {

  return (
    <div className='bg-[#FFF5F7] h-screen max-w-full grid grid-rows-3 gap-10'>
      
      <header className="bg-[#FFD6E0] text-[#3D2C2E] h-24 flex items-center justify-center shadow-md rounded-b-2xl">
      <ul className="flex flex-row items-center gap-12 text-xl font-semibold font-sans">
      <li className="text-[#FF6B81] text-2xl font-bold cursor-pointer">💌 Proposal.Com</li>
      <li className="hover:text-[#FF6B81] cursor-pointer transition">Create a Proposal</li>
      <li className="hover:text-[#FF6B81] cursor-pointer transition">Create a Gift</li>
      <li className="hover:text-[#FF6B81] cursor-pointer transition">Write a Poem</li>
      </ul>
      </header>

      <main className='flex justify-center items-centeer'>
         <div className='bg-[#FFD6E0] w-5/6 h-1/2 flex flex-col justify-center items-center rounded-2xl'>
         <p className='text-[#FF6B81] text-2xl font-bold '>
          A Moment of Love for you to make your proposals better and add flavour to your life
         </p>
         </div>
      </main>
    </div>
  )
}

export default App
