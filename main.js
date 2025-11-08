const githubDataBoxMain = document.querySelector(".github-data-box-main")

const githubProfileImg = document.querySelector('#github_profile_image');
const profileName = document.querySelector('#profile_name');
const userType = document.querySelector('#userType');
const githubUsername = document.querySelector('#github_username');
const usernameNotFound = document.querySelector('#usernameNotFound');
const profileBio = document.querySelector('#profile_bio');
const accountCreationDate = document.querySelector('#accountCreationDate');
const followers = document.querySelector('#followers');
const following = document.querySelector('#following');
const repositories = document.querySelector('#repositories');
const countryName = document.querySelector('#countryName');
const PortfolioURL = document.querySelector('#PortfolioURL');
const companyName = document.querySelector('#companyName');
const Email = document.querySelector('#Email');


// ================ Gets users data from github API =================
const getGithubData = async (Username) => {
  
  githubDataBoxMain.style.display = 'block'
  document.querySelector("#heroTitle").style.display = 'none'

  // ============= for github profile data =============
  try {
    const response = await fetch(`https://api.github.com/users/${Username}`);

    if(response.status === 404) {
      githubDataBoxMain.classList.add("active")
      usernameNotFound.textContent = `@${Username}` // Inputs username
    }
    else{
      if (!response.ok) throw new Error(`HTTP Error Status: ${response.status}`);
      githubDataBoxMain.classList.remove("active")

      const data = await response.json();
          githubProfileImg.src = data.avatar_url; // Github Profile Pictures
          profileName.textContent = data.name === null ? "Unknown" : data.name; // Github Name
          githubUsername.textContent = `@${data.login}`; // GitHub Username
          userType.textContent = data.type; // Github User Type
          profileBio.textContent = data.bio === null ? "This user didn't have any Bio" : data.bio; // Github Bio

          const createdDate = new Date(data.created_at).toLocaleDateString("en-GB", {
            year: "numeric", month: "short", day: "numeric"
          });
          accountCreationDate.textContent = createdDate
          followers.textContent = data.followers; // Github total followers
          following.textContent = data.following; // Github total following
          repositories.textContent = data.public_repos; // Github total Repositories (Puplic)
  
          const countryIndicator = document.querySelector(".countryIndicator")
          const protfolioIndicator = document.querySelector(".portfolioIndicator")
          const companyIndicator = document.querySelector(".companyIndicator")
          const emailIndicator = document.querySelector(".emailIndicator")
  
          if (data.location === null){
            countryName.textContent = 'No country provided'
            countryIndicator.classList.add("active")
          } else{
            countryName.textContent = data.location
            countryIndicator.classList.remove("active")
          }
  
          if(data.company === null){
            companyName.textContent = 'No company provided'
            companyIndicator.classList.add("active")
          }else{
            companyName.textContent = data.company
            companyIndicator.classList.remove("active")
          }
  
          if(data.email === null){
            Email.textContent = 'No email provided'
            emailIndicator.classList.add("active")
          }else{
            Email.textContent = data.email
             emailIndicator.classList.remove("active")
          }
  
          if (data.blog === null || data.blog === "" || !data.blog){
            PortfolioURL.textContent = 'Link not found'
            PortfolioURL.classList.add("active")
            protfolioIndicator.classList.add("active")
          }else{
            PortfolioURL.textContent = 'Visit'
            PortfolioURL.href = data.blog
            PortfolioURL.classList.remove("active")
            protfolioIndicator.classList.remove("active")
          }
    }


  } catch (error) { console.log('Error:', error) }

// ============= for github public repos =============
  const githubAllRepoConteiner = document.querySelector(".github-all-repos-conteiner")
  githubAllRepoConteiner.innerHTML = ""

  try{
      const repoResponse = await fetch(`https://api.github.com/users/${Username}/repos`);

     if (!repoResponse.ok) throw new Error(`HTTP Error Status: ${response.status}`);

     const repos = await repoResponse.json();

     repos.forEach(repo => {
      // ============== Repo Cards ==============
        const githubRepoBox = `
          <div class="github-repo-box">
            <div class="repo-title-box">
                <h1 id="repoTitle">${repo.name}</h1>
                <span id="repoType">${repo.owner.user_view_type}</span>
            </div>
            <p id="repoDescription">${repo.description ? 
              (repo.description.length > 100 ? repo.description.slice(0, 100)+'...' : repo.description) 
              : 'No description provided.'}
            </p>
            <div class="repo-box-bottom">
              <div class="language-used">${repo.language ? repo.language : 'Unknown'}</div>
                  <div class="repo-reactions">
                      <div class="repo-views"><i class="fa-solid fa-eye"></i><span>${repo.watchers_count}</span></div>
                      <div class="repo-reacts"><i class="fa-solid fa-heart"></i><span>${repo.stargazers_count}</span></div>
                  </div>
              </div>
            </div>
          `;

        // ============= Append all repos =============
        githubAllRepoConteiner.innerHTML += githubRepoBox
     });

     if(repos.length === 0) { document.querySelector(".github-all-repos-conteiner-wrapper").classList.add("active") }
     else{ document.querySelector(".github-all-repos-conteiner-wrapper").classList.remove("active") }


  }catch(error){console.log(error)}

  // Controll slider
  document.getElementById("nextBtn").onclick = () => {
    githubAllRepoConteiner.scrollLeft += 300;
  }
  document.getElementById("prevBtn").onclick = () => {
    githubAllRepoConteiner.scrollLeft -= 300;
  }

};

// ================ Github API rate limit check =================

let remaining;

const rateLimitCheck = async () => {
    try {
    const res = await fetch("https://api.github.com/rate_limit");
    if (!res.ok) throw new Error(`HTTP Error: ${res.status}`);
    const data = await res.json();
    remaining = data.rate.remaining; // update global value
  } catch (e) { console.log(e); }
}
// -------------------------
(async () => {
  await rateLimitCheck(); 
  // ======================== input feilds ========================
  const searchBtn = document.querySelector("#searchBtn") // Search Button
  const dataInput = document.querySelector("#dataInput") // Input feild
  
  // ----------- button cliking -----------
  searchBtn.addEventListener("click", async () => {
    if(!dataInput.value.trim()) alert("Please enter your github username.")
    
    await rateLimitCheck()
    if(remaining === 0) alert("You've reached the GitHub API rate limit. Please wait a few minutes and try again.");

    else getGithubData(dataInput.value);
    
  })
  
  // ----------- Keyboard 'Enter' press -----------
  dataInput.addEventListener("keydown", async (event) => {
    if(event.key === "Enter"){
      if(!dataInput.value.trim()) { alert("Please enter your github username.")}

      await rateLimitCheck()
      if(remaining === 0) alert("You've reached the GitHub API rate limit. Please wait a few minutes and try again.");

      else getGithubData(dataInput.value)
    }
  })

})();

