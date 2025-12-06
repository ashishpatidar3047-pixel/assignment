//  button click 
function greetUser() 
{
     const userNameInput = document.getElementById('userNameInput');
    const userName = userNameInput.value.trim(); 

    const greetingHeader = document.getElementById('greetingMessage');
    
    if (userName) {
        
        greetingHeader.textContent = `Hello, ${userName}`;
    } else {
        
        greetingHeader.textContent = 'Hello, Guest (Please enter a name)';
    }
}

// Add click listeners to boxes
const boxes = document.querySelectorAll('.box');
boxes.forEach(box => {
    box.addEventListener('click', function() {
        this.classList.toggle('active');
    });
});

document.getElementById('greetButton').addEventListener('click', greetUser);