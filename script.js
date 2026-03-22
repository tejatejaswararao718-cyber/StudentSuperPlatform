/**
 * Student Super Platform - Main Application Logic
 * Modern SPA Implementation (Refactored with Real Videos & Q&A)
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
        sections.forEach(sec => {
            sec.classList.remove('active');
            sec.classList.add('hidden');
        });
        navItems.forEach(item => item.classList.remove('active'));

        const targetSec = document.getElementById(targetId);
        if (targetSec) {
            targetSec.classList.remove('hidden');
            targetSec.classList.add('active');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        const activeNav = document.querySelector(`.nav-item[data-target="${targetId}"]`);
        if (activeNav) {
            activeNav.classList.add('active');
        }
        window.location.hash = targetId;
        
        if (navLinksContainer.classList.contains('show')) {
            navLinksContainer.classList.remove('show');
        }
    }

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

    navItems.forEach(item => item.addEventListener('click', () => navigateTo(item.getAttribute('data-target'))));
    linkCards.forEach(card => card.addEventListener('click', () => navigateTo(card.getAttribute('data-target'))));

    if (menuToggle) {
        menuToggle.addEventListener('click', () => navLinksContainer.classList.toggle('show'));
    }

    /* ==========================================================================
       2. REAL Q&A DATASETS AND BRANCHES
       ========================================================================== */
    const realQA = {
        "Mathematics": [
            { q: "What is the Pythagorean Theorem?", a: "a² + b² = c², used for right-angled triangles to find hypotenuse." },
            { q: "What is the formula for the area of a circle?", a: "Area = π × r² (Pi times radius squared)." },
            { q: "How do you find the probability of an event?", a: "Number of favorable outcomes divided by total number of possible outcomes." }
        ],
        "Science": [
            { q: "What is photosynthesis?", a: "The process by which plants make food using sunlight, water, and carbon dioxide." },
            { q: "What is the chemical formula for water?", a: "H₂O (Two Hydrogen atoms, One Oxygen atom)." },
            { q: "State Newton's Third Law of Motion.", a: "For every action, there is an equal and opposite reaction." }
        ],
        "English": [
            { q: "What is a Verb?", a: "An action word that describes what the subject is doing." },
            { q: "What are articles in English Grammar?", a: "A, An, and The (used before nouns)." }
        ],
        "Social Studies": [
            { q: "Who was the first President of India?", a: "Dr. Rajendra Prasad." },
            { q: "What are the three tiers of government in India?", a: "Central, State, and Local (Panchayat)." }
        ],
        "Physics": [
            { q: "Define Ohms Law.", a: "Current through a conductor is directly proportional to the voltage across it (V = IR)." },
            { q: "What is the speed of light in a vacuum?", a: "Approximately 3 × 10⁸ meters per second." }
        ],
        "Chemistry": [
            { q: "What is an isotope?", a: "Atoms of the same element with the same number of protons but different number of neutrons." },
            { q: "Define pH.", a: "A scale used to specify the acidity or basicity of an aqueous solution." }
        ],
        "Maths - 1A": [
            { q: "What is a Matrix?", a: "A rectangular array of numbers arranged in rows and columns." },
            { q: "Define a straight line equation.", a: "y = mx + c, where m is the slope and c is the y-intercept." }
        ],
        "C Programming": [
            { q: "What is a pointer in C?", a: "A variable that stores the memory address of another variable." },
            { q: "Differentiate between malloc and calloc.", a: "malloc allocates uninitialized memory, calloc allocates zero-initialized memory." }
        ],
        "Data Structures": [
            { q: "What is a Stack?", a: "A linear data structure following LIFO (Last In First Out) principle." },
            { q: "What is the time complexity of Binary Search?", a: "O(log n) in the worst case." }
        ],
        "Artificial Intelligence": [
            { q: "What is Machine Learning?", a: "A subset of AI that allows systems to learn from data without explicit programming." },
            { q: "What is a neural network?", a: "A series of algorithms that endeavors to recognize underlying relationships in a set of data, similar to the human brain." }
        ]
    };

    function getQforSubject(sub) {
        if(realQA[sub]) return realQA[sub];
        return [
            { q: `What are the core fundamentals of ${sub}?`, a: "Understanding the basic theorems, proofs, and real-world applications related to the subject syllabus." },
            { q: `Important 5 Mark Exam Question for ${sub}`, a: "Explain the historical significance and mathematical proofs involved in the key module chapters." }
        ];
    }

    const dataModel = {
        school: {
            "10": ["Mathematics", "Science", "English", "Social Studies"],
            "9": ["Mathematics", "Science", "English", "Social Studies"],
            "8": ["Mathematics", "Science", "English", "Social Studies"]
        },
        inter: {
            "MPC": ["Maths - 1A", "Physics", "Chemistry"],
            "BiPC": ["Botany", "Zoology", "Physics", "Chemistry"],
            "CEC": ["Commerce", "Economics", "Civics"]
        },
        diploma: {
            "CSE": ["C Programming", "Data Structures", "DBMS", "Operating Systems"],
            "ECE": ["Electronic Devices", "Digital Electronics", "Physics"],
            "EEE": ["Circuits", "Electrical Machines", "Physics"],
            "Civil": ["Surveying", "Mechanics of Solids", "Hydraulics"]
        },
        btech: {
            "CSE": ["Data Structures", "Computer Networks", "Compiler Design"],
            "CSE-AI": ["Artificial Intelligence", "Data Structures", "Deep Learning"],
            "ECE": ["VLSI Design", "Signals and Systems", "Microprocessors"],
            "Civil": ["Structural Engineering", "Transportation Engg", "Geotech"]
        }
    };

    /* ==========================================================================
       3. RENDERERS
       ========================================================================== */
    function setupDomainSection(selectId, gridId, qaId, dataSourceObj) {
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
                    qaBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                };
                gridBox.appendChild(btn);
            });
            gridBox.classList.remove('hidden');
        });
    }

    function renderQA(subject, container) {
        container.innerHTML = `<h3>Important Exam Q&A: ${subject}</h3>`;
        const qList = getQforSubject(subject);
        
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

    setupDomainSection('schoolClassSelect', 'schoolSubjects', 'schoolQA', dataModel.school);
    setupDomainSection('interBranchSelect', 'interSubjects', 'interQA', dataModel.inter);
    setupDomainSection('diplomaBranchSelect', 'diplomaSubjects', 'diplomaQA', dataModel.diploma);
    setupDomainSection('btechBranchSelect', 'btechSubjects', 'btechQA', dataModel.btech);

    /* ROADMAP SECTION */
    const roadmapData = {
        "C": [
            { level: "Beginner", topics: ["Syntax Basics", "Data Types", "Loops (for, while)", "Conditional Statements"] },
            { level: "Intermediate", topics: ["Functions", "Arrays (1D, 2D)", "Strings", "Pointers Basics"] },
            { level: "Advanced", topics: ["Dynamic Memory (malloc, calloc)", "Structures & Unions", "File Handling"] }
        ],
        "C++": [
            { level: "Beginner", topics: ["C vs C++", "Basic I/O (cin, cout)", "Functions"] },
            { level: "Intermediate", topics: ["Classes & Objects", "Inheritance", "Polymorphism"] },
            { level: "Advanced", topics: ["Templates", "Standard Template Library (STL)", "Exception Handling"] }
        ]
    };
    
    const roadmapSelect = document.getElementById('roadmapCourseSelect');
    const roadmapContainer = document.getElementById('roadmapContent');

    if (roadmapSelect) {
        roadmapSelect.addEventListener('change', (e) => {
            const val = e.target.value;
            roadmapContainer.innerHTML = '';
            const steps = roadmapData[val] || roadmapData["C"]; 

            steps.forEach((step, idx) => {
                const div = document.createElement('div');
                div.className = 'timeline-step';
                let topicsHtml = step.topics.map(t => `<li>${t}</li>`).join('');
                div.innerHTML = `<h3>Phase ${idx + 1}: ${step.level}</h3><ul>${topicsHtml}</ul>`;
                roadmapContainer.appendChild(div);
            });
            roadmapContainer.classList.remove('hidden');
        });
    }

    /* INTERNSHIPS FILTER */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const internGrid = document.getElementById('internshipGrid');
    const internshipData = [
        { id: 1, title: 'Frontend Developer Intern', company: 'TechCorp Solutions', type: 'Software', desc: 'Build reactive UIs using React and TailwindCSS.' },
        { id: 2, title: 'Structural Analyst Intern', company: 'BuildRight Construction', type: 'Core Engineering', desc: 'Assist in structural analysis using AutoCAD.' }
    ];

    function renderInternships(filter) {
        if (!internGrid) return;
        internGrid.innerHTML = '';
        const filtered = internshipData.filter(item => filter === 'All' || item.type === filter);
        filtered.forEach(item => {
            const card = document.createElement('div');
            card.className = 'dash-card internship-card ' + (item.type === 'Software' ? 'blue-gradient' : 'green-gradient');
            card.innerHTML = `
                <span class="tag">${item.type}</span>
                <h3 style="font-size: 1.2rem; color: #000; margin-bottom: 0.3rem;">${item.title}</h3>
                <h4 style="color: #64748b; font-size: 0.95rem; font-weight: 500; margin-bottom: 1rem;">🏢 ${item.company}</h4>
                <p>${item.desc}</p>
                <div class="card-footer"><button class="action-btn secondary-btn" style="width: 100%;">Apply Now</button></div>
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
       4. REAL CALCULATORS LOGIC (CGPA / SGPA)
       ========================================================================== */
    const calcTabs = document.querySelectorAll('.calc-tab');
    const sgpaForm = document.getElementById('sgpaForm');
    const cgpaForm = document.getElementById('cgpaForm');
    
    // Switch Tabs
    calcTabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            calcTabs.forEach(t => t.classList.remove('active'));
            e.target.classList.add('active');
            
            if (e.target.getAttribute('data-calc') === 'sgpa') {
                sgpaForm.classList.remove('hidden'); cgpaForm.classList.add('hidden');
                sgpaForm.classList.add('active'); cgpaForm.classList.remove('active');
            } else {
                cgpaForm.classList.remove('hidden'); sgpaForm.classList.add('hidden');
                cgpaForm.classList.add('active'); sgpaForm.classList.remove('active');
            }
        });
    });

    /* SGPA BUILDER */
    const sgpaList = document.getElementById('sgpaSubjectsList');
    const addSgpaRowBtn = document.getElementById('addSgpaRowBtn');
    const calcSgpaBtn = document.getElementById('calcSgpaBtn');
    const sgpaResult = document.getElementById('sgpaResult');
    const gradePointsMap = { 'O':10, 'A+':9, 'A':8, 'B+':7, 'B':6, 'C':5, 'D':4, 'F':0 };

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
                <option value="D">D (4)</option>
                <option value="F">F (0)</option>
            </select>
            <button class="remove-btn sgpa-rem-btn">X</button>
        `;
        row.querySelector('.sgpa-rem-btn').onclick = () => row.remove();
        if(sgpaList) sgpaList.appendChild(row);
    }

    if(addSgpaRowBtn) addSgpaRowBtn.onclick = createSgpaRow;
    createSgpaRow(); createSgpaRow(); createSgpaRow();

    if(calcSgpaBtn) {
        calcSgpaBtn.onclick = () => {
            const rows = sgpaList.querySelectorAll('.calc-row');
            let totalCredits = 0, totalPoints = 0, errorFlag = false;

            rows.forEach(row => {
                const credStr = row.querySelector('.cr-input').value;
                const gradeStr = row.querySelector('.gr-input').value;

                if(!credStr || !gradeStr) {
                    // Ignore empty rows
                    return; 
                }

                const cred = parseFloat(credStr);
                if(isNaN(cred) || cred <= 0) errorFlag = true;

                totalCredits += cred;
                totalPoints += (cred * gradePointsMap[gradeStr]);
            });

            if(errorFlag || totalCredits === 0) {
                sgpaResult.innerText = "Please enter valid credits and grades.";
                sgpaResult.style.color = "#ef4444";
            } else {
                const final = (totalPoints / totalCredits).toFixed(2);
                sgpaResult.innerText = `Your SGPA is: ${final}`;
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
            <button class="remove-btn cgpa-rem-btn">X</button>
        `;
        row.querySelector('.cgpa-rem-btn').onclick = () => row.remove();
        if(cgpaList) cgpaList.appendChild(row);
    }

    if(addCgpaRowBtn) addCgpaRowBtn.onclick = createCgpaRow;
    createCgpaRow(); createCgpaRow();

    if(calcCgpaBtn) {
        calcCgpaBtn.onclick = () => {
            const rows = cgpaList.querySelectorAll('.calc-row');
            let simpleSum = 0; 
            let count = 0;
            let errorFlag = false;

            rows.forEach(row => {
                const sqStr = row.querySelector('.sg-input').value;
                if(!sqStr) return; // Skip empty
                
                const sg = parseFloat(sqStr);
                if(isNaN(sg) || sg < 0 || sg > 10) {
                    errorFlag = true; return;
                }
                simpleSum += sg;
                count++;
            });

            if(errorFlag || count === 0) {
                cgpaResult.innerText = "Enter valid SGPAs between 0 and 10.";
                cgpaResult.style.color = "#ef4444";
            } else {
                const final = simpleSum / count;
                cgpaResult.innerText = `Your CGPA is: ${final.toFixed(2)}`;
                cgpaResult.style.color = "var(--clr-green-mid)";
            }
        };
    }

    /* ==========================================================================
       5. YOUTUBE HUB WITH REAL IFRAME VIDEO EMBEDS
       ========================================================================== */
    const ytSearchInput = document.getElementById('ytSearchInput');
    const ytSearchBtn = document.getElementById('ytSearchBtn');
    const ytGrid = document.getElementById('ytGrid');
    const ytLoader = document.getElementById('ytLoader');

    // Real YouTube Video IDs to load working players!
    const ytMocks = [
        { t: 'React Tutorial for Beginners', ch: 'Programming with Mosh', img: 'https://i.ytimg.com/vi/SqcY0GlETPk/hqdefault.jpg', id: 'SqcY0GlETPk' },
        { t: 'Python Tutorial for absolute beginners', ch: 'Programming with Mosh', img: 'https://i.ytimg.com/vi/_uQrJ0TkZlc/hqdefault.jpg', id: '_uQrJ0TkZlc' },
        { t: 'Data Structures and Algorithms in C++', ch: 'freeCodeCamp', img: 'https://i.ytimg.com/vi/8hly31xKli0/hqdefault.jpg', id: '8hly31xKli0' },
        { t: 'Java Full Course for Beginners', ch: 'Bro Code', img: 'https://i.ytimg.com/vi/xk4_1vDrzzo/hqdefault.jpg', id: 'xk4_1vDrzzo' }
    ];

    function fetchYtResults(query) {
        if(!ytGrid) return;
        ytGrid.innerHTML = '';
        ytLoader.classList.remove('hidden');

        setTimeout(() => {
            ytLoader.classList.add('hidden');
            let q = query.toLowerCase();
            const results = ytMocks.filter(v => v.t.toLowerCase().includes(q) || v.ch.toLowerCase().includes(q));

            if(results.length === 0) {
                ytGrid.innerHTML = `<p style="grid-column: 1/-1; text-align:center;">No videos found for "${query}". Try searching "Python" or "React".</p>`;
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
                        <p>${vid.ch}</p>
                    </div>
                `;
                
                // When clicked, clear the grid and inject the REAL iFrame player!
                card.onclick = () => {
                    ytGrid.innerHTML = `
                        <div style="grid-column: 1/-1; width:100%; display:flex; flex-direction:column; align-items:center;">
                            <button id="backYtBtn" class="action-btn secondary-btn" style="margin-bottom: 1.5rem; align-self:flex-start;">&larr; Back to Search Results</button>
                            <iframe style="width: 100%; max-width: 800px; height: 450px; border-radius: 12px; box-shadow: var(--shadow-lg);" src="https://www.youtube.com/embed/${vid.id}?autoplay=1" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                            <h3 style="margin-top: 1rem;">${vid.t}</h3>
                            <p style="color:var(--text-muted);">${vid.ch}</p>
                        </div>
                    `;
                    document.getElementById('backYtBtn').onclick = () => fetchYtResults(query);
                };
                
                ytGrid.appendChild(card);
            });
        }, 800);
    }

    if (ytSearchBtn) {
        ytSearchBtn.onclick = () => fetchYtResults(ytSearchInput.value);
        ytSearchInput.addEventListener('keypress', (e) => {
            if(e.key === 'Enter') fetchYtResults(ytSearchInput.value);
        });
        fetchYtResults('');
    }

    // Global Search feature initialized
    const globalSearchInput = document.getElementById('globalSearchInput');
    const searchModal = document.getElementById('searchModal');
    const closeSearchModal = document.getElementById('closeSearchModal');
    const searchResultsBox = document.getElementById('searchResults');
    
    if (closeSearchModal) {
        closeSearchModal.onclick = () => searchModal.classList.add('hidden');
    }
});
