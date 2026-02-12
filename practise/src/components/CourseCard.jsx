import {useContext} from 'react';
import {CourseContext} from '../context/CourseContext';
function CourseCard({course})
{
    const {enrolledCourses, enroll, disenroll} = useContext(CourseContext);
    const isEnrolled = enrolledCourses.some(c=> c.id === course.id);
    return(
        <div>
            <h3>{course.title}</h3>
            {isEnrolled ? (<button onClick={() => disenroll(course.id)}>Disenroll</button>
        ):(
            <button onClick={()=>enroll(course)}>Enroll</button>)}
        </div>
    );
}
export default CourseCard;