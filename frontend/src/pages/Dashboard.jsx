import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Users, School, BookOpen, Activity } from 'lucide-react';
import { getStudents } from '../api/studentApi';
import { getFaculty } from '../api/facultyApi';
import { getCourses } from '../api/courseApi';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import Loader from '../components/Loader';
import StatCard from '../components/StatCard';

export default function Dashboard() {
  const { user } = useSelector((state) => state.auth);
  const [stats, setStats] = useState({ students: 0, faculty: 0, courses: 0 });
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const courseData = await getCourses();
        setCourses(Array.isArray(courseData) ? courseData : []);
        let studentCount = 0;
        let facultyCount = 0;
        if (user?.role !== 'student') {
          if (user?.role === 'admin') {
            const [students, faculty] = await Promise.all([getStudents(), getFaculty()]);
            studentCount = Array.isArray(students) ? students.length : 0;
            facultyCount = Array.isArray(faculty) ? faculty.length : 0;
          } else {
            const students = await getStudents();
            studentCount = Array.isArray(students) ? students.length : 0;
          }
        }
        setStats({ students: studentCount, faculty: facultyCount, courses: Array.isArray(courseData) ? courseData.length : 0 });
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load dashboard data');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [user?.role]);

  const semesterData = courses.reduce((acc, course) => {
    const key = `Sem ${course.semester}`;
    const item = acc.find((x) => x.name === key);
    if (item) item.courses += 1;
    else acc.push({ name: key, courses: 1 });
    return acc;
  }, []);

  const cards = [
    { label: 'Students', value: stats.students, icon: Users, color: 'from-indigo-500 to-indigo-700', show: user?.role !== 'student' },
    { label: 'Faculty', value: stats.faculty, icon: School, color: 'from-violet-500 to-purple-700', show: user?.role === 'admin' },
    { label: 'Courses', value: stats.courses, icon: BookOpen, color: 'from-cyan-500 to-blue-700', show: true },
  ];

  return (
    <div>
      <div className="mb-7"><h1 className="text-2xl font-bold text-slate-900">Good day, {user?.name}</h1><p className="mt-1 text-sm text-slate-500">Here is your latest academic overview</p></div>
      {error && <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}
      {loading ? <Loader label="Loading dashboard..." /> : <>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {cards.filter((card) => card.show).map(({ label, value, icon: Icon, color }) => (
            <StatCard key={label} label={label} value={value} icon={Icon} color={color} />
          ))}
        </div>
        {semesterData.length > 0 && <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-5 flex items-center gap-2"><Activity size={18} className="text-indigo-600" /><h2 className="font-bold">Courses by semester</h2></div>
          <div className="h-72"><ResponsiveContainer width="100%" height="100%"><BarChart data={semesterData}><CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" /><XAxis dataKey="name" /><YAxis allowDecimals={false} /><Tooltip /><Bar dataKey="courses" fill="#6366f1" radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer></div>
        </div>}
      </>}
    </div>
  );
}