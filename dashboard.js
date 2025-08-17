 const API_BASE_URL = 'https://one-drop-main-server.onrender.com';
 const token=localStorage.getItem('token');
 if(!token){
    setTimeout(() => {
        dashboard.showToast("Token required!","error");
        window.location.href='index.html';
        
    },1800)
 }

 
      class AdminDashboard {
          constructor() {
              this.currentSection = 'dashboard';
              this.isDarkMode = false;
              this.init();
          }
          init() {
              this.setupEventListeners();
              this.loadSampleData();
              this.checkThemePreference();
          }
          setupEventListeners() {
              // Navigation
              document.querySelectorAll('.nav-item').forEach(item => {
                  item.addEventListener('click', (e) => {
                      e.preventDefault();
                      const section = item.getAttribute('data-section');
                      if (section) {
                          this.switchSection(section);
                      }
                  });
              });
              // Mobile menu toggle
              document.getElementById('menuToggle').addEventListener('click', () => {
                  this.toggleSidebar();
              });
              // Theme toggle
              document.getElementById('themeToggle').addEventListener('click', () => {
                  this.toggleTheme();
              });
              // Logout
              document.getElementById('logoutBtn').addEventListener('click', () => {
                  this.logout();
              });
              // Close modal on overlay click
              document.getElementById('modalOverlay').addEventListener('click', (e) => {
                  if (e.target.id === 'modalOverlay') {
                      this.closeModal();
                  }
              });
          }
          switchSection(sectionName) {
              // Update active nav item
              document.querySelectorAll('.nav-item').forEach(item => {
                  item.classList.remove('active');
              });
              document.querySelector(`[data-section="${sectionName}"]`).classList.add('active');
              // Update active section
              document.querySelectorAll('.section').forEach(section => {
                  section.classList.remove('active');
              });
              document.getElementById(sectionName).classList.add('active');
              // Update page title
              const titles = {
                  dashboard: 'Dashboard',
                  gallery: 'Gallery',
                  projects: 'Projects',
                  messages: 'Messages',
                  videos:'Videos',
                  profiles:'Profiles',
                  settings: 'Settings'
              };
              document.getElementById('pageTitle').textContent = titles[sectionName];
              this.currentSection = sectionName;
              // Close sidebar on mobile
              if (window.innerWidth <= 768) {
                  this.closeSidebar();
              }
          }
          toggleSidebar() {
              const sidebar = document.getElementById('sidebar');
              sidebar.classList.toggle('show');
          }
          closeSidebar() {
              document.getElementById('sidebar').classList.remove('show');
          }
          toggleTheme() {
              this.isDarkMode = !this.isDarkMode;
              const themeIcon = document.querySelector('#themeToggle i');
              
              if (this.isDarkMode) {
                  document.body.setAttribute('data-theme', 'dark');
                  themeIcon.className = 'fas fa-sun';
                  localStorage.setItem('theme', 'dark');
                  
              } else {
                  document.body.removeAttribute('data-theme');
                  themeIcon.className = 'fas fa-moon';
                  localStorage.setItem('theme', 'light');
              }
          }
          checkThemePreference() {
              const savedTheme = localStorage.getItem('theme');
              if (savedTheme === 'dark') {
                  this.isDarkMode = true;
                  this.toggleTheme();
              }
          }
          showToast(message, type = 'info') {
              const toastContainer = document.getElementById('toastContainer');
              const toast = document.createElement('div');
              toast.className = `toast ${type}`;
              const icons = {
                  success: 'fa-check-circle',
                  error: 'fa-exclamation-circle',
                  warning: 'fa-exclamation-triangle',
                  info: 'fa-info-circle'
              };
              toast.innerHTML = `
                  <i class="fas ${icons[type]} toast-icon"></i>
                  <div class="toast-content">
                      <div class="toast-message">${message}</div>
                  </div>
                  <button class="toast-close" onclick="this.parentElement.remove()">
                      <i class="fas fa-times"></i>
                  </button>
              `;
              toastContainer.appendChild(toast);
              // Auto remove after 5 seconds
              setTimeout(() => {
                  if (toast.parentElement) {
                      toast.remove();
                  }
              }, 5000);
          }
          showModal(title, content) {
              document.getElementById('modalTitle').textContent = title;
              document.getElementById('modalContent').innerHTML = content;
              document.getElementById('modalOverlay').classList.add('active');
          }
          closeModal() {
              document.getElementById('modalOverlay').classList.remove('active');
          }
          logout() {
              if (confirm('Are you sure you want to logout?')) {
                  this.showToast('Logging out...', 'info');
                  localStorage.removeItem('token');
                  // Simulate logout process
                  setTimeout(() => {
                      this.showToast('Successfully logged out!', 'success');
                      // Redirect to login page
                      window.location.href = 'index.html';
                  }, 1000);
              }
          }
          loadSampleData() {
              this.loadStats();
              this.loadGalleryData();
              this.loadVideoData();
              this.loadProjectsData();
              this.loadMessagesData();
              this.loadProfileData();
              this.loadSettings();
              this.getProfile();
             
          }

    async  getProfile() {
      try {
          const res=await fetch(`${API_BASE_URL}/api/dash/get`,{
              headers:{
                  'Authorization':`Bearer ${token}`
              }
          });
          const data=await res.json();
          const result=data.data
          if(res.ok){
              console.log(result);
              const welSpan=document.querySelector(".wel-span");
              welSpan.innerText=result.userName;
          }else{
              dashboard.showToast(data.message)
          }
          
      } catch (error) {
          console.log(error);
          dashboard.showToast("Session expired","error")
          dashboard.showToast("Logging Out","info");
          setTimeout(() => {
            window.location.href='index.html'
            
          }, 2200)
        
          
      }
      
  }

          

          async loadSettings(){
            try {
                const res=await fetch(`${API_BASE_URL}/api/setting/get`,{
                    cache:'no-store'
                });
                const data=await res.json();
                const result=data.data

                if(res.ok){
                    document.getElementById("name").value=result.name || '';
                    document.getElementById("email").value=result.email || '';
                    document.getElementById("phone").value=result.phone || '';
                    document.getElementById("address").value=result.address || '';
                    document.getElementById("url").value=result.url || '';
                }else{
                    dashboard.showToast("Failed to fetch new settings");
                }
                
            } catch (error) {
                console.log(error);
                dashboard.showToast("Failed to fetch setting updates","error");
                
            }

          }

          async loadVideoData(){
            try {
                const res=await fetch(`${API_BASE_URL}/api/video/get`);
                const data=await res.json();
                const result=data.data
                const videoGrid=document.querySelector(".video-grid");
                if(res.ok){

                        videoGrid.innerHTML = result.map(video => `
 <div class="gallery-item">
 <img src="${API_BASE_URL}${video.src}" alt="${video.title}" class="gallery-image">
    <div class="gallery-content">
   <h3>${video.title}</h3>
   <video width="100%" controls>
   <source src="${API_BASE_URL}${video.src}" type=video/mp4>
   </video>
   <div class="gallery-actions">
    <button class="btn btn-secondary" onclick="editVideo('${video._id}')">
    <i class="fas fa-edit"></i> Edit
  </button>
<button class="btn btn-danger" onclick="deleteVideo('${video._id}')">
    <i class="fas fa-trash"></i> Delete
</button>
   </div>
     </div>
      </div>
       `).join('');
dashboard.loadStats();

                    

                }else{
                    dashboard.showToast(data.message);
                }
                
            } catch (error) {
                console.log(error);
                dashboard.showToast("Something went wrong!","error");
                
            }
          }

           async loadGalleryData() {

            try {
                const res=await fetch(`${API_BASE_URL}/api/gallery/get`);
                const data=await res.json();
                const result=data.data
                 const galleryGrid = document.getElementById('galleryGrid');

                if(res.ok){
                     galleryGrid.innerHTML = result.map(image => `
                  <div class="gallery-item">
                  <img src="${API_BASE_URL}${image.src}" alt="${image.title}" class="gallery-image">
                     <div class="gallery-content">
                    <h3>${image.title}</h3>
                    <div class="gallery-actions">
                     <button class="btn btn-secondary" onclick="editImage('${image._id}')">
                     <i class="fas fa-edit"></i> Edit
                   </button>
                 <button class="btn btn-danger" onclick="deleteImage('${image._id}')">
                     <i class="fas fa-trash"></i> Delete
                 </button>
                    </div>
                      </div>
                       </div>
                        `).join('');
                 dashboard.loadStats();
  }else{

  }
                
         } catch (error) {
                console.log(error);
                dashboard.showToast("something went wrong","error")
                
            }


          }

          async loadProfileData(){
            try {
                const res=await fetch(`${API_BASE_URL}/api/profile/get`);
                const data=await res.json();
                const result=data.data
                const profileGrid=document.querySelector(".profile-grid");
                if(res.ok){
                    console.log(result)

                        profileGrid.innerHTML = result.map(profile => `
                 <div class="gallery-item">
                <img src="${API_BASE_URL}${profile.src}" alt="${profile.title}" class="gallery-image">
    <div class="gallery-content">
              <h3>${profile.title}</h3>
   <div class="gallery-actions">
<button class="btn btn-danger" onclick="deleteProfile('${profile._id}')">
    <i class="fas fa-trash"></i> Delete
              </button>
   </div>
     </div>
      </div>
       `).join('');
                    

                }else{
                    dashboard.showToast("Failed to load profile photo")
                }
                
            } catch (error) {
                console.error(error);
                dashboard.showToast("Something went wrong!!")
                
            }
          }
          
          async loadProjectsData() {
            try{
                const res=await fetch(`${API_BASE_URL}/api/project/get`);
                const data=await res.json();
                const result=data.data;
                 const projectsTable = document.getElementById('projectsTable');
                  const getStatusBadge = (status) => {
                  const badges = {
                 'Completed': 'success',
                'In Progress': 'warning',
                 'Pending': 'secondary'
     };
                 return `<span class="badge badge-${badges[status] || 'secondary'}">${status}</span>`;
 };


                if(res.ok){
                    console.log(result)
                      projectsTable.innerHTML = result.map(project => `
                          <tr>
                              <td>${project.name}</td>
                              
                              <td>${getStatusBadge(project.status)}</td>
                              <td>${new Date(project.date).toLocaleDateString()}</td>
                              <td>
                                  <button class="btn btn-secondary btn-sm" onclick="editProject('${project._id}')" 
                                        style="margin-right: 0.5rem;">
                                      <i class="fas fa-edit"></i>
                                  </button>
                                  <button class="btn btn-danger btn-sm" onclick="deleteProject('${project._id}')">
                                      <i class="fas fa-trash"></i>
                                  </button>
                              </td>
                              <img width="100" src=${API_BASE_URL}${project.src}>
                          </tr>
                      `).join('');
                      dashboard.loadStats();






                }else{
                    dashboard.showToast(data.message,"error")
                }

            }catch(error){
                console.log(error);
                dashboard.showToast("something went wrong!","error");
            }
          }
          async loadMessagesData() {
            try {
                const res=await fetch(`${API_BASE_URL}/api/message/get`);
                const data=await res.json();
                const result=data.data;

                 const sampleMessages=result
                  const messagesTable = document.getElementById('messagesTable');

                if(res.ok){
                    sampleMessages.push(result);
                       messagesTable.innerHTML = sampleMessages.map(message => `
       <tr>
           <td>${message.from}</td>
           <td>${message.subject}</td>
           <td>${new Date(message.date).toLocaleDateString()}</td>
           <td>
               <button class="btn btn-secondary btn-sm" onclick="replyMessage('${message._id}','${message.from}')" 
                  style="margin-right: 0.5rem;">
                   <i class="fas fa-reply"></i>
               </button>
               <button class="btn btn-danger btn-sm" onclick="deleteMessage('${message._id}')">
                   <i class="fas fa-trash"></i>
               </button>
           </td>
       </tr>
   `).join('');
   dashboard.loadStats();
                    }else{
                    dashboard.showToast(data.message,"error")
                }
                
            } catch (error) {
                console.log(error);
                dashboard.showToast("Something Went wrong","error")
                
            }
         
          }
          async loadStats(){
            const imageNum=document.getElementById("image-num");
            const projectNum=document.getElementById("project-num");
            const messageNum=document.getElementById("message-num");
            const videoNum=document.getElementById("video-num");

            try {

                
            const res=await fetch(`${API_BASE_URL}/api/stats/get`);
            const data=await res.json();
            const message=data.message;
            const image=data.image;
            const project=data.project;
            const video=data.video;
            if(res.ok){
                messageNum.innerText=message;
                imageNum.innerText=image;
                projectNum.innerText=project
                videoNum.innerText=video


            }else{
                dashboard.showToast("Failed to load starts","error")
            }
                
            } catch (error) {
                console.log(error);
                dashboard.showToast("Something went wrong!","error");
                
            }


            
          }
         
      }
      // Initialize Dashboard
      const dashboard = new AdminDashboard();

      //Video Functions
         function showAddVideoModal(){
          const modalContent = `
           <form onsubmit="addVideo(event)">
               <div class="form-group">
                   <label class="form-label">Video Title</label>
                   <input type="text" id="title" class="form-input" name="title" required>
               </div>
               <div class="form-group">
                   <label class="form-label">Video Description</label>
                   <textarea class="form-input form-textarea" id="description" name="description"></textarea>
               </div>
               <div class="form-group">
                   <label class="form-label">Video File</label>
                   <div class="file-upload" onclick="document.getElementById('video').click()">
                       <i class="fas fa-cloud-upload-alt" style="font-size: 3rem; color: var(--primary-blue); 
                               margin-bottom: 1rem;"></i>
                       <p>Click to upload or drag and drop</p>
                       <input type="file" id="video" name="video" accept="video/*" style="display: none;">
                   </div>
               </div>
               <div style="display: flex; gap: 1rem; justify-content: flex-end; margin-top: 2rem;">
                   <button type="button" class="btn btn-secondary" onclick="dashboard.closeModal()">Cancel</button>
                   <button type="submit" class="btn btn-primary">Add Video</button>
               </div>
           </form>
       `;
       dashboard.showModal('Add New Video', modalContent);
   }
   async function addVideo(event){
    event.preventDefault();
    const title=document.getElementById("title").value.trim();
    const description=document.getElementById("description").value.trim();
    const video=document.getElementById("video").files[0];
    if(!title || !description || !video){
        dashboard.showToast("All fields should be filled!");
        return
    }

    const formData=new FormData();
    formData.append('title',title);
    formData.append('description)',description);
    formData.append('video',video);
    try {
        const res=await fetch(`${API_BASE_URL}/api/video/upload`,{
            method:'POST',
            body:formData
        })
        const data=await res.json();
        if(res.ok){
            dashboard.showToast(data.message)
            dashboard.loadStats();
            dashboard.closeModal();


        }else{
            dashboard.showToast("Failed to upload video","error");
        }
        
    } catch (error) {
        console.log(error);
        dashboard.showToast("Something went wrong!","error")
        
    }



   }
      // Gallery Functions
      function showAddImageModal() {
          const modalContent = `
              <form onsubmit="addImage(event)">
                  <div class="form-group">
                      <label class="form-label">Image Title</label>
                      <input type="text" id="title" class="form-input" name="title" required>
                  </div>
                  <div class="form-group">
                      <label class="form-label">Image Description</label>
                      <textarea class="form-input form-textarea" id="description" name="description"></textarea>
                  </div>
                  <div class="form-group">
                      <label class="form-label">Image File</label>
                      <div class="file-upload" onclick="document.getElementById('imageFile').click()">
                          <i class="fas fa-cloud-upload-alt" style="font-size: 3rem; color: var(--primary-blue); 
                                  margin-bottom: 1rem;"></i>
                          <p>Click to upload or drag and drop</p>
                          <input type="file" id="imageFile" name="image" accept="image/*" style="display: none;">
                      </div>
                  </div>
                  <div style="display: flex; gap: 1rem; justify-content: flex-end; margin-top: 2rem;">
                      <button type="button" class="btn btn-secondary" onclick="dashboard.closeModal()">Cancel</button>
                      <button type="submit" class="btn btn-primary">Add Image</button>
                  </div>
              </form>
          `;
          dashboard.showModal('Add New Image', modalContent);
      }
      async function addImage(event) {
          event.preventDefault();
          const title=document.getElementById("title").value;
          const description=document.getElementById("description").value;
          const imageFile=document.getElementById("imageFile").files[0];

          const formData=new FormData();
          formData.append('title',title);
          formData.append('description',description);
          formData.append('image',imageFile);
          try {
            const res=await fetch(`${API_BASE_URL}/api/gallery/add`,{
                method:'POST',
                headers:{
                    'Authorization':`Bearer${token}`
                },
                body:formData
            });
            const data=await res.json();

            if(res.ok){

                     dashboard.showToast('Image added successfully!', 'success');
                     dashboard.closeModal();
                     dashboard.loadGalleryData();
            }else{
                dashboard.showToast("failed to upload image","error")
            }
            
          } catch (error) {
            console.log(error);
            dashboard.showToast("Something went wrong!","error")
            
          }

        
        
        
      }
      //profileFunction

       function showProfileModal() {
     const modalContent = `
         <form onsubmit="addProfile(event)">
             <div class="form-group">
                 <label class="form-label">Image Title</label>
                 <input type="text" id="title" class="form-input" name="title" required>
             </div>
             <div class="form-group">
                 <label class="form-label">Image File</label>
                 <div class="file-upload" onclick="document.getElementById('profileImage').click()">
                     <i class="fas fa-cloud-upload-alt" style="font-size: 3rem; color: var(--primary-blue); 
                             margin-bottom: 1rem;"></i>
                     <p>Click to upload or drag and drop</p>
                     <input type="file" id="profileImage" name="profileImage" accept="image/*" style="display: none;">
                 </div>
             </div>
             <div style="display: flex; gap: 1rem; justify-content: flex-end; margin-top: 2rem;">
                 <button type="button" class="btn btn-secondary" onclick="dashboard.closeModal()">Cancel</button>
                 <button type="submit" class="btn btn-primary">Add Profile</button>
             </div>
         </form>
     `;
     dashboard.showModal('Add New Profile', modalContent);
 }

 async function addProfile(event) {
    event.preventDefault();
    const title=document.getElementById("title").value.trim();
    const image=document.getElementById("profileImage").files[0];
    if(!title || !image){
        dashboard.showToast("all fields are required!!","error");
        return

    }

    const formData=new FormData();
    formData.append('title',title);
    formData.append('image',image);
    try {
        const res=await fetch(`${API_BASE_URL}/api/profile/upload`,{
            method:'POST',
            body:formData
        });
        const data=await res.json();
        if(res.ok){
            dashboard.showToast(data.message,"info");
             dashboard.closeModal();
        }else{
            dashboard.showToast("Fail to upload profilephoto","error")
        }
        
    } catch (error) {
        console.log(error);
        dashboard.showToast("Something went wrong","error")
        
    }
    
 }
      function editImage(id) {
          const modalContent = `
              <form onsubmit="updateImage(event, ${id})">
                  <div class="form-group">
                      <label class="form-label">Image Title</label>
                      <input type="text" class="form-input" id="title" name="title" value="Sample Image Title" required>
                  </div>
                  <div class="form-group">
                      <label class="form-label">Image Description</label>
                      <textarea class="form-input form-textarea" name="description">Sample description</textarea>
                  </div>
                  <div style="display: flex; gap: 1rem; justify-content: flex-end; margin-top: 2rem;">
                      <button type="button" class="btn btn-secondary" onclick="dashboard.closeModal()">Cancel</button>
                      <button type="submit" class="btn btn-primary">Update Image</button>
                  </div>
              </form>
          `;
          dashboard.showModal('Edit Image', modalContent);
      }
      function updateImage(event, id) {
          event.preventDefault();
          dashboard.showToast('Image updated successfully!', 'success');
          dashboard.closeModal();
      }
     async function deleteImage(id) {
          if (!confirm('Are you sure you want to delete this image?')) {
            return
             
          }
          try {
          const res=await fetch(`${API_BASE_URL}/api/gallery/delete/${id}`,{
          method:'DELETE',
          headers:{
          'Content-Type':'application/json'
          }
          });
          const data=await res.json();
          if(res.ok){
           dashboard.showToast(data.message, 'success');
         dashboard.loadGalleryData();
          }else{
          dashboard.showToast("Failed to delete the image!!","error")
          }
            
          } catch (error) {
          console.log(error);
          dashboard.showToast("something went wrong!","error")
            
          }


      }

      async function deleteProfile(id) {
        if(!confirm("Are you sure you want to delete this profile photo?")){
            return
        }
        try {

              const res=await fetch(`${API_BASE_URL}/api/profile/delete/${id}`,{
      method:'DELETE',
      headers:{
          'Content-Type':'application/json'
      }
  });
  const data=await res.json();
  if(res.ok){
    dashboard.showToast(data.message,"info");
    dashboard.loadProfileData();
  }else{
    dashboard.showToast("Failed to delete profile image!!","error");
  }
            
        } catch (error) {
            console.log(error);
            
        }
      
      
      
      
      
      
      
        
      }

      async function deleteVideo(id){
        try {

               if(!confirm('Are sure you want to delete this video?')){
       return
   }
   const res=await fetch(`${API_BASE_URL}/api/video/delete/${id}`,{
       method:'DELETE',
       headers:{
           'Content-Type':'application/json'
       }
   });
   const data=await res.json();
   if(res.ok){
       dashboard.showToast(data.message,"info");
       dashboard.loadVideoData();
       dashboard.loadStats();
   }else{
    dashboard.showToast("Fail to delete video","error")
   }
            
        } catch (error) {
            console.log(error);
            dashboard.showToast("Something went wrong!")
            
        }
     
     
     
 
     
      }

      //deleteVideo
    
      // Project Functions
      function showAddProjectModal() {
          const modalContent = `
              <form onsubmit="addProject(event)">
                  <div class="form-group">
                      <label class="form-label">Project Name</label>
                      <input type="text" id="name" class="form-input" name="name" required>
                  </div>
                  <div class="form-group">
                      <label class="form-label">Description</label>
                      <textarea class="form-input form-textarea" id="desc" name="desc" required></textarea>
                  </div>
                  <div class="form-group">
                      <label class="form-label">Status</label>
                      <select class="form-input" id="status" name="status" required>
                          <option value="Pending">Pending</option>
                          <option value="InProgress">In Progress</option>
                          <option value="Completed">Completed</option>
                      </select>
                  </div>
                  <div class="form-group">
                      <label class="form-label">Start Date</label>
                      <input type="date" id="date" class="form-input" name="date" required>
                  </div>

                     <div class="form-group">
                           <label class="form-label">Project Image</label>
                   <div class="file-upload" onclick="document.getElementById('projectImage').click()">
                       <i class="fas fa-cloud-upload-alt" style="font-size: 3rem; color: var(--primary-blue); 
                   margin-bottom: 1rem;"></i>
                       <p>Click to upload or drag and drop</p>
                  <input type="file" id="projectImage" name="projectImage" accept="image/*" style="display: none;">
       </div>
              </div>
                  <div style="display: flex; gap: 1rem; justify-content: flex-end; margin-top: 2rem;">
                      <button type="button" class="btn btn-secondary" onclick="dashboard.closeModal()">Cancel</button>
                      <button type="submit" class="btn btn-primary">Add Project</button>
                  </div>
              </form>
          `;
          dashboard.showModal('Add New Project', modalContent);
      }
       async function addProject(event) {
          event.preventDefault();
           const name=document.getElementById("name").value.trim();
            const status=document.getElementById("status").value.trim();
            const date=document.getElementById("date").value;
            const desc=document.getElementById("desc").value.trim();
            const image=document.getElementById("projectImage").files[0];

            if(!name ||!status ||!date ||!desc ||!image){
                dashboard.showToast("All fields should be filled","error");
                return
            }
            const formData=new FormData();
            formData.append('name',name);
            formData.append('status',status);
            formData.append('date',date);
            formData.append('desc',desc);
            formData.append('image',image);
 
          try {
            const res=await fetch(`${API_BASE_URL}/api/project/add`,{
                method:'POST',
                body:formData
            });

           const data=await res.json();
           
           if(res.ok){

                 dashboard.showToast(data.message, 'success');
                dashboard.closeModal();
                  dashboard.loadProjectsData();
            }else{
                dashboard.showToast(data.message,"error");
            }
            
          } catch (error) {
          console.log(error);
          dashboard.showToast("Something went wrong","error");
            
          }
         
         
         
      }
      function editProject(id) {
          const modalContent = `
              <form onsubmit="updateProject(event, '${id}')">
                  <div class="form-group">
                      <label class="form-label">Project Name</label>
                      <input type="text" class="form-input" name="name" value="Sample Project" required>
                  </div>
                  <div class="form-group">
                      <label class="form-label">Description</label>
<textarea class="form-input form-textarea" id="desc" name="description" required>Sample description</textarea>

                  </div>
                  <div class="form-group">
                      <label class="form-label">Status</label>
                      <select class="form-input" id="status" name="status" required>
                          <option value="Pending">Pending</option>
                          <option value="In Progress" selected>In Progress</option>
                          <option value="Completed">Completed</option>
                      </select>
                  </div>
                  <div style="display: flex; gap: 1rem; justify-content: flex-end; margin-top: 2rem;">
                      <button type="button" class="btn btn-secondary" onclick="dashboard.closeModal()">Cancel</button>
                      <button type="submit" class="btn btn-primary">Update Project</button>
                  </div>
              </form>
          `;
          dashboard.showModal('Edit Project', modalContent);
      }
      async function updateProject(event, id) {
        event.preventDefault();
        const name=document.getElementById("name").value.trim();
        const desc=document.getElementById("desc").value.trim();
        const status=document.getElementById("status").value.trim();
        try {
            const res=await fetch(`${API_BASE_URL}/api/project/update/${id}`,{
                method:'PUT',
                headers:{
                    'Content-Type':'application/json'
                },
                body:JSON.stringify({name,desc,status})
            })
            const data=await res.json();
            if(res.ok){
                dashboard.showToast(data.message);
                dashboard.loadProjectsData();
                dashboard.closeModal();

            }else{
                dashboard.showToast("Failed to update","error");
            }
            
        } catch (error) {
            console.log(error);
            dashboard.showToast("Error in updating the project!","error")
            
        }
         
         
      }
     async function deleteProject(id) {
          if (!confirm('Are you sure you want to delete this project?')) {
            return
            
             }
             try {
                const res=await fetch(`${API_BASE_URL}/api/project/delete/${id}`,{
                    method:'DELETE',
                    headers:{
                        'Content-Type':'application/json'
                    }
                });
                const data=await res.json();
                if(res.ok){
                      dashboard.showToast(data.message, 'success');
              dashboard.loadProjectsData();
                       dashboard.loadStats();
                }else{
                    dashboard.showToast("Failed to delete the message","error");
                }
                
             } catch (error) {
                console.log(error);
                dashboard.showToast("Something went wrong!","error");
                
             }
      }
      // Message Function
      function replyMessage(id,email) {
          const modalContent = `
              <form onsubmit="sendReply(event,'${id}')">
                  <div class="form-group">
                      <label class="form-label">To:</label>
                      <input type="email" id="to" class="form-input" value="${email}" readonly >
                  </div>
                  <div class="form-group">
                      <label class="form-label">Subject:</label>
                      <input type="text" class="form-input" id="subjectback"  required>
                  </div>
                  <div class="form-group">
                      <label class="form-label">Message:</label>
                      <textarea class="form-input form-textarea" id="reply" name="reply" placeholder="Type your reply here..." 
required style="min-height: 150px;"></textarea>
                  </div>
                  <div style="display: flex; gap: 1rem; justify-content: flex-end; margin-top: 2rem;">
                      <button type="button" class="btn btn-secondary" onclick="dashboard.closeModal()">Cancel</button>
                      <button type="submit" class="btn btn-primary">Send Reply</button>
                  </div>
              </form>
          `;
          dashboard.showModal('Reply to Message', modalContent);
      }
       async function sendReply(event, id) {
          event.preventDefault();
          const to=document.getElementById("to").value.trim();
          const subjectback=document.getElementById("subjectback").value.trim();
          const reply=document.getElementById("reply").value.trim();
          if(!to || !subjectback || !reply){
            dashboard.showToast("Reply cannot be empty","error");
            return
          }
          try {
            const res=await fetch(`${API_BASE_URL}/api/message/reply/${id}`,{
                method:'PUT',
                headers:{
                    'Content-Type':'application/json'
                },
                body:JSON.stringify({to,subjectback,reply})
            })
            const data=await res.json();
            if(res.ok){
                dashboard.showToast(data.message,"info");
                    dashboard.showToast('Image updated successfully!', 'success');
                    dashboard.closeModal();
            }else{
                dashboard.showToast("Fail to send reply","error")
            }
            
          } catch (error) {
            console.log(error);
            dashboard.showToast("Something went wrong","error")
            
          }
        
        
      }
      async function deleteMessage(id) {
          if (confirm('Are you sure you want to delete this message?')) {
            try {
                const res=await fetch(`${API_BASE_URL}/api/message/delete/${id}`,{
                    method:'DELETE',
                    headers:{
                        'Content-Type':'application/json'
                    }
                })
                const data=await res.json();
                if(res.ok){
                     dashboard.showToast(data.message,"info");
                      dashboard.loadMessagesData();
                      dashboard.loadStats();

                }else{
                    dashboard.showToast("Fail to delete the message","error");
                }
               
                
            } catch (error) {
                console.log(error);
                
            }
             
             
          }
      }
      // Settings Functions
      async function saveSettings() {
          const name=document.getElementById("name").value.trim();
          const email=document.getElementById("email").value;
          const phone=document.getElementById("phone").value.trim();
          const url=document.getElementById("url").value;
          const address=document.getElementById("address").value;

          try {
            const res=await fetch(`${API_BASE_URL}/api/setting/update`,{
                method:'PUT',
                headers:{
                    'Content-Type':'application/json'
                },
                body:JSON.stringify({name,email,phone,url,address})
            });
            const data=await res.json();
            if(res.ok){
                dashboard.showToast(data.message,"info");
                dashboard.loadSettings();
            }else{
                dashboard.showToast("Failed to update settings","error")

            }
            
          } catch (error) {
            console.log(error);
            dashboard.showToast("Something with updating settings went wrong","error");
            
          }

      }
      // Add custom CSS for badges and additional styles
      const additionalCSS = `
          .badge {
              padding: 0.25rem 0.75rem;
              border-radius: 50px;
              font-size: 0.75rem;
              font-weight: 600;
              text-transform: uppercase;
          }
          .badge-success {
              background-color: var(--success);
              color: white;
          }
          .badge-warning {
              background-color: var(--warning);
              color: white;
          }
          .badge-secondary {
              background-color: var(--medium-grey);
              color: white;
          }
          .btn-sm {
              padding: 0.5rem 0.75rem;
              font-size: 0.875rem;
          }
          .message-details p {
              margin: 0.5rem 0;
              padding: 0.75rem;
              background: var(--light-grey);
              border-radius: 8px;
          }
          /* Enhanced file upload styles */
          .file-upload input[type="file"] {
              position: absolute;
              opacity: 0;
              width: 100%;
              height: 100%;
              cursor: pointer;
          }
          /* Mobile optimizations */
          @media (max-width: 768px) {
              .btn-sm {
                  padding: 0.25rem 0.5rem;
                  font-size: 0.75rem;
              }
              .table th,
              .table td {
                  padding: 0.5rem;
              }
              .modal {
                  padding: 1rem;
              }
              .stats-grid {
                  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
              }
              .stat-card {
                  padding: 1.5rem;
              }
              .stat-icon {
                  font-size: 2rem;
              }
              .stat-number {
                  font-size: 2rem;
              }
          }
      `;
      // Inject additional CSS
      const style = document.createElement('style');
      style.textContent = additionalCSS;
      document.head.appendChild(style);
      // Handle window resize
      window.addEventListener('resize', () => {
          if (window.innerWidth > 768) {
              document.getElementById('sidebar').classList.remove('show');
          }
      });
      // Add drag and drop functionality for file uploads
      document.addEventListener('DOMContentLoaded', function() {
          // File upload drag and drop
          document.addEventListener('dragover', function(e) {
              const fileUpload = e.target.closest('.file-upload');
              if (fileUpload) {
                  e.preventDefault();
                  fileUpload.classList.add('dragover');
              }
          });
          document.addEventListener('dragleave', function(e) {
              const fileUpload = e.target.closest('.file-upload');
              if (fileUpload) {
                  fileUpload.classList.remove('dragover');
              }
          });
          document.addEventListener('drop', function(e) {
              const fileUpload = e.target.closest('.file-upload');
              if (fileUpload) {
                  e.preventDefault();
                  fileUpload.classList.remove('dragover');
                  const files = e.dataTransfer.files;
                  if (files.length > 0) {
                      const fileInput = fileUpload.querySelector('input[type="file"]');
                      fileInput.files = files;
                      dashboard.showToast('File selected successfully!', 'info');
                  }
              }
          });
      });
      // Close modal with Escape key
      document.addEventListener('keydown', function(e) {
          if (e.key === 'Escape') {
              dashboard.closeModal();
          }
      });