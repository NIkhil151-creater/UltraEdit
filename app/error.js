'use client' // Error boundaries must be Client Components  
 
import { useEffect } from 'react'
 
export default function Error({ error, reset }) {
  useEffect(() => {
    console.error(error)
  }, [error])
 
  return (
    <div className='bg-black text-2xl text-white flex items-center justify-center h-screen w-screen font-serif'>
        A error has occured
    </div>
  )
} 