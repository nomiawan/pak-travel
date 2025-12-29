import { useDispatch,useSelector } from "react-redux"
import { decrement, fetchPosts, increment } from "./store/Counter"
import React,{ useEffect } from "react"
export const CounterComp = () => {
    const {count,posts} = useSelector(state=> state.counter)
    const dispatch = useDispatch()


    useEffect(() => {
        dispatch(fetchPosts())
    }, [])

    return (
        <div>
            <button onClick={()=>dispatch(increment())}>+</button>
            <h1>count {count}</h1>
            <button onClick={()=>dispatch(decrement())}>-</button>
            {
                posts.map(({id,title,body}) => {
                    return (
                        <React.Fragment key={id}>
                            <h1>title:{title}</h1>
                            <h1>body:{body}</h1>
                        </React.Fragment>
                    )
                })
            }
        </div>
    )
}