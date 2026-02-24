'use client'
import { useState } from 'react'
import { Play, Check, Clock, Users, Star, BookOpen, Video, Download, Lock, Search, Filter, CreditCard, GraduationCap, Award, TrendingUp } from 'lucide-react'

const courses = [
  { id: 1, title: 'Complete Web Development Bootcamp', instructor: 'Sarah Johnson', students: 12450, rating: 4.9, price: 49, originalPrice: 199, lessons: 156, hours: 48, category: 'Development', image: '💻', featured: true },
  { id: 2, title: 'AI & Machine Learning Masterclass', instructor: 'Dr. Michael Chen', students: 8920, rating: 4.8, price: 79, originalPrice: 299, lessons: 98, hours: 32, category: 'AI', image: '🤖', featured: true },
  { id: 3, title: 'Digital Marketing Pro Course', instructor: 'Emily Davis', students: 6730, rating: 4.7, price: 39, originalPrice: 149, lessons: 72, hours: 24, category: 'Marketing', image: '📈', featured: false },
  { id: 4, title: 'UX/UI Design Mastery', instructor: 'Alex Rivera', students: 5430, rating: 4.9, price: 59, originalPrice: 199, lessons: 84, hours: 28, category: 'Design', image: '🎨', featured: true },
  { id: 5, title: 'Python for Data Science', instructor: 'James Wilson', students: 9870, rating: 4.8, price: 69, originalPrice: 249, lessons: 112, hours: 38, category: 'Data', image: '🐍', featured: false },
  { id: 6, title: 'Content Creation Business', instructor: 'Lisa Park', students: 4320, rating: 4.6, price: 29, originalPrice: 99, lessons: 48, hours: 16, category: 'Business', image: '📱', featured: false },
]

const categories = ['All', 'Development', 'AI', 'Marketing', 'Design', 'Data', 'Business']

const testimonials = [
  { name: 'John D.', role: 'Software Engineer at Google', text: 'This course changed my career. Landed my dream job within 3 months!', avatar: 'J' },
  { name: 'Maria S.', role: 'Freelance Designer', text: 'Best investment I made. The UX course was incredibly thorough.', avatar: 'M' },
  { name: 'David K.', role: 'Data Analyst', text: 'Python course was perfect. Went from beginner to confident coder.', avatar: 'D' },
]

export default function Home() {
  const [activeTab, setActiveTab] = useState('courses')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [enrolledCourses, setEnrolledCourses] = useState<number[]>([])

  const filteredCourses = courses.filter(c => {
    const matchCategory = selectedCategory === 'All' || c.category === selectedCategory
    const matchSearch = c.title.toLowerCase().includes(searchQuery.toLowerCase()) || c.instructor.toLowerCase().includes(searchQuery.toLowerCase())
    return matchCategory && matchSearch
  })

  const handleEnroll = (courseId: number) => {
    setEnrolledCourses([...enrolledCourses, courseId])
    alert('Redirecting to checkout...\n\nIn production: Stripe checkout would open for course enrollment.')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900">
      {/* Header */}
      <header className="border-b border-white/10 bg-slate-900/90 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-white">CourseForge</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <button onClick={() => setActiveTab('courses')} className={`${activeTab === 'courses' ? 'text-white' : 'text-slate-400'} hover:text-white transition`}>Courses</button>
            <button onClick={() => setActiveTab('instructors')} className={`${activeTab === 'instructors' ? 'text-white' : 'text-slate-400'} hover:text-white transition`}>Instructors</button>
            <button onClick={() => setActiveTab('pricing')} className={`${activeTab === 'pricing' ? 'text-white' : 'text-slate-400'} hover:text-white transition`}>Become Instructor</button>
          </nav>
          <div className="flex items-center gap-4">
            <button className="text-slate-300 hover:text-white">Sign In</button>
            <button className="bg-indigo-500 hover:bg-indigo-400 text-white px-5 py-2 rounded-xl font-medium">
              Get Started
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-indigo-500/20 border border-indigo-500/30 rounded-full px-4 py-2 mb-8">
            <Star className="w-4 h-4 text-yellow-400" />
            <span className="text-indigo-300 text-sm">50K+ Students • 500+ Courses • 4.8 Rating</span>
          </div>
          <h1 className="text-5xl font-bold text-white mb-6">
            Master New Skills with<br/>
            <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Expert-Led Courses
            </span>
          </h1>
          <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
            Join thousands of learners transforming their careers with industry-leading courses from expert instructors.
          </p>
          <div className="flex justify-center gap-4">
            <button className="bg-indigo-500 hover:bg-indigo-400 text-white px-8 py-4 rounded-xl font-semibold">
              Explore Courses
            </button>
            <button className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-xl font-semibold border border-white/20">
              Become Instructor
            </button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 px-6 bg-white/5">
        <div className="max-w-6xl mx-auto grid grid-cols-4 gap-8">
          {[
            { icon: Users, value: '50K+', label: 'Active Students' },
            { icon: BookOpen, value: '500+', label: 'Courses' },
            { icon: Award, value: '4.8', label: 'Average Rating' },
            { icon: TrendingUp, value: '95%', label: 'Success Rate' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <stat.icon className="w-8 h-8 text-indigo-400 mx-auto mb-2" />
              <p className="text-3xl font-bold text-white">{stat.value}</p>
              <p className="text-slate-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Courses */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between mb-10">
            <h2 className="text-3xl font-bold text-white">Featured Courses</h2>
            <div className="flex gap-4 mt-4 md:mt-0">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search courses..." className="bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-white placeholder-slate-500" />
              </div>
            </div>
          </div>

          <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
            {categories.map(cat => (
              <button key={cat} onClick={() => setSelectedCategory(cat)} className={`px-4 py-2 rounded-xl font-medium whitespace-nowrap transition ${selectedCategory === cat ? 'bg-indigo-500 text-white' : 'bg-white/5 text-slate-400 hover:bg-white/10'}`}>
                {cat}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map(course => (
              <div key={course.id} className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-indigo-500/50 transition group">
                <div className="h-40 bg-gradient-to-br from-indigo-600/30 to-purple-600/30 flex items-center justify-center text-6xl">
                  {course.image}
                </div>
                <div className="p-5">
                  <span className="text-xs text-indigo-400 font-medium">{course.category}</span>
                  <h3 className="text-white font-semibold mt-1 mb-2 group-hover:text-indigo-400 transition">{course.title}</h3>
                  <p className="text-slate-400 text-sm mb-3">by {course.instructor}</p>
                  <div className="flex items-center gap-4 mb-4 text-sm">
                    <span className="flex items-center gap-1 text-yellow-400"><Star className="w-4 h-4 fill-current" /> {course.rating}</span>
                    <span className="flex items-center gap-1 text-slate-400"><Users className="w-4 h-4" /> {course.students.toLocaleString()}</span>
                    <span className="flex items-center gap-1 text-slate-400"><Clock className="w-4 h-4" /> {course.hours}h</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold text-white">${course.price}</span>
                      <span className="text-slate-500 line-through">${course.originalPrice}</span>
                    </div>
                    {enrolledCourses.includes(course.id) ? (
                      <button className="bg-green-500 text-white px-4 py-2 rounded-xl font-medium flex items-center gap-2">
                        <Check className="w-4 h-4" /> Enrolled
                      </button>
                    ) : (
                      <button onClick={() => handleEnroll(course.id)} className="bg-indigo-500 hover:bg-indigo-400 text-white px-4 py-2 rounded-xl font-medium flex items-center gap-2">
                        <CreditCard className="w-4 h-4" /> Enroll
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6 bg-white/5">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-12">What Our Students Say</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />)}
                </div>
                <p className="text-slate-300 mb-4">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-white font-medium">{t.name}</p>
                    <p className="text-slate-400 text-sm">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-4">Become an Instructor</h2>
          <p className="text-slate-400 text-center mb-12">Share your knowledge and earn money</p>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'Free', price: '$0', features: ['5 courses', 'Basic analytics', 'Community support'], popular: false },
              { name: 'Pro', price: '$29/mo', features: ['Unlimited courses', 'Advanced analytics', 'Priority support', 'Custom branding'], popular: true },
              { name: 'Business', price: '$99/mo', features: ['Everything in Pro', 'Team management', 'API access', 'White-label'], popular: false },
            ].map(plan => (
              <div key={plan.name} className={`bg-white/5 border ${plan.popular ? 'border-indigo-500' : 'border-white/10'} rounded-2xl p-6 relative`}>
                {plan.popular && <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-indigo-500 text-white text-xs px-3 py-1 rounded-full">Popular</span>}
                <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                <p className="text-3xl font-bold text-white mt-2">{plan.price}</p>
                <ul className="mt-6 space-y-3">
                  {plan.features.map(f => (
                    <li key={f} className="text-slate-300 text-sm flex items-center gap-2"><Check className="w-4 h-4 text-green-400" /> {f}</li>
                  ))}
                </ul>
                <button className={`w-full mt-6 py-3 rounded-xl font-medium ${plan.popular ? 'bg-indigo-500 hover:bg-indigo-400 text-white' : 'bg-white/10 hover:bg-white/20 text-white'}`}>
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
              <GraduationCap className="w-4 h-4 text-white" />
            </div>
            <span className="text-white font-semibold">CourseForge</span>
          </div>
          <p className="text-slate-500 text-sm">© 2026 CourseForge. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
