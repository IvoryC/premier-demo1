# Premier Hallway Workshop

A simple 3D hallway visualization built for Claude Code workshops. Students can fork this repository, add rooms, modify the environment, and submit pull requests.

## Workshop Goals

- Learn Claude Code workflow (fork, edit, commit, PR)
- Practice HTML/CSS/JavaScript with Three.js
- Add interactive 3D elements
- Collaborate through GitHub

## Getting Started

1. **Fork this repository**
2. **Clone your fork locally**
3. **Open `index.html` in your browser**
4. **Edit the code** to add your own room or modify the hallway
5. **Commit your changes**
6. **Submit a pull request**

## Project Structure

```
├── index.html          # Main landing page with scene links
├── scenes/
│   ├── hallway.html     # Basic hallway scene
│   ├── room1.html       # Sample room (modify or replace)
│   └── room2.html       # Another sample room
├── js/
│   ├── scene-utils.js   # Shared Three.js utilities
│   └── hallway.js       # Hallway-specific logic
└── css/
    └── style.css        # Shared styles
```

## Workshop Challenges

### Beginner
- Change wall colors
- Add a new room
- Modify lighting

### Intermediate  
- Add interactive objects
- Implement room transitions
- Create particle effects

### Advanced
- Add physics simulation
- Implement multiplayer elements
- Create complex room layouts

## Contributing

When submitting your pull request:
1. Give it a descriptive title (e.g., "Add library room with floating books")
2. Include screenshots of your changes
3. Describe what you added/modified in the PR description

## Technical Notes

- Uses Three.js r150+ for 3D graphics
- Responsive design works on mobile and desktop
- No build process required - runs directly in browser
- All dependencies loaded via CDN

Happy coding! 🏛️