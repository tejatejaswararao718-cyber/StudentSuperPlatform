/**
 * Student Super Platform - Main Application Logic
 * Modern SPA Implementation
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. CORE UI & SPA ROUTING
       ========================================================================== */
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.spa-section');
    const menuToggle = document.getElementById('menuToggle');
    const navLinksContainer = document.getElementById('navLinksContainer');
    const linkCards = document.querySelectorAll('.link-card');

    function navigateTo(targetId) {
        // Hide all sections
        sections.forEach(sec => {
            sec.classList.remove('active');
            sec.classList.add('hidden');
        });

        // De-active nav items
        navItems.forEach(item => item.classList.remove('active'));

        // Show target section
        const targetSec = document.getElementById(targetId);
        if (targetSec) {
            targetSec.classList.remove('hidden');
            targetSec.classList.add('active');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // Highlight active nav item
        const activeNav = document.querySelector(`.nav-item[data-target="${targetId}"]`);
        if (activeNav) {
            activeNav.classList.add('active');
        }

        // Update hash
        window.location.hash = targetId;
        
        // Close mobile menu if open
        if (navLinksContainer.classList.contains('show')) {
            navLinksContainer.classList.remove('show');
        }
    }

    // Initialize Routing
    function handleHash() {
        let hash = window.location.hash.substring(1);
        const validRoutes = ['home', 'school', 'inter', 'diploma', 'btech', 'roadmap', 'internships', 'tools', 'youtube'];
        if (!hash || !validRoutes.includes(hash)) {
            hash = 'home';
        }
        navigateTo(hash);
    }

    window.addEventListener('hashchange', handleHash);
    handleHash();

    // Event Listeners for Navigation Buttons
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navigateTo(item.getAttribute('data-target'));
        });
    });

    // Event Listeners for Cards on Home
    linkCards.forEach(card => {
        card.addEventListener('click', () => {
            navigateTo(card.getAttribute('data-target'));
        });
    });

    // Mobile Menu Toggle
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinksContainer.classList.toggle('show');
        });
    }

    /* ==========================================================================
       2. MOCK DATASETS
       ========================================================================== */
    
    // Shared structure generator
    const generateGenericSubjects = (list) => list;
    const generateMockQA = (subject) => [
        { q: `What is the core concept of ${subject}?`, a: `It forms the foundational basis for understanding advanced applications in ${subject}.` },
        { q: `Write brief notes on the history of ${subject}.`, a: `It evolved over the decades, integrating modern tech to solve complex problems.` },
        { q: `What are the practical applications?`, a: `Used widely in industry, research, and day-to-day technological integration.` }
    ];

    const dataModel = {
        school: {
            "10": ["Mathematics", "Science", "English", "Social Studies", "Hindi"],
            "9": ["Mathematics", "Science", "English", "Social Studies"],
            "8": ["Mathematics", "General Science", "English", "Social"]
        },
        inter: {
            "MPC": ["Maths - 1A", "Maths - 1B", "Physics", "Chemistry"],
            "BiPC": ["Botany", "Zoology", "Physics", "Chemistry"],
            "CEC": ["Commerce", "Economics", "Civics"]
        },
        diploma: {
            "CSE": ["C Programming", "Data Structures", "DBMS", "Operating Systems"],
            "ECE": ["Electronic Devices", "Digital Electronics", "Network Analysis"],
            "EEE": ["Circuits", "Electrical Machines", "Power Systems"],
            "Civil": ["Surveying", "Mechanics of Solids", "Hydraulics"]
        },
        btech: {
            "CSE": ["Design & Analysis of Algorithms", "Computer Networks", "Compiler Design"],
            "CSE-AI": ["Artificial Intelligence", "Machine Learning", "Deep Learning"],
            "CSE-AI&ML": ["Applied ML", "Neural Networks", "NLP"],
            "CSE-AI&DS": ["Data Science", "Big Data Analytics", "Data Mining"],
            "ECE": ["VLSI Design", "Signals and Systems", "Microprocessors"],
            "EEE": ["Power Electronics", "Control Systems", "Switchgear"],
            "Civil": ["Structural Engineering", "Transportation Engg", "Geotech"]
        }
    };

    const roadmapData = {
        "C": [
            { level: "Beginner", topics: ["Syntax Basics", "Data Types", "Loops (for, while)", "Conditional Statements"] },
            { level: "Intermediate", topics: ["Functions", "Arrays (1D, 2D)", "Strings", "Pointers Basics"] },
            { level: "Advanced", topics: ["Dynamic Memory (malloc, calloc)", "Structures & Unions", "File Handling"] }
        ],
        "C++": [
            { level: "Beginner", topics: ["C vs C++", "Basic I/O (cin, cout)", "Functions"] },
            { level: "Intermediate", topics: ["Classes & Objects", "Inheritance", "Polymorphism", "Encapsulation"] },
            { level: "Advanced", topics: ["Templates", "Standard Template Library (STL)", "Exception Handling"] }
        ],
        "Java": [
            { level: "Beginner", topics: ["JVM Architecture", "Variables", "Control Flow"] },
            { level: "Intermediate", topics: ["OOP Concepts", "Interfaces & Abstract Classes", "Packages"] },
            { level: "Advanced", topics: ["Multithreading", "Collections Framework", "JDBC & Spring Boot Basics"] }
        ],
        "Python": [
            { level: "Beginner", topics: ["Syntax & Indentation", "Lists, Tuples, Sets", "Dictionaries"] },
            { level: "Intermediate", topics: ["Functions & Lambdas", "OOP in Python", "File Handling"] },
            { level: "Advanced", topics: ["Decorators", "Generators", "API Requests", "Pandas & NumPy Basics"] }
        ],
        "Web": [
            { level: "Beginner", topics: ["HTML5 Semantics", "CSS3 Flexbox/Grid", "Basic JS DOM Manipulation"] },
            { level: "Intermediate", topics: ["Async JS (Promises/Fetch)", "ES6+ Features", "Responsive Design"] },
            { level: "Advanced", topics: ["React.js / Vue.js", "State Management", "Next.js & Server Rendering"] }
        ],
        "DSA": [
            { level: "Beginner", topics: ["Time Complexity", "Arrays & Strings", "Basic Sorting (Bubble, Insertion)"] },
            { level: "Intermediate", topics: ["Linked Lists", "Stacks & Queues", "Binary Trees", "Hashing"] },
            { level: "Advanced", topics: ["Graphs (BFS/DFS)", "Dynamic Programming (DP)", "Tries", "Advanced Shortest Paths"] }
        ]
    };

    const internshipData = [
        { id: 1, title: 'Frontend Developer Intern', company: 'TechCorp Solutions', type: 'Software', desc: 'Build reactive UIs using React and TailwindCSS.' },
        { id: 2, title: 'Backend Node.js Intern', company: 'ServerSync', type: 'Software', desc: 'Develop REST APIs and manage MongoDB schemas.' },
        { id: 3, title: 'Structural Analyst Intern', company: 'BuildRight Construction', type: 'Core Engineering', desc: 'Assist in structural analysis using AutoCAD.' },
        { id: 4, title: 'VLSI RTL Intern', company: 'ChipMakers Inc.', type: 'Core Engineering', desc: 'Learn Verilog and fundamental digital design workflows.' },
        { id: 5, title: 'Machine Learning Intern', company: 'AI Innovations Labs', type: 'Software', desc: 'Clean datasets and train predictive models via Python.' },
        { id: 6, title: 'Power Grid Maintenance Intern', company: 'ElectroCorp Mega', type: 'Core Engineering', desc: 'Shadow electrical engineers on high-voltage grids.' }
    ];

    /* ==========================================================================
       3. RENDERERS
       ========================================================================== */
    
    // Generic Section Logic Handler
    function setupDomainSection(selectId, gridId, qaId, dataSourceObj, emptyMsg) {
        const selectDrop = document.getElementById(selectId);
        const gridBox = document.getElementById(gridId);
        const qaBox = document.getElementById(qaId);

        if(!selectDrop) return;

        selectDrop.addEventListener('change', (e) => {
            const val = e.target.value;
            gridBox.innerHTML = '';
            qaBox.innerHTML = '';
            qaBox.classList.add('hidden');
            
            const subjects = dataSourceObj[val] || [];
            if(subjects.length === 0) return;

            subjects.forEach(sub => {
                const btn = document.createElement('button');
                btn.className = 'subject-btn';
                btn.textContent = sub;
                btn.onclick = () => {
                    renderQA(sub, qaBox);
                    // Scroll down a bit
                    qaBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                };
                gridBox.appendChild(btn);
            });
            gridBox.classList.remove('hidden');
        });
    }

    function renderQA(subject, container) {
        container.innerHTML = `<h3>Important Questions: ${subject}</h3>`;
        const qList = generateMockQA(subject); // MOCK GENERATOR FOR SCALE
        
        const ul = document.createElement('ul');
        ul.className = 'qa-list';

        qList.forEach(item => {
            const li = document.createElement('li');
            li.className = 'qa-item';
            li.innerHTML = `
                <div class="qa-q">Q: ${item.q}</div>
                <div class="qa-a">A: ${item.a}</div>
            `;
            ul.appendChild(li);
        });

        container.appendChild(ul);
        container.classList.remove('hidden');
    }

    // Connect Sections
    setupDomainSection('schoolClassSelect', 'schoolSubjects', 'schoolQA', dataModel.school);
    setupDomainSection('interBranchSelect', 'interSubjects', 'interQA', dataModel.inter);
    setupDomainSection('diplomaBranchSelect', 'diplomaSubjects', 'diplomaQA', dataModel.diploma);
    setupDomainSection('btechBranchSelect', 'btechSubjects', 'btechQA', dataModel.btech);

    /* ROADMAP SECTION */
    const roadmapSelect = document.getElementById('roadmapCourseSelect');
    const roadmapContainer = document.getElementById('roadmapContent');

    if (roadmapSelect) {
        roadmapSelect.addEventListener('change', (e) => {
            const val = e.target.value;
            roadmapContainer.innerHTML = '';
            
            const steps = roadmapData[val];
            if (!steps) return;

            steps.forEach((step, idx) => {
                const div = document.createElement('div');
                div.className = 'timeline-step';
                
                let topicsHtml = step.topics.map(t => `<li>${t}</li>`).join('');
                
                div.innerHTML = `
                    <h3>Phase ${idx + 1}: ${step.level}</h3>
                    <ul>${topicsHtml}</ul>
                `;
                roadmapContainer.appendChild(div);
            });
            roadmapContainer.classList.remove('hidden');
        });
    }

    /* INTERNSHIPS FILTER */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const internGrid = document.getElementById('internshipGrid');

    function renderInternships(filter) {
        if (!internGrid) return;
        internGrid.innerHTML = '';
        
        const filtered = internshipData.filter(item => filter === 'All' || item.type === filter);
        
        if (filtered.length === 0) {
            internGrid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #666;">No internships found for this category.</p>`;
            return;
        }

        filtered.forEach(item => {
            const card = document.createElement('div');
            card.className = 'dash-card internship-card ' + (item.type === 'Software' ? 'blue-gradient' : 'green-gradient');
            card.innerHTML = `
                <span class="tag">${item.type}</span>
                <h3 style="font-size: 1.2rem; color: #000; margin-bottom: 0.3rem;">${item.title}</h3>
                <h4 style="color: #64748b; font-size: 0.95rem; font-weight: 500; margin-bottom: 1rem;">🏢 ${item.company}</h4>
                <p>${item.desc}</p>
                <div class="card-footer">
                    <button class="action-btn secondary-btn" style="width: 100%;">Apply Now</button>
                </div>
            `;
            internGrid.appendChild(card);
        });
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            renderInternships(e.target.getAttribute('data-filter'));
        });
    });

    renderInternships('All');

    /* ==========================================================================
       4. CALCULATORS LOGIC (CGPA / SGPA)
       ========================================================================== */
    const calcTabs = document.querySelectorAll('.calc-tab');
    const sgpaForm = document.getElementById('sgpaForm');
    const cgpaForm = document.getElementById('cgpaForm');
    
    // Switch Tabs
    calcTabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            calcTabs.forEach(t => t.classList.remove('active'));
            e.target.classList.add('active');
            
            const target = e.target.getAttribute('data-calc');
            if (target === 'sgpa') {
                sgpaForm.classList.remove('hidden');
                cgpaForm.classList.add('hidden');
                sgpaForm.classList.add('active');
                cgpaForm.classList.remove('active');
            } else {
                cgpaForm.classList.remove('hidden');
                sgpaForm.classList.add('hidden');
                cgpaForm.classList.add('active');
                sgpaForm.classList.remove('active');
            }
        });
    });

    /* SGPA BUILDER */
    const sgpaList = document.getElementById('sgpaSubjectsList');
    const addSgpaRowBtn = document.getElementById('addSgpaRowBtn');
    const calcSgpaBtn = document.getElementById('calcSgpaBtn');
    const sgpaResult = document.getElementById('sgpaResult');

    const gradePointsMap = { 'O':10, 'A+':9, 'A':8, 'B+':7, 'B':6, 'C':5, 'F':0 };

    function createSgpaRow() {
        const row = document.createElement('div');
        row.className = 'calc-row';
        row.innerHTML = `
            <input type="number" class="calc-input cr-input" placeholder="Credits (e.g. 3)" min="1" max="10">
            <select class="calc-input gr-input">
                <option value="" disabled selected>Grade</option>
                <option value="O">O (10)</option>
                <option value="A+">A+ (9)</option>
                <option value="A">A (8)</option>
                <option value="B+">B+ (7)</option>
                <option value="B">B (6)</option>
                <option value="C">C (5)</option>
                <option value="F">F (0)</option>
            </select>
            <button class="remove-btn sgpa-rem-btn">X</button>
        `;
        row.querySelector('.sgpa-rem-btn').onclick = () => row.remove();
        if(sgpaList) sgpaList.appendChild(row);
    }

    if(addSgpaRowBtn) addSgpaRowBtn.onclick = createSgpaRow;
    
    // Default rows
    createSgpaRow(); createSgpaRow(); createSgpaRow();

    if(calcSgpaBtn) {
        calcSgpaBtn.onclick = () => {
            const rows = sgpaList.querySelectorAll('.calc-row');
            if(rows.length === 0) {
                sgpaResult.innerText = "Please add subjects!";
                sgpaResult.style.color = "#ef4444";
                return;
            }

            let totalCredits = 0;
            let totalPoints = 0;
            let errorFlag = false;

            rows.forEach(row => {
                const credStr = row.querySelector('.cr-input').value;
                const gradeStr = row.querySelector('.gr-input').value;

                if(!credStr || !gradeStr) {
                    errorFlag = true;
                    return;
                }

                const cred = parseFloat(credStr);
                if(isNaN(cred) || cred <= 0) errorFlag = true;

                totalCredits += cred;
                totalPoints += (cred * gradePointsMap[gradeStr]);
            });

            if(errorFlag) {
                sgpaResult.innerText = "Fill all Valid values!";
                sgpaResult.style.color = "#ef4444";
            } else {
                const final = (totalPoints / totalCredits).toFixed(2);
                sgpaResult.innerText = `SGPA: ${final}`;
                sgpaResult.style.color = "var(--clr-green-mid)";
            }
        };
    }

    /* CGPA BUILDER */
    const cgpaList = document.getElementById('cgpaSemestersList');
    const addCgpaRowBtn = document.getElementById('addCgpaRowBtn');
    const calcCgpaBtn = document.getElementById('calcCgpaBtn');
    const cgpaResult = document.getElementById('cgpaResult');

    function createCgpaRow() {
        const row = document.createElement('div');
        row.className = 'calc-row';
        row.innerHTML = `
            <input type="number" class="calc-input sg-input" placeholder="SGPA (e.g. 8.5)" min="0" max="10" step="0.01">
            <input type="number" class="calc-input sr-input" placeholder="Semester Credits (e.g. 20)">
            <button class="remove-btn cgpa-rem-btn">X</button>
        `;
        row.querySelector('.cgpa-rem-btn').onclick = () => row.remove();
        if(cgpaList) cgpaList.appendChild(row);
    }

    if(addCgpaRowBtn) addCgpaRowBtn.onclick = createCgpaRow;

    // Default rows
    createCgpaRow(); createCgpaRow();

    if(calcCgpaBtn) {
        calcCgpaBtn.onclick = () => {
            const rows = cgpaList.querySelectorAll('.calc-row');
            if(rows.length === 0) {
                cgpaResult.innerText = "Add at least one semester!";
                cgpaResult.style.color = "#ef4444";
                return;
            }

            let weightedSum = 0;
            let sumCredits = 0;
            let simpleSum = 0; 
            let count = 0;
            let hasCredits = false;
            let errorFlag = false;

            rows.forEach(row => {
                const sqStr = row.querySelector('.sg-input').value;
                const crStr = row.querySelector('.sr-input').value;

                const sg = parseFloat(sqStr);
                
                if(isNaN(sg) || sg < 0 || sg > 10) {
                    errorFlag = true; return;
                }

                if(crStr && crStr.trim() !== "") {
                    hasCredits = true;
                    const cr = parseFloat(crStr);
                    if(isNaN(cr) || cr <= 0) errorFlag = true;
                    weightedSum += (sg * cr);
                    sumCredits += cr;
                } else {
                    simpleSum += sg;
                    count++;
                }
            });

            if(errorFlag) {
                cgpaResult.innerText = "Invalid SGPA values used.";
                cgpaResult.style.color = "#ef4444";
            } else {
                let final = 0;
                // If credits were provided for all, do weighted, else simple average
                if (hasCredits && sumCredits > 0 && count === 0) {
                    final = weightedSum / sumCredits;
                } else {
                    // fall back to simple average if mixed
                    const overallCount = count + (hasCredits ? cgpaList.querySelectorAll('.calc-row').length - count : 0);
                    let fallbackSum = 0;
                    rows.forEach(r => fallbackSum += parseFloat(r.querySelector('.sg-input').value));
                    final = fallbackSum / overallCount;
                }
                cgpaResult.innerText = `CGPA: ${final.toFixed(2)}`;
                cgpaResult.style.color = "var(--clr-green-mid)";
            }
        };
    }

    /* ==========================================================================
       5. YOUTUBE MOCK INTEGRATION
       ========================================================================== */
    const ytSearchInput = document.getElementById('ytSearchInput');
    const ytSearchBtn = document.getElementById('ytSearchBtn');
    const ytGrid = document.getElementById('ytGrid');
    const ytLoader = document.getElementById('ytLoader');

    const ytMocks = [
        { t: 'React for Beginners 2026', ch: 'Code Mastery', img: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3' },
        { t: 'Mastering Python in 5 Hours', ch: 'Python Hub', img: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=500&auto=format&fit=crop&q=60' },
        { t: 'Integration Calculus Shortcuts', ch: 'Math Geniuses', img: 'https://images.unsplash.com/photo-1596496181848-3091d4878b24?w=500&auto=format&fit=crop&q=60' },
        { t: 'What is Artificial Intelligence?', ch: 'Tech Explainer', img: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=500&auto=format&fit=crop&q=60' },
        { t: 'Complete Java Roadmap', ch: 'Dev Guru', img: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&auto=format&fit=crop&q=60' }
    ];

    function fetchYtResults(query) {
        if(!ytGrid) return;
        ytGrid.innerHTML = '';
        ytLoader.classList.remove('hidden');

        // Simulate Network Delay
        setTimeout(() => {
            ytLoader.classList.add('hidden');
            let q = query.toLowerCase();
            const results = ytMocks.filter(v => v.t.toLowerCase().includes(q) || v.ch.toLowerCase().includes(q));

            if(results.length === 0) {
                ytGrid.innerHTML = `<p style="grid-column: 1/-1; text-align:center;">No videos found for "${query}". Try another term.</p>`;
                return;
            }

            results.forEach(vid => {
                const card = document.createElement('div');
                card.className = 'video-card';
                card.innerHTML = `
                    <div class="video-thumb" style="background-image: url('${vid.img}'); background-size: cover; background-position: center;">
                        <div class="play-overlay">▶</div>
                    </div>
                    <div class="video-info">
                        <h4>${vid.t}</h4>
                        <p>${vid.ch}  •  250K views</p>
                    </div>
                `;
                // Add click behavior to mock video play
                card.onclick = () => alert("This would open the video player overlay in a fully connected app.");
                ytGrid.appendChild(card);
            });
        }, 1200);
    }

    if (ytSearchBtn) {
        ytSearchBtn.onclick = () => fetchYtResults(ytSearchInput.value);
        ytSearchInput.addEventListener('keypress', (e) => {
            if(e.key === 'Enter') fetchYtResults(ytSearchInput.value);
        });
        // Initial load
        fetchYtResults('');
    }


    /* ==========================================================================
       6. GLOBAL SEARCH FEATURE
       ========================================================================== */
    const globalSearchInput = document.getElementById('globalSearchInput');
    const searchModal = document.getElementById('searchModal');
    const closeSearchModal = document.getElementById('closeSearchModal');
    const searchResultsBox = document.getElementById('searchResults');

    const globalSearchDatabase = [
        { title: "Class 10 Mathematics", route: "school" },
        { title: "Intermediate MPC Physics", route: "inter" },
        { title: "Diploma CSE OS", route: "diploma" },
        { title: "B.Tech CSE Artificial Intelligence", route: "btech" },
        { title: "Python Roadmap", route: "roadmap" },
        { title: "Software Internships", route: "internships" },
        { title: "CGPA & SGPA Calculator", route: "tools" },
        { title: "Learn React YouTube", route: "youtube" },
    ];

    function activateGlobalSearch(query) {
        if(!query.trim()) return;
        let q = query.toLowerCase();

        const hits = globalSearchDatabase.filter(item => item.title.toLowerCase().includes(q));
        
        searchResultsBox.innerHTML = '';
        if(hits.length > 0) {
            hits.forEach(hit => {
                const a = document.createElement('a');
                a.className = 'search-result-item';
                a.href = `#${hit.route}`;
                a.innerHTML = `🔍 <strong>${hit.title}</strong> <span style="float:right; font-size:0.8rem; color:#aaa;">&rarr; Navigate</span>`;
                a.onclick = () => {
                    searchModal.classList.add('hidden');
                    globalSearchInput.value = '';
                };
                searchResultsBox.appendChild(a);
            });
        } else {
            searchResultsBox.innerHTML = `<p style="padding:1rem; color:#666;">No sections matched "${query}".</p>`;
        }

        searchModal.classList.remove('hidden');
    }

    if(globalSearchInput) {
        let throttleTimer;
        globalSearchInput.addEventListener('input', (e) => {
            clearTimeout(throttleTimer);
            throttleTimer = setTimeout(() => {
                if(e.target.value.length > 2) {
                    activateGlobalSearch(e.target.value);
                } else if(e.target.value.length === 0 && !searchModal.classList.contains('hidden')) {
                    searchModal.classList.add('hidden');
                }
            }, 500);
        });
        
        globalSearchInput.addEventListener('keypress', (e) => {
            if(e.key === 'Enter') activateGlobalSearch(globalSearchInput.value);
        });
    }

    if(closeSearchModal) {
        closeSearchModal.onclick = () => {
            searchModal.classList.add('hidden');
        };
    }

    // Close modal if clicked outside
    window.addEventListener('click', (e) => {
        if(e.target === searchModal) {
            searchModal.classList.add('hidden');
        }
    });

});
