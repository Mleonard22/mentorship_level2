// default data for the user: 
// I start of with this data on load

const defaultProfile = {
    bio: "A up and coming developer looking to improve",
    skils: ["python", "javascript","excel"],
    status: "active",
    darkMode: true,
}



// 1st task: Saving profile data

function saveProfile() {
    const profileData = {
        bio: document.getElementById("bio-input").value,
        skills: getCurrentSkills(),
        status: document.getElementById("status-select").value,
        darkMode: document.body.classList.contains("dark")
    }

    // we are setting the data we have 
    localStorage.setItem("profileData", JSON.stringify(profileData))
}

// get a list of the current skills 

function getCurrentSkills () {
    return 
}