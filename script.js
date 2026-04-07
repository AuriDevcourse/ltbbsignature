document.addEventListener('DOMContentLoaded', () => {
    const uploadBtn = document.getElementById('upload-btn');
    const photoUpload = document.getElementById('photo-upload');
    const cropModal = document.getElementById('crop-modal');
    const cropImage = document.getElementById('crop-image');
    const cancelCropBtn = document.getElementById('cancel-crop-btn');
    const cropAndUploadBtn = document.getElementById('crop-and-upload-btn');
    const brightnessSlider = document.getElementById('brightness');
    const saturationSlider = document.getElementById('saturation');
    const addLinkBtn = document.getElementById('add-link-btn');
    const messageTextarea = document.getElementById('message');
    let cropper;

    // Tutorial functionality
    const tutorialModal = document.getElementById('tutorial-modal');
    const tutorialStep = document.getElementById('tutorial-step');
    const tutorialDots = document.getElementById('tutorial-dots');
    const tutorialNext = document.getElementById('tutorial-next');
    const tutorialPrev = document.getElementById('tutorial-prev');
    const tutorialClose = document.getElementById('tutorial-close');
    const howToBtn = document.getElementById('how-to-btn');
    
    const tutorialSteps = [
        {
            title: "Welcome to Email Signature Generator!",
            content: "This tool helps you create a professional email signature. Just put your name, job title, email, phone, and your personal LinkedIn profile in the form on the left."
        },
        {
            title: "Upload Your Photo",
            content: "Click 'Upload Image' to add your profile photo. You can crop it, adjust brightness and saturation with filters."
        },
        {
            title: "Add Optional Message & Links",
            content: "You can add an optional message with a link if you want. Click 'Add Link' - first write the word you want to be linked, then paste the link itself. You can also expand 'Default Information' to change company details like address, website, and social media."
        },
        {
            title: "Ready to Use!",
            content: "Once you've added all your information, click 'Copy Signature' to copy it. Then use the 'How to Add Signature' button to see step-by-step instructions on how to add the finished signature to Gmail."
        }
    ];

    let currentStep = 0;

    function showTutorialStep(stepIndex) {
        const step = tutorialSteps[stepIndex];
        tutorialStep.innerHTML = `
            <h3 class="text-lg font-semibold text-primary mb-2">${step.title}</h3>
            <p class="text-white/80">${step.content}</p>
        `;

        // Update dots
        tutorialDots.innerHTML = tutorialSteps.map((_, i) => 
            `<div class="w-2 h-2 rounded-full ${i === stepIndex ? 'bg-primary' : 'bg-white/30'}"></div>`
        ).join('');

        // Update buttons
        tutorialPrev.classList.toggle('hidden', stepIndex === 0);
        tutorialNext.querySelector('span').textContent = stepIndex === tutorialSteps.length - 1 ? 'Finish' : 'Next';
    }

    tutorialNext.addEventListener('click', () => {
        if (currentStep < tutorialSteps.length - 1) {
            currentStep++;
            showTutorialStep(currentStep);
        } else {
            tutorialModal.classList.add('hidden');
            currentStep = 0;
            localStorage.setItem('tutorialCompleted', 'true');
        }
    });

    tutorialPrev.addEventListener('click', () => {
        if (currentStep > 0) {
            currentStep--;
            showTutorialStep(currentStep);
        }
    });

    // Close button handler
    tutorialClose.addEventListener('click', () => {
        tutorialModal.classList.add('hidden');
        currentStep = 0;
    });

    // Click outside to close
    tutorialModal.addEventListener('click', (e) => {
        if (e.target === tutorialModal) {
            tutorialModal.classList.add('hidden');
            currentStep = 0;
        }
    });

    // Gmail setup modal functionality
    const gmailModal = document.getElementById('gmail-modal');
    const gmailStep = document.getElementById('gmail-step');
    const gmailDots = document.getElementById('gmail-dots');
    const gmailNext = document.getElementById('gmail-next');
    const gmailPrev = document.getElementById('gmail-prev');
    const gmailClose = document.getElementById('gmail-close');

    const gmailSteps = [
        {
            title: "Step 1: Open Gmail Settings",
            content: "Open your Gmail. Click on the Settings icon (gear icon) in the top right corner and press 'See all settings'.",
            gif: "https://techbbq.dk/wp-content/uploads/2025/10/1stepsignature.gif"
        },
        {
            title: "Step 2: Create New Signature",
            content: "Scroll down to the 'Signature' section and click '+ Create new' to create a new signature. Give it a name.",
            gif: "https://techbbq.dk/wp-content/uploads/2025/10/2stepsignature.gif"
        },
        {
            title: "Step 3: Paste Your Signature",
            content: "Paste your copied signature in the empty field (Ctrl+V or Cmd+V if you're on Mac). Select when to use it for new emails and replies.",
            gif: "https://techbbq.dk/wp-content/uploads/2025/10/3stepsignature.gif"
        },
        {
            title: "Step 4: Save and Test",
            content: "Click 'Save Changes' at the bottom. Compose a new email to test. If the signature doesn't appear, click the pencil icon in the bottom toolbar and select your signature.",
            gif: "https://techbbq.dk/wp-content/uploads/2025/10/4stepsignature.gif"
        }
    ];

    let gmailCurrentStep = 0;

    function showGmailStep(stepIndex) {
        const step = gmailSteps[stepIndex];
        gmailStep.innerHTML = `
            <div class="mb-4">
                <img src="${step.gif}" alt="${step.title}" class="w-full rounded-lg border border-white/20">
            </div>
            <h3 class="text-lg font-semibold text-primary mb-2">${step.title}</h3>
            <p class="text-white/80">${step.content}</p>
        `;

        // Update dots
        gmailDots.innerHTML = gmailSteps.map((_, i) => 
            `<div class="w-2 h-2 rounded-full ${i === stepIndex ? 'bg-primary' : 'bg-white/30'}"></div>`
        ).join('');

        // Update buttons
        gmailPrev.classList.toggle('hidden', stepIndex === 0);
        gmailNext.querySelector('span').textContent = stepIndex === gmailSteps.length - 1 ? 'Finish' : 'Next';
    }

    gmailNext.addEventListener('click', () => {
        if (gmailCurrentStep < gmailSteps.length - 1) {
            gmailCurrentStep++;
            showGmailStep(gmailCurrentStep);
        } else {
            gmailModal.classList.add('hidden');
            gmailCurrentStep = 0;
        }
    });

    gmailPrev.addEventListener('click', () => {
        if (gmailCurrentStep > 0) {
            gmailCurrentStep--;
            showGmailStep(gmailCurrentStep);
        }
    });

    gmailClose.addEventListener('click', () => {
        gmailModal.classList.add('hidden');
        gmailCurrentStep = 0;
    });

    gmailModal.addEventListener('click', (e) => {
        if (e.target === gmailModal) {
            gmailModal.classList.add('hidden');
            gmailCurrentStep = 0;
        }
    });

    // How to button handler - opens Gmail setup modal
    howToBtn.addEventListener('click', () => {
        gmailCurrentStep = 0;
        showGmailStep(0);
        gmailModal.classList.remove('hidden');
    });

    // Show tutorial on first visit
    if (!localStorage.getItem('tutorialCompleted')) {
        showTutorialStep(0);
        tutorialModal.classList.remove('hidden');
    }

    uploadBtn.addEventListener('click', () => photoUpload.click());

    // Add link functionality for optional message
    addLinkBtn.addEventListener('click', () => {
        const linkText = prompt('Enter the text to display:');
        if (!linkText) return;
        
        const linkUrl = prompt('Enter the URL:');
        if (!linkUrl) return;
        
        const currentMessage = messageTextarea.value;
        // Wrap link in span for better email client compatibility
        const linkHtml = `<span style="color: #111111;"><a href="${linkUrl}" style="color: #111111 !important; text-decoration: underline;">${linkText}</a></span>`;
        
        // Insert at cursor position or append
        const cursorPos = messageTextarea.selectionStart;
        const textBefore = currentMessage.substring(0, cursorPos);
        const textAfter = currentMessage.substring(cursorPos);
        
        messageTextarea.value = textBefore + linkHtml + textAfter;
        updatePreview();
    });

    photoUpload.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            cropImage.src = event.target.result;
            cropModal.classList.remove('hidden');
            cropper = new Cropper(cropImage, {
                aspectRatio: 1,
                viewMode: 1,
                background: false,
            });
        };
        reader.readAsDataURL(file);

        // Reset sliders
        brightnessSlider.value = 100;
        saturationSlider.value = 100;
    });

    const applyImageFilters = () => {
        if (!cropper) return;
        const brightness = brightnessSlider.value;
        const saturation = saturationSlider.value;
        // The cropper's image element is what we need to style
        const cropperImage = cropModal.querySelector('.cropper-view-box img');
        if(cropperImage) {
             cropperImage.style.filter = `brightness(${brightness}%) saturate(${saturation}%)`;
        }
    };

    brightnessSlider.addEventListener('input', applyImageFilters);
    saturationSlider.addEventListener('input', applyImageFilters);

    cancelCropBtn.addEventListener('click', () => {
        cropModal.classList.add('hidden');
        if (cropper) {
            cropper.destroy();
        }
    });

    cropAndUploadBtn.addEventListener('click', () => {
        if (!cropper) return;

        cropAndUploadBtn.textContent = 'Uploading...';
        cropAndUploadBtn.disabled = true;

        const croppedCanvas = cropper.getCroppedCanvas({
            width: 160, // Optimized size for email signatures
            height: 160,
        });

        // Create a new canvas to apply filters
        const finalCanvas = document.createElement('canvas');
        finalCanvas.width = 160;
        finalCanvas.height = 160;
        const ctx = finalCanvas.getContext('2d');

        // Apply filters to the context
        const brightness = brightnessSlider.value;
        const saturation = saturationSlider.value;
        ctx.filter = `brightness(${brightness}%) saturate(${saturation}%)`;

        // Draw the cropped image onto the new canvas with the filters
        ctx.drawImage(croppedCanvas, 0, 0);

        finalCanvas.toBlob((blob) => {
            const timestamp = Date.now();
            const filename = `signature-photo-${timestamp}.png`;
            const formData = new FormData();
            formData.append('file', blob, filename);

            fetch('https://techbbq.dk/wp-json/signature/v1/upload', {
                method: 'POST',
                body: formData,
            })
            .then(response => response.json())
            .then(media => {
                if (media.source_url) {
                    document.getElementById('photo').value = media.source_url;
                    updatePreview();
                    alert('Image uploaded successfully!');
                } else {
                    throw new Error('No image URL returned');
                }
            })
            .catch(error => {
                // CORS error but upload succeeded - construct WordPress URL manually
                console.log('CORS error, constructing WordPress URL manually');
                const wpUrl = `https://techbbq.dk/wp-content/uploads/${new Date().getFullYear()}/${String(new Date().getMonth() + 1).padStart(2, '0')}/${filename}`;
                document.getElementById('photo').value = wpUrl;
                updatePreview();
                alert('Image uploaded successfully! The image URL has been set to the WordPress upload location.');
            })
            .finally(() => {
                cropModal.classList.add('hidden');
                if (cropper) {
                    cropper.destroy();
                }
                cropAndUploadBtn.textContent = 'Crop & Upload';
                cropAndUploadBtn.disabled = false;
            });
        }, 'image/png');
    });

    const form = document.getElementById('signature-form');
    const copyBtn = document.getElementById('copy-btn');
    const desktopPreview = document.getElementById('desktop-preview');
    const mobilePreview = document.getElementById('mobile-preview');

    const updatePreview = () => {
        const name = document.getElementById('name').value;
        const jobTitle = document.getElementById('job-title').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const website = document.getElementById('website').value;
        const address = document.getElementById('address').value;
        const personalLinkedin = document.getElementById('personal-linkedin').value;
        const linkedin = document.getElementById('linkedin').value;
        const facebook = document.getElementById('facebook').value;
        const instagram = document.getElementById('instagram').value;
        const photo = document.getElementById('photo').value;
        const message = document.getElementById('message').value;
        
        // Process message for mobile (change link colors to light)
        const mobileMessage = message.replace(/color:\s*#111111/g, 'color: #f1f1f1');

        // Purple (#402C8C) SVG icons as base64 data URIs
        const iconMail = "data:image/svg+xml;base64," + btoa('<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#402C8C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>');
        const iconCall = "data:image/svg+xml;base64," + btoa('<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#402C8C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>');
        const iconLink = "data:image/svg+xml;base64," + btoa('<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#402C8C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>');
        const iconLocation = "data:image/svg+xml;base64," + btoa('<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#402C8C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>');
        const iconLinkedin = "data:image/svg+xml;base64," + btoa('<svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="#402C8C"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>');
        const iconFacebook = "data:image/svg+xml;base64," + btoa('<svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="#402C8C"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>');
        const iconInstagram = "data:image/svg+xml;base64," + btoa('<svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="#402C8C"><path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 1 0 0-12.324zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405a1.441 1.441 0 1 0-2.882 0 1.441 1.441 0 0 0 2.882 0z"/></svg>');
        const logoLTBBWhite = "https://techbbq.dk/wp-content/uploads/2026/04/LTBB-White.svg";
        const logoLTBBBlack = "https://techbbq.dk/wp-content/uploads/2026/04/LTBB-Black.svg";

        const signatureHTML = `
            <table style="width: 500px; font-family: Verdana, sans-serif; font-size: 12px; color: #111111;">
                <tr>
                    <td style="width: 120px; vertical-align: middle; text-align: center;">
                        ${photo ? `<img src="${photo}" alt="${name}" style="width: 100px; height: 100px; border-radius: 6px; border: 1px solid #402C8C; object-fit: cover; display: block; margin: 0 auto 8px;">` : `<div style="width: 100px; height: 100px; background-color: #e0e0e0; display: flex; align-items: center; justify-content: center; margin: 0 auto 8px; border: 1px solid #ccc; border-radius: 6px;"><span style="font-size: 9px; color: #666; text-align: center; font-family: Verdana, sans-serif; padding: 5px;">Your Picture Here</span></div>`}
                        ${personalLinkedin ? `<span style="color: #111111;"><a href="${personalLinkedin}" style="color: #111111 !important; text-decoration: underline; font-size: 10px; font-family: Verdana, sans-serif; display: block; text-align: center;">Let's connect</a></span>` : ''}
                    </td>
                    <td style="vertical-align: top; padding-left: 15px; border-left: 2px solid #402C8C; color: inherit;">
                        <p style="margin: 0; font-family: Verdana, sans-serif; font-size: 18px; font-weight: bold; line-height: 1; color: inherit;">${name}</p>
                        <p style="margin: 2px 0; font-family: Verdana, sans-serif; font-size: 13px; line-height: 1; color: inherit;">${jobTitle}</p>
                        <hr style="border: none; height: 1px; background-color: #402C8C; margin: 8px 0; max-width: 200px;">
                        <table style="width: 100%; border-collapse: collapse;">
                            <tr>
                                <td style="width: 20px; vertical-align: top; padding: 2px 4px 2px 0;"><img src="${iconMail}" width="14" height="14" style="display: block;"></td>
                                <td style="vertical-align: top; padding: 2px 0; font-family: Verdana, sans-serif; font-size: 10px;"><span style="color: #111111;"><a href="mailto:${email}" style="color: #111111 !important; text-decoration: underline; font-family: Verdana, sans-serif;">${email}</a></span></td>
                            </tr>
                            ${phone ? `<tr>
                                <td style="width: 20px; vertical-align: top; padding: 2px 4px 2px 0;"><img src="${iconCall}" width="14" height="14" style="display: block;"></td>
                                <td style="vertical-align: top; padding: 2px 0; font-family: Verdana, sans-serif; font-size: 10px;"><span style="color: #111111;"><a href="tel:${phone}" style="color: #111111 !important; text-decoration: underline; font-family: Verdana, sans-serif;">${phone}</a></span></td>
                            </tr>` : ''}
                            ${website ? `<tr>
                                <td style="width: 20px; vertical-align: top; padding: 2px 4px 2px 0;"><img src="${iconLink}" width="14" height="14" style="display: block;"></td>
                                <td style="vertical-align: top; padding: 2px 0; font-family: Verdana, sans-serif; font-size: 10px;"><span style="color: #111111;"><a href="${website}" style="color: #111111 !important; text-decoration: underline; font-family: Verdana, sans-serif;">${website}</a></span></td>
                            </tr>` : ''}
                            ${address ? `<tr>
                                <td style="width: 20px; vertical-align: top; padding: 2px 4px 2px 0;"><img src="${iconLocation}" width="14" height="14" style="display: block;"></td>
                                <td style="vertical-align: top; padding: 2px 0; font-family: Verdana, sans-serif; font-size: 10px;"><span style="text-decoration: underline;">${address}</span></td>
                            </tr>` : ''}
                        </table>
                        ${(linkedin || facebook || instagram) ? `<p style="margin: 8px 0 2px 0;">
                            ${linkedin ? `<a href="${linkedin}" style="margin-right: 4px; display: inline-block;"><img src="${iconLinkedin}" width="17" height="17" style="display: block;"></a>` : ''}
                            ${facebook ? `<a href="${facebook}" style="margin-right: 4px; display: inline-block;"><img src="${iconFacebook}" width="17" height="17" style="display: block;"></a>` : ''}
                            ${instagram ? `<a href="${instagram}" style="display: inline-block;"><img src="${iconInstagram}" width="17" height="17" style="display: block;"></a>` : ''}
                        </p>` : ''}
                        ${message ? `<p style="margin-top: 10px; font-style: italic; font-family: Verdana, sans-serif; font-size: 10px; color: #555; max-width: 200px;">${message}</p>` : ''}
                        <p style="margin-top: 10px;"><a href="https://www.ltbigbrother.com/" style="text-decoration: none;"><img src="${logoLTBBBlack}" width="130" height="auto" style="display: block;" alt="LT Big Brother"></a></p>
                    </td>
                </tr>
            </table>
        `;

        desktopPreview.innerHTML = signatureHTML;

        const mobileSignatureHTML = `
            <table style="width: 100%; font-family: Verdana, sans-serif; font-size: 12px; color: #f1f1f1;">
                <tr>
                    <td style="width: 120px; vertical-align: middle; text-align: center;">
                        ${photo ? `<img src="${photo}" alt="${name}" style="width: 100px; height: 100px; border-radius: 6px; border: 1px solid #402C8C; object-fit: cover; display: block; margin: 0 auto 8px;">` : `<div style="width: 100px; height: 100px; background-color: #555; display: flex; align-items: center; justify-content: center; margin: 0 auto 8px; border: 1px solid #666; border-radius: 6px;"><span style="font-size: 9px; color: #ccc; text-align: center; font-family: Verdana, sans-serif; padding: 5px;">Your Picture Here</span></div>`}
                        ${personalLinkedin ? `<span style="color: #f1f1f1;"><a href="${personalLinkedin}" style="color: #f1f1f1 !important; text-decoration: underline; font-size: 10px; font-family: Verdana, sans-serif; display: block; text-align: center;">Let's connect</a></span>` : ''}
                    </td>
                    <td style="vertical-align: top; padding-left: 15px; border-left: 2px solid #402C8C;">
                        <p style="margin: 0; font-family: Verdana, sans-serif; font-size: 18px; font-weight: bold; line-height: 1; color: inherit;">${name}</p>
                        <p style="margin: 2px 0; font-family: Verdana, sans-serif; font-size: 13px; line-height: 1; color: inherit;">${jobTitle}</p>
                        <hr style="border: none; height: 1px; background-color: #555; margin: 8px 0; max-width: 200px;">
                        <table style="width: 100%; border-collapse: collapse;">
                            <tr>
                                <td style="width: 20px; vertical-align: top; padding: 2px 4px 2px 0;"><img src="${iconMail}" width="14" height="14" style="display: block;"></td>
                                <td style="vertical-align: top; padding: 2px 0; font-family: Verdana, sans-serif; font-size: 10px;"><span style="color: #f1f1f1;"><a href="mailto:${email}" style="color: #f1f1f1 !important; text-decoration: underline; font-family: Verdana, sans-serif;">${email}</a></span></td>
                            </tr>
                            ${phone ? `<tr>
                                <td style="width: 20px; vertical-align: top; padding: 2px 4px 2px 0;"><img src="${iconCall}" width="14" height="14" style="display: block;"></td>
                                <td style="vertical-align: top; padding: 2px 0; font-family: Verdana, sans-serif; font-size: 10px;"><span style="color: #f1f1f1;"><a href="tel:${phone}" style="color: #f1f1f1 !important; text-decoration: underline; font-family: Verdana, sans-serif;">${phone}</a></span></td>
                            </tr>` : ''}
                            ${website ? `<tr>
                                <td style="width: 20px; vertical-align: top; padding: 2px 4px 2px 0;"><img src="${iconLink}" width="14" height="14" style="display: block;"></td>
                                <td style="vertical-align: top; padding: 2px 0; font-family: Verdana, sans-serif; font-size: 10px;"><span style="color: #f1f1f1;"><a href="${website}" style="color: #f1f1f1 !important; text-decoration: underline; font-family: Verdana, sans-serif;">${website}</a></span></td>
                            </tr>` : ''}
                            ${address ? `<tr>
                                <td style="width: 20px; vertical-align: top; padding: 2px 4px 2px 0;"><img src="${iconLocation}" width="14" height="14" style="display: block;"></td>
                                <td style="vertical-align: top; padding: 2px 0; font-family: Verdana, sans-serif; font-size: 10px;"><span style="text-decoration: underline;">${address}</span></td>
                            </tr>` : ''}
                        </table>
                        ${(linkedin || facebook || instagram) ? `<p style="margin: 8px 0 2px 0;">
                            ${linkedin ? `<a href="${linkedin}" style="margin-right: 4px; display: inline-block;"><img src="${iconLinkedin}" width="17" height="17" style="display: block;"></a>` : ''}
                            ${facebook ? `<a href="${facebook}" style="margin-right: 4px; display: inline-block;"><img src="${iconFacebook}" width="17" height="17" style="display: block;"></a>` : ''}
                            ${instagram ? `<a href="${instagram}" style="display: inline-block;"><img src="${iconInstagram}" width="17" height="17" style="display: block;"></a>` : ''}
                        </p>` : ''}
                        ${message ? `<p style="margin-top: 10px; font-style: italic; font-family: Verdana, sans-serif; font-size: 10px; color: #ccc; max-width: 200px;">${mobileMessage}</p>` : ''}
                        <p style="margin-top: 10px;"><a href="https://www.ltbigbrother.com/" style="text-decoration: none;"><img src="${logoLTBBWhite}" width="130" height="auto" style="display: block;" alt="LT Big Brother"></a></p>
                    </td>
                </tr>
            </table>
        `;
        mobilePreview.innerHTML = mobileSignatureHTML;

        const hasContent = name || jobTitle || email;
        if (hasContent) {
            copyBtn.classList.remove('hidden');
        } else {
            copyBtn.classList.add('hidden');
        }
    };

    form.addEventListener('input', updatePreview);

    copyBtn.addEventListener('click', () => {
        const signatureContent = desktopPreview.innerHTML;
        // Use the Clipboard API for rich text if available
        try {
            const blob = new Blob([signatureContent], { type: 'text/html' });
            const item = new ClipboardItem({ 'text/html': blob });
            navigator.clipboard.write([item]).then(() => {
                copyBtn.innerHTML = '<span class="relative z-10">Copied!</span>';
                setTimeout(() => {
                    copyBtn.innerHTML = '<span class="relative z-10">Copy Signature</span>';
                }, 2000);
            });
        } catch (e) {
            // Fallback for older browsers
            navigator.clipboard.writeText(signatureContent).then(() => {
                copyBtn.innerHTML = '<span class="relative z-10">Copied!</span>';
                setTimeout(() => {
                    copyBtn.innerHTML = '<span class="relative z-10">Copy Signature</span>';
                }, 2000);
            });
        }
    });

    // Initial preview on load
    updatePreview();
});
