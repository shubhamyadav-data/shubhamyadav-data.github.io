
const projects = [
    {
        title: "NSE Stock Market Data Pipeline",
        category: "Data Engineering & Analytics",

        description:
            "An end-to-end stock market data platform using Python, Yahoo Finance, Pandera validation, and Bronze-Silver-Gold architecture with Parquet storage. Includes a live Streamlit analytics application.",

        technologies: [
            "Python",
            "SQL",
            "Pandera",
            "Parquet",
            "PyArrow",
            "Streamlit"
        ],

        github:
            "https://github.com/shubhamyadav-data/Stock-Market-Data-Engineering-Analytics",

        demo:
            "https://stock-market-data-analytics.streamlit.app/"
    },

    {
        title: "Snowflake Event-Driven Data Pipeline",
        category: "Cloud Data Engineering",

        description:
            "A hands-on Snowflake project demonstrating automated file ingestion, Snowpipe, Streams, Tasks, Change Data Capture (CDC), and data enrichment.",

        technologies: [
            "Snowflake",
            "SQL",
            "Snowpipe",
            "Streams",
            "Tasks",
            "CDC"
        ],

        github:
            "https://github.com/shubhamyadav-data/Snowflake-Data-Engineering-Workshop-Badge-5"
    },

    {
        title: "Cafe Data Engineering & BI Platform",
        category: "Data Engineering & Business Intelligence",

        description:
            "An analytics platform featuring Python extraction and validation, a PostgreSQL star schema, SQL analytics, and Power BI reporting.",

        technologies: [
            "Python",
            "SQL",
            "PostgreSQL",
            "Supabase",
            "Power BI"
        ],

        github:
            "https://github.com/shubhamyadav-data/Cafe-Data-Engineering-and-Business-Intelligence"
    },

    {
        title: "Cafe POS Management System",
        category: "Application Development",

        description:
            "A cafe point-of-sale application with a separate owner dashboard for managing cafe operations and viewing business information.",

        technologies: [
            "Python",
            "Streamlit",
            "POS",
            "Owner Dashboard"
        ],

        github:
            "https://github.com/shubhamyadav-data/Cafe-POS-Management-System",

        demo:
            "https://cafe-pos-management-system.streamlit.app/",

        dashboard:
            "https://ownerdashboard.streamlit.app/"
    }
];


// Display Projects

const projectList = document.getElementById("project-list");

if (projectList) {

    projectList.innerHTML = projects.map(project => `

        <article class="project-card">

            <p class="eyebrow">
                ${project.category}
            </p>

            <h3>
                ${project.title}
            </h3>

            <p>
                ${project.description}
            </p>

            <div class="skill-list">

                ${project.technologies.map(tech => `
                    <span>${tech}</span>
                `).join("")}

            </div>

            <div class="project-links">

                <a
                    href="${project.github}"
                    target="_blank"
                    rel="noopener noreferrer">

                    GitHub Repository ↗

                </a>

                ${project.demo ? `
                    <a
                        href="${project.demo}"
                        target="_blank"
                        rel="noopener noreferrer">

                        Live POS ↗

                    </a>
                ` : ""}

                ${project.dashboard ? `
                    <a
                        href="${project.dashboard}"
                        target="_blank"
                        rel="noopener noreferrer">

                        Owner Dashboard ↗

                    </a>
                ` : ""}

            </div>

        </article>

    `).join("");

}


// Automatically Update Footer Year

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}
