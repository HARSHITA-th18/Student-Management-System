import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { getCourseById } from '../api/courseApi';
import Button from '../components/Button';
import CourseTitle from '../components/CourseTitle';
import Loader from '../components/Loader';

export default function CourseDetails() {
  const { id } = useParams();
  const [result, setResult] = useState({ id: null, course: null, error: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    getCourseById(id)
      .then((data) => {
        if (active) setResult({ id, course: data, error: '' });
      })
      .catch((err) => {
        if (active) setResult({ id, course: null, error: err.response?.data?.message || 'Unable to load course details' });
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, [id]);

  const isLoading = loading || result.id !== id;
  const course = result.id === id ? result.course : null;
  const error = result.id === id ? result.error : '';

  if (isLoading) return <Loader label="Loading course..." />;
  if (error) return <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</div>;
  if (!course) return <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-500">Course not found.</div>;

  return (
    <div>
      <CourseTitle title={course.courseName} subtitle={`Course code ${course.courseCode}`} />
      <section className="max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <dl className="grid gap-6 sm:grid-cols-2">
          <div><dt className="text-sm text-slate-500">Course code</dt><dd className="mt-1 font-semibold text-slate-900">{course.courseCode}</dd></div>
          <div><dt className="text-sm text-slate-500">Semester</dt><dd className="mt-1 font-semibold text-slate-900">{course.semester}</dd></div>
          <div className="sm:col-span-2"><dt className="text-sm text-slate-500">Description</dt><dd className="mt-1 whitespace-pre-wrap text-slate-700">{course.description}</dd></div>
        </dl>
        <Link to="/courses" className="mt-6 inline-flex"><Button variant="secondary"><ArrowLeft size={17} />Back to courses</Button></Link>
      </section>
    </div>
  );
}
