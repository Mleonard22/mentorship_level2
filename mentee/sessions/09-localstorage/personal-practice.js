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

    // we are setting the data we have in the local storage of the browser
    localStorage.setItem("profileData", JSON.stringify(profileData))
    
    const storageStausEl = document.getElementById("storage-status")
    storageStausEl.textContent = "✅ Saved at " + new Date().toLocaleTimeString()
    storageStausEl.className = "saved"

}

// 1.1 add a event listener for save profile:

const saveBtn = document.getElementById("save-btn")
saveBtn.addEventListener("click", saveProfile)

// 1.2 get a list of the current skills 

function getCurrentSkills () {
     
    return  Array.from(document.querySelectorAll("#skills-list li")).map( li => li.textContent)
    
}

// 2nd task: keep character count in sync

function updateCharCount () {
    const len = document.getElementById("bio-input").value.length

    document.getElementById("char-count").textContent = len + " / 200"
}


// 3rd Task: loading saved data

function loadProfile() {
    // gets the data from local storage and put it into a variable
    const saved = localStorage.getItem("profileData")

    if (saved == null) {
        renderWithDefaults();
        return
    } 

    // here I am extracting that saved data from a string into it's orginal type of object
    const profileData = JSON.parse(saved);

    document.getElementById("bio-input").value = profileData.bio;

    document.getElementById("skills-list").innerHTML = "";
    profileData.skills.forEach( skill => addSkillToPage(skill));

    document.getElementById("#status-select").value = profileData.status;
    renderStatusBadge(profileData.status);

    applyDarkMode(profileData.darkMode);

    updateCharCount();

    document.getElementById("#storage-status").textContent = "✅ Profile loaded from storage";

}

function applyDarkMode(isDark) {
    
    const themeBtn = document.getElementById("theme-btn")
    
    if (isDark) {
        document.body.classList.add("dark");
        themeBtn.textContent = "☀️ Light Mode";
    } else {
        document.body.classList.remove("dark");
        themeBtn.textContent = "🌙 Dark Mode";
    }
}

function renderWithDefaults() {

    document.getElementById("bio-input").value = defaultProfile.bio

    document.getElementById("skills-list").innerHTML = "";
    // I thought it was like this but I was wrong:
    //Array.from(defaultProfile.skills).forEach( skill => addSkillToPage(skill))
    defaultProfile.skills.forEach((skill) => addSkillToPage(skill));

    // stopped here: Set the #status-select dropdown value to defaultProfile.status
}