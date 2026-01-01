
// Country Modal Data
const countryData = {
    latvia: {
        flag: '🇱🇻',
        name: 'Latvia',
        universities: '10+',
        description: 'Latvia offers high-quality European education at affordable costs. Known for its vibrant culture and modern universities.',
        programs: ['Business Administration', 'Computer Science', 'Engineering', 'Medicine', 'Architecture'],
        costOfLiving: '$600-800/month',
        language: 'English programs available',
        visaRequirements: 'Student visa required, processing time: 2-3 months'
    },
    netherlands: {
        flag: '🇳🇱',
        name: 'Netherlands',
        universities: '15+',
        description: 'The Netherlands is home to world-renowned universities offering innovative programs in English.',
        programs: ['Business', 'Technology', 'Social Sciences', 'Arts', 'Law'],
        costOfLiving: '$900-1200/month',
        language: 'English programs widely available',
        visaRequirements: 'Student visa (MVV) required, processing time: 2-4 weeks'
    },
    germany: {
        flag: '🇩🇪',
        name: 'Germany',
        universities: '10+',
        description: 'Germany offers tuition-free education at public universities with excellent research opportunities.',
        programs: ['Engineering', 'Computer Science', 'Business', 'Medicine', 'Natural Sciences'],
        costOfLiving: '$800-1000/month',
        language: 'English and German programs',
        visaRequirements: 'Student visa required, blocked account needed'
    },
    malaysia: {
        flag: '🇲🇾',
        name: 'Malaysia',
        universities: '15+',
        description: 'Malaysia combines quality education with affordable living costs in a multicultural environment.',
        programs: ['Business', 'Engineering', 'IT', 'Hospitality', 'Medicine'],
        costOfLiving: '$400-600/month',
        language: 'English programs available',
        visaRequirements: 'Student pass required, processed through university'
    },
    uk: {
        flag: '🇬🇧',
        name: 'United Kingdom',
        universities: '10+',
        description: 'The UK hosts some of the world\'s oldest and most prestigious universities with diverse programs.',
        programs: ['Business', 'Engineering', 'Arts', 'Sciences', 'Law'],
        costOfLiving: '$1200-1500/month',
        language: 'English',
        visaRequirements: 'Student visa (Tier 4) required, CAS needed'
    },
    china: {
        flag: '🇨🇳',
        name: 'China',
        universities: '10+',
        description: 'China offers numerous scholarships and cutting-edge programs in technology and business.',
        programs: ['Engineering', 'Business', 'Medicine', 'Chinese Language', 'Technology'],
        costOfLiving: '$400-700/month',
        language: 'English and Chinese programs',
        visaRequirements: 'X1/X2 student visa required'
    },
    korea: {
        flag: '🇰🇷',
        name: 'South Korea',
        universities: '10+',
        description: 'South Korea combines traditional culture with modern technology education and generous scholarships.',
        programs: ['Engineering', 'Business', 'Korean Studies', 'Technology', 'Design'],
        costOfLiving: '$700-1000/month',
        language: 'English and Korean programs',
        visaRequirements: 'D-2 student visa required'
    },
    uae: {
        flag: '🇦🇪',
        name: 'United Arab Emirates',
        universities: '15+',
        description: 'UAE offers world-class education with state-of-the-art facilities in a rapidly growing region.',
        programs: ['Business', 'Engineering', 'Hospitality', 'Technology', 'Aviation'],
        costOfLiving: '$800-1200/month',
        language: 'English programs available',
        visaRequirements: 'Student visa processed through university'
    }
};

// Service Modal Data
const serviceData = {
    application: {
        icon: '📝',
        title: 'Application Assistance',
        description: 'Comprehensive support throughout your university application journey.',
        details: [
            'Profile assessment and improvement strategies',
            'University and program selection guidance',
            'Application timeline planning',
            'Essay and personal statement review',
            'Application submission support',
            'Follow-up with universities'
        ],
        benefits: 'Increase your chances of acceptance with expert guidance from experienced consultants who understand what universities are looking for.'
    },
    selection: {
        icon: '🎯',
        title: 'University Selection',
        description: 'Find the perfect university match for your academic and career goals.',
        details: [
            'Detailed university research and comparison',
            'Program matching based on your interests',
            'Career prospects analysis',
            'Location and campus life information',
            'Cost and scholarship opportunities',
            'Ranking and accreditation verification'
        ],
        benefits: 'Make informed decisions with data-driven insights and personalized recommendations tailored to your unique profile.'
    },
    visa: {
        icon: '💼',
        title: 'Visa Support',
        description: 'Navigate the complex visa process with confidence.',
        details: [
            'Visa requirement consultation',
            'Document checklist and preparation',
            'Application form assistance',
            'Interview preparation and coaching',
            'Financial documentation guidance',
            'Embassy appointment scheduling'
        ],
        benefits: 'Maximize your visa approval chances with thorough preparation and expert guidance on country-specific requirements.'
    },
    scholarship: {
        icon: '💰',
        title: 'Scholarship Guidance',
        description: 'Access funding opportunities to make your education affordable.',
        details: [
            'Scholarship database access',
            'Eligibility assessment',
            'Application essay writing',
            'Financial need documentation',
            'Multiple scholarship applications',
            'Deadline management'
        ],
        benefits: 'Reduce your education costs significantly with our extensive scholarship network and proven application strategies.'
    },
    document: {
        icon: '📄',
        title: 'Document Preparation',
        description: 'Create compelling application documents that stand out.',
        details: [
            'Personal statement writing and editing',
            'CV/Resume optimization',
            'Recommendation letter guidance',
            'Academic transcript verification',
            'Portfolio development (if needed)',
            'Document translation services'
        ],
        benefits: 'Present your best self with professionally crafted documents that highlight your strengths and achievements.'
    },
    departure: {
        icon: '✈️',
        title: 'Pre-Departure Support',
        description: 'Prepare for your new life abroad with comprehensive support.',
        details: [
            'Accommodation assistance',
            'Flight booking guidance',
            'Airport pickup arrangements',
            'Banking and financial setup',
            'Cultural orientation sessions',
            'Packing lists and checklists'
        ],
        benefits: 'Start your journey with confidence, knowing you\'re fully prepared for life in your new country.'
    }
};

function openCountryModal(country) {
    const data = countryData[country];
    const content = `
                <div class="modal-header">
                    <div class="modal-flag">${data.flag}</div>
                    <h2>${data.name}</h2>
                    <p>${data.universities} Partner Universities</p>
                </div>
                <div class="modal-body">
                    <p>${data.description}</p>
                    
                    <h3>Popular Programs</h3>
                    <ul>
                        ${data.programs.map(program => `<li>${program}</li>`).join('')}
                    </ul>
                    
                    <h3>Living Costs</h3>
                    <p>${data.costOfLiving}</p>
                    
                    <h3>Language</h3>
                    <p>${data.language}</p>
                    
                    <h3>Visa Requirements</h3>
                    <p>${data.visaRequirements}</p>
                    
                    <div class="modal-cta">
                        <p>Ready to study in ${data.name}?</p>
                        <a href="#contact">Contact Us Today</a>
                    </div>
                </div>
            `;
    document.getElementById('countryModalContent').innerHTML = content;
    document.getElementById('countryModal').classList.add('active');
}

function openServiceModal(service) {
    const data = serviceData[service];
    const content = `
                <div class="modal-header">
                    <div class="modal-flag">${data.icon}</div>
                    <h2>${data.title}</h2>
                </div>
                <div class="modal-body">
                    <p>${data.description}</p>
                    
                    <h3>What We Offer</h3>
                    <ul>
                        ${data.details.map(detail => `<li>${detail}</li>`).join('')}
                    </ul>
                    
                    <h3>Why Choose This Service?</h3>
                    <p>${data.benefits}</p>
                    
                    <div class="modal-cta">
                        <p>Want to learn more about this service?</p>
                        <a href="#contact">Schedule a Consultation</a>
                    </div>
                </div>
            `;
    document.getElementById('serviceModalContent').innerHTML = content;
    document.getElementById('serviceModal').classList.add('active');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

// Close modal when clicking outside
window.onclick = function (event) {
    if (event.target.classList.contains('modal')) {
        event.target.classList.remove('active');
    }
}



function handleSubmit(e) {
    e.preventDefault();

    const form = e.target;
    const submitBtn = document.getElementById('submitBtn');
    const formStatus = document.getElementById('formStatus');
    const formData = new FormData(form);

    // Disable button and show loading
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
    formStatus.innerHTML = '<span style="color: #3d6fa6;">⏳ Sending your message...</span>';

    // Get form values
    const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        country: formData.get('country'),
        message: formData.get('message')
    };

    // OPTION 1: Using Formspree (Recommended)
    // Replace 'YOUR_FORM_ID' with your actual Formspree form ID
    // Get it from: https://formspree.io (free account)

    fetch('https://formspree.io/f/mykgrkbl', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    })
        .then(response => {
            if (response.ok) {
                formStatus.innerHTML = '<span style="color: #10b981;">✅ Message sent successfully! We will contact you soon.</span>';
                form.reset();
            } else {
                throw new Error('Failed to send');
            }
        })
        .catch(error => {
            // Fallback to mailto if Formspree fails or not configured
            formStatus.innerHTML = '<span style="color: #ef4444;">⚠️ Using backup method...</span>';

            const subject = `Inquiry from ${data.name} - Study in ${data.country}`;
            const body = `Name: ${data.name}%0D%0AEmail: ${data.email}%0D%0APhone: ${data.phone}%0D%0APreferred Country: ${data.country}%0D%0A%0D%0AMessage:%0D%0A${data.message}`;
            const mailtoLink = `mailto:hamzaevtemurbek@gmail.com?subject=${subject}&body=${body}`;

            window.location.href = mailtoLink;

            setTimeout(() => {
                formStatus.innerHTML = '<span style="color: #3d6fa6;">📧 Please send the email from your email client.</span>';
            }, 1000);
        })
        .finally(() => {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Send Message';
        });
}
// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});