
import { AiOutlinePlus } from "react-icons/ai"
import type { FormEvent } from "react"

interface AddNewProps {
  title: string
  setTitle: (title: string) => void
  handleSubmit: (e: FormEvent<HTMLFormElement>) => void
}

export const AddNew = ({title, setTitle, handleSubmit}: AddNewProps) => {
  return(
    <div className="w-1/2 lg:w-1/3 max-w-[600px] shadow-sm bg-white/15 focus-within:bg-white/25 py-1 px-2 shadow-white/15 rounded-full overflow-hidden">
       <form onSubmit={handleSubmit} className="w-full flex items-center bg-transparent" >
         <input value={title} onChange={(e)=> setTitle(e.target.value)} placeholder="add new dreams here"/>
         <button type="submit" name="Add" className="add-btn text-xl text-white p-4"><AiOutlinePlus /></button>
       </form> 
    </div>
  )
}
