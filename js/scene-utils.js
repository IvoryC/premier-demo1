// Scene utilities for Premier Hallway Workshop

class SceneUtils {
    constructor() {
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.controls = null;
    }

    // Initialize basic Three.js scene
    initScene(container) {
        // Scene
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x87CEEB); // Sky blue

        // Camera
        this.camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );

        // Renderer
        this.renderer = new THREE.WebGLRenderer({ antialias: true });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        container.appendChild(this.renderer.domElement);

        // Controls
        this.controls = new THREE.OrbitControls(this.camera, this.renderer.domElement);
        this.controls.enableDamping = true;
        this.controls.dampingFactor = 0.05;

        // Lighting
        this.addBasicLighting();

        // Handle window resize
        window.addEventListener('resize', () => this.onWindowResize(), false);
    }

    // Add basic lighting setup
    addBasicLighting() {
        // Ambient light
        const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
        this.scene.add(ambientLight);

        // Directional light (sun)
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(10, 10, 5);
        directionalLight.castShadow = true;
        directionalLight.shadow.mapSize.width = 2048;
        directionalLight.shadow.mapSize.height = 2048;
        directionalLight.shadow.camera.near = 0.5;
        directionalLight.shadow.camera.far = 100;
        directionalLight.shadow.camera.left = -20;
        directionalLight.shadow.camera.right = 20;
        directionalLight.shadow.camera.top = 20;
        directionalLight.shadow.camera.bottom = -20;
        this.scene.add(directionalLight);

        // Point light for warmth
        const pointLight = new THREE.PointLight(0xffffff, 0.4, 50);
        pointLight.position.set(0, 8, 0);
        this.scene.add(pointLight);
    }

    // Create a textured wall
    createWall(width, height, depth, position, color = 0xffffff, textureUrl = null) {
        const geometry = new THREE.BoxGeometry(width, height, depth);
        let material;

        if (textureUrl) {
            const loader = new THREE.TextureLoader();
            const texture = loader.load(textureUrl);
            texture.wrapS = THREE.RepeatWrapping;
            texture.wrapT = THREE.RepeatWrapping;
            texture.repeat.set(width / 2, height / 2);
            material = new THREE.MeshLambertMaterial({ map: texture });
        } else {
            material = new THREE.MeshLambertMaterial({ color: color });
        }

        const wall = new THREE.Mesh(geometry, material);
        wall.position.copy(position);
        wall.castShadow = true;
        wall.receiveShadow = true;
        return wall;
    }

    // Create a basic floor
    createFloor(width, depth, color = 0x8B4513) {
        const geometry = new THREE.PlaneGeometry(width, depth);
        const material = new THREE.MeshLambertMaterial({ color: color });
        const floor = new THREE.Mesh(geometry, material);
        floor.rotation.x = -Math.PI / 2;
        floor.receiveShadow = true;
        return floor;
    }

    // Create a simple door
    createDoor(width, height, depth, position, color = 0x8B4513) {
        const geometry = new THREE.BoxGeometry(width, height, depth);
        const material = new THREE.MeshLambertMaterial({ color: color });
        const door = new THREE.Mesh(geometry, material);
        door.position.copy(position);
        door.castShadow = true;
        return door;
    }

    // Create a basic room structure
    createRoom(width, length, height, wallColor = 0xf0f0f0, floorColor = 0x8B4513) {
        const room = new THREE.Group();

        // Floor
        const floor = this.createFloor(width, length, floorColor);
        room.add(floor);

        // Walls
        const wallThickness = 0.2;

        // Front wall
        const frontWall = this.createWall(
            width, height, wallThickness,
            new THREE.Vector3(0, height/2, -length/2),
            wallColor
        );
        room.add(frontWall);

        // Back wall
        const backWall = this.createWall(
            width, height, wallThickness,
            new THREE.Vector3(0, height/2, length/2),
            wallColor
        );
        room.add(backWall);

        // Left wall
        const leftWall = this.createWall(
            wallThickness, height, length,
            new THREE.Vector3(-width/2, height/2, 0),
            wallColor
        );
        room.add(leftWall);

        // Right wall
        const rightWall = this.createWall(
            wallThickness, height, length,
            new THREE.Vector3(width/2, height/2, 0),
            wallColor
        );
        room.add(rightWall);

        return room;
    }

    // Add floating text label
    createTextLabel(text, position, color = 0x000000) {
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        canvas.width = 256;
        canvas.height = 64;

        context.fillStyle = 'white';
        context.fillRect(0, 0, 256, 64);
        context.font = '24px Arial';
        context.fillStyle = `#${color.toString(16).padStart(6, '0')}`;
        context.textAlign = 'center';
        context.fillText(text, 128, 40);

        const texture = new THREE.CanvasTexture(canvas);
        const material = new THREE.MeshBasicMaterial({
            map: texture,
            transparent: true
        });
        const geometry = new THREE.PlaneGeometry(2, 0.5);
        const label = new THREE.Mesh(geometry, material);
        label.position.copy(position);

        return label;
    }

    // Animation loop
    animate() {
        requestAnimationFrame(() => this.animate());

        if (this.controls) {
            this.controls.update();
        }

        if (this.renderer && this.scene && this.camera) {
            this.renderer.render(this.scene, this.camera);
        }
    }

    // Handle window resize
    onWindowResize() {
        if (this.camera && this.renderer) {
            this.camera.aspect = window.innerWidth / window.innerHeight;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(window.innerWidth, window.innerHeight);
        }
    }

    // Add a simple particle system
    createParticles(count = 100, color = 0xffffff, range = 10) {
        const geometry = new THREE.BufferGeometry();
        const positions = [];
        const colors = [];

        for (let i = 0; i < count; i++) {
            positions.push(
                (Math.random() - 0.5) * range,
                Math.random() * range,
                (Math.random() - 0.5) * range
            );

            const particleColor = new THREE.Color(color);
            colors.push(particleColor.r, particleColor.g, particleColor.b);
        }

        geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));

        const material = new THREE.PointsMaterial({
            size: 0.1,
            vertexColors: true,
            transparent: true,
            opacity: 0.8
        });

        return new THREE.Points(geometry, material);
    }
}