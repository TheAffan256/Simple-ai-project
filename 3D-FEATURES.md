# 3D Features Documentation

## Overview
The GameStore application now includes an immersive 3D detail screen that showcases each game with interactive 3D graphics powered by React Three Fiber and Three.js.

## Technology Stack

### Core 3D Libraries
- **React Three Fiber**: React renderer for Three.js
- **Three.js**: Industry-standard 3D graphics library
- **@react-three/drei**: Helper library with ready-to-use components

## 3D Detail Screen Features

### Visual Design
The detail modal features a split-screen layout:

1. **Left Panel (3D Scene)**
   - Full-height canvas with rendered 3D scene
   - Platform-specific background colors
   - Interactive 3D objects
   - Overlay information at the bottom

2. **Right Panel (Game Information)**
   - Game title and metadata
   - Tabbed interface (Overview/Details)
   - Cover art display
   - Technical specifications
   - Action buttons

### 3D Scene Components

#### Platform-Specific Objects

**PC Platform (Blue Theme)**
- Animated Box (metallic blue)
- Distorted Sphere (glossy blue)
- Rotating Torus (bright blue)
- Background: Dark slate blue (#1e293b)

**Console Platform (Purple Theme)**
- Animated Sphere (vibrant purple)
- Rotating Torus (light purple)
- Metallic Box (deep purple)
- Background: Deep indigo (#1e1b4b)

**Mobile Platform (Green Theme)**
- Rotating Torus (emerald green)
- Metallic Box (light green)
- Distorted Sphere (forest green)
- Background: Dark emerald (#064e3b)

### Animation Features

#### 1. Auto-Rotation
```typescript
useFrame((state) => {
  meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.3;
  meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.2;
});
```
- Continuous rotation on X and Y axes
- Different speeds for each object type
- Smooth, consistent animation using requestAnimationFrame

#### 2. Float Effect
Using `<Float>` component from drei:
- Speed: 1.5-2.5 (varies by object)
- Rotation intensity: 1-2
- Float intensity: 1-2
- Creates organic, floating motion

#### 3. Distortion Effect
Applied to spheres using `MeshDistortMaterial`:
- Distort value: 0.4
- Speed: 2
- Creates morphing, liquid-like effect

### Materials & Lighting

#### Material Properties
- **Metalness**: 0.7-0.9 (highly reflective)
- **Roughness**: 0.1-0.3 (smooth, glossy surfaces)
- Colors match platform theme

#### Lighting Setup
```typescript
<ambientLight intensity={0.5} />
<pointLight position={[10, 10, 10]} intensity={1} />
<pointLight position={[-10, -10, -10]} intensity={0.5} />
```
- Ambient light provides base illumination
- Two point lights create depth and highlights
- Strategic positioning for dramatic effect

### Interactive Controls

#### Orbit Controls
- **Mouse Drag**: Rotate camera around scene
- **Auto-Rotate**: Enabled by default (0.5 speed)
- **Zoom**: Disabled to maintain consistent view
- **Camera Position**: [0, 0, 8] with 45° FOV

Users can:
- Drag to rotate the view
- Scene auto-rotates when idle
- All objects remain centered

### Component Architecture

#### GameDetailModal Structure
```
GameDetailModal
├── Backdrop (click to close)
├── Modal Container
│   ├── Close Button
│   └── Grid Layout
│       ├── 3D Canvas Panel
│       │   ├── Canvas
│       │   │   └── Scene3D
│       │   │       ├── Lighting
│       │   │       ├── AnimatedSphere
│       │   │       ├── AnimatedBox
│       │   │       ├── AnimatedTorus
│       │   │       └── OrbitControls
│       │   └── Overlay Info
│       └── Info Panel
│           ├── Title
│           ├── Tabs
│           ├── Content
│           └── Actions
```

#### 3D Object Components

**AnimatedSphere**
- Uses `<Sphere>` geometry (radius: 1, segments: 32x32)
- Material: MeshDistortMaterial with distortion
- Custom rotation animation
- Wrapped in Float component

**AnimatedBox**
- Uses `<Box>` geometry (1.2 x 1.2 x 1.2)
- Material: Standard with high metalness
- Different rotation speeds than sphere
- Wrapped in Float component

**AnimatedTorus**
- Uses `<Torus>` geometry (major radius: 1, minor: 0.4)
- Material: Standard with metalness
- Fastest rotation speed
- Wrapped in Float component

### Performance Optimizations

1. **Component Memoization**
   - 3D objects only re-render when needed
   - UseFrame hooks are optimized

2. **Lazy Loading**
   - Canvas only renders when modal is open
   - Cleanup on modal close

3. **Efficient Animations**
   - Using Three.js animation loop
   - No React re-renders for animations
   - GPU-accelerated rendering

### User Interactions

#### Opening the Detail View
1. Click any game card
2. Click "View Details" button
3. Modal opens with fade-in animation
4. 3D scene begins rendering

#### Interacting with 3D Scene
1. **Mouse Drag**: Rotate camera view
2. **Wait**: Auto-rotation takes over
3. **Observe**: Objects continuously animate

#### Closing the Detail View
1. Click backdrop (outside modal)
2. Click X button
3. Modal fades out
4. 3D scene cleanup

### Code Example: Custom 3D Object

```typescript
function AnimatedSphere({ position, color }) {
  const meshRef = useRef();
  
  // Animation loop
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.3;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.2;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <Sphere ref={meshRef} args={[1, 32, 32]} position={position}>
        <MeshDistortMaterial
          color={color}
          distort={0.4}
          speed={2}
          roughness={0.2}
          metalness={0.8}
        />
      </Sphere>
    </Float>
  );
}
```

## Extending the 3D Features

### Adding New 3D Objects

1. Create new animated component:
```typescript
function AnimatedCone({ position, color }) {
  const meshRef = useRef();
  
  useFrame((state) => {
    // Custom animation
  });
  
  return (
    <Float>
      <Cone ref={meshRef} args={[1, 2, 32]} position={position}>
        <meshStandardMaterial color={color} />
      </Cone>
    </Float>
  );
}
```

2. Add to Scene3D configuration
3. Specify platform-specific setup

### Customizing Platform Themes

Edit the `getSceneConfig()` function in GameDetailModal.tsx:

```typescript
case 'YourPlatform':
  return {
    objects: [
      { type: 'sphere', position: [x, y, z], color: '#hexcolor' },
      // Add more objects
    ],
    bgColor: '#background',
  };
```

### Adding New Material Effects

Three.js supports many material types:
- `MeshPhongMaterial` - Shiny surfaces
- `MeshLambertMaterial` - Matte surfaces
- `MeshToonMaterial` - Cartoon shading
- `MeshNormalMaterial` - Debug normals
- Custom shaders for advanced effects

### Performance Tuning

If experiencing lag:
1. Reduce geometry segments (32 → 16)
2. Decrease number of objects
3. Simplify materials (lower metalness/roughness calculations)
4. Disable auto-rotate for mobile

## Browser Compatibility

### Supported Browsers
- ✅ Chrome/Edge (full WebGL support)
- ✅ Firefox (full WebGL support)
- ✅ Safari (full WebGL support)
- ⚠️ Mobile browsers (may have reduced performance)

### Requirements
- WebGL 1.0 or higher
- Hardware acceleration enabled
- Modern GPU recommended for smooth 60fps

## Troubleshooting

### Black Screen in Canvas
- Check browser WebGL support
- Verify lighting is properly configured
- Ensure camera position is set correctly

### Low Frame Rate
- Reduce number of objects
- Lower geometry complexity
- Disable distortion effects
- Check for other GPU-intensive tabs

### Objects Not Animating
- Verify useFrame hooks are called
- Check mesh refs are properly assigned
- Ensure Canvas component is rendering

## Best Practices

1. **Keep Scenes Simple**
   - 3-4 objects per scene is optimal
   - More objects = more GPU load

2. **Use Appropriate Materials**
   - Standard materials for most cases
   - Distortion for special effects only

3. **Test on Multiple Devices**
   - Desktop vs mobile performance varies
   - Adjust complexity accordingly

4. **Provide Fallbacks**
   - Detect WebGL support
   - Show static image if 3D fails

## Future Enhancements

Potential additions:
- [ ] Particle effects
- [ ] Post-processing (bloom, glow)
- [ ] Physics simulation
- [ ] Multiple camera angles
- [ ] VR/AR support
- [ ] Custom shaders
- [ ] HDR environment maps
- [ ] Realistic game controller models
- [ ] Game-specific 3D assets

## Resources

- [React Three Fiber Docs](https://docs.pmnd.rs/react-three-fiber)
- [Three.js Documentation](https://threejs.org/docs/)
- [Drei Component Library](https://github.com/pmndrs/drei)
- [Three.js Examples](https://threejs.org/examples/)

## Credits

3D visualization powered by:
- Three.js by Ricardo Cabello (mrdoob)
- React Three Fiber by Poimandres
- @react-three/drei helper components
