import { useEffect, useState, type FormEvent } from "react"
import axios from "axios"

import { AddNew } from "../component/addnew/AddNew.js"
import { MainList } from "../component/mainlist/MainList.js"

export type BuckItem = {
  _id: object,
  title: string,
  detail: string
}

export const base_url ="http://localhost:5005/api/bucket_list_v2"

export const MainPage = () => {
  const [loading, setLoading] = useState(false)
  const [list, setList] = useState<[] | BuckItem[]>()
  const [inputVal, setInputVal] = useState("")

  useEffect(()=>{
      setLoading(true)
      const getList = async()=>{
      await axios.get(base_url)
      .then((resp)=>{
        console.log(resp)
        setList(resp.data)
        setLoading(false)
      })
      .catch((err)=>{
        console.error("can't fetch the list", err)
      })
    }
    getList()
  }, [setInputVal])


  const handleSubmit = async(e: FormEvent <HTMLFormElement> )=>{
    setLoading(true)
    e.preventDefault()
    const tempNew: BuckItem = {
      _id: {},
      title: inputVal,
      detail: "sdfhjdfgjk"
    }
    console.log(tempNew)
    await axios.post(base_url, tempNew)
    .then(()=>{
      setInputVal("")
      setLoading(false)
      location.reload()
    })
    .catch((err)=>{
      console.error("error in create new item", err)
    })
  }

  return(
    <div className="w-full h-full border relative pd-20 flex flex-col items-center justify-center gap-6">
        <h1 className="absolute w-full top-0 left-0 text-center text-9xl text-white/25 font-bold leading-25">BucketList</h1>
        <AddNew title={inputVal} setTitle={setInputVal} handleSubmit={handleSubmit} />
        <MainList list={list} loading={loading}/>
    </div>
  )
}
