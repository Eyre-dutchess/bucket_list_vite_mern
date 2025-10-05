import type { BuckItem } from "@/page/MainPage"
import { SingleItem } from "../singitem/SingleItem"
import { CircleLoader } from "react-spinners"

interface MainListProps {
  list?: [] | BuckItem[]

  loading: boolean
}

export const MainList = ({list, loading}: MainListProps) => {
  if(loading){
    return <CircleLoader  className="w-[50vw] mt-20 aspect-square text-white"/>
  }
  if(!list || list.length == 0){
    return <p className="w-full p-4 text-3xl text-white/75 text-center">Empty list! start new now</p>
  }
  return(
    <div className=" w-4/5 max-w-[700px] rounded-md p-4 bg-white/50 shadow-blue-500/75 shadow-lg">
      <ul className="w-full h-full">
        {list.map((item, index)=>{
          return <SingleItem key={index} item={item} />
        })}
      </ul>
    </div>
  )
}
