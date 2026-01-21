import React from "react"

function GameEnd(props){

  return(
    <div>
      <h3>Finished</h3>
      <button name="Finished" onClick={props.sendData} >DONE!
      </button>
    </div>
  )
}

export default GameEnd
