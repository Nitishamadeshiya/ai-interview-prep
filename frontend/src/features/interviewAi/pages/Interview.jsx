import React,{useState} from 'react'
import '../style/interview.scss'
import { useInterview } from '../hooks/useInterview.js'
import { useParams } from 'react-router'

const Interview = () => {
    const { report, loading, getResumePdf } = useInterview()
    const { interviewId } = useParams()
    const [activeTab,setActiveTab]=useState('technical')

    if(loading || !report){
        return <main className='interview'><p>Loading interview report...</p></main>
    }

    return (
        <main className='interview'>
            <header className='interview-header'>
                <h1>{report.title || 'Interview Report'}</h1>
                <div className='match-score'>Match Score: {report.matchScore}%</div>
                <button className='download-btn' onClick={()=>getResumePdf(interviewId)}>
                    Download Tailored Resume (PDF)
                </button>
            </header>

            <nav className='interview-tabs'>
                <button className={activeTab==='technical'?'active':''} onClick={()=>setActiveTab('technical')}>Technical Questions</button>
                <button className={activeTab==='behavioural'?'active':''} onClick={()=>setActiveTab('behavioural')}>Behavioural Questions</button>
                <button className={activeTab==='skills'?'active':''} onClick={()=>setActiveTab('skills')}>Skill Gaps</button>
                <button className={activeTab==='plan'?'active':''} onClick={()=>setActiveTab('plan')}>Preparation Plan</button>
            </nav>

            <section className='interview-content'>
                {activeTab==='technical' && (
                    <ul className='question-list'>
                        {report.technicalQuestions.map((q,i)=>(
                            <li key={i} className='question-card'>
                                <p className='question'>{q.question}</p>
                                <p className='intention'><strong>Why they ask:</strong> {q.intention}</p>
                                <p className='answer'><strong>How to answer:</strong> {q.answer}</p>
                            </li>
                        ))}
                    </ul>
                )}

                {activeTab==='behavioural' && (
                    <ul className='question-list'>
                        {report.behaviouralQuestions.map((q,i)=>(
                            <li key={i} className='question-card'>
                                <p className='question'>{q.question}</p>
                                <p className='intention'><strong>Why they ask:</strong> {q.intention}</p>
                                <p className='answer'><strong>How to answer:</strong> {q.answer}</p>
                            </li>
                        ))}
                    </ul>
                )}

                {activeTab==='skills' && (
                    <ul className='skill-list'>
                        {report.skillGaps.map((gap,i)=>(
                            <li key={i} className={`skill-tag skill-tag--${gap.severity}`}>
                                {gap.skill} <span className='severity'>({gap.severity})</span>
                            </li>
                        ))}
                    </ul>
                )}

                {activeTab==='plan' && (
                    <ol className='plan-list'>
                        {report.preparationPlan.map((day)=>(
                            <li key={day.day} className='plan-day'>
                                <h3>Day {day.day}: {day.focus}</h3>
                                <ul>
                                    {day.tasks.map((task,i)=>(<li key={i}>{task}</li>))}
                                </ul>
                            </li>
                        ))}
                    </ol>
                )}
            </section>
        </main>
    )
}

export default Interview
