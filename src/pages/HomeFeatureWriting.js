import React from 'react'
import '../style/HomeFeatureWriting.css'
import { FaArrowRight } from "react-icons/fa6";

const HomeFeatureWriting = () => {
  return (
     
  <section className="papersGridSection1">
    <div className="sectionHeading">
      <span>Featured Writing</span>
      <h2>Recent Papers</h2>
    </div>

    <div className="papersGrid">
      <article className="paperCard">
        <img
          src="https://images.unsplash.com/photo-1516979187457-637abb4f9353?q=80&w=1170&auto=format&fit=crop"
          alt="Paper cover"
        />
        <div className="paperCardBody">
          <span className="paperTag">BOOKS</span> { ' '}
           <span className="time"> 6 min preview</span>
          <h3>Notes on Solitude</h3>
          <p>
            A reflective essay on writing alone, attention, and the practice of
            stillness.
          </p>
          <div className="cardMeta">
            <span>Jane Smith</span>
            <span>14 min read</span>
          </div>

          <div className='buttonCont'>
             <h2 className="linkBtn2">Read piece</h2>
              <FaArrowRight color='#fff' />
          </div>
        </div>
      </article>

      <article className="paperCard">
        <img
          src="https://images.unsplash.com/photo-1491841550275-ad7854e35ca6?q=80&w=1170&auto=format&fit=crop"
          alt="Paper cover"
        />
        <div className="paperCardBody">
          <span className="paperTag">POETRY</span> {' '}           
          <span className="time">4 min read</span>

          <h3>Margins of Thought</h3>
          <p>
            A paper examining how annotation and note-taking influence reading
            comprehension.
          </p>
          <div className="cardMeta">
            <span>Michael Brown</span>
            <span>18 min read</span>
          </div>
          <div className='buttonCont'>
             <h2 className="linkBtn2">Read piece</h2>
              <FaArrowRight color='#fff' />
          </div>
        </div>
      </article>

      <article className="paperCard">
        <img
          src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=1170&auto=format&fit=crop"
          alt="Paper cover"
        />
        <div className="paperCardBody">
          <span className="paperTag">ESSAY</span>{' '}           
          <span className="time">9 min read</span>
          <h3>Reading Between Worlds</h3>
          <p>
            On translation, interpretation, and the emotional movement between
            texts and cultures.
          </p>
          <div className="cardMeta">
            <span>Emily White</span>
            <span>21 min read</span>
          </div>
          <div className='buttonCont'>
             <h2 className="linkBtn2">Read piece</h2>
              <FaArrowRight color='#fff' />
          </div>
        </div>
      </article>
    </div>
  </section>
  )
}

export default HomeFeatureWriting