import { useState, useEffect } from "react"

export default function App() {

  const [stories, setstories] = useState([])
  const [loading, setloading] = useState(true)

  const fetchapi = async () => {
    const api = await fetch("https://hacker-news.firebaseio.com/v0/topstories.json")
    const res = await api.json()
    console.log(res)


    const slice = res.slice(0, 10)
    const promises = await Promise.all(slice.map(async (item) => {
      const ids = await fetch(`https://hacker-news.firebaseio.com/v0/item/${item}.json`)
      const res = await ids.json()
      return res
    }))
    setstories(promises)
    setloading(false)
  }

  useEffect(() => {
    fetchapi()
  }, [])

  console.log(stories)
  return (
    <>

      <div className="bg-black text-white">
        <div className="font-semibold text-3xl flex justify-between p-13 h-15 items-center ">
          <span>Hacker News</span>
        
        <button onClick={()=> {setloading(true);fetchapi()}} className="border-2 border-[rgb(66 ,66 ,64)] text-xl p-2 rounded-md bg-[#252524]">
          Refresh
        </button >
        </div>
      </div>

      {loading ? <p className="min-h-screen w-full flex items-center justify-center font-bold text-4xl bg-black text-white">loading...</p> : <div className="min-h-screen bg-black text-white grid grid-cols-2 gap-8 justify-center">
        {stories.map((news) => {
          return (
            <div key={news.id} className="border border-[rgb(66 ,66 ,64)] bg-[#252524]  rounded-md w-full">
              <div className="items-center flex flex-col h-fit">
                <h1 className="font-semibold text-xl border border-[rgb(66 ,66 ,64)] w-full px-50 ">{news.title}</h1>
                <p className="text-sm"> URL: {news.url}</p>
                <div className="flex justify-center flex-col">
                <p> Score: {news.score}</p>
                <p> By: {news.by}</p>
                <p> Descendents: {news.descendants}</p>
                </div>
              </div>
            </div>
          )
        })}

      </div>}
    </>
  )
}