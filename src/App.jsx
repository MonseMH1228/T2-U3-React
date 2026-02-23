/*
Los componentes son solo funciones que usted define 
para devolver JSX. Cuando React ve un componente en JSX, 
llama a la función con el mismo nombre. 
Lo que sea que la función devuelva reemplaza el 
componente del JSX que lo llamó.
*/ 

//Importa un elemento desde 'react'
import React from 'react';

const schedule = {
  //Nos crea un titulo, en nuestro documento
  title: "CS Courses for 2018-2019",
  //Objetos JSON que seran envíados a los componentes 
  courses: {
    F101: {
      id: "F101",
      meets: "MWF 11:00-11:50",
      title: "Computer Science: Concepts, Philosophy, and Connections"
    },
    F110: {
      id: "F110",
      meets: "MWF 10:00-10:50",
      title: "Intro Programming for non-majors"
    }
  }
  
};


//Declaracion de los componentes
//constante con el nombre del componente, = La informacion creada
const Banner = ({ title }) => (
  //Estructura enviada en HTML
  <h1>{title}</h1>
);

const Course = ({ course }) => (
  <div className="card">
    <div className="card-body">
      <div className="card-title">{ getCourseTerm(course) } CS { getCourseNumber(course) }</div>
      <div className="card-text">{ course.title }</div>
    </div>
  </div>
);

//Segundo componente
const CourseList = ({ courses }) => (
  //Estructura HTML
  <ul>
    {/* FUNCION que rellena la lista presentada */}
    {Object.values(courses).map(course => (
      <li key={course.id}>
        {course.id}: {course.title} — {course.meets}
      </li>
    ))}
  </ul>
);

const App = () => (
  <div>
    <Banner title={schedule.title} />
    <CourseList courses={schedule.courses} />
  </div>
);

export default App;