
import axios from "axios"
import { useEffect, useState, type ChangeEvent } from "react"
import { FaBackspace } from "react-icons/fa"
import {  useNavigate, useParams } from "react-router-dom"

import { base_url, type BuckItem } from "./MainPage"


export const SingPage = () => {
  const navigate = useNavigate()
  const {id} = useParams()
  // const pathname = useParams()
  // const str = useLocation()
  // console.log(id, pathname, str)

  const [tempItm, setTempItm] = useState<BuckItem>()
  const [detail, setDetail] = useState("")

  useEffect(()=>{
    const getTempItem = async ()=>{
      await axios.get(base_url)
      .then((res)=>{
        const tempList = res.data
        const tempIm = tempList.find((t: BuckItem)=> t._id.toString() == id)
        setTempItm(tempIm) 
      })
      .catch((err)=>{
        console.log(err)
      })
    }
    getTempItem()
  }, [id])

  // const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) =>{
  //   e.preventDefault()
  //   setDetail(e.target.value)
  //   console.log(e.target.value, detail)
  // }
  const handleReset = ()=>{
    if(!tempItm || tempItm == undefined)return;
    setDetail(tempItm.detail)
  }

  const handleConfirm = async () =>{
    const tempItem = {
      id: tempItm?._id,
      title: tempItm?.title,
      detail: detail
    }
    await axios.put(base_url+"/"+ tempItm?._id, tempItem)
    .then(()=>{
      navigate("/")
    })
    .catch((err)=>{
      console.log(err)
    })
  }

  return(
    <div className="fixed boredr z-50 w-full h-full flex items-center justify-center">
      <button onClick={()=> navigate("/")} className="absolute top-6 left-10 add-btn text-3xl text-white/50 hover:text-white transition cursor-pointer"><FaBackspace /></button>
      <div className=" w-4/5 max-w-[500px] h-2/3 rounded-md shadow-md shadow-white/75 overflow-hidden">
        <h6 className="bg-blue-800/50 text-white/75 py-3 pl-4 drop-shadow"># {id}</h6>
        <div className="bg-white/25 h-full flex flex-col py-2">
            <div className="h-4/5 px-3 text-white">
              <h6 className="py-2 text-xl font-bold">Title: {tempItm?.title}</h6>
              <div className="bg-white/15 focus-within:bg-white/50 text-blue-800/75 h-[calc(100%_-_4em)] rounded-md overflow-hidden">
                <textarea onChange={(e: ChangeEvent<HTMLTextAreaElement>)=> setDetail(e.target.value)} 
                className="w-full h-full p-2 outline-none" value={detail} placeholder = {tempItm?.detail}/>
              </div>
            </div>
            <div className="flex flex-row items-center justify-between px-3">
              <button onClick={handleReset} className="cursor-pointer py-1 rounded-md px-6 bg-orange-500/75 text-white">Discard</button>
              <button onClick= {handleConfirm} className="cursor-pointer py-1 rounded-md px-6 bg-blue-600/75 text-white">Confirm</button>
            </div>
        </div>
      </div>
    </div> 
  )
}
