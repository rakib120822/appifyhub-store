import { FadeLoader } from "react-spinners";

function Loader() {
  return (
    <div className='max-w-[1200px] mx-auto flex justify-center items-center min-h-screen'>
      <FadeLoader width={5} height={15} radius={2} color="#9f62f2"/>
    </div>
  )
}

export default Loader
