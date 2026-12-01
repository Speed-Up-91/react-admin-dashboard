import React from 'react'
import { TooltipComponent } from '@syncfusion/ej2-react-popups'
import { FiSettings } from 'react-icons/fi'

export default function SettingButton() {
  return (
    <div className='fixed right-4 bottom-4' style={{ zIndex: 1000 }}>
      <TooltipComponent content='Settings' position='Top'>
        <button className='p-2 rounded-full text-white bg-blue-500 hover:bg-blue-600 hover:drop-shadow-2xl'>
          <FiSettings />
        </button>
      </TooltipComponent>
    </div>
  )
}
