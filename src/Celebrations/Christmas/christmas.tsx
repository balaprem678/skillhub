import React from 'react'
import ChristmasTree from './ChristmasTree.svg'
import Christmaswindchimes from './Christmaswindchimes.svg'
import snow from './snow.svg'
export default function Christmas() {
  return (
    <div>
      <img
        src={ChristmasTree}
        alt="Christmas Tree"
        className="christmastree"
        style={{ width: '20%', position: 'fixed', bottom: 0, zIndex: 1 }}
      />
      <img
        src={Christmaswindchimes}
        alt="Christmas Wind Chimes"
        style={{ width: '20%', position: 'fixed', top: 0, right: 0, zIndex: 51 }}
      />
      {/* <img src={snow} alt="Snow" /> */}
    </div>
  )
}
    