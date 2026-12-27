import React from 'react'
import './Language.css'
import LanguageProvider  from './LanguageContext'
import LanguageSelector from './LanguageSelector'
import LanguageHome from './LanguageHome'
import LanguageHeader from './LanguageHeader'

function Language(){
  return (
    <LanguageProvider>
        <div className='language-container'>
        <LanguageSelector/>
        <LanguageHome/>
        <LanguageHeader/>
        </div>
    </LanguageProvider>
  )
}

export default Language
