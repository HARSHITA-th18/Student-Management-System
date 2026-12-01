import { useCallback, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Plus, Pencil, Trash2, Search, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import * as students from '../api/studentApi';
import * as faculty from '../api/facultyApi';
import * as courses from '../api/courseApi';
import Button from '../components/Button';
import Input from '../components/Input';
import Modal from '../components/Modal';
import ConfirmDialog from '../components/ConfirmDialog';
import CourseTitle from '../components/CourseTitle';
import Loader from '../components/Loader';
import Table from '../components/Table';

const configs = {
  students: { title: 'Students', api: students, id: 'student' },
  faculty: { title: 'Faculty', api: faculty, id: 'faculty' },
  courses: { title: 'Courses', api: courses, id: 'course' },
};

const studentInitial = { name: '', email: '', password: '', phone: '', DOB: '', gender: '', address: '', enrollmentNumber: '', department: '', semester: '', admissionDate: '', status: 'active' };
const facultyInitial = { name: '', email: '', password: '', employeeId: '', specialization: '', department: '', experience: '', role: 'faculty' };
const courseInitial = { courseName: '', courseCode: '', description: '', semester: '' };

export default function Management({ type }) {
  const { user } = useSelector((state) => state.auth);
  const config = configs[type];
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('');
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(type === 'students' ? studentInitial : type === 'faculty' ? facultyInitial : courseInitial);

  const loader = type === 'students' ? config.api.getStudents : type === 'faculty' ? config.api.getFaculty : config.api.getCourses;
  const load = useCallback(async () => {
    try {
      const data = await loader();
      setRows(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.response?.data?.message || `Unable to load ${config.title.toLowerCase()}`);
    } finally { setLoading(false); }
  }, [config, loader]);

  useEffect(() => { load(); }, [load]);

  const openCreate = () => {
    setEditing(null);
    setForm(type === 'students' ? studentInitial : type === 'faculty' ? facultyInitial : courseInitial);
    setModal(true); setError(''); setMessage('');
  };

  const openEdit = (row) => {
    const copy = { ...row };
    if (copy.DOB) copy.DOB = copy.DOB.slice(0, 10);
    if (copy.admissionDate) copy.admissionDate = copy.admissionDate.slice(0, 10);
    delete copy.password;
    setEditing(row);
    setForm(copy);
    setModal(true); setError(''); setMessage('');
  };

  const save = async (event) => {
    event.preventDefault();
    setError(''); setMessage('');
    setSaving(true);
    try {
      const payload = { ...form };
      if (type === 'students') {
        payload.phone = Number(payload.phone);
        payload.semester = Number(payload.semester);
      }
      if (type === 'faculty') {
        payload.experience = Number(payload.experience);
      }
      if (type === 'courses') payload.semester = Number(payload.semester);
      if (editing && !payload.password) delete payload.password;
      if (editing) {
        const id = editing._id;
        if (type === 'students') await config.api.updateStudent(id, payload);
        if (type === 'faculty') await config.api.updateFaculty(id, payload);
        if (type === 'courses') await config.api.updateCourse(id, payload);
      } else {
        if (type === 'students') await config.api.createStudent(payload);
        if (type === 'faculty') await config.api.createFaculty(payload);
        if (type === 'courses') await config.api.createCourse(payload);
      }
      setModal(false); setMessage(`${config.title.slice(0, -1)} saved successfully`);
      setLoading(true);
      await load();
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to save record');
    } finally {
      setSaving(false);
    }
  };

  const remove = async () => {
    if (!pendingDelete) return;
    setError(''); setMessage('');
    setDeleteLoading(true);
    try {
      if (type === 'students') await config.api.deleteStudent(pendingDelete._id);
      if (type === 'faculty') await config.api.deleteFaculty(pendingDelete._id);
      if (type === 'courses') await config.api.deleteCourse(pendingDelete._id);
      setPendingDelete(null);
      setMessage(`${config.title.slice(0, -1)} deleted successfully`);
      setLoading(true);
      await load();
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to delete record');
    } finally {
      setDeleteLoading(false);
    }
  };

  const visible = rows.filter((row) => {
    const haystack = Object.values(row).join(' ').toLowerCase();
    const searchMatch = haystack.includes(search.toLowerCase());
    const filterMatch = type !== 'students' || !filter || row.status === filter;
    return searchMatch && filterMatch;
  });

  const canCreate = user?.role === 'admin' || (type === 'courses' && user?.role === 'faculty');
  const canEdit = user?.role === 'admin' || (type === 'courses' && user?.role === 'faculty');
  const canDelete = user?.role === 'admin';

  const input = (key, label, options = {}) => (
    <Input
      label={label}
      as={options.select ? 'select' : 'input'}
      required={options.required !== false}
      type={options.select ? undefined : options.type || 'text'}
      min={options.min}
      value={form[key] ?? ''}
      onChange={(e) => setForm({ ...form, [key]: e.target.value })}
    >
      {options.select && <>
        <option value="">Select {label.toLowerCase()}</option>
          {options.options.map((option) => <option key={option} value={option}>{option}</option>)}
      </>}
    </Input>
  );

  const renderForm = () => {
    if (type === 'students') return <>
      {input('name', 'Full name')}{input('email', 'Email', { type: 'email' })}
      {!editing && input('password', 'Password', { type: 'password' })}
      {input('phone', 'Phone', { type: 'tel' })}{input('DOB', 'Date of birth', { type: 'date' })}
      {input('gender', 'Gender', { select: true, options: ['male', 'female', 'other'] })}
      {input('address', 'Address')}{input('enrollmentNumber', 'Enrollment number')}
      {input('department', 'Department')}{input('semester', 'Semester', { type: 'number', min: 1 })}
      {input('admissionDate', 'Admission date', { type: 'date' })}
      {input('status', 'Status', { select: true, options: ['active', 'inactive'] })}
    </>;
    if (type === 'faculty') return <>
      {input('name', 'Full name')}{input('email', 'Email', { type: 'email' })}
      {input('password', 'Password', { type: 'password', required: !editing })}
      {input('employeeId', 'Employee ID')}{input('specialization', 'Specialization')}
      {input('department', 'Department')}{input('experience', 'Experience (years)', { type: 'number', min: 0 })}
      {input('role', 'Role', { select: true, options: ['faculty', 'admin'] })}
    </>;
    return <>
      {input('courseName', 'Course name')}{input('courseCode', 'Course code')}
      {input('description', 'Description')}{input('semester', 'Semester', { type: 'number', min: 1 })}
    </>;
  };

  const actionColumn = {
    key: 'actions',
    label: 'Actions',
    render: (row) => (
      <div className="flex gap-2">
        {type === 'courses' && <Link to={`/courses/${row._id}`} title="View course" className="rounded-lg p-2 text-slate-600 hover:bg-slate-100"><Eye size={17} /></Link>}
        {canEdit && <button type="button" title="Edit" aria-label={`Edit ${config.id}`} onClick={() => openEdit(row)} className="rounded-lg p-2 text-indigo-600 hover:bg-indigo-50"><Pencil size={17} /></button>}
        {canDelete && <button type="button" title="Delete" aria-label={`Delete ${config.id}`} onClick={() => setPendingDelete(row)} className="rounded-lg p-2 text-red-600 hover:bg-red-50"><Trash2 size={17} /></button>}
      </div>
    ),
  };
  const columns = type === 'students' ? [
    { key: 'name', label: 'Name', render: (row) => <><span className="font-semibold">{row.name}</span><p className="text-xs font-normal text-slate-500">{row.email}</p></> },
    { key: 'enrollmentNumber', label: 'Enrollment' },
    { key: 'department', label: 'Department' },
    { key: 'semester', label: 'Semester' },
    { key: 'status', label: 'Status', render: (row) => <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${row.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>{row.status}</span> },
    actionColumn,
  ] : type === 'faculty' ? [
    { key: 'name', label: 'Name', render: (row) => <><span className="font-semibold">{row.name}</span><p className="text-xs font-normal text-slate-500">{row.email}</p></> },
    { key: 'employeeId', label: 'Employee ID' },
    { key: 'department', label: 'Department' },
    { key: 'specialization', label: 'Specialization' },
    { key: 'role', label: 'Role', render: (row) => <span className="capitalize">{row.role}</span> },
    actionColumn,
  ] : [
    { key: 'courseName', label: 'Course', render: (row) => <Link to={`/courses/${row._id}`} className="font-semibold text-indigo-700 hover:underline">{row.courseName}</Link> },
    { key: 'courseCode', label: 'Code' },
    { key: 'semester', label: 'Semester', render: (row) => `Semester ${row.semester}` },
    { key: 'description', label: 'Description', className: 'max-w-xs text-slate-500' },
    actionColumn,
  ];

  return (
    <div>
      {type === 'courses' ? (
        <CourseTitle title={config.title} subtitle={`${visible.length} records`} actions={canCreate && <Button onClick={openCreate}><Plus size={18} />Add {config.id}</Button>} />
      ) : (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div><h1 className="text-2xl font-bold">{config.title}</h1><p className="mt-1 text-sm text-slate-500">{visible.length} records</p></div>
          {canCreate && <Button onClick={openCreate}><Plus size={18} />Add {config.id}</Button>}
        </div>
      )}
      {message && <div className="mb-4 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{message}</div>}
      {error && !modal && <div role="alert" className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}
      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <div className="flex flex-1 items-center rounded-xl border border-slate-200 bg-white px-3"><Search size={18} className="text-slate-400" /><Input aria-label={`Search ${config.title.toLowerCase()}`} value={search} onChange={(e) => setSearch(e.target.value)} placeholder={`Search ${config.title.toLowerCase()}...`} className="border-0 focus:ring-0" /></div>
        {type === 'students' && <select value={filter} onChange={(e) => setFilter(e.target.value)} className="rounded-xl border border-slate-200 bg-white px-4 py-3"><option value="">All statuses</option><option value="active">Active</option><option value="inactive">Inactive</option></select>}
      </div>
      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
        {loading ? <Loader label={`Loading ${config.title.toLowerCase()}...`} /> : <Table columns={columns} rows={visible} emptyMessage={`No ${config.title.toLowerCase()} found.`} />}
      </div>
      <Modal open={modal} onClose={() => setModal(false)} title={`${editing ? 'Edit' : 'Add'} ${config.id}`}>
        <form onSubmit={save} className="grid gap-4 p-6 sm:grid-cols-2">
          {error && <div role="alert" className="sm:col-span-2 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}
          {renderForm()}
          <div className="sm:col-span-2 flex justify-end gap-3">
            <Button variant="secondary" disabled={saving} onClick={() => setModal(false)}>Cancel</Button>
            <Button type="submit" loading={saving}>Save</Button>
          </div>
        </form>
      </Modal>
      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title={`Delete ${config.id}`}
        message={`Delete ${pendingDelete?.name || pendingDelete?.courseName || 'this record'}? This action cannot be undone.`}
        confirmLabel="Delete"
        loading={deleteLoading}
        onCancel={() => { if (!deleteLoading) setPendingDelete(null); }}
        onConfirm={remove}
      />
    </div>
  );
}
