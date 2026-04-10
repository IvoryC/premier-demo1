# Contributing to Premier Hallway Workshop

Welcome to the Premier Hallway Workshop! This guide will help you contribute your own rooms and modifications to the project.

## Quick Start Guide

### 1. Fork and Clone

1. **Fork** this repository by clicking the "Fork" button
2. **Clone** your fork to your local machine:
   ```bash
   git clone https://github.com/YOUR_USERNAME/premierHallway.git
   cd premierHallway
   ```

### 2. Make Changes

- Open `index.html` in your browser to see the current hallway
- Choose a scene to modify or create a new one
- Test your changes locally before committing

### 3. Submit Your Work

1. **Add and commit** your changes:
   ```bash
   git add .
   git commit -m "Add magical library room with floating books"
   ```

2. **Push** to your fork:
   ```bash
   git push origin main
   ```

3. **Create a Pull Request** from your fork to the main repository

## Workshop Challenges

### Beginner Level 🟢
- Change the color of walls or floors in existing rooms
- Modify lighting (color, intensity, position)
- Add simple geometric shapes to rooms
- Change the text labels

### Intermediate Level 🟡  
- Add a new room by copying and modifying `room1.html` or `room2.html`
- Create interactive objects that respond to clicks
- Implement simple animations (rotation, movement)
- Add particle effects or floating elements

### Advanced Level 🔴
- Create complex room layouts with multiple areas
- Implement room-to-room navigation
- Add physics simulations
- Create custom shaders or materials
- Add sound effects or music

## File Structure

```
├── index.html              # Main page - add your room cards here
├── scenes/
│   ├── hallway.html        # Central hallway (modify doors/decorations)
│   ├── room1.html          # Study room (furniture, books, lamp)
│   ├── room2.html          # Garden room (plants, fountain)
│   └── your-room.html      # Create new rooms here
├── js/
│   ├── scene-utils.js      # Shared utilities (extend with new functions)
│   └── custom.js           # Add your own utility functions
├── css/
│   └── style.css           # Shared styles (safe to extend)
└── assets/                 # Add textures, models, sounds here
```

## Creating a New Room

### Method 1: Copy and Modify
1. Copy `scenes/room1.html` to `scenes/your-room.html`
2. Change the title and content
3. Modify the 3D objects and layout
4. Add a card for your room in `index.html`

### Method 2: Start from Scratch
1. Create a new HTML file in `scenes/`
2. Use the same basic structure as existing rooms
3. Import the scene utilities: `<script src="../js/scene-utils.js"></script>`
4. Initialize your scene with `new SceneUtils()`

## Code Style Guidelines

### HTML
- Use semantic HTML elements
- Include proper meta tags
- Link to shared CSS and JS files

### JavaScript
- Use descriptive variable names
- Add comments for complex logic
- Group related functionality into functions
- Use `const` and `let` instead of `var`

### Three.js Best Practices
- Use the shared `SceneUtils` class for common operations
- Enable shadows for realistic lighting
- Group related objects with `THREE.Group()`
- Dispose of geometries and materials when removing objects

## Pull Request Guidelines

### Title Format
Use descriptive titles:
- ✅ "Add underwater room with swimming fish"
- ✅ "Fix lighting issue in study room"
- ✅ "Update hallway with art gallery"
- ❌ "Update files"
- ❌ "Changes"

### Description Template
```markdown
## Changes Made
- Brief description of what you added/modified

## Room/Scene
- Which room(s) you worked on

## Workshop Level
- [ ] Beginner
- [ ] Intermediate  
- [ ] Advanced

## Screenshots
- Add screenshots or GIFs if possible

## Testing
- [ ] Tested in Chrome/Firefox/Safari
- [ ] No console errors
- [ ] Mobile-friendly (if applicable)
```

### Before Submitting
- [ ] Test your changes in a browser
- [ ] Check browser console for errors
- [ ] Make sure all links work
- [ ] Verify your room is accessible from the main page

## Common Issues and Solutions

### Room Not Loading
- Check file paths in script/link tags
- Ensure Three.js CDN links are working
- Look for JavaScript errors in browser console

### Objects Not Appearing
- Check if objects are positioned within camera view
- Verify materials have proper colors/textures
- Ensure objects are added to the scene

### Performance Issues
- Limit number of particles/complex geometries
- Use instanced meshes for repeated objects
- Optimize textures and materials

## Getting Help

### During Workshops
- Ask your instructor for help
- Work with a partner to debug issues
- Use browser developer tools (F12)

### After Workshops
- Check the [Three.js documentation](https://threejs.org/docs/)
- Look at existing room code for examples
- Open an issue on GitHub for questions

## Ideas for New Rooms

### Room Themes
- **Library**: Floating books, reading nooks, magical elements
- **Laboratory**: Scientific equipment, bubbling beakers, experiments
- **Art Gallery**: Paintings, sculptures, interactive exhibits
- **Music Room**: Instruments, sound visualization, rhythm elements
- **Space Station**: Zero gravity effects, stars, control panels
- **Underwater**: Fish, coral, water effects, submarines
- **Medieval**: Castle elements, torches, armor, fantasy creatures
- **Modern Office**: Computers, meeting rooms, corporate atmosphere
- **Kitchen**: Cooking elements, food, steam effects
- **Classroom**: Desks, whiteboards, educational materials

### Interactive Elements
- Click to change colors
- Hover effects on objects
- Animated sequences
- Mini-games or puzzles
- Sound triggers
- Particle systems
- Day/night cycles

## Resources

### Learning Three.js
- [Three.js Fundamentals](https://threejsfundamentals.org/)
- [Three.js Examples](https://threejs.org/examples/)
- [WebGL Fundamentals](https://webglfundamentals.org/)

### Assets
- [OpenGameArt](https://opengameart.org/) - Free textures and models
- [Freesound](https://freesound.org/) - Free sound effects
- [Unsplash](https://unsplash.com/) - Free high-resolution photos

### Claude Code
- [Official Documentation](https://docs.anthropic.com/claude-code)
- [GitHub Repository](https://github.com/anthropics/claude-code)

---

Happy coding! 🎨🏛️ We can't wait to see what amazing rooms you create!