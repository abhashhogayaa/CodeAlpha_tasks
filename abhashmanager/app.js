// Collaborative Project Management Application - ProjectFlow
class ProjectFlowApp {
    constructor() {
        this.currentUser = null;
        this.currentProject = null;
        this.currentTask = null;
        this.isEditingTask = false;
        this.draggedTask = null;
        this.notifications = [];
        this.activities = [];
        
        this.init();
    }

    init() {
        try {
            this.initializeData();
            this.checkAuthentication();
            this.setupEventListeners();
            this.startRealTimeUpdates();
            
            // Show appropriate initial page
            if (this.currentUser) {
                this.showPage('dashboard');
            } else {
                this.showPage('login');
            }
        } catch (error) {
            console.error('Initialization error:', error);
        }
    }

    // Initialize application data from provided JSON
    initializeData() {
        if (!localStorage.getItem('projectflow_users')) {
            const seedData = {
                "users": [
                    {
                        "id": 1,
                        "name": "Abhash Asthana ",
                        "email": "abhash@example.com",
                        "password": this.hashPassword("password123"),
                        "avatar": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
                        "role": "Product Manager",
                        "online": true,
                        "created_at": "2024-01-15T10:00:00Z"
                    },
                    {
                        "id": 2,
                        "name": "Kartik Singh",
                        "email": "singh@example.com",
                        "password": this.hashPassword("password123"),
                        "avatar": "https://images.unsplash.com/photo-1494790108755-2616b612d75c?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
                        "role": "Developer",
                        "online": false,
                        "created_at": "2024-01-10T09:30:00Z"
                    },
                    {
                        "id": 3,
                        "name": "Mikasa Ackermann",
                        "email": "mika@example.com",
                        "password": this.hashPassword("password123"),
                        "avatar": "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
                        "role": "Designer",
                        "online": true,
                        "created_at": "2024-01-12T14:20:00Z"
                    },
                    {
                        "id": 4,
                        "name": "Suraj",
                        "email": "surya@example.com",
                        "password": this.hashPassword("password123"),
                        "avatar": "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
                        "role": "Marketing Manager",
                        "online": true,
                        "created_at": "2024-01-08T11:45:00Z"
                    }
                ],
                "projects": [
                    {
                        "id": 1,
                        "name": "Mobile App Redesign",
                        "description": "Complete redesign of our mobile application with new UI/UX patterns",
                        "owner_id": 1,
                        "members": [1, 2, 3],
                        "color": "#3B82F6",
                        "created_at": "2024-01-20T10:00:00Z",
                        "due_date": "2024-03-15T23:59:59Z"
                    },
                    {
                        "id": 2,
                        "name": "Q1 Marketing Campaign",
                        "description": "Launch marketing campaign for Q1 product release",
                        "owner_id": 4,
                        "members": [1, 4],
                        "color": "#10B981",
                        "created_at": "2024-01-18T14:30:00Z",
                        "due_date": "2024-02-28T23:59:59Z"
                    },
                    {
                        "id": 3,
                        "name": "API v2.0 Development",
                        "description": "Development of next generation API with improved performance",
                        "owner_id": 2,
                        "members": [1, 2],
                        "color": "#8B5CF6",
                        "created_at": "2024-01-22T09:15:00Z",
                        "due_date": "2024-04-01T23:59:59Z"
                    }
                ],
                "tasks": [
                    {
                        "id": 1,
                        "title": "Design new login screen",
                        "description": "Create modern login interface with improved UX flow and better accessibility",
                        "project_id": 1,
                        "assignee_id": 3,
                        "status": "in_progress",
                        "priority": "high",
                        "due_date": "2024-02-10T17:00:00Z",
                        "created_at": "2024-01-25T10:30:00Z",
                        "updated_at": "2024-01-28T14:20:00Z"
                    },
                    {
                        "id": 2,
                        "title": "Implement user authentication",
                        "description": "Add JWT-based authentication system with proper security measures",
                        "project_id": 1,
                        "assignee_id": 2,
                        "status": "todo",
                        "priority": "high",
                        "due_date": "2024-02-15T17:00:00Z",
                        "created_at": "2024-01-25T11:00:00Z",
                        "updated_at": "2024-01-25T11:00:00Z"
                    },
                    {
                        "id": 3,
                        "title": "Setup CI/CD pipeline",
                        "description": "Configure automated testing and deployment pipeline",
                        "project_id": 1,
                        "assignee_id": 2,
                        "status": "done",
                        "priority": "medium",
                        "due_date": "2024-02-01T17:00:00Z",
                        "created_at": "2024-01-20T09:00:00Z",
                        "updated_at": "2024-01-30T16:45:00Z"
                    },
                    {
                        "id": 4,
                        "title": "Create social media assets",
                        "description": "Design graphics and copy for social media marketing campaign",
                        "project_id": 2,
                        "assignee_id": 4,
                        "status": "in_progress",
                        "priority": "medium",
                        "due_date": "2024-02-05T17:00:00Z",
                        "created_at": "2024-01-28T13:20:00Z",
                        "updated_at": "2024-01-29T10:15:00Z"
                    },
                    {
                        "id": 5,
                        "title": "Plan content calendar",
                        "description": "Develop comprehensive content calendar for Q1 marketing activities",
                        "project_id": 2,
                        "assignee_id": 4,
                        "status": "review",
                        "priority": "low",
                        "due_date": "2024-02-12T17:00:00Z",
                        "created_at": "2024-01-26T15:30:00Z",
                        "updated_at": "2024-01-30T11:40:00Z"
                    },
                    {
                        "id": 6,
                        "title": "Database schema design",
                        "description": "Design optimized database schema for API v2.0",
                        "project_id": 3,
                        "assignee_id": 2,
                        "status": "todo",
                        "priority": "high",
                        "due_date": "2024-02-08T17:00:00Z",
                        "created_at": "2024-01-29T14:00:00Z",
                        "updated_at": "2024-01-29T14:00:00Z"
                    },
                    {
                        "id": 7,
                        "title": "User testing sessions",
                        "description": "Conduct user testing for new mobile interface designs",
                        "project_id": 1,
                        "assignee_id": 1,
                        "status": "todo",
                        "priority": "medium",
                        "due_date": "2024-02-20T17:00:00Z",
                        "created_at": "2024-01-27T12:15:00Z",
                        "updated_at": "2024-01-27T12:15:00Z"
                    },
                    {
                        "id": 8,
                        "title": "Performance optimization",
                        "description": "Optimize API response times and reduce latency",
                        "project_id": 3,
                        "assignee_id": 2,
                        "status": "in_progress",
                        "priority": "high",
                        "due_date": "2024-02-25T17:00:00Z",
                        "created_at": "2024-01-28T16:45:00Z",
                        "updated_at": "2024-01-30T09:30:00Z"
                    }
                ],
                "comments": [
                    {
                        "id": 1,
                        "task_id": 1,
                        "user_id": 1,
                        "content": "Looking great! The new color scheme is much more modern.",
                        "created_at": "2024-01-28T14:30:00Z"
                    },
                    {
                        "id": 2,
                        "task_id": 1,
                        "user_id": 3,
                        "content": "Thanks! I've also added better contrast ratios for accessibility.",
                        "created_at": "2024-01-28T15:45:00Z"
                    },
                    {
                        "id": 3,
                        "task_id": 4,
                        "user_id": 1,
                        "content": "Make sure to align with our brand guidelines for colors and fonts.",
                        "created_at": "2024-01-29T11:20:00Z"
                    },
                    {
                        "id": 4,
                        "task_id": 5,
                        "user_id": 1,
                        "content": "The content calendar looks comprehensive. Ready for review.",
                        "created_at": "2024-01-30T12:00:00Z"
                    }
                ],
                "activities": [
                    {
                        "id": 1,
                        "project_id": 1,
                        "user_id": 3,
                        "action": "moved_task",
                        "details": "Moved 'Design new login screen' to In Progress",
                        "created_at": "2024-01-28T14:20:00Z"
                    },
                    {
                        "id": 2,
                        "project_id": 1,
                        "user_id": 1,
                        "action": "commented",
                        "details": "Added comment to 'Design new login screen'",
                        "created_at": "2024-01-28T14:30:00Z"
                    },
                    {
                        "id": 3,
                        "project_id": 2,
                        "user_id": 4,
                        "action": "moved_task",
                        "details": "Moved 'Plan content calendar' to Review",
                        "created_at": "2024-01-30T11:40:00Z"
                    },
                    {
                        "id": 4,
                        "project_id": 3,
                        "user_id": 2,
                        "action": "created_task",
                        "details": "Created new task 'Performance optimization'",
                        "created_at": "2024-01-28T16:45:00Z"
                    }
                ],
                "notifications": [
                    {
                        "id": 1,
                        "user_id": 1,
                        "title": "New comment on Design new login screen",
                        "message": "Mike Chen commented on your task",
                        "read": false,
                        "created_at": "2024-01-28T15:45:00Z"
                    },
                    {
                        "id": 2,
                        "user_id": 4,
                        "title": "Task due soon",
                        "message": "Create social media assets is due in 2 days",
                        "read": false,
                        "created_at": "2024-01-30T09:00:00Z"
                    }
                ]
            };

            Object.keys(seedData).forEach(key => {
                localStorage.setItem(`projectflow_${key}`, JSON.stringify(seedData[key]));
            });
        }
    }

    // Setup all event listeners with better error handling
    setupEventListeners() {
        try {
            // Navigation
            this.addEventListenerSafe('dashboardBtn', 'click', () => this.showPage('dashboard'));
            this.addEventListenerSafe('backToDashboardBtn', 'click', () => this.showPage('dashboard'));
            this.addEventListenerSafe('logoutBtn', 'click', () => this.logout());

            // Auth forms
            this.addEventListenerSafe('loginForm', 'submit', (e) => this.handleLogin(e));
            this.addEventListenerSafe('registerForm', 'submit', (e) => this.handleRegister(e));
            this.addEventListenerSafe('switchToRegister', 'click', (e) => {
                e.preventDefault();
                this.showPage('register');
            });
            this.addEventListenerSafe('switchToLogin', 'click', (e) => {
                e.preventDefault();
                this.showPage('login');
            });

            // Project management
            this.addEventListenerSafe('createProjectBtn', 'click', () => this.showCreateProjectModal());
            this.addEventListenerSafe('createProjectForm', 'submit', (e) => this.handleCreateProject(e));
            this.addEventListenerSafe('cancelCreateProjectBtn', 'click', () => this.hideModal('createProjectModal'));
            this.addEventListenerSafe('createProjectModalClose', 'click', () => this.hideModal('createProjectModal'));
            this.addEventListenerSafe('createProjectModalOverlay', 'click', () => this.hideModal('createProjectModal'));

            // Task management
            this.addEventListenerSafe('addTaskBtn', 'click', () => this.showCreateTaskModal());
            this.addEventListenerSafe('createTaskForm', 'submit', (e) => this.handleCreateTask(e));
            this.addEventListenerSafe('saveCreateTaskBtn', 'click', () => this.handleCreateTask());
            this.addEventListenerSafe('cancelCreateTaskBtn', 'click', () => this.hideModal('createTaskModal'));
            this.addEventListenerSafe('createTaskModalClose', 'click', () => this.hideModal('createTaskModal'));
            this.addEventListenerSafe('createTaskModalOverlay', 'click', () => this.hideModal('createTaskModal'));

            // Task detail modal
            this.addEventListenerSafe('saveTaskBtn', 'click', () => this.saveTaskChanges());
            this.addEventListenerSafe('cancelTaskBtn', 'click', () => this.hideModal('taskModal'));
            this.addEventListenerSafe('deleteTaskBtn', 'click', () => this.deleteTask());
            this.addEventListenerSafe('taskModalClose', 'click', () => this.hideModal('taskModal'));
            this.addEventListenerSafe('taskModalOverlay', 'click', () => this.hideModal('taskModal'));
            this.addEventListenerSafe('addCommentBtn', 'click', () => this.addComment());

            // Notifications
            this.addEventListenerSafe('notificationIcon', 'click', () => this.toggleNotifications());
            this.addEventListenerSafe('markAllReadBtn', 'click', () => this.markAllNotificationsRead());

            // Close notifications when clicking outside
            document.addEventListener('click', (e) => {
                if (!e.target.closest('.notification-icon') && !e.target.closest('.notifications-panel')) {
                    this.hideNotifications();
                }
            });

            console.log('Event listeners set up successfully');
        } catch (error) {
            console.error('Error setting up event listeners:', error);
        }
    }

    // Helper method to safely add event listeners
    addEventListenerSafe(elementId, event, handler) {
        const element = document.getElementById(elementId);
        if (element) {
            element.addEventListener(event, handler);
            console.log(`Event listener added for ${elementId}`);
        } else {
            console.warn(`Element ${elementId} not found for event listener`);
        }
    }

    // Authentication
    checkAuthentication() {
        const token = localStorage.getItem('projectflow_token');
        const userData = localStorage.getItem('projectflow_current_user');
        
        if (token && userData) {
            try {
                this.currentUser = JSON.parse(userData);
                this.updateNavbarUI();
                this.loadNotifications();
                console.log('User authenticated:', this.currentUser.name);
            } catch (error) {
                console.error('Error parsing user data:', error);
                localStorage.removeItem('projectflow_token');
                localStorage.removeItem('projectflow_current_user');
            }
        }
    }

    handleLogin(e) {
        e.preventDefault();
        console.log('Login form submitted');
        
        const email = document.getElementById('loginEmail').value.trim();
        const password = document.getElementById('loginPassword').value;

        console.log('Login attempt for:', email);

        if (!email || !password) {
            this.showAlert('Please enter both email and password', 'error');
            return;
        }

        try {
            const users = JSON.parse(localStorage.getItem('projectflow_users') || '[]');
            const user = users.find(u => u.email === email && u.password === this.hashPassword(password));

            console.log('Users found:', users.length);
            console.log('Password hash:', this.hashPassword(password));

            if (user) {
                const token = this.generateToken();
                localStorage.setItem('projectflow_token', token);
                localStorage.setItem('projectflow_current_user', JSON.stringify(user));
                
                this.currentUser = user;
                this.updateNavbarUI();
                this.loadNotifications();
                this.showAlert('Welcome back!', 'success');
                
                console.log('Login successful, redirecting to dashboard');
                setTimeout(() => {
                    this.showPage('dashboard');
                }, 500);
            } else {
                console.log('Invalid credentials');
                this.showAlert('Invalid email or password', 'error');
            }
        } catch (error) {
            console.error('Login error:', error);
            this.showAlert('Login failed. Please try again.', 'error');
        }
    }

    handleRegister(e) {
        e.preventDefault();
        console.log('Register form submitted');
        
        const name = document.getElementById('registerName').value.trim();
        const email = document.getElementById('registerEmail').value.trim();
        const password = document.getElementById('registerPassword').value;
        const role = document.getElementById('registerRole').value;

        if (!name || !email || !password || !role) {
            this.showAlert('Please fill in all fields', 'error');
            return;
        }

        try {
            const users = JSON.parse(localStorage.getItem('projectflow_users') || '[]');
            
            if (users.find(user => user.email === email)) {
                this.showAlert('User with this email already exists', 'error');
                return;
            }

            const newUser = {
                id: Date.now(),
                name,
                email,
                password: this.hashPassword(password),
                role,
                avatar: `https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80`,
                online: true,
                created_at: new Date().toISOString()
            };

            users.push(newUser);
            localStorage.setItem('projectflow_users', JSON.stringify(users));

            const token = this.generateToken();
            localStorage.setItem('projectflow_token', token);
            localStorage.setItem('projectflow_current_user', JSON.stringify(newUser));
            
            this.currentUser = newUser;
            this.updateNavbarUI();
            this.showAlert('Account created successfully!', 'success');
            
            setTimeout(() => {
                this.showPage('dashboard');
            }, 500);
            
        } catch (error) {
            console.error('Registration error:', error);
            this.showAlert('Registration failed. Please try again.', 'error');
        }
    }

    logout() {
        localStorage.removeItem('projectflow_token');
        localStorage.removeItem('projectflow_current_user');
        this.currentUser = null;
        this.currentProject = null;
        this.hideAllModals();
        this.showAlert('Logged out successfully', 'info');
        this.showPage('login');
    }

    // UI Management
    updateNavbarUI() {
        const navbar = document.getElementById('navbar');
        const userAvatar = document.getElementById('userAvatarImg');
        const userName = document.getElementById('userName');

        if (this.currentUser && navbar && userAvatar && userName) {
            navbar.classList.remove('hidden');
            userAvatar.src = this.currentUser.avatar;
            userAvatar.alt = this.currentUser.name;
            userName.textContent = this.currentUser.name;
        } else if (navbar) {
            navbar.classList.add('hidden');
        }
    }

    showPage(pageName) {
        console.log('Showing page:', pageName);
        
        // Hide all pages
        document.querySelectorAll('.page, .auth-page').forEach(page => {
            page.classList.add('hidden');
        });

        // Show selected page
        const targetPage = document.getElementById(`${pageName}Page`);
        if (targetPage) {
            targetPage.classList.remove('hidden');

            // Load page-specific data
            if (pageName === 'dashboard' && this.currentUser) {
                this.loadProjects();
            } else if (pageName === 'projectBoard' && this.currentProject) {
                this.loadProjectBoard();
            }
        }

        // Update navbar visibility
        this.updateNavbarUI();
    }

    // Project Management
    loadProjects() {
        if (!this.currentUser) return;

        const projects = JSON.parse(localStorage.getItem('projectflow_projects') || '[]');
        const users = JSON.parse(localStorage.getItem('projectflow_users') || '[]');
        const tasks = JSON.parse(localStorage.getItem('projectflow_tasks') || '[]');

        const userProjects = projects.filter(p => 
            p.members.includes(this.currentUser.id) || p.owner_id === this.currentUser.id
        );

        console.log('Loading projects:', userProjects.length);
        this.renderProjects(userProjects, users, tasks);
    }

    renderProjects(projects, users, tasks) {
        const grid = document.getElementById('projectsGrid');
        if (!grid) return;

        grid.innerHTML = '';

        projects.forEach(project => {
            const projectTasks = tasks.filter(t => t.project_id === project.id);
            const completedTasks = projectTasks.filter(t => t.status === 'done').length;
            const totalTasks = projectTasks.length;
            
            const projectCard = document.createElement('div');
            projectCard.className = 'project-card fade-in';
            projectCard.style.setProperty('--project-color', project.color);
            projectCard.onclick = () => this.openProject(project.id);

            const members = project.members.map(memberId => {
                const user = users.find(u => u.id === memberId);
                return user ? `<div class="member-avatar"><img src="${user.avatar}" alt="${user.name}"></div>` : '';
            }).join('');

            const dueDate = new Date(project.due_date).toLocaleDateString();

            projectCard.innerHTML = `
                <div class="project-card__header">
                    <h3 class="project-card__title">${project.name}</h3>
                    <p class="project-card__description">${project.description}</p>
                </div>
                <div class="project-card__meta">
                    <div class="project-card__due-date">Due: ${dueDate}</div>
                    <div class="project-card__members">${members}</div>
                </div>
                <div class="project-card__stats">
                    <span>Tasks: ${completedTasks}/${totalTasks}</span>
                    <span>${project.members.length} members</span>
                </div>
            `;
            grid.appendChild(projectCard);
        });
    }

    openProject(projectId) {
        const projects = JSON.parse(localStorage.getItem('projectflow_projects') || '[]');
        this.currentProject = projects.find(p => p.id === projectId);
        
        if (this.currentProject) {
            console.log('Opening project:', this.currentProject.name);
            const projectTitle = document.getElementById('projectTitle');
            const projectDescription = document.getElementById('projectDescription');
            
            if (projectTitle) projectTitle.textContent = this.currentProject.name;
            if (projectDescription) projectDescription.textContent = this.currentProject.description;
            
            this.showPage('projectBoard');
        }
    }

    showCreateProjectModal() {
        this.showModal('createProjectModal');
        const form = document.getElementById('createProjectForm');
        if (form) form.reset();
    }

    handleCreateProject(e) {
        if (e) e.preventDefault();
        
        const nameEl = document.getElementById('newProjectName');
        const descriptionEl = document.getElementById('newProjectDescription');
        const dueDateEl = document.getElementById('newProjectDueDate');

        if (!nameEl) return;

        const name = nameEl.value.trim();
        const description = descriptionEl ? descriptionEl.value.trim() : '';
        const dueDate = dueDateEl ? dueDateEl.value : '';

        if (!name) {
            this.showAlert('Project name is required', 'error');
            return;
        }

        const projects = JSON.parse(localStorage.getItem('projectflow_projects') || '[]');
        const newProject = {
            id: Date.now(),
            name: name,
            description: description,
            owner_id: this.currentUser.id,
            members: [this.currentUser.id],
            color: this.getRandomProjectColor(),
            created_at: new Date().toISOString(),
            due_date: dueDate ? new Date(dueDate).toISOString() : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
        };

        projects.push(newProject);
        localStorage.setItem('projectflow_projects', JSON.stringify(projects));

        this.hideModal('createProjectModal');
        this.showAlert('Project created successfully!', 'success');
        this.loadProjects();
    }

    // Task Management
    loadProjectBoard() {
        if (!this.currentProject) return;

        const tasks = JSON.parse(localStorage.getItem('projectflow_tasks') || '[]');
        const projectTasks = tasks.filter(t => t.project_id === this.currentProject.id);

        console.log('Loading project board with tasks:', projectTasks.length);
        this.renderTaskColumns(projectTasks);
        this.setupDragAndDrop();
    }

    renderTaskColumns(tasks) {
        const columns = {
            'todo': document.getElementById('todoColumn'),
            'in_progress': document.getElementById('inProgressColumn'),
            'review': document.getElementById('reviewColumn'),
            'done': document.getElementById('doneColumn')
        };

        // Clear columns
        Object.values(columns).forEach(column => {
            if (column) column.innerHTML = '';
        });

        // Count tasks
        const counts = {
            'todo': 0,
            'in_progress': 0,
            'review': 0,
            'done': 0
        };

        tasks.forEach(task => {
            const column = columns[task.status];
            if (column) {
                counts[task.status]++;
                const taskCard = this.createTaskCard(task);
                column.appendChild(taskCard);
            }
        });

        // Update counts
        const countElements = {
            'todo': document.getElementById('todoCount'),
            'in_progress': document.getElementById('inProgressCount'),
            'review': document.getElementById('reviewCount'),
            'done': document.getElementById('doneCount')
        };

        Object.keys(counts).forEach(status => {
            const element = countElements[status];
            if (element) element.textContent = counts[status];
        });
    }

    createTaskCard(task) {
        const users = JSON.parse(localStorage.getItem('projectflow_users') || '[]');
        const assignee = users.find(u => u.id === task.assignee_id);
        
        const taskCard = document.createElement('div');
        taskCard.className = 'task-card';
        taskCard.draggable = true;
        taskCard.dataset.taskId = task.id;
        taskCard.onclick = () => this.openTaskModal(task.id);

        const dueDate = task.due_date ? new Date(task.due_date).toLocaleDateString() : '';
        const isOverdue = task.due_date && new Date(task.due_date) < new Date() && task.status !== 'done';

        taskCard.innerHTML = `
            <div class="task-card__header">
                <h4 class="task-card__title">${task.title}</h4>
                <p class="task-card__description">${task.description}</p>
            </div>
            <div class="task-card__meta">
                <span class="task-priority task-priority--${task.priority}">${task.priority}</span>
                <div class="task-assignee">
                    ${assignee ? `
                        <div class="task-assignee-avatar">
                            <img src="${assignee.avatar}" alt="${assignee.name}">
                        </div>
                        <span>${assignee.name.split(' ')[0]}</span>
                    ` : 'Unassigned'}
                </div>
            </div>
            ${dueDate ? `<div class="task-due-date ${isOverdue ? 'overdue' : ''}">${dueDate}</div>` : ''}
        `;

        return taskCard;
    }

    setupDragAndDrop() {
        const taskCards = document.querySelectorAll('.task-card');
        const columns = document.querySelectorAll('.column-content');

        taskCards.forEach(card => {
            card.addEventListener('dragstart', (e) => {
                this.draggedTask = e.target;
                e.target.classList.add('dragging');
            });

            card.addEventListener('dragend', (e) => {
                e.target.classList.remove('dragging');
                this.draggedTask = null;
            });
        });

        columns.forEach(column => {
            column.addEventListener('dragover', (e) => {
                e.preventDefault();
                if (column.parentElement) {
                    column.parentElement.classList.add('drag-over');
                }
            });

            column.addEventListener('dragleave', (e) => {
                if (column.parentElement && !column.parentElement.contains(e.relatedTarget)) {
                    column.parentElement.classList.remove('drag-over');
                }
            });

            column.addEventListener('drop', (e) => {
                e.preventDefault();
                if (column.parentElement) {
                    column.parentElement.classList.remove('drag-over');
                }
                
                if (this.draggedTask && column.parentElement) {
                    const taskId = parseInt(this.draggedTask.dataset.taskId);
                    const newStatus = column.parentElement.dataset.status;
                    this.updateTaskStatus(taskId, newStatus);
                }
            });
        });
    }

    updateTaskStatus(taskId, newStatus) {
        const tasks = JSON.parse(localStorage.getItem('projectflow_tasks') || '[]');
        const taskIndex = tasks.findIndex(t => t.id === taskId);
        
        if (taskIndex !== -1) {
            const oldStatus = tasks[taskIndex].status;
            tasks[taskIndex].status = newStatus;
            tasks[taskIndex].updated_at = new Date().toISOString();
            
            localStorage.setItem('projectflow_tasks', JSON.stringify(tasks));
            
            // Add activity
            this.addActivity('moved_task', `Moved '${tasks[taskIndex].title}' from ${oldStatus.replace('_', ' ')} to ${newStatus.replace('_', ' ')}`);
            
            this.loadProjectBoard();
            this.showAlert('Task moved successfully!', 'success');
        }
    }

    // Task Modal Management
    openTaskModal(taskId) {
        const tasks = JSON.parse(localStorage.getItem('projectflow_tasks') || '[]');
        const task = tasks.find(t => t.id === taskId);
        
        if (!task) return;

        console.log('Opening task modal for:', task.title);
        this.currentTask = task;
        this.populateTaskModal(task);
        this.loadTaskComments(taskId);
        this.showModal('taskModal');
    }

    populateTaskModal(task) {
        const titleEl = document.getElementById('taskModalTitle');
        const descriptionEl = document.getElementById('taskDescription');
        const priorityEl = document.getElementById('taskPriority');
        const dueDateEl = document.getElementById('taskDueDate');

        if (titleEl) titleEl.textContent = task.title;
        if (descriptionEl) descriptionEl.value = task.description;
        if (priorityEl) priorityEl.value = task.priority;
        
        if (dueDateEl && task.due_date) {
            const dueDate = new Date(task.due_date);
            dueDateEl.value = dueDate.toISOString().slice(0, 16);
        }

        // Populate assignee dropdown
        this.populateAssigneeDropdown('taskAssignee', task.assignee_id);
    }

    populateAssigneeDropdown(selectId, selectedId = null) {
        const select = document.getElementById(selectId);
        if (!select || !this.currentProject) return;

        const users = JSON.parse(localStorage.getItem('projectflow_users') || '[]');
        const projectMembers = users.filter(u => this.currentProject.members.includes(u.id));

        select.innerHTML = '<option value="">Unassigned</option>';
        projectMembers.forEach(user => {
            const option = document.createElement('option');
            option.value = user.id;
            option.textContent = user.name;
            if (user.id === selectedId) option.selected = true;
            select.appendChild(option);
        });
    }

    saveTaskChanges() {
        if (!this.currentTask) return;

        const tasks = JSON.parse(localStorage.getItem('projectflow_tasks') || '[]');
        const taskIndex = tasks.findIndex(t => t.id === this.currentTask.id);
        
        if (taskIndex !== -1) {
            const descriptionEl = document.getElementById('taskDescription');
            const priorityEl = document.getElementById('taskPriority');
            const assigneeEl = document.getElementById('taskAssignee');
            const dueDateEl = document.getElementById('taskDueDate');

            if (descriptionEl) tasks[taskIndex].description = descriptionEl.value;
            if (priorityEl) tasks[taskIndex].priority = priorityEl.value;
            if (assigneeEl) tasks[taskIndex].assignee_id = parseInt(assigneeEl.value) || null;
            if (dueDateEl) tasks[taskIndex].due_date = dueDateEl.value ? new Date(dueDateEl.value).toISOString() : null;
            
            tasks[taskIndex].updated_at = new Date().toISOString();

            localStorage.setItem('projectflow_tasks', JSON.stringify(tasks));
            
            this.hideModal('taskModal');
            this.loadProjectBoard();
            this.showAlert('Task updated successfully!', 'success');
        }
    }

    deleteTask() {
        if (!this.currentTask) return;

        if (confirm('Are you sure you want to delete this task?')) {
            const tasks = JSON.parse(localStorage.getItem('projectflow_tasks') || '[]');
            const filteredTasks = tasks.filter(t => t.id !== this.currentTask.id);
            
            localStorage.setItem('projectflow_tasks', JSON.stringify(filteredTasks));
            
            this.hideModal('taskModal');
            this.loadProjectBoard();
            this.showAlert('Task deleted successfully!', 'success');
        }
    }

    showCreateTaskModal() {
        if (!this.currentProject) return;

        this.populateAssigneeDropdown('newTaskAssignee');
        this.showModal('createTaskModal');
        const form = document.getElementById('createTaskForm');
        if (form) form.reset();
    }

    handleCreateTask(e) {
        if (e) e.preventDefault();
        
        const titleEl = document.getElementById('newTaskTitle');
        if (!titleEl || !this.currentProject) return;

        const title = titleEl.value.trim();
        const descriptionEl = document.getElementById('newTaskDescription');
        const assigneeEl = document.getElementById('newTaskAssignee');
        const priorityEl = document.getElementById('newTaskPriority');
        const dueDateEl = document.getElementById('newTaskDueDate');

        if (!title) {
            this.showAlert('Task title is required', 'error');
            return;
        }

        const tasks = JSON.parse(localStorage.getItem('projectflow_tasks') || '[]');
        const newTask = {
            id: Date.now(),
            title: title,
            description: descriptionEl ? descriptionEl.value.trim() : '',
            project_id: this.currentProject.id,
            assignee_id: assigneeEl ? (parseInt(assigneeEl.value) || null) : null,
            status: 'todo',
            priority: priorityEl ? priorityEl.value : 'medium',
            due_date: dueDateEl && dueDateEl.value ? new Date(dueDateEl.value).toISOString() : null,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
        };

        tasks.push(newTask);
        localStorage.setItem('projectflow_tasks', JSON.stringify(tasks));

        this.addActivity('created_task', `Created new task '${newTask.title}'`);
        
        this.hideModal('createTaskModal');
        this.loadProjectBoard();
        this.showAlert('Task created successfully!', 'success');
    }

    // Comments System
    loadTaskComments(taskId) {
        const comments = JSON.parse(localStorage.getItem('projectflow_comments') || '[]');
        const users = JSON.parse(localStorage.getItem('projectflow_users') || '[]');
        const taskComments = comments.filter(c => c.task_id === taskId);

        this.renderComments(taskComments, users);
    }

    renderComments(comments, users) {
        const commentsList = document.getElementById('commentsList');
        if (!commentsList) return;

        commentsList.innerHTML = '';

        comments.forEach(comment => {
            const user = users.find(u => u.id === comment.user_id);
            if (!user) return;

            const commentDiv = document.createElement('div');
            commentDiv.className = 'comment fade-in';
            commentDiv.innerHTML = `
                <div class="comment-avatar">
                    <img src="${user.avatar}" alt="${user.name}">
                </div>
                <div class="comment-content">
                    <div class="comment-header">
                        <span class="comment-author">${user.name}</span>
                        <span class="comment-date">${this.formatDate(comment.created_at)}</span>
                    </div>
                    <p class="comment-text">${comment.content}</p>
                </div>
            `;
            commentsList.appendChild(commentDiv);
        });

        commentsList.scrollTop = commentsList.scrollHeight;
    }

    addComment() {
        const contentEl = document.getElementById('newComment');
        if (!contentEl || !this.currentTask) return;

        const content = contentEl.value.trim();
        if (!content) return;

        const comments = JSON.parse(localStorage.getItem('projectflow_comments') || '[]');
        const newComment = {
            id: Date.now(),
            task_id: this.currentTask.id,
            user_id: this.currentUser.id,
            content: content,
            created_at: new Date().toISOString()
        };

        comments.push(newComment);
        localStorage.setItem('projectflow_comments', JSON.stringify(comments));

        contentEl.value = '';
        this.loadTaskComments(this.currentTask.id);
        this.addActivity('commented', `Added comment to '${this.currentTask.title}'`);
        this.showAlert('Comment added!', 'success');
    }

    // Notifications System
    loadNotifications() {
        if (!this.currentUser) return;

        const notifications = JSON.parse(localStorage.getItem('projectflow_notifications') || '[]');
        this.notifications = notifications.filter(n => n.user_id === this.currentUser.id);
        this.updateNotificationCount();
    }

    updateNotificationCount() {
        const unreadCount = this.notifications.filter(n => !n.read).length;
        const countElement = document.getElementById('notificationCount');
        if (countElement) {
            countElement.textContent = unreadCount;
            countElement.style.display = unreadCount > 0 ? 'block' : 'none';
        }
    }

    toggleNotifications() {
        const panel = document.getElementById('notificationsPanel');
        if (!panel) return;

        panel.classList.toggle('hidden');
        
        if (!panel.classList.contains('hidden')) {
            this.renderNotifications();
        }
    }

    hideNotifications() {
        const panel = document.getElementById('notificationsPanel');
        if (panel) panel.classList.add('hidden');
    }

    renderNotifications() {
        const notificationsList = document.getElementById('notificationsList');
        if (!notificationsList) return;

        notificationsList.innerHTML = '';

        this.notifications.slice(0, 10).forEach(notification => {
            const notificationDiv = document.createElement('div');
            notificationDiv.className = `notification-item ${!notification.read ? 'unread' : ''}`;
            notificationDiv.onclick = () => this.markNotificationRead(notification.id);
            
            notificationDiv.innerHTML = `
                <div class="notification-title">${notification.title}</div>
                <div class="notification-message">${notification.message}</div>
                <div class="notification-date">${this.formatDate(notification.created_at)}</div>
            `;
            notificationsList.appendChild(notificationDiv);
        });

        if (this.notifications.length === 0) {
            notificationsList.innerHTML = '<div class="notification-item">No notifications</div>';
        }
    }

    markNotificationRead(notificationId) {
        const notifications = JSON.parse(localStorage.getItem('projectflow_notifications') || '[]');
        const notificationIndex = notifications.findIndex(n => n.id === notificationId);
        
        if (notificationIndex !== -1) {
            notifications[notificationIndex].read = true;
            localStorage.setItem('projectflow_notifications', JSON.stringify(notifications));
            this.loadNotifications();
        }
    }

    markAllNotificationsRead() {
        const notifications = JSON.parse(localStorage.getItem('projectflow_notifications') || '[]');
        notifications.forEach(n => {
            if (n.user_id === this.currentUser.id) n.read = true;
        });
        localStorage.setItem('projectflow_notifications', JSON.stringify(notifications));
        this.loadNotifications();
        this.renderNotifications();
    }

    // Activity System
    addActivity(action, details) {
        if (!this.currentProject || !this.currentUser) return;

        const activities = JSON.parse(localStorage.getItem('projectflow_activities') || '[]');
        const newActivity = {
            id: Date.now(),
            project_id: this.currentProject.id,
            user_id: this.currentUser.id,
            action: action,
            details: details,
            created_at: new Date().toISOString()
        };

        activities.push(newActivity);
        localStorage.setItem('projectflow_activities', JSON.stringify(activities));
    }

    // Real-time Updates Simulation
    startRealTimeUpdates() {
        setInterval(() => {
            if (this.currentUser) {
                this.simulateRealTimeActivity();
            }
        }, 30000); // Every 30 seconds
    }

    simulateRealTimeActivity() {
        if (Math.random() < 0.3) { // 30% chance
            const activities = [
                'Task assignment updated',
                'New comment added',
                'Task status changed',
                'Project updated'
            ];
            const randomActivity = activities[Math.floor(Math.random() * activities.length)];
            this.createNotification('Real-time Update', randomActivity);
        }
    }

    createNotification(title, message) {
        if (!this.currentUser) return;

        const notifications = JSON.parse(localStorage.getItem('projectflow_notifications') || '[]');
        const newNotification = {
            id: Date.now(),
            user_id: this.currentUser.id,
            title: title,
            message: message,
            read: false,
            created_at: new Date().toISOString()
        };

        notifications.push(newNotification);
        localStorage.setItem('projectflow_notifications', JSON.stringify(notifications));
        this.loadNotifications();
    }

    // Modal Management
    showModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('hidden');
            console.log('Modal shown:', modalId);
        }
    }

    hideModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('hidden');
            console.log('Modal hidden:', modalId);
        }
    }

    hideAllModals() {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => modal.classList.add('hidden'));
    }

    // Utility Functions
    showAlert(message, type = 'info') {
        const alertContainer = document.getElementById('alertContainer');
        if (!alertContainer) return;

        const alert = document.createElement('div');
        alert.className = `alert alert--${type}`;
        alert.textContent = message;
        
        alertContainer.appendChild(alert);
        
        setTimeout(() => alert.classList.add('show'), 10);
        
        setTimeout(() => {
            alert.classList.remove('show');
            setTimeout(() => {
                if (alert.parentNode) {
                    alert.parentNode.removeChild(alert);
                }
            }, 250);
        }, 3000);
    }

    hashPassword(password) {
        return btoa(password + 'projectflow_salt');
    }

    generateToken() {
        return btoa(Date.now() + Math.random() + 'projectflow');
    }

    formatDate(dateString) {
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    getRandomProjectColor() {
        const colors = ['#3B82F6', '#10B981', '#8B5CF6', '#F59E0B', '#EF4444', '#06B6D4'];
        return colors[Math.floor(Math.random() * colors.length)];
    }
}

// Initialize the application when DOM is fully loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        console.log('DOM loaded, initializing app...');
        window.app = new ProjectFlowApp();
    });
} else {
    console.log('DOM already ready, initializing app...');
    window.app = new ProjectFlowApp();
}