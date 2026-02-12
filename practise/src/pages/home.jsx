import React from 'react'
import {useState, useEffect, useContext} from 'react';
import {CourseContext} from '../context/CourseContext';
import coursesData from '../data/courses.json';
import CourseCard from '../components/CourseCard';
function Home()
{
    const [courses, setCourses] = useState([]);
    const [view, setView] = useState("current");
    const {enrolledCourses} = useContext(CourseContext);

    useEffect(()=>{
        setCourses(coursesData);
    },[]);
    return(
        <div>
            <h1> This is Home Page</h1>
            <button onClick={()=> setView("current")}>Show Current Courses</button>
            <button onClick={()=> setView("enrolled")}>Show Enrolled Courses</button>
            {view === "current" && courses.map(course => (
                <CourseCard key={course.id} course={course}/>
            ))}

            {view === "enrolled" &&  enrolledCourses.map(course => (
                <CourseCard key={course.id} course={course}/>
            ))}
        </div>
    )
}
export default Home;