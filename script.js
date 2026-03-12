// ========================================
// Image Gallery - JavaScript
// ========================================

// Image Data (100+ images)
const images = [
    // Nature (20 images)
    { id: 1, title: "Mountain Sunrise", category: "nature", src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80", date: "2024-01-15", resolution: "4K" },
    { id: 2, title: "Forest Path", category: "nature", src: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=1200&q=80", date: "2024-01-14", resolution: "4K" },
    { id: 3, title: "Ocean Waves", category: "nature", src: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=1200&q=80", date: "2024-01-13", resolution: "4K" },
    { id: 4, title: "Flower Garden", category: "nature", src: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=1200&q=80", date: "2024-01-12", resolution: "4K" },
    { id: 5, title: "Autumn Leaves", category: "nature", src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&q=80", date: "2024-01-11", resolution: "4K" },
    { id: 6, title: "Northern Lights", category: "nature", src: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1200&q=80", date: "2024-01-10", resolution: "4K" },
    { id: 7, title: "Serene Lake", category: "nature", src: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=1200&q=80", date: "2024-01-09", resolution: "4K" },
    { id: 8, title: "Desert Dunes", category: "nature", src: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=1200&q=80", date: "2024-01-08", resolution: "4K" },
    { id: 9, title: "Waterfall", category: "nature", src: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=1200&q=80", date: "2024-01-07", resolution: "4K" },
    { id: 10, title: "Snowy Mountains", category: "nature", src: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=1200&q=80", date: "2024-01-06", resolution: "4K" },
    { id: 11, title: "Tropical Beach", category: "nature", src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80", date: "2024-01-05", resolution: "4K" },
    { id: 12, title: "Rainbow Sky", category: "nature", src: "https://images.unsplash.com/photo-1534088568595-a066f410bcda?w=1200&q=80", date: "2024-01-04", resolution: "4K" },
    { id: 13, title: "Wildflowers", category: "nature", src: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=1200&q=80", date: "2024-01-03", resolution: "4K" },
    { id: 14, title: "Canyon View", category: "nature", src: "https://images.unsplash.com/photo-1474044159687-1ee9f3a51722?w=1200&q=80", date: "2024-01-02", resolution: "4K" },
    { id: 15, title: "Bamboo Forest", category: "nature", src: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=1200&q=80", date: "2024-01-01", resolution: "4K" },
    { id: 16, title: "Misty Morning", category: "nature", src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&q=80", date: "2023-12-31", resolution: "4K" },
    { id: 17, title: "Volcano", category: "nature", src: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1200&q=80", date: "2023-12-30", resolution: "4K" },
    { id: 18, title: "Coral Reef", category: "nature", src: "https://images.unsplash.com/photo-1546026423-cc4642628d2b?w=1200&q=80", date: "2023-12-29", resolution: "4K" },
    { id: 19, title: "Starry Night", category: "nature", src: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=1200&q=80", date: "2023-12-28", resolution: "4K" },
    { id: 20, title: "Spring Blossom", category: "nature", src: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=1200&q=80", date: "2023-12-27", resolution: "4K" },
    
    // Fitness/Gym (20 images)
    { id: 21, title: "Weight Training", category: "fitness", src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=80", date: "2024-01-15", resolution: "4K" },
    { id: 22, title: "CrossFit Workout", category: "fitness", src: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1200&q=80", date: "2024-01-14", resolution: "4K" },
    { id: 23, title: "Cardio Session", category: "fitness", src: "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=1200&q=80", date: "2024-01-13", resolution: "4K" },
    { id: 24, title: "Yoga Practice", category: "fitness", src: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1200&q=80", date: "2024-01-12", resolution: "4K" },
    { id: 25, title: "Boxing Training", category: "fitness", src: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=1200&q=80", date: "2024-01-11", resolution: "4K" },
    { id: 26, title: "Running Track", category: "fitness", src: "https://images.unsplash.com/photo-1486218119243-13883505764c?w=1200&q=80", date: "2024-01-10", resolution: "4K" },
    { id: 27, title: "Cycling", category: "fitness", src: "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=1200&q=80", date: "2024-01-09", resolution: "4K" },
    { id: 28, title: "Swimming Pool", category: "fitness", src: "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=1200&q=80", date: "2024-01-08", resolution: "4K" },
    { id: 29, title: "Dumbbells", category: "fitness", src: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=1200&q=80", date: "2024-01-07", resolution: "4K" },
    { id: 30, title: "Gym Equipment", category: "fitness", src: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=1200&q=80", date: "2024-01-06", resolution: "4K" },
    { id: 31, title: "Personal Trainer", category: "fitness", src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&q=80", date: "2024-01-05", resolution: "4K" },
    { id: 32, title: "Meditation", category: "fitness", src: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1200&q=80", date: "2024-01-04", resolution: "4K" },
    { id: 33, title: "Pull-ups", category: "fitness", src: "https://images.unsplash.com/photo-1598266663439-2056e6900339?w=1200&q=80", date: "2024-01-03", resolution: "4K" },
    { id: 34, title: "Barbell Lifting", category: "fitness", src: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1200&q=80", date: "2024-01-02", resolution: "4K" },
    { id: 35, title: "Stretching", category: "fitness", src: "https://images.unsplash.com/photo-1552196563-55cd4e45efb3?w=1200&q=80", date: "2024-01-01", resolution: "4K" },
    { id: 36, title: "Kettlebell", category: "fitness", src: "https://images.unsplash.com/photo-1517344884109-540e9c18c407?w=1200&q=80", date: "2023-12-31", resolution: "4K" },
    { id: 37, title: "Battle Ropes", category: "fitness", src: "https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?w=1200&q=80", date: "2023-12-30", resolution: "4K" },
    { id: 38, title: "Resistance Bands", category: "fitness", src: "https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=1200&q=80", date: "2023-12-29", resolution: "4K" },
    { id: 39, title: "Deadlift", category: "fitness", src: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1200&q=80", date: "2023-12-28", resolution: "4K" },
    { id: 40, title: "Squat Rack", category: "fitness", src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=80", date: "2023-12-27", resolution: "4K" },
    
    // Travel (20 images)
    { id: 41, title: "Paris Eiffel Tower", category: "travel", src: "https://images.unsplash.com/photo-1511739001486-6bfe10ce65f4?w=1200&q=80", date: "2024-01-15", resolution: "4K" },
    { id: 42, title: "Taj Mahal", category: "travel", src: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=1200&q=80", date: "2024-01-14", resolution: "4K" },
    { id: 43, title: "Beach Paradise", category: "travel", src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80", date: "2024-01-13", resolution: "4K" },
    { id: 44, title: "Mountain Trek", category: "travel", src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=80", date: "2024-01-12", resolution: "4K" },
    { id: 45, title: "City Lights", category: "travel", src: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1200&q=80", date: "2024-01-11", resolution: "4K" },
    { id: 46, title: "Venice Canals", category: "travel", src: "https://images.unsplash.com/photo-1514890547357-a9ee288728e0?w=1200&q=80", date: "2024-01-10", resolution: "4K" },
    { id: 47, title: "Santorini Greece", category: "travel", src: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=1200&q=80", date: "2024-01-09", resolution: "4K" },
    { id: 48, title: "Bali Temple", category: "travel", src: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200&q=80", date: "2024-01-08", resolution: "4K" },
    { id: 49, title: "Dubai Skyline", category: "travel", src: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1200&q=80", date: "2024-01-07", resolution: "4K" },
    { id: 50, title: "Swiss Alps", category: "travel", src: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1200&q=80", date: "2024-01-06", resolution: "4K" },
    { id: 51, title: "New York City", category: "travel", src: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=1200&q=80", date: "2024-01-05", resolution: "4K" },
    { id: 52, title: "Tokyo Street", category: "travel", src: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1200&q=80", date: "2024-01-04", resolution: "4K" },
    { id: 53, title: "Safari", category: "travel", src: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1200&q=80", date: "2024-01-03", resolution: "4K" },
    { id: 54, title: "Northern Lights Travel", category: "travel", src: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1200&q=80", date: "2024-01-02", resolution: "4K" },
    { id: 55, title: "Machu Picchu", category: "travel", src: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=1200&q=80", date: "2024-01-01", resolution: "4K" },
    { id: 56, title: "Great Wall China", category: "travel", src: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=1200&q=80", date: "2023-12-31", resolution: "4K" },
    { id: 57, title: "Sydney Opera", category: "travel", src: "https://images.unsplash.com/photo-1624138784614-87fd1b6528f8?w=1200&q=80", date: "2023-12-30", resolution: "4K" },
    { id: 58, title: "Maldives Resort", category: "travel", src: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1200&q=80", date: "2023-12-29", resolution: "4K" },
    { id: 59, title: "Barcelona Beach", category: "travel", src: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=1200&q=80", date: "2023-12-28", resolution: "4K" },
    { id: 60, title: "Hawaii Vacation", category: "travel", src: "https://images.unsplash.com/photo-1505852679233-d9fd70aff56d?w=1200&q=80", date: "2023-12-27", resolution: "4K" },
    
    // Food (20 images)
    { id: 61, title: "Gourmet Dish", category: "food", src: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1200&q=80", date: "2024-01-15", resolution: "4K" },
    { id: 62, title: "Fresh Fruits", category: "food", src: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=1200&q=80", date: "2024-01-14", resolution: "4K" },
    { id: 63, title: "Bakery Delights", category: "food", src: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=1200&q=80", date: "2024-01-13", resolution: "4K" },
    { id: 64, title: "Coffee Art", category: "food", src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200&q=80", date: "2024-01-12", resolution: "4K" },
    { id: 65, title: "Sushi Platter", category: "food", src: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=1200&q=80", date: "2024-01-11", resolution: "4K" },
    { id: 66, title: "Pizza", category: "food", src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1200&q=80", date: "2024-01-10", resolution: "4K" },
    { id: 67, title: "Burgers", category: "food", src: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1200&q=80", date: "2024-01-09", resolution: "4K" },
    { id: 68, title: "Salad Bowl", category: "food", src: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1200&q=80", date: "2024-01-08", resolution: "4K" },
    { id: 69, title: "Pasta", category: "food", src: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=1200&q=80", date: "2024-01-07", resolution: "4K" },
    { id: 70, title: "Desserts", category: "food", src: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=1200&q=80", date: "2024-01-06", resolution: "4K" },
    { id: 71, title: "Steak", category: "food", src: "https://images.unsplash.com/photo-1546833998-877b37c2e5c6?w=1200&q=80", date: "2024-01-05", resolution: "4K" },
    { id: 72, title: "Ice Cream", category: "food", src: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=1200&q=80", date: "2024-01-04", resolution: "4K" },
    { id: 73, title: "Tacos", category: "food", src: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=1200&q=80", date: "2024-01-03", resolution: "4K" },
    { id: 74, title: "Smoothie Bowl", category: "food", src: "https://images.unsplash.com/photo-1590301157890-4810ed352733?w=1200&q=80", date: "2024-01-02", resolution: "4K" },
    { id: 75, title: "Asian Cuisine", category: "food", src: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=1200&q=80", date: "2024-01-01", resolution: "4K" },
    { id: 76, title: "Healthy Breakfast", category: "food", src: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=1200&q=80", date: "2023-12-31", resolution: "4K" },
    { id: 77, title: "Chocolate Cake", category: "food", src: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1200&q=80", date: "2023-12-30", resolution: "4K" },
    { id: 78, title: "Fresh Juice", category: "food", src: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=1200&q=80", date: "2023-12-29", resolution: "4K" },
    { id: 79, title: "Seafood", category: "food", src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1200&q=80", date: "2023-12-28", resolution: "4K" },
    { id: 80, title: "Indian Curry", category: "food", src: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=1200&q=80", date: "2023-12-27", resolution: "4K" },
    
    // Architecture (20 images)
    { id: 81, title: "Modern Skyscraper", category: "architecture", src: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80", date: "2024-01-15", resolution: "4K" },
    { id: 82, title: "Historic Cathedral", category: "architecture", src: "https://images.unsplash.com/photo-1548013146-72479768bada?w=1200&q=80", date: "2024-01-14", resolution: "4K" },
    { id: 83, title: "Glass Building", category: "architecture", src: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1200&q=80", date: "2024-01-13", resolution: "4K" },
    { id: 84, title: "Classical Temple", category: "architecture", src: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=1200&q=80", date: "2024-01-12", resolution: "4K" },
    { id: 85, title: "Bridge", category: "architecture", src: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1200&q=80", date: "2024-01-11", resolution: "4K" },
    { id: 86, title: "Palace", category: "architecture", src: "https://images.unsplash.com/photo-1555992336-fb0d29498b13?w=1200&q=80", date: "2024-01-10", resolution: "4K" },
    { id: 87, title: "Modern Office", category: "architecture", src: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80", date: "2024-01-09", resolution: "4K" },
    { id: 88, title: "Colosseum", category: "architecture", src: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=1200&q=80", date: "2024-01-08", resolution: "4K" },
    { id: 89, title: "Castle", category: "architecture", src: "https://images.unsplash.com/photo-1533154683836-84ea7a0bc310?w=1200&q=80", date: "2024-01-07", resolution: "4K" },
    { id: 90, title: "Mosque", category: "architecture", src: "https://images.unsplash.com/photo-1564769624456-ddd98b916f6c?w=1200&q=80", date: "2024-01-06", resolution: "4K" },
    { id: 91, title: "Library", category: "architecture", src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&q=80", date: "2024-01-05", resolution: "4K" },
    { id: 92, title: "Train Station", category: "architecture", src: "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?w=1200&q=80", date: "2024-01-04", resolution: "4K" },
    { id: 93, title: "Museum", category: "architecture", src: "https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=1200&q=80", date: "2024-01-03", resolution: "4K" },
    { id: 94, title: "Stadium", category: "architecture", src: "https://images.unsplash.com/photo-1577223625816-7546f13df25d?w=1200&q=80", date: "2024-01-02", resolution: "4K" },
    { id: 95, title: "Shopping Mall", category: "architecture", src: "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?w=1200&q=80", date: "2024-01-01", resolution: "4K" },
    { id: 96, title: "Airport", category: "architecture", src: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1200&q=80", date: "2023-12-31", resolution: "4K" },
    { id: 97, title: "Hotel", category: "architecture", src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80", date: "2023-12-30", resolution: "4K" },
    { id: 98, title: "Convention Center", category: "architecture", src: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1200&q=80", date: "2023-12-29", resolution: "4K" },
    { id: 99, title: "Clock Tower", category: "architecture", src: "https://images.unsplash.com/photo-1508193638397-1c4234db14d8?w=1200&q=80", date: "2023-12-28", resolution: "4K" },
    { id: 100, title: "Residential Area", category: "architecture", src: "https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?w=1200&q=80", date: "2023-12-27", resolution: "4K" },
    
    // Additional Nature (8 images)
    { id: 101, title: "Cliffside", category: "nature", src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80", date: "2024-01-15", resolution: "4K" },
    { id: 102, title: "Valley View", category: "nature", src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=80", date: "2024-01-14", resolution: "4K" },
    { id: 103, title: "Coastal Cliffs", category: "nature", src: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=1200&q=80", date: "2024-01-13", resolution: "4K" },
    { id: 104, title: "Meadow", category: "nature", src: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200&q=80", date: "2024-01-12", resolution: "4K" }
];

// User Uploaded Images (loaded from localStorage)
let userImages = [];

// Load user images from localStorage
function loadUserImages() {
    const saved = localStorage.getItem('userImages');
    if (saved) {
        userImages = JSON.parse(saved);
    }
}

// Save user images to localStorage
function saveUserImages() {
    localStorage.setItem('userImages', JSON.stringify(userImages));
}

// Get all images (built-in + user uploaded)
function getAllImages() {
    return [...images, ...userImages];
}

// Upload image handler
function handleImageUpload(event) {
    const files = event.target.files;
    if (!files || files.length === 0) return;
    
    Array.from(files).forEach(file => {
        if (!file.type.startsWith('image/')) {
            alert('Please select an image file');
            return;
        }
        
        const reader = new FileReader();
        reader.onload = function(e) {
            const newImage = {
                id: Date.now() + Math.random(),
                title: file.name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " "),
                category: "my-uploads",
                src: e.target.result,
                date: new Date().toISOString().split('T')[0],
                resolution: "Custom"
            };
            
            userImages.push(newImage);
            saveUserImages();
            
            // Refresh gallery if viewing all or my-uploads category
            if (currentCategory === 'all' || currentCategory === 'my-uploads') {
                filteredImages = getAllImages().filter(img => 
                    currentCategory === 'all' || img.category === currentCategory
                );
                renderGallery(filteredImages);
                updateImageCount();
            }
        };
        reader.readAsDataURL(file);
    });
    
    // Reset input to allow re-uploading same file
    event.target.value = '';
}

// Setup upload functionality
function setupUpload() {
    const uploadBtn = document.getElementById('uploadBtn');
    const imageUpload = document.getElementById('imageUpload');
    
    if (uploadBtn && imageUpload) {
        uploadBtn.addEventListener('click', () => {
            imageUpload.click();
        });
        
        imageUpload.addEventListener('change', handleImageUpload);
    }
}

// State
let currentCategory = 'all';
let currentImageIndex = 0;
let filteredImages = [...images];
let touchStartX = 0;
let touchEndX = 0;
let lightboxZoom = 1;

// Settings
let settings = {
    darkMode: false,
    animations: true,
    layout: 'grid',
    imageSize: 'medium',
    hoverEffects: true
};

// Reset settings function
function resetAllSettings() {
    settings = {
        darkMode: false,
        animations: true,
        layout: 'grid',
        imageSize: 'medium',
        hoverEffects: true
    };
    
    localStorage.removeItem('gallerySettings');
    applySettings();
    
    // Reset UI controls
    document.getElementById('darkModeToggle').checked = false;
    document.getElementById('animationsToggle').checked = true;
    document.getElementById('hoverEffectsToggle').checked = true;
    document.getElementById('layoutSelect').value = 'grid';
    document.getElementById('imageSizeSelect').value = 'medium';
}

// Reset filters function  
function resetFilters() {
    currentCategory = 'all';
    searchInput.value = '';
    
    filterBtns.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.category === 'all') {
            btn.classList.add('active');
        }
    });
    
    filteredImages = [...images];
    renderGallery(filteredImages);
}

// Update image count
function updateImageCount() {
    const countEl = document.getElementById('imageCount');
    if (countEl) {
        countEl.textContent = `${filteredImages.length} images`;
    }
}

// DOM Elements
const gallery = document.getElementById('gallery');
const loader = document.getElementById('loader');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxCategory = document.getElementById('lightboxCategory');
const lightboxOverlay = document.getElementById('lightboxOverlay');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
const currentIndexEl = document.getElementById('currentIndex');
const totalImagesEl = document.getElementById('totalImages');
const searchInput = document.getElementById('searchInput');
const filterBtns = document.querySelectorAll('.filter-btn');
const themeToggle = document.getElementById('themeToggle');
const scrollTop = document.getElementById('scrollTop');
const downloadBtn = document.getElementById('downloadBtn');
const fullscreenBtn = document.getElementById('fullscreenBtn');
const noResults = document.getElementById('noResults');
const settingsBtn = document.getElementById('settingsBtn');
const settingsPanel = document.getElementById('settingsPanel');
const shareBtn = document.getElementById('shareBtn');
const copyLinkBtn = document.getElementById('copyLinkBtn');
const lightboxMeta = document.getElementById('lightboxMeta');

// ========================================
// Initialize Gallery
// ========================================
function init() {
    loadSettings();
    loadUserImages();
    applySettings();
    
    setTimeout(() => {
        loader.classList.add('hidden');
    }, 1500);
    
    // Render all images (built-in + user uploaded)
    filteredImages = getAllImages();
    renderGallery(filteredImages);
    updateImageCount();
    setupEventListeners();
    setupTheme();
    setupScrollTop();
    setupLazyLoading();
    setupSettings();
    setupUpload();
}

// ========================================
// Settings Management
// ========================================
function loadSettings() {
    const saved = localStorage.getItem('gallerySettings');
    if (saved) {
        settings = { ...settings, ...JSON.parse(saved) };
    }
}

function saveSettings() {
    localStorage.setItem('gallerySettings', JSON.stringify(settings));
}

function applySettings() {
    // Dark mode
    if (settings.darkMode) {
        document.documentElement.setAttribute('data-theme', 'dark');
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
    }
    
    // Animations
    document.body.classList.toggle('no-animations', !settings.animations);
    
    // Layout
    gallery.className = 'gallery';
    gallery.classList.add(settings.layout);
    
    // Image size
    gallery.classList.remove('size-small', 'size-medium', 'size-large');
    gallery.classList.add(`size-${settings.imageSize}`);
    
    // Hover effects
    gallery.classList.toggle('no-hover', !settings.hoverEffects);
}

function setupSettings() {
    // Settings button
    if (settingsBtn) {
        settingsBtn.addEventListener('click', () => {
            settingsPanel.classList.toggle('active');
        });
    }
    
    // Close settings on outside click
    document.addEventListener('click', (e) => {
        if (!settingsPanel.contains(e.target) && e.target !== settingsBtn) {
            settingsPanel.classList.remove('active');
        }
    });
    
    // Dark mode toggle
    const darkModeToggle = document.getElementById('darkModeToggle');
    if (darkModeToggle) {
        darkModeToggle.addEventListener('change', (e) => {
            settings.darkMode = e.target.checked;
            applySettings();
            saveSettings();
        });
        darkModeToggle.checked = settings.darkMode;
    }
    
    // Animations toggle
    const animationsToggle = document.getElementById('animationsToggle');
    if (animationsToggle) {
        animationsToggle.addEventListener('change', (e) => {
            settings.animations = e.target.checked;
            applySettings();
            saveSettings();
        });
        animationsToggle.checked = settings.animations;
    }
    
    // Layout toggle
    const layoutSelect = document.getElementById('layoutSelect');
    if (layoutSelect) {
        layoutSelect.addEventListener('change', (e) => {
            settings.layout = e.target.value;
            applySettings();
            saveSettings();
        });
        layoutSelect.value = settings.layout;
    }
    
    // Image size toggle
    const imageSizeSelect = document.getElementById('imageSizeSelect');
    if (imageSizeSelect) {
        imageSizeSelect.addEventListener('change', (e) => {
            settings.imageSize = e.target.value;
            applySettings();
            saveSettings();
        });
        imageSizeSelect.value = settings.imageSize;
    }
    
    // Hover effects toggle
    const hoverEffectsToggle = document.getElementById('hoverEffectsToggle');
    if (hoverEffectsToggle) {
        hoverEffectsToggle.addEventListener('change', (e) => {
            settings.hoverEffects = e.target.checked;
            applySettings();
            saveSettings();
        });
        hoverEffectsToggle.checked = settings.hoverEffects;
    }
}

// ========================================
// Render Gallery
// ========================================
function renderGallery(imagesToRender) {
    gallery.innerHTML = '';
    
    if (imagesToRender.length === 0) {
        noResults.classList.add('visible');
        return;
    }
    
    noResults.classList.remove('visible');
    
    imagesToRender.forEach((image, index) => {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        item.dataset.id = image.id;
        item.dataset.category = image.category;
        item.style.animationDelay = settings.animations ? `${index * 0.03}s` : '0s';
        
        item.innerHTML = `
            <div class="image-container">
                <img src="${image.src}" 
                     alt="${image.title}" 
                     loading="lazy"
                     data-src="${image.src}">
                <div class="image-overlay">
                    <div class="overlay-content">
                        <h3>${image.title}</h3>
                        <span>${image.category}</span>
                    </div>
                </div>
            </div>
            <span class="category-badge">${image.category}</span>
        `;
        
        item.addEventListener('click', () => openLightbox(index));
        gallery.appendChild(item);
    });
}

// ========================================
// Filter Images
// ========================================
function filterImages(category) {
    currentCategory = category;
    
    filterBtns.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.category === category) {
            btn.classList.add('active');
        }
    });
    
    // Get all images based on category
    if (category === 'all') {
        filteredImages = getAllImages();
    } else if (category === 'my-uploads') {
        filteredImages = [...userImages];
    } else {
        filteredImages = images.filter(img => img.category === category);
    }
    
    const searchTerm = searchInput.value.toLowerCase().trim();
    if (searchTerm) {
        filteredImages = filteredImages.filter(img => 
            img.title.toLowerCase().includes(searchTerm) || 
            img.category.toLowerCase().includes(searchTerm)
        );
    }
    
    renderGallery(filteredImages);
    updateImageCount();
}

// ========================================
// Search Functionality
// ========================================
function searchImages(term) {
    term = term.toLowerCase().trim();
    
    // Get all images based on current category
    if (currentCategory === 'all') {
        filteredImages = getAllImages();
    } else if (currentCategory === 'my-uploads') {
        filteredImages = [...userImages];
    } else {
        filteredImages = images.filter(img => img.category === currentCategory);
    }
    
    if (term) {
        filteredImages = filteredImages.filter(img => 
            img.title.toLowerCase().includes(term) || 
            img.category.toLowerCase().includes(term)
        );
    }
    
    renderGallery(filteredImages);
}

// ========================================
// Lightbox Functions
// ========================================
function openLightbox(index) {
    currentImageIndex = index;
    lightboxZoom = 1;
    updateLightboxContent();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
    preloadAdjacentImages();
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
    lightboxZoom = 1;
}

function updateLightboxContent() {
    const image = filteredImages[currentImageIndex];
    lightboxImage.src = image.src;
    lightboxImage.alt = image.title;
    lightboxImage.style.transform = 'scale(1)';
    lightboxTitle.textContent = image.title;
    lightboxCategory.textContent = image.category;
    
    // Update metadata
    if (lightboxMeta) {
        lightboxMeta.innerHTML = `
            <span><i class="fas fa-calendar"></i> ${image.date}</span>
            <span><i class="fas fa-expand"></i> ${image.resolution}</span>
        `;
    }
    
    currentIndexEl.textContent = currentImageIndex + 1;
    totalImagesEl.textContent = filteredImages.length;
}

function navigateLightbox(direction) {
    currentImageIndex += direction;
    
    if (currentImageIndex < 0) {
        currentImageIndex = filteredImages.length - 1;
    } else if (currentImageIndex >= filteredImages.length) {
        currentImageIndex = 0;
    }
    
    lightboxZoom = 1;
    updateLightboxContent();
    preloadAdjacentImages();
}

function zoomLightbox(direction) {
    lightboxZoom += direction;
    if (lightboxZoom < 0.5) lightboxZoom = 0.5;
    if (lightboxZoom > 3) lightboxZoom = 3;
    lightboxImage.style.transform = `scale(${lightboxZoom})`;
}

function resetZoom() {
    lightboxZoom = 1;
    lightboxImage.style.transform = 'scale(1)';
}

function preloadAdjacentImages() {
    const prevIndex = (currentImageIndex - 1 + filteredImages.length) % filteredImages.length;
    const nextIndex = (currentImageIndex + 1) % filteredImages.length;
    
    const preloadPrev = new Image();
    preloadPrev.src = filteredImages[prevIndex].src;
    
    const preloadNext = new Image();
    preloadNext.src = filteredImages[nextIndex].src;
}

// ========================================
// Touch/Swipe Support
// ========================================
function handleTouchStart(e) {
    touchStartX = e.changedTouches[0].screenX;
}

function handleTouchEnd(e) {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
}

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            navigateLightbox(1);
        } else {
            navigateLightbox(-1);
        }
    }
}

// ========================================
// Theme Toggle
// ========================================
function setupTheme() {
    updateThemeIcon(settings.darkMode);
}

function toggleTheme() {
    settings.darkMode = !settings.darkMode;
    applySettings();
    saveSettings();
    updateThemeIcon(settings.darkMode);
}

function updateThemeIcon(isDark) {
    const icon = themeToggle?.querySelector('i');
    if (icon) {
        icon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
    }
}

// ========================================
// Scroll to Top
// ========================================
function setupScrollTop() {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollTop.classList.add('visible');
        } else {
            scrollTop.classList.remove('visible');
        }
    });
    
    scrollTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ========================================
// Lazy Loading
// ========================================
function setupLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                    }
                    observer.unobserve(img);
                }
            });
        });
        
        const galleryObserver = new MutationObserver(() => {
            const imgs = gallery.querySelectorAll('img[data-src]');
            imgs.forEach(img => imageObserver.observe(img));
        });
        
        galleryObserver.observe(gallery, { childList: true, subtree: true });
    }
}

// ========================================
// Download Image
// ========================================
function downloadImage() {
    const image = filteredImages[currentImageIndex];
    const link = document.createElement('a');
    link.href = image.src;
    link.download = `${image.title.replace(/\s+/g, '-').toLowerCase()}.jpg`;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// ========================================
// Share Image
// ========================================
function shareImage() {
    const image = filteredImages[currentImageIndex];
    if (navigator.share) {
        navigator.share({
            title: image.title,
            text: `Check out this ${image.category} image: ${image.title}`,
            url: image.src
        });
    } else {
        // Fallback: copy to clipboard
        copyImageLink();
    }
}

// ========================================
// Copy Link
// ========================================
function copyImageLink() {
    const image = filteredImages[currentImageIndex];
    navigator.clipboard.writeText(image.src).then(() => {
        alert('Image link copied to clipboard!');
    }).catch(() => {
        // Fallback
        const input = document.createElement('input');
        input.value = image.src;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
        alert('Image link copied to clipboard!');
    });
}

// ========================================
// Fullscreen Mode
// ========================================
function toggleFullscreen() {
    if (!document.fullscreenElement) {
        lightbox.requestFullscreen?.().catch(() => {});
    } else {
        document.exitFullscreen?.();
    }
}

// ========================================
// Keyboard Navigation
// ========================================
function handleKeydown(e) {
    if (!lightbox.classList.contains('active')) return;
    
    switch (e.key) {
        case 'Escape':
            closeLightbox();
            break;
        case 'ArrowLeft':
            navigateLightbox(-1);
            break;
        case 'ArrowRight':
            navigateLightbox(1);
            break;
        case '+':
        case '=':
            zoomLightbox(0.25);
            break;
        case '-':
            zoomLightbox(-0.25);
            break;
        case '0':
            resetZoom();
            break;
    }
}

// ========================================
// Event Listeners Setup
// ========================================
function setupEventListeners() {
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterImages(btn.dataset.category);
        });
    });
    
    // Reset filter button
    const resetFilterBtn = document.getElementById('resetFilterBtn');
    if (resetFilterBtn) {
        resetFilterBtn.addEventListener('click', resetFilters);
    }
    
    // Reset settings button
    const resetSettingsBtn = document.getElementById('resetSettings');
    if (resetSettingsBtn) {
        resetSettingsBtn.addEventListener('click', resetAllSettings);
    }
    
    // Zoom buttons
    const zoomInBtn = document.getElementById('zoomInBtn');
    const zoomOutBtn = document.getElementById('zoomOutBtn');
    if (zoomInBtn) {
        zoomInBtn.addEventListener('click', () => zoomLightbox(0.5));
    }
    if (zoomOutBtn) {
        zoomOutBtn.addEventListener('click', () => zoomLightbox(-0.5));
    }
    
    let searchTimeout;
    searchInput.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            searchImages(e.target.value);
            updateImageCount();
        }, 300);
    });
    
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxOverlay.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', () => navigateLightbox(-1));
    lightboxNext.addEventListener('click', () => navigateLightbox(1));
    
    lightbox.addEventListener('touchstart', handleTouchStart, { passive: true });
    lightbox.addEventListener('touchend', handleTouchEnd, { passive: true });
    
    // Zoom on double click
    lightboxImage.addEventListener('dblclick', () => {
        if (lightboxZoom > 1) {
            resetZoom();
        } else {
            zoomLightbox(1);
        }
    });
    
    document.addEventListener('keydown', handleKeydown);
    
    themeToggle?.addEventListener('click', toggleTheme);
    
    scrollTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    downloadBtn?.addEventListener('click', downloadImage);
    shareBtn?.addEventListener('click', shareImage);
    copyLinkBtn?.addEventListener('click', copyImageLink);
    fullscreenBtn?.addEventListener('click', toggleFullscreen);
    
    lightboxImage.addEventListener('dragstart', (e) => e.preventDefault());
}

// ========================================
// Initialize on DOM Ready
// ========================================
document.addEventListener('DOMContentLoaded', init);

