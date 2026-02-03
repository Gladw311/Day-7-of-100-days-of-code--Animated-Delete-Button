<script>
        const animateDelete = (button) => {
            // 1. Prevent multiple clicks during animation
            if (button.classList.contains('shredding')) return;
            
            // 2. Add the 'shredding' class to trigger the CSS transitions
            button.classList.add('shredding');
            
            // 3. Change the text to a 'loading' or 'success' state mid-way
            const textSpan = button.querySelector('.text-content');
            
            // Wait for the text to slide down, then update the state
            setTimeout(() => {
                // This adds a cinematic "pulse" to the hue colors
                button.style.filter = "hue-rotate(90deg) brightness(1.2)";
                
                // 4. Optional: Remove the element from the DOM after it 'shreds'
                setTimeout(() => {
                    button.style.transform = "scale(0) rotate(10deg)";
                    button.style.opacity = "0";
                    
                    // Log it for your 100 Days of Code progress!
                    console.log("Item deleted with cinematic flair ✨");
                }, 600);
                
            }, 400); 
        };
    </script>