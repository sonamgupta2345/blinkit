import React from 'react'

export default function Product() {
  return (
    <div>
    <div className='m-auto max-w-7xl px-4 hidden sm:block'>  
    <img src="https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=2700/layout-engine/2022-05/Group-33704.jpg" alt="" />
    </div>
    <div className='max-w-7xl md:flex gap-4 px-4 mx-auto hidden pl-8 flex flex-wrap'>
    <img style={{width:335}} src="https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=720/layout-engine/2023-07/pharmacy-WEB.jpg" alt="" />
    <img style={{width:335}} src="https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=720/layout-engine/2023-07/Pet-Care_WEB.jpg" alt="" />
    <img style={{width:335}} src="https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=720/layout-engine/2023-03/babycare-WEB.jpg" alt="" />
    </div>
    </div>
    
  )
}
