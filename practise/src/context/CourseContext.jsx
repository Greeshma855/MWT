import {createContext, useState} from 'react';
export const CourseContext = createContext();
export function CourseProvider({children})
{
    const [enrolledCourses, setEnrolledCourses] = useState([]);
    const enroll = (course) => {
        setEnrolledCourses(prev => [...prev, course]);
    };
    const disenroll = (id) => {
        setEnrolledCourses(prev => prev.filter(c=> c.id !== id));
    };
    return(
        <CourseContext.Provider value={{enrolledCourses, enroll, disenroll}}>
            {children}
        </CourseContext.Provider>
    )
}
export default CourseProvider;