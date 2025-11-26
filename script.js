document.addEventListener('DOMContentLoaded', () => {
    // 1. Data Source: Store skills in a JavaScript array
    const coreSkills = [
        "HTML5 & CSS3",
        "JavaScript (ES6+)",
        "React & Vue.js",
        "Node.js & Express",
        "SQL & MongoDB",
        "Git & CI/CD",
        "REST APIs",
        "Unit Testing" // Added a new skill easily!
    ];

    const skillsGridContainer = document.getElementById('skillsGrid');

    /**
     * 2. Rendering Logic using .map()
     * .map() transforms each item in the array into a new piece of HTML.
     */
    const skillsHtml = coreSkills.map(skill => {
        // Create an HTML string for each skill item
        return `
            <div class="skill-item">
                ${skill}
            </div>
        `;
    }).join(''); // join('') concatenates the array of HTML strings into one single string

    // 3. Inject the generated HTML into the DOM
    skillsGridContainer.innerHTML = skillsHtml;
});