# Premier Hallway Workshop - Instructor Guide

## Overview
This repository provides a base for teaching Claude Code workflows through 3D web development with Three.js.

## Workshop Structure (3 hours)

### Hour 1: Setup & Exploration (60 mins)
- **Git/GitHub Review** (15 mins)
  - Forking repositories
  - Git clone, add, commit, push
  - Creating pull requests
- **Project Exploration** (25 mins)  
  - Open `index.html` in browser
  - Navigate through existing scenes
  - Examine code structure
- **First Modification** (20 mins)
  - Change colors in Study Room
  - Commit and push changes

### Hour 2: Creating Content (60 mins)
- **Beginner Track**: Modify existing rooms
  - Change lighting, colors, object positions
  - Add simple decorative elements
- **Intermediate Track**: Add interactive features
  - Click handlers for objects
  - Simple animations
  - Particle effects
- **Advanced Track**: Create new rooms
  - Copy and modify existing room files
  - Design custom layouts and objects

### Hour 3: Collaboration & Presentation (60 mins)
- **Pull Request Creation** (20 mins)
  - Submit work via pull requests
  - Review PR template and guidelines
- **Code Review** (25 mins)
  - Review each other's submissions
  - Provide constructive feedback
- **Showcase** (15 mins)
  - Present favorite creations
  - Discuss lessons learned

## Pre-Workshop Setup

### Instructor Checklist
- [ ] Create GitHub repository from this base
- [ ] Verify all scenes load without errors
- [ ] Test on different browsers (Chrome, Firefox, Safari)
- [ ] Prepare workshop environment (Wi-Fi, projector, etc.)
- [ ] Share repository link with students

### Student Requirements
- Computer with web browser
- GitHub account
- Basic HTML/JavaScript knowledge helpful but not required
- Text editor (VS Code recommended)

## Common Issues & Solutions

### CDN Loading Problems
If Three.js doesn't load from CDN:
- Check internet connection
- Use local Three.js files as backup
- Students can work offline once files are cached

### Browser Compatibility
- Chrome/Firefox: Full support
- Safari: Generally works well
- Edge: Works with modern versions
- Mobile: Limited but functional

### Git/GitHub Issues
- Help students with SSH/HTTPS setup
- Use GitHub Desktop for GUI option
- Have backup accounts ready

## Extension Ideas

### Additional Challenges
- **Sound Integration**: Add audio to rooms
- **Physics**: Implement collision detection
- **Multiplayer**: Real-time collaboration features
- **VR/AR**: WebXR integration for advanced students

### Assessment Options
- **Portfolio**: Collection of modified rooms
- **Peer Review**: Students evaluate each other's work
- **Technical Blog**: Write about implementation process
- **Presentation**: Demo room and explain code

## Technical Notes

### Performance Considerations
- Limit particles to <100 for smooth performance
- Use efficient geometries (avoid high poly counts)
- Implement object pooling for dynamic elements

### Browser Developer Tools
Students should learn:
- Console for debugging JavaScript
- Network tab for checking asset loading
- Elements tab for inspecting HTML/CSS

### Code Organization
- Encourage modular functions
- Use consistent naming conventions
- Add comments for complex logic
- Group related functionality

## Resources for Students

### Three.js Learning
- [Three.js Journey](https://threejs-journey.xyz/) (paid course)
- [Three.js Fundamentals](https://threejsfundamentals.org/) (free)
- [Official Three.js Examples](https://threejs.org/examples/)

### Web Development
- [MDN Web Docs](https://developer.mozilla.org/)
- [freeCodeCamp](https://freecodecamp.org/)
- [JavaScript.info](https://javascript.info/)

### Git/GitHub
- [Git Handbook](https://guides.github.com/introduction/git-handbook/)
- [GitHub Guides](https://guides.github.com/)
- [Atlassian Git Tutorials](https://www.atlassian.com/git/tutorials)

## Workshop Variations

### 90-Minute Version
- Focus on single room modifications
- Skip advanced features
- Emphasize collaboration workflow

### Multi-Day Version
- Day 1: Setup and basic modifications
- Day 2: Create custom rooms
- Day 3: Advanced features and presentations

### Online Version
- Use screen sharing for demonstrations
- Breakout rooms for small group work
- Shared document for tracking progress

---

## Post-Workshop

### Maintaining the Repository
- Review and merge pull requests
- Add student creations to main branch
- Update documentation based on feedback
- Create new challenges for future workshops

### Follow-up Activities
- Continue developing rooms as homework
- Start new projects using similar techniques
- Contribute to open-source 3D projects
- Explore advanced Three.js features

Good luck with your workshop! 🚀