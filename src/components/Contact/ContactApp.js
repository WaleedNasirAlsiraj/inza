
import React from 'react'
import Siderbar from '../Sidebar/Siderbar'
import ContactPage from './ContactPage'

const ContactApp = ({projectsName, contactData}) => {
  return (
    <div className='h-[100svh] w-full overflow-hidden flex  flex-row gap-5'>
        <Siderbar projectsName={projectsName} />
        <ContactPage contactData={contactData} />
    </div>
  )
}

export default ContactApp