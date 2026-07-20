import React,{useState,useRef} from 'react'
import '../style/home.scss'
import { useInterview } from '../hooks/useInterview.js'
import { useNavigate } from 'react-router'

const Home = () => {
    const {loading,generateReport,reports}=useInterview()
    const [jobDescription,setJobDescription]=useState("")
    const [selfDescription,setSelfDescription]=useState("")
    const resumeInputRef=useRef(null)
    const navigate=useNavigate()

    const handleGenerateReport=async ()=>{
        const resumeFile=resumeInputRef.current.files[0]
        const report=await generateReport({jobDescription,selfDescription,resumeFile})
        navigate(`/interview/${report._id}`)
    }

    if(loading){
        return <main className='home'><p>Loading...</p></main>
    }

    return (
        <main className='home'>
            <section className='left'>
                <h1>Job Description</h1>
                <textarea
                   onChange={(e)=>setJobDescription(e.target.value)}
                    id='jobDescription'
                    name='jobDescription'
                    placeholder='Enter job description here...'
                ></textarea>
            </section>

            <section className='right'>
                <div className='input-group'>
                    <label htmlFor='resume'>Upload Resume (PDF):</label>
                    <input ref={resumeInputRef} type='file' id='resume' name='resume' accept='.pdf' />
                </div>

                <div className='input-group'>
                    <label htmlFor='selfDescription'>Self Description:</label>
                    <textarea
                        onChange={(e)=>setSelfDescription(e.target.value)}
                        id='selfDescription'
                        name='selfDescription'
                        placeholder='Enter self description here...'
                    ></textarea>
                </div>

                <button onClick={handleGenerateReport} className='generate-btn' type='button'>
                    Generate Interview Report
                </button>

                {reports?.length > 0 && (
                    <div className='input-group'>
                        <label>Previous Reports:</label>
                        <ul>
                            {reports.map(report=>(
                                <li key={report._id} onClick={()=>navigate(`/interview/${report._id}`)} style={{cursor:'pointer'}}>
                                    {report.title || 'Untitled'} — {report.matchScore}%
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </section>
        </main>
    )
}

export default Home
