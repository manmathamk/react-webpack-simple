import React, { useEffect } from "react"

const App = () => {

    useEffect(() => {
        console.log("chk")
    }, [])

    return (
        <div>
            <h1>Host</h1>
        </div>
    )
}

export default App