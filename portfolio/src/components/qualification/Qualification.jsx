import React, { useState } from 'react'; 
import "./qualification.css"; 

const Qualification = () => {
    const[toggleState, setToggleState] = useState(0) ;

    const toggleTab = (index) => {
        setToggleState(index);
    }

  return (
    <section className="qualification section">
        <h1 className="section_title">Qualification</h1>
        <h4 className="section_subtitle"> My Personal journey </h4>

        <div className="qualification_container container">
            <div className="qualification_tabs">
                <div className= { toggleState === 1 ? 
                    "qualification_button qualification_active button--flex" : 
                    "qualification_button button--flex" }
                    onClick= {() => toggleTab(1)}
                    >
                    <i className='uil uil-graduation-cap qualification_icon'></i>   Education
                </div>

                <div className= { toggleState === 2 ? 
                    "qualification_button qualification_active button--flex" : 
                    "qualification_button button--flex" }
                    onClick= {() => toggleTab(2)}
                    >
                    <i className='uil uil-briefcase-alt qualification_icon'></i>    Experience 
                </div>

            </div>

            <div className="qualification_sections">
                <div className= {toggleState === 1 ? 
                                "qualification_content qualification_content-active" :
                                "qualification_content "
                }>
                    <div className="qualification_data">
                        <div>
                            <h3 className="qualification_title">  Web design  </h3>
                            <span className="qualification_subtitle"> Spain - Institute</span>
                            <div className="qualification_calendar">
                                <i className="uil uil-calendar-alt"></i> 2021 - Present
                            </div>
                        </div>

                        <div>
                            <span className="qualification_rounder"> </span>
                            <span className="qualification_line"></span>
                        </div>
                    </div>

                    <div className="qualification_data">
                        <div></div>

                        <div>
                            <span className="qualification_rounder"> </span>
                            <span className="qualification_line"></span>
                        </div>

                        <div>
                            <h3 className="qualification_title"> Art Director </h3>
                            <span className="qualification_subtitle"> Spain - Institute </span>
                            <div className="qualification_calendar">
                                <i className="uil uil-calendar-alt"></i> 2020 - 2021
                            </div>
                        </div>
                    </div>

                    <div className="qualification_data">
                        <div>
                            <h3 className="qualification_title"> Web development </h3>
                            <span className="qualification_subtitle"> Viet Nam </span>
                            <div className="qualification_calendar">
                                <i className="uil uil-calendar-alt"></i> 2018 - 2020
                            </div>
                        </div>

                        <div>
                            <span className="qualification_rounder"> </span>
                            <span className="qualification_line"></span>
                        </div>
                    </div>

                    <div className="qualification_data">
                        <div></div>

                        <div>
                            <span className="qualification_rounder"> </span>
                            <span className="qualification_line"></span>
                        </div>

                        <div>
                            <h3 className="qualification_title"> UX Expert </h3>
                            <span className="qualification_subtitle"> Spain - Institute </span>
                            <div className="qualification_calendar">
                                <i className="uil uil-calendar-alt"></i> 2017 - 2018
                            </div>
                        </div>
                    </div>

                </div>

                <div className= {toggleState === 2 ? 
                                "qualification_content qualification_content-active" :
                                "qualification_content "
                }>
                    <div className="qualification_data">
                        <div>
                            <h3 className="qualification_title">Product Designer</h3>
                            <span className="qualification_subtitle"> Microsoft - Spain </span>
                            <div className="qualification_calendar">
                                <i className="uil uil-calendar-alt"></i> 2021 - Present
                            </div>
                        </div>

                        <div>
                            <span className="qualification_rounder"> </span>
                            <span className="qualification_line"></span>
                        </div>
                    </div>

                    <div className="qualification_data">
                        <div></div>

                        <div>
                            <span className="qualification_rounder"> </span>
                            <span className="qualification_line"></span>
                        </div>

                        <div>
                            <h3 className="qualification_title"> UX Designer </h3>
                            <span className="qualification_subtitle"> Apple Inc - Spain </span>
                            <div className="qualification_calendar">
                                <i className="uil uil-calendar-alt"></i> 2020 - 2021
                            </div>
                        </div>
                    </div>

                    <div className="qualification_data">
                        <div>
                            <h3 className="qualification_title">Web Designer</h3>
                            <span className="qualification_subtitle"> Figma - Spain </span>
                            <div className="qualification_calendar">
                                <i className="uil uil-calendar-alt"></i> 2018 - 2020
                            </div>
                        </div>

                        <div>
                            <span className="qualification_rounder"> </span>
                            <span className="qualification_line"></span>
                        </div>
                    </div>


                </div>
            </div>
        </div>
    </section>
  )
}

export default Qualification