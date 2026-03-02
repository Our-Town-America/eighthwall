export const tapPlaceComponent = {
  init() {
    const ground = document.getElementById('ground')
    this.prompt = document.getElementById('promptText')
    this.modelSpawned = false  // Flag to track if the model has been spawned
    // document.getElementById('audioFile').playbackRate = 0.75

    ground.addEventListener('click', (event) => {
      if (this.modelSpawned) return  // If model is already spawned, do nothing

      console.log('Ground clicked, placing model...')

      // Dismiss the prompt text.
      this.prompt.style.display = 'none'

      // Create new entity for the new object
      const newElement = document.createElement('a-entity')
      newElement.setAttribute('id', 'character')

      // The raycaster gives a location of the touch in the scene
      const touchPoint = event.detail.intersection.point
      newElement.setAttribute('position', touchPoint)

      newElement.setAttribute('rotation', '0 0 0')

      newElement.setAttribute('visible', 'false')
      newElement.setAttribute('scale', '0.0001 0.0001 0.0001')

      newElement.setAttribute('shadow', {
        receive: false,
      })

      newElement.setAttribute('gltf-model', '#cactusModel')
      newElement.setAttribute('animation-mixer', 'clip: Animation; loop: once; clampWhenFinished: true; timeScale: 0')  // Pause animation initially

      // Add audio component
      newElement.setAttribute('sound', {
        src: '#audioFile',  // Replace with your audio file ID
        autoplay: false,
      })

      this.el.sceneEl.appendChild(newElement)

      let modelLoaded = false
      let audioLoaded = false

      // Function to create a 3D button with an image
      const createButton = (text, position, imageId, url) => {
        console.log(`Creating ${text}...`)

        // Button
        const button = document.createElement('a-plane')
        button.setAttribute('position', position)
        button.setAttribute('height', '1')
        button.setAttribute('width', '4')
        button.setAttribute('material', {
          src: `#${imageId}`,
          transparent: true,  // Enable transparency for PNG images
        })
        button.setAttribute('class', 'cantap')
        button.addEventListener('click', () => {
          window.open(url, '_blank')
        })

        // Text
        const buttonText = document.createElement('a-text')
        buttonText.setAttribute('value', text)
        buttonText.setAttribute('align', 'center')
        buttonText.setAttribute('color', '#FFF')
        buttonText.setAttribute('position', '0 0 0.06')  // Position text slightly in front of the button
        buttonText.setAttribute('width', '6')  // Adjust size to fit the button

        // Attach text to button
        button.appendChild(buttonText)

        // Attach button to the scene
        this.el.sceneEl.appendChild(button)
      }

      // Function to start the animation and audio
      const startAnimationAndAudio = () => {
        if (modelLoaded && audioLoaded) {
          console.log('Both model and audio are loaded. Starting animation and audio...')
          setTimeout(() => {
            newElement.setAttribute('animation-mixer', 'timeScale: 1')  // Start the animation
            newElement.components.sound.playSound()  // Play the audio

            setTimeout(() => {
              newElement.setAttribute('rotation', '0 55 0')
            }, 1700)

            // Calculate button positions relative to the model's position
            const modelPosition = newElement.getAttribute('position')
            const button1Position = `${modelPosition.x - 4} ${modelPosition.y + 3} ${modelPosition.z + 2}`
            const button2Position = `${modelPosition.x} ${modelPosition.y + 3} ${modelPosition.z + 2}`
            const button3Position = `${modelPosition.x + 4} ${modelPosition.y + 3} ${modelPosition.z + 2}`

            // Delay showing buttons at different times
            setTimeout(() => createButton('', button1Position, 'buttonImage1', 'https://www.ourtownamerica.com/survey/'), 17000)
            setTimeout(() => createButton('', button2Position, 'buttonImage2', 'https://www.ourtownamerica.com/direct-mail-company-for-your-business/'), 26000)
            setTimeout(() => createButton('', button3Position, 'buttonImage3', 'https://www.ourtownamerica.com/franchise/'), 30000)
          }, 1000)
        }
      }

      newElement.addEventListener('model-loaded', () => {
        console.log('Model loaded successfully.')
        modelLoaded = true  // Set modelLoaded to true
        newElement.setAttribute('visible', 'true')
        newElement.setAttribute('xrextras-two-finger-rotate', '')
        newElement.setAttribute('xrextras-pinch-scale', '')
        newElement.setAttribute('xrextras-hold-drag', '')
        newElement.setAttribute('class', 'cantap')  // Add class attribute
        newElement.setAttribute('animation', {
          property: 'scale',
          to: '5 5 5',
          easing: 'easeOutElastic',
          dur: 800,
        })
        startAnimationAndAudio()  // Check if both are loaded
      })
      const audioElement = document.querySelector('#audioFile')
      if (audioElement) {
        audioElement.addEventListener('loadeddata', () => {
          console.log('Audio loaded successfully.')
          audioLoaded = true
          startAnimationAndAudio()  // Check if both are loaded
        })

        // Manually load the audio
        audioElement.load()
      } else {
        console.error('Audio element not found.')
      }

      this.modelSpawned = true  // Set flag to true after spawning the model
    })
  },
}
