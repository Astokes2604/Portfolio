// Home.js
import React from "react";
import "../../App.css";
import Blogs from "../Blogs/Blogs.js";

function Home() {
    return (
        <div className="container">
            <h1>Alexander Stokes Portfolio — Welcome</h1>
            <p>
                This portfolio showcases my passions, experiences, projects and so much more so come and explore.
                Explore the links in the navigation bar to learn more about my skills, experience, and the projects
                I've been involved in. Feel free to reach out if you have any questions or would like to connect.
            </p>
            <p>-------------</p>
            <h2>Blogs</h2>
            <p>
                Here in the blogs section you'll find a collection of my thoughts, insights, and experiences
                on various topics. I enjoy sharing my knowledge and learning from others, so I hope you find
                these posts engaging and informative. I will be adding photos and videos to the blogs section
                too so you can see the things I have been up to.
            </p>
            <Blogs />
        </div>
    );
}

export default Home;
