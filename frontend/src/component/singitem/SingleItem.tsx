import { HiPencil } from "react-icons/hi"
import { MdRestoreFromTrash } from "react-icons/md"
import axios from "axios"
import { Link, useNavigate } from "react-router-dom"

import type { BuckItem } from "@/page/MainPage"

interface SingleItemProps {
  item: BuckItem
  
}

export const SingleItem = ({item}: SingleItemProps) => {
  const navigate = useNavigate()

  const handleDelete = ()=>{

    axios.delete((item._id).toString())
    .then((res)=>{
      console.log(res)
      navigate("/")
    })
    .catch((err)=>{
      console.error("something went wrong in deleting", err)
    })
  }
  return(
    <li className="py-2 px-4 border-b-2 border-blue-500 rounded-lg flex flex-row items-center justify-between ">
      <Link to={`/details/${item._id}`}><h6 className="font-bold text-blue-700">{item.title}</h6></Link>
      <div className="flex items-center justify-end gap-2">
        <button onClick={()=> navigate(`/details/${item._id}`)} className="edit-btn text-blue-700 hover:bg-blue-700/50"><HiPencil /></button>
        <button onClick={handleDelete} className="del-btn text-orange-500 hover:bg-orange-500/50"><MdRestoreFromTrash /></button>
      </div>
    </li>
  )
}
