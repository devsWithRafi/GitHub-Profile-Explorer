# Project: GitHub Profile Explorer

### GitHub Profile Explorer is a client-side web application built with HTML, CSS, and JavaScript that enables users to query GitHub's public API to retrieve and display user profile information and repository data. The application leverages the GitHub REST API to fetch real-time data without requiring backend infrastructure.

## Live Demo

```
https://690f5620824cac50c6c9c5f0--rainbow-croissant-93ade2.netlify.app/
```

<img src="./Assets/demo-video.gif" style="border-radius: 10px;" />

## Features

- **User Profile Lookup:** Search functionality for querying GitHub users by username

- **Comprehensive Profile Display:** Renders user `avatar`, `follower`/`following` `counts`, and `repository` statistics

- **Repository Listing:** Displays repositories with metadata including `programming language`, `star` `count`, and `descriptions`

- **Pagination System:** Implements `next`/`previous` navigation for efficient repository browsing

- **Error Handling:** Gracefully manages missing or unavailable profile data `(email, company, etc.)`

## Technical Stack

<table border='1'>
    <tr>
        <th>Technology</th>
        <th>Purpose</th>
    </tr>
    <tr>
        <td>HTML5</td>
        <td>Application structure and markup</td>
    </tr>
    <tr>
        <td>CSS3</td>
        <td>Styling and responsive layout</td>
    </tr>
    <tr>
        <td>JavaScript (ES6+)</td>
        <td>Core logic, DOM manipulation, and API integration</td>
    </tr>
    <tr>
        <td>GitHub REST API</td>
        <td>Data retrieval for users and repositories</td>
    </tr>
</table>

## Implementation Details

**The application follows this execution flow:**

- User submits a GitHub username via the search input
- JavaScript initiates an API request to:

```
 https://api.github.com/users/{username}
```

- A secondary request fetches repository data:

```
https://api.github.com/users/{username}/repos
```

- If rate limit is exhausted `(remaining = 0)`, data fetching is suspended for `60` minutes

```
https://api.github.com/rate_limit
```
