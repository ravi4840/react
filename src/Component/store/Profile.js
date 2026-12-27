import React from 'react'
import './Profile.css'
import ProfileCard from './ProfileCard'

function Profile() {
  return (
    <div>
       <ProfileCard
       name = "Ravi"
       age={22}
       location="Uttarakhand"
       />

        <ProfileCard
       name = "Aman"
       age={24}
       location="Haryana"
       />

         <ProfileCard
       name = "Aman"
       age={24}
       location="Haryana"
       />

         <ProfileCard
       name = "Aman"
       age={24}
       location="Haryana"
       />

    </div>
     
     
  )
}

export default Profile
