import React from 'react'

function Section() {
  return (
    <div>
      <div className='leftAside'>
        <article className='articulo1'>Noticia 1</article>
        <article className='articulo2'>Noticia 2</article>
      </div>
      <div className='main'><article className='articulo1'>Noticia 3</article>
        <article className='articulo2'>Noticia4</article></div>
      <div className='rightAside'>
        <article className='articulo1'>Noticia 5 </article>
        <article className='articulo2'> Noticia 6</article>
      </div>
    </div>
  )
}

export default Section
