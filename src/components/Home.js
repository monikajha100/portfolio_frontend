import React from "react";
import Header from './Header'
import Hero from './Hero'
import Education from './Education'
import Experience from './Experience'
import Skills from './Skills'

export default function Homepage(){
     return(
        <div>
            <Header/>
            <div>
                <Hero/>
            </div>
             <div>
                <Skills/>
            </div> 
           
             <div>
                <Experience/>
            </div>
             <div>
                <Education/>
            </div>
            
           
        </div>
     )
}
