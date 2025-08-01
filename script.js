function animateValue(element, start, end, duration) {
    let startTimestamp = null;

    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const current = Math.floor(progress * (end - start) + start);
        element.innerText = current;

        if (progress < 1) {
            window.requestAnimationFrame(step);
        } else {
            element.innerText = end + ' +'; // Add '+' after final value
        }
    };

    window.requestAnimationFrame(step);
}

// Array of property data
const properties = [
    {
        id: 1,
        image: "./images/featured-1.jpg",
        timeAgo: "4 days ago",
        status: "for sell",
        title: "Vile Parle Residences",
        description: "1, 2, 2.5 & 3 Bed Residences in Vile Parle (West). Contemporary Construction - Nearing Possession.",
        features: [
            "Modern Amenities: Party Lawn, Multipurpose Court, Kids Play Area, Mini Cricket Pitch, Amphitheater & Much More",
            "Perfectly Placed for Seamless Connectivity",
            "DM for More Details",
            "Contact: 7977691451 / 9819644996"
        ]
    },
    {
        id: 2,
        image: "./images/featured-2.jpg",
        timeAgo: "1 week ago",
        status: "for rent",
        title: "Luxury Bandra Apartment",
        description: "Spacious 4 BHK apartment in Bandra with high-end finishes and sea-facing views. Ready to move in.",
        features: [
            "Prime location, 24/7 Security",
            "Close to shopping and entertainment",
            "DM for More Details",
            "Contact: 9833445218"
        ]
    },
    {
        id: 3,
        image: "./images/featured-3.jpg",
        timeAgo: "2 days ago",
        status: "for sell",
        title: "Andheri Family Home",
        description: "Comfortable 3 BHK family home in Andheri. Close to schools, markets, and public transport.",
        features: [
            "Spacious living areas, Garden area",
            "Good neighborhood, Excellent connectivity",
            "DM for More Details",
                        "Contact: 9833445218"

        ]
    },
    {
        id: 4,
        image: "./images/featured-4.jpg",
        timeAgo: "5 days ago",
        status: "for sell",
        title: "South Mumbai Penthouse",
        description: "Exclusive 5 BHK penthouse in South Mumbai with panoramic city views and private terrace.",
        features: [
            "Luxury amenities, Concierge service",
            "High-end security, Exclusive community",
            "DM for More Details",
                        "Contact: 9833445218"

        ]
    },
    {
        id: 5,
        image: "./images/featured-5.jpg",
        timeAgo: "1 month ago",
        status: "for rent",
        title: "Powai Lakeside Villa",
        description: "Serene 2 BHK villa near Powai Lake. Ideal for peaceful living in a gated community.",
        features: [
            "Scenic views, Clubhouse access",
            "Swimming pool, Gym facilities",
            "DM for More Details",
                        "Contact: 9833445218"

        ]
    },
    {
        id: 6,
        image: "./images/featured-6.jpg",
        timeAgo: "3 weeks ago",
        status: "for sell",
        title: "Thane Duplex",
        description: "Modern 3 BHK duplex in Thane with excellent connectivity to Mumbai and commercial hubs.",
        features: [
            "Spacious layout, Modern design",
            "Gym and pool facilities, Kids play area",
            "DM for More Details",
                        "Contact: 9833445218"

        ]
    },
    {
        id: 7,
        image: "./images/property-8.jpg",
        timeAgo: "6 days ago",
        status: "for rent",
        title: "Worli Sea-View Apartment",
        description: "Luxurious 3 BHK apartment in Worli with stunning sea views and premium amenities.",
        features: [
            "Infinity pool, State-of-the-art gym",
            "Concierge services, Proximity to business districts",
            "DM for More Details",
                        "Contact: 9833445218"

        ]
    },
    {
        id: 8,
        image: "./images/property-7.jpg",
        timeAgo: "2 weeks ago",
        status: "for sell",
        title: "Juhu Beachside Bungalow",
        description: "Exclusive 6 BHK bungalow steps away from Juhu Beach. Perfect for a grand lifestyle.",
        features: [
            "Private garden, Ample parking",
            "Close to celebrity homes, High appreciation potential",
            "DM for More Details",
                        "Contact: 9833445218"

        ]
    },
    {
        id: 9,
        image: "./images/property-6.jpg",
        timeAgo: "3 days ago",
        status: "for rent",
        title: "Goregaon East Studio",
        description: "Compact and efficient studio apartment in Goregaon East, ideal for bachelors or young professionals.",
        features: [
            "Fully furnished, All-inclusive rent",
            "Near railway station, Good public transport",
            "DM for More Details",
                        "Contact: 9833445218"

        ]
    },
];

document.addEventListener('DOMContentLoaded', () => {
    const propertyContainer = document.getElementById('property-container');

    // Check if propertyContainer exists before trying to append children
    if (propertyContainer) {
        properties.forEach(property => {
            const box = document.createElement('div');
            box.classList.add('box');

            box.innerHTML = `
                <div class="image">
                    <img src="${property.image}" alt="${property.title}" onerror="this.onerror=null;this.src='https://placehold.co/500x300/faebe8/736059?text=Image+Missing';">
                    <a href="#" class="fas fa-heart"></a>
                    <a href="#" class="fas fa-eye"></a>
                </div>
                <div class="content">
                    <div class="icons">
                        <a href="#"> <i class="fas fa-clock"></i> ${property.timeAgo}</a>
                        <a href="#"> <i class="fas fa-house"></i> ${property.status}</a>
                    </div>
                    <h3>${property.title}</h3>
                    <p>${property.description}</p>
                    <div class="details">
                        ${property.features.map(feature => `<h5> <i class="fas fa-check-circle"></i> ${feature}</h5>`).join('')}
                    </div>
                </div>
            `;
            propertyContainer.appendChild(box);
        });
    } else {
        console.error("Element with ID 'property-container' not found.");
    }

    // Intersection Observer to start animation when home section is visible
    const homeSection = document.getElementById('home');
const propertiesCount = document.getElementById('properties-count');
const experienceYears = document.getElementById('experience-years');

if (homeSection && propertiesCount && experienceYears) {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateValue(propertiesCount, 0, 1200, 2000);
                animateValue(experienceYears, 0, 10, 2000);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    observer.observe(homeSection);
}


    // Scroll-to-top button functionality
    const scrollToTopBtn = document.getElementById('scroll-to-top-btn');

    window.addEventListener('scroll', () => {
        if (scrollToTopBtn) {
            if (window.scrollY > 300) { // Show button after scrolling down 300px
                scrollToTopBtn.style.display = 'flex'; // Use flex to maintain alignment
            } else {
                scrollToTopBtn.style.display = 'none';
            }
        }
    });

    if (scrollToTopBtn) {
        scrollToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth' // Smooth scroll to top
            });
        });
    }

    // Mobile menu toggle (assuming #menu is your hamburger icon)
    const menuIcon = document.getElementById('menu');
    const navbar = document.querySelector('.header .navbar');

    if (menuIcon && navbar) {
        menuIcon.onclick = () => {
            menuIcon.classList.toggle('fa-times'); // Change icon to 'x'
            navbar.classList.toggle('active'); // Show/hide navbar
        };

        // Close navbar when a nav link is clicked (for single-page navigation)
        navbar.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menuIcon.classList.remove('fa-times');
                navbar.classList.remove('active');
            });
        });
    }

    // Close navbar when clicking outside of it on mobile
    document.addEventListener('click', (e) => {
        // Check if the click is outside the navbar and not on the menu icon itself
        if (navbar && menuIcon && !navbar.contains(e.target) && !menuIcon.contains(e.target) && navbar.classList.contains('active')) {
            menuIcon.classList.remove('fa-times');
            navbar.classList.remove('active');
        }
    });

    // Close navbar on window resize (useful if resizing from mobile to desktop view)
    window.addEventListener('resize', () => {
        // Only close if the navbar is currently active (open)
        if (navbar && menuIcon && navbar.classList.contains('active')) {
            menuIcon.classList.remove('fa-times');
            navbar.classList.remove('active');
        }
    });
});
    const inquiryForm = document.getElementById('inquiryForm');
    const formMessage = document.getElementById('formMessage');
    const whatsappNumber = '919833445218'; // Owner's WhatsApp number with country code

    if (inquiryForm) {
        inquiryForm.addEventListener('submit', function(event) {
            event.preventDefault(); // Prevent default form submission

            formMessage.textContent = ''; // Clear previous messages
            formMessage.classList.remove('success', 'error'); // Clear previous styles

            const userName = this.elements.user_name.value.trim();
            const userEmail = this.elements.user_email.value.trim();
            const userPhone = this.elements.user_phone.value.trim();
            const userSubject = this.elements.user_subject.value.trim();
            const inquiryType = this.elements.inquiry_type.value;
            const userMessage = this.elements.user_message.value.trim();

            // --- Strict Validation ---

            // Name validation: not empty, only letters and spaces
            const nameRegex = /^[A-Za-z\s]+$/;
            if (!userName) {
                formMessage.textContent = 'Name cannot be empty.';
                formMessage.classList.add('error');
                return;
            }
            if (!nameRegex.test(userName)) {
                formMessage.textContent = 'Name should only contain letters and spaces.';
                formMessage.classList.add('error');
                return;
            }

            // Email validation: standard email format
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!userEmail) {
                formMessage.textContent = 'Email cannot be empty.';
                formMessage.classList.add('error');
                return;
            }
            if (!emailRegex.test(userEmail)) {
                formMessage.textContent = 'Please enter a valid email address (e.g., example@domain.com).';
                formMessage.classList.add('error');
                return;
            }

            // Phone number validation: exactly 10 digits and only numbers
            const phoneRegex = /^\d{10}$/;
            if (!userPhone) {
                formMessage.textContent = 'Phone number cannot be empty.';
                formMessage.classList.add('error');
                return;
            }
            if (!phoneRegex.test(userPhone)) {
                formMessage.textContent = 'Please enter a valid 10-digit phone number.';
                formMessage.classList.add('error');
                return;
            }

            // Subject and Inquiry Type validation
            if (!userSubject) {
                formMessage.textContent = 'Subject cannot be empty.';
                formMessage.classList.add('error');
                return;
            }
            if (!inquiryType) {
                formMessage.textContent = 'Please select an Inquiry Type.';
                formMessage.classList.add('error');
                return;
            }
            if (!userMessage) {
                formMessage.textContent = 'Message cannot be empty.';
                formMessage.classList.add('error');
                return;
            }


            // Construct the WhatsApp message
            const message = `
Hello Naira Properties,

I have an inquiry from your website.

Name: ${userName}
Email: ${userEmail}
Phone: ${userPhone}
Subject: ${userSubject}
Inquiry Type: ${inquiryType}
Message: ${userMessage}

Looking forward to your response.
`;

            // Encode the message for URL
            const encodedMessage = encodeURIComponent(message);
            const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

            // Open WhatsApp in a new tab
            window.open(whatsappUrl, '_blank');

            // Display success message
            formMessage.textContent = 'Your inquiry is being sent to WhatsApp. Please confirm on WhatsApp.';
            formMessage.classList.add('success');

            // Optionally reset the form after successful submission
            this.reset();
        });
          AOS.init();

    // New JavaScript for Selling Process Component (from previous response)
    const processTabs = document.querySelectorAll('.process-tab');
    const processItems = document.querySelectorAll('.process-item');
    const processImage = document.getElementById('process-image');

    const tabImages = {
        search: './images/featured-3.jpg', // Use local images if available
        learn: './images/featured-2.jpg',
        list: './images/featured-1.jpg',
        shine: './images/featured-4.jpg',
        market: './images/featured-5.jpg',
        negotiate: './images/featured-6.jpg',
        finish: './images/property-7.jpg'
    };

    if (processTabs.length > 0 && processItems.length > 0 && processImage) {
        processTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const targetTab = tab.dataset.tab;

                // Deactivate all tabs and hide all content
                processTabs.forEach(t => {
                    t.classList.remove('active', 'bg-blue-600', 'text-white');
                    t.classList.add('bg-white', 'text-gray-700');
                });
                processItems.forEach(item => item.classList.add('hidden'));

                // Activate the clicked tab and show its content
                tab.classList.add('active', 'bg-blue-600', 'text-white');
                tab.classList.remove('bg-white', 'text-gray-700');
                document.getElementById(`content-${targetTab}`).classList.remove('hidden');

                // Update the image with a smooth transition
                processImage.style.opacity = '0'; // Start fade out
                setTimeout(() => {
                    // Check if the image path exists in tabImages for the targetTab
                    if (tabImages[targetTab]) {
                        processImage.src = tabImages[targetTab];
                    } else {
                        // Fallback image if not found (optional)
                        processImage.src = 'https://placehold.co/500x300/cccccc/333333?text=Image+Not+Found';
                    }
                    processImage.style.opacity = '1'; // Fade in new image
                }, 300); // Match this duration with CSS transition if you add one to the image
            });
        });
    } else {
        console.warn("Selling process tabs, content, or image container not found. Interactive selling process will not work.");
    }

    }

