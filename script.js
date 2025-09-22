// Current user score
let userScore = 350;

// Waste items database (simulating AI recognition)
const wasteItems = [
    { name: "apple", type: "decomposable", bin: "green", points: 10 },
    { name: "banana", type: "decomposable", bin: "green", points: 10 },
    { name: "orange", type: "decomposable", bin: "green", points: 10 },
    { name: "food", type: "decomposable", bin: "green", points: 10 },
    { name: "vegetable", type: "decomposable", bin: "green", points: 10 },
    { name: "paper", type: "recyclable", bin: "blue", points: 15 },
    { name: "plastic", type: "recyclable", bin: "blue", points: 15 },
    { name: "cardboard", type: "recyclable", bin: "blue", points: 15 },
    { name: "glass", type: "recyclable", bin: "blue", points: 15 },
    { name: "bottle", type: "recyclable", bin: "blue", points: 15 },
    { name: "steel", type: "reusable", bin: "purple", points: 20 },
    { name: "metal", type: "reusable", bin: "purple", points: 20 },
    { name: "can", type: "reusable", bin: "purple", points: 20 },
    { name: "battery", type: "hazardous", bin: "red", points: 25 },
    { name: "chemical", type: "hazardous", bin: "red", points: 25 },
    { name: "medicine", type: "hazardous", bin: "red", points: 25 },
    { name: "electronic", type: "hazardous", bin: "red", points: 25 }
];

// Chatbot responses
const chatbotResponses = {
    "hello": "Hello! How can I assist you with waste segregation today?",
    "hi": "Hi there! What would you like to know about proper waste disposal?",
    "green bin": "The green bin is for decomposable waste like food scraps, garden waste, and other biodegradable materials.",
    "blue bin": "The blue bin is for recyclable materials such as plastic bottles, paper, cardboard, and glass.",
    "purple bin": "The purple bin is for reusable items including steel, metal cans, and other materials that can be repurposed.",
    "red bin": "The red bin is for hazardous waste including batteries, chemicals, electronics, and medical waste.",
    "points": "You earn points by identifying waste items and disposing of them correctly. These points can be redeemed for various rewards.",
    "rewards": "You can redeem your points for discounts on public transport, coffee shops, grocery stores, and more!",
    "default": "I'm sorry, I didn't understand that. Could you please ask about waste segregation, bins, points, or rewards?"
};

// Show/hide sections
function showSection(section) {
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.main-content > div').forEach(div => div.style.display = 'none');
    
    document.querySelector(`.nav-btn:nth-child(${
        section === 'scanner' ? 1 : 
        section === 'rewards' ? 2 : 
        section === 'chatbot' ? 3 : 4
    })`).classList.add('active');
    
    if (section === 'scanner') {
        document.querySelector('.scanner-section').style.display = 'block';
        document.querySelector('.result-section').style.display = 'block';
    } else {
        document.getElementById(`${section}-section`).style.display = 'block';
    }
}

// Identify waste item
function identifyWaste() {
    const wasteInput = document.getElementById('waste-input');
    const wasteItem = wasteInput.value.trim().toLowerCase();
    
    if (wasteItem === '') {
        alert('Please enter a waste item');
        return;
    }
    
    // Reset bins
    document.getElementById('green-bin').classList.remove('active');
    document.getElementById('blue-bin').classList.remove('active');
    document.getElementById('purple-bin').classList.remove('active');
    document.getElementById('red-bin').classList.remove('active');
    document.getElementById('score-earned').classList.remove('show');
    
    // Show processing animation
    const scanner = document.querySelector('.scanner-container');
    scanner.style.animation = 'pulse 1s';
    
    // Simulate AI processing
    setTimeout(() => {
        scanner.style.animation = '';
        
        // Find matching waste item
        let matchedItem = null;
        for (const item of wasteItems) {
            if (wasteItem.includes(item.name)) {
                matchedItem = item;
                break;
            }
        }
        
        // If no exact match, try to categorize based on keywords
        if (!matchedItem) {
            if (wasteItem.includes('steel') || wasteItem.includes('metal') || wasteItem.includes('can')) {
                matchedItem = { name: wasteItem, type: "reusable", bin: "purple", points: 20 };
            } else if (wasteItem.includes('food') || wasteItem.includes('fruit') || wasteItem.includes('vegetable')) {
                matchedItem = { name: wasteItem, type: "decomposable", bin: "green", points: 10 };
            } else if (wasteItem.includes('battery') || wasteItem.includes('chemical') || wasteItem.includes('medicine')) {
                matchedItem = { name: wasteItem, type: "hazardous", bin: "red", points: 25 };
            } else {
                // Default to recyclable
                matchedItem = { name: wasteItem, type: "recyclable", bin: "blue", points: 15 };
            }
        }
        
        // Display result
        document.getElementById('result-text').textContent = `"${wasteItem}" is ${matchedItem.type}. Please dispose in the ${matchedItem.bin} bin.`;
        
        // Highlight the correct bin
        document.getElementById(`${matchedItem.bin}-bin`).classList.add('active');
        
        // Show points earned
        document.getElementById('points').textContent = matchedItem.points;
        document.getElementById('score-earned').classList.add('show');
        
        // Update user score
        userScore += matchedItem.points;
        document.getElementById('user-score').textContent = userScore;
        
        // Clear input
        wasteInput.value = '';
    }, 1000);
}

// Allow pressing Enter to identify waste
document.getElementById('waste-input').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        identifyWaste();
    }
});

// Chatbot functionality
function sendMessage() {
    const userInput = document.getElementById('user-input');
    const message = userInput.value.trim().toLowerCase();
    
    if (message === '') return;
    
    // Add user message to chat
    const chatContainer = document.getElementById('chat-container');
    const userMessageElem = document.createElement('div');
    userMessageElem.classList.add('message', 'user-message');
    userMessageElem.textContent = message;
    chatContainer.appendChild(userMessageElem);
    
    // Clear input
    userInput.value = '';
    
    // Generate bot response
    let response = chatbotResponses.default;
    for (const key in chatbotResponses) {
        if (message.includes(key)) {
            response = chatbotResponses[key];
            break;
        }
    }
    
    // Add bot response after a short delay
    setTimeout(() => {
        const botMessageElem = document.createElement('div');
        botMessageElem.classList.add('message', 'bot-message');
        botMessageElem.textContent = response;
        chatContainer.appendChild(botMessageElem);
        
        // Scroll to bottom
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }, 1000);
}

// Allow pressing Enter to send message
document.getElementById('user-input').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

// Submit complaint
function submitComplaint() {
    const type = document.getElementById('complaint-type').value;
    const location = document.getElementById('location').value;
    const description = document.getElementById('description').value;
    
    if (!location || !description) {
        alert('Please fill in all fields');
        return;
    }
    
    // Simulate submission
    alert(`Complaint submitted successfully!\nType: ${type}\nLocation: ${location}`);
    
    // Clear form
    document.getElementById('location').value = '';
    document.getElementById('description').value = '';
}