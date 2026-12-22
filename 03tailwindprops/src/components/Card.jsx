import React from 'react'

function Card(username) {
    const{}=username

    return (
         <div className="flex flex-col items-center p-7 rounded-2xl">
  <div>
    <img className="size-48 shadow-xl rounded-md" alt="" src="https://images.pexels.com/photos/37876894/pexels-photo-37876894.jpeg?_gl=1*157i6vj*_ga*MTY5NTcyNTQ3Mi4xNzk3NzUxNzQy*_ga_8JE65Q40S6*czE3OTc3NTE3NDEkbzEkZzEkdDE3OTc3NTE5NzMkajYwJGwwJGgw" />
  </div>
  <div className="flex items-center">
    <span className="text-2xl font-medium">Three shades</span>
    <span className="font-medium text-sky-500">{username}</span>
    <span className="flex gap-2 font-medium text-gray-600 dark:text-gray-400">
    </span>
  </div>
</div>
    )
}

export default Card
