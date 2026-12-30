"use client";

import { useMemo, useState } from "react";
import {
  BookOpen, CalendarDays, Check, CheckCircle2, ChevronDown, Circle,
  Clock3, Command, GraduationCap, LayoutDashboard, Plus, Search,
  Settings2, Sparkles, Target, TrendingUp
} from "lucide-react";

type Task = {
  id: number;
  title: string;
  course: string;
  due: string;
  status: "To do" | "In progress" | "Done";
  tag: string;
};

const initialTasks: Task[] = [
  { id: 1, title: "Research essay: first draft", course: "Critical Thinking", due: "Today", status: "In progress", tag: "Essay" },
  { id: 2, title: "Problem set 04", course: "Statistics", due: "Tomorrow", status: "To do", tag: "Assignment" },
  { id: 3, title: "Read Module 5 notes", course: "Introduction to Science", due: "Jan 04", status: "To do", tag: "Reading" },
  { id: 4, title: "Group presentation slides", course: "Quantum Computing", due: "Jan 06", status: "Done", tag: "Project" },
];

const courses = [
  { name: "Critical Thinking", code: "HUM 102", color: "#dcebe0", icon: "CT", progress: 72 },
  { name: "Statistics", code: "STA 110", color: "#e8e2f4", icon: "ST", progress: 58 },
  { name: "Introduction to Science", code: "SCI 101", color: "#f5e9d8", icon: "SC", progress: 84 },
  { name: "Quantum Computing", code: "CSC 204", color: "#dce9f3", icon: "QC", progress: 46 },
];

export default function PageContent() {
  const [tasks, setTasks] = useState(initialTasks);
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [newTitle, setNewTitle] = useState("");

  const visibleTasks = useMemo(() => tasks.filter((task) => {
    const matchesFilter = filter === "All" || task.status === filter;
    const matchesQuery = (task.title + " " + task.course).toLowerCase().includes(query.toLowerCase());
    return matchesFilter && matchesQuery;
  }), [tasks, filter, query]);

  function cycleStatus(id: number) {
    setTasks((current) => current.map((task) => {
      if (task.id !== id) return task;
      const next = task.status === "To do" ? "In progress" : task.status === "In progress" ? "Done" : "To do";
      return { ...task, status: next };
    }));
  }

  function addTask() {
    const title = newTitle.trim();
    if (!title) return;
    setTasks((current) => [...current, {
      id: Math.max(0, ...current.map((task) => task.id)) + 1,
      title, course: "Personal", due: "No date", status: "To do", tag: "Task"
    }]);
    setNewTitle("");
    setShowAdd(false);
  }

  const completed = tasks.filter((task) => task.status === "Done").length;

  return (
    <main className="shell">
      <aside className="sidebar">
        <a className="brand" href="#" aria-label="StudyStack home">
          <span className="brand-mark"><GraduationCap size={21} /></span>
          <span>study<span className="brand-light">stack</span></span>
        </a>
        <div className="workspace-label">WORKSPACE <ChevronDown size={13} /></div>
        <div className="workspace"><span className="workspace-avatar">S</span><span>My semester</span><ChevronDown size={14} /></div>
        <nav className="nav">
          <a className="nav-item active" href="#overview"><LayoutDashboard size={17} /> Overview</a>
          <a className="nav-item" href="#courses"><BookOpen size={17} /> My courses</a>
          <a className="nav-item" href="#tasks"><CheckCircle2 size={17} /> Assignments <span className="nav-count">{tasks.filter(t => t.status !== "Done").length}</span></a>
          <a className="nav-item" href="#planner"><CalendarDays size={17} /> Study planner</a>
        </nav>
        <div className="sidebar-bottom">
          <div className="upgrade-card"><span className="upgrade-icon"><Sparkles size={16} /></span><strong>Make space to focus.</strong><p>Your study life, organised in one place.</p></div>
          <a className="nav-item" href="#settings"><Settings2 size={17} /> Settings</a>
          <div className="profile"><div className="profile-avatar">S</div><div><strong>Student</strong><small>My workspace</small></div><ChevronDown size={15} /></div>
        </div>
      </aside>

      <section className="main">
        <header className="topbar">
          <div className="breadcrumb">Workspace <span>/</span> <strong>Overview</strong></div>
          <div className="top-actions"><span className="date-label"><CalendarDays size={15} /> Your semester</span><div className="top-avatar">S</div></div>
        </header>

        <div className="content" id="overview">
          <div className="welcome-row">
            <div><div className="eyebrow">YOUR LEARNING SPACE</div><h1>Good to see you <span>👋</span></h1><p className="subheading">A little progress each day adds up. Here's your overview.</p></div>
            <button className="primary-button" onClick={() => setShowAdd(true)}><Plus size={16} /> Add a task</button>
          </div>

          <div className="stats-grid">
            <div className="stat-card"><div className="stat-top"><span>Active courses</span><span className="stat-icon green"><BookOpen size={17} /></span></div><strong>04</strong><small>In your workspace</small></div>
            <div className="stat-card"><div className="stat-top"><span>Open assignments</span><span className="stat-icon purple"><Target size={17} /></span></div><strong>{tasks.filter(t => t.status !== "Done").length.toString().padStart(2, "0")}</strong><small>Waiting for your attention</small></div>
            <div className="stat-card"><div className="stat-top"><span>Completed</span><span className="stat-icon yellow"><Check size={17} /></span></div><strong>{completed.toString().padStart(2, "0")}</strong><small>Tasks checked off</small></div>
            <div className="stat-card"><div className="stat-top"><span>Weekly focus</span><span className="stat-icon blue"><Clock3 size={17} /></span></div><strong>6.5<span className="stat-unit">h</span></strong><small>Study time logged</small></div>
          </div>

          <div className="section-heading" id="courses"><div><h2>Your courses</h2><p>Everything you're learning, in one place.</p></div><a href="#courses">View all <span>↗</span></a></div>
          <div className="course-grid">
            {courses.map((course) => <article className="course-card" key={course.code}>
              <div className="course-card-top"><span className="course-icon" style={{ background: course.color }}>{course.icon}</span><span className="dots">···</span></div>
              <div className="course-code">{course.code}</div><h3>{course.name}</h3>
              <div className="progress-label"><span>Course progress</span><strong>{course.progress}%</strong></div>
              <div className="progress-track"><span style={{ width: course.progress + "%" }} /></div>
            </article>)}
          </div>

          <div className="lower-grid">
            <section className="panel tasks-panel" id="tasks">
              <div className="panel-heading"><div><h2>Upcoming assignments</h2><p>Keep an eye on what needs doing.</p></div><button className="text-button" onClick={() => setShowAdd(true)}>+ Add new</button></div>
              <div className="task-toolbar"><div className="search-box"><Search size={15} /><input aria-label="Search assignments" placeholder="Search tasks..." value={query} onChange={(e) => setQuery(e.target.value)} /></div><select aria-label="Filter tasks" value={filter} onChange={(e) => setFilter(e.target.value)}><option>All</option><option>To do</option><option>In progress</option><option>Done</option></select></div>
              <div className="task-list">
                {visibleTasks.map((task) => <div className="task-row" key={task.id}>
                  <button className={"task-check " + (task.status === "Done" ? "checked" : "")} aria-label={"Change status for " + task.title} onClick={() => cycleStatus(task.id)}>{task.status === "Done" ? <Check size={13} /> : <Circle size={16} />}</button>
                  <div className="task-info"><strong className={task.status === "Done" ? "task-done" : ""}>{task.title}</strong><small>{task.course} <span>·</span> {task.tag}</small></div>
                  <span className={"due " + (task.due === "Today" ? "due-today" : "")}>{task.due}</span>
                </div>)}
                {visibleTasks.length === 0 && <div className="empty-state">No matching tasks. Try another search or filter.</div>}
              </div>
            </section>

            <section className="panel planner-panel" id="planner">
              <div className="panel-heading"><div><h2>This week</h2><p>Your study rhythm at a glance.</p></div><span className="week-pill">Weekly view</span></div>
              <div className="week-summary"><div><strong>6.5h</strong><small>Focus time</small></div><div className="week-trend"><TrendingUp size={15} /> Keep it going</div></div>
              <div className="week-chart" aria-label="Illustrative weekly study time chart">
                {[["M",38],["T",66],["W",48],["T",82],["F",54],["S",28],["S",15]].map(([day, height], i) => <div className="day-column" key={i}><div className="bar-area"><span className={i === 3 ? "bar highlighted" : "bar"} style={{ height: height + "%" }} /></div><small>{day}</small></div>)}
              </div>
              <div className="planner-note"><span><Command size={15} /></span><p><strong>Small steps count.</strong> Set aside a focused session for one task today.</p></div>
            </section>
          </div>
          <footer>Made for curious minds. <span>StudyStack</span> · Your space to make progress.</footer>
        </div>
      </section>

      {showAdd && <div className="modal-backdrop" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) setShowAdd(false); }}>
        <form className="modal" onSubmit={(e) => { e.preventDefault(); addTask(); }}>
          <div className="modal-heading"><div><span className="eyebrow">STAY ON TRACK</span><h2>Add a task</h2></div><button type="button" className="close-button" onClick={() => setShowAdd(false)} aria-label="Close">×</button></div>
          <label htmlFor="task-title">Task name</label><input id="task-title" autoFocus value={newTitle} onChange={(e) => setNewTitle(e.target.value)} placeholder="e.g. Review lecture notes" />
          <div className="modal-actions"><button type="button" className="secondary-button" onClick={() => setShowAdd(false)}>Cancel</button><button className="primary-button" type="submit" disabled={!newTitle.trim()}>Add task</button></div>
        </form>
      </div>}
    </main>
  );
}
