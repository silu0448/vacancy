 document.getElementById('cv').addEventListener('change', function(e) {
            const fileName = e.target.files[0]?.name;
            const fileNameDiv = document.getElementById('fileName');
            if (fileName) {
                fileNameDiv.innerHTML = `📎 Selected: ${fileName}`;
                fileNameDiv.style.color = '#28a745';
            } else {
                fileNameDiv.innerHTML = '';
            }
        });
        
        document.getElementById('applicationForm').addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const submitBtn = document.getElementById('submitBtn');
            const responseDiv = document.getElementById('response');
            
            // Validate phone
            const phone = document.getElementById('phone').value;
            if (phone.length < 10) {
                responseDiv.className = 'error';
                responseDiv.textContent = 'Please enter a valid phone number (minimum 10 digits)';
                responseDiv.style.display = 'block';
                return;
            }
            
            // Validate file
            const cvFile = document.getElementById('cv').files[0];
            if (!cvFile) {
                responseDiv.className = 'error';
                responseDiv.textContent = 'Please upload your CV/Resume';
                responseDiv.style.display = 'block';
                return;
            }
            
            // Check file size (5MB = 5 * 1024 * 1024 bytes)
            if (cvFile.size > 5 * 1024 * 1024) {
                responseDiv.className = 'error';
                responseDiv.textContent = 'File size exceeds 5MB limit. Please compress your file.';
                responseDiv.style.display = 'block';
                return;
            }
            
            // Create FormData object
            const formData = new FormData();
            formData.append('name', document.getElementById('name').value);
            formData.append('email', document.getElementById('email').value);
            formData.append('phone', document.getElementById('phone').value);
            formData.append('position', document.getElementById('position').value);
            formData.append('message', document.getElementById('message').value);
            formData.append('cv', cvFile);
            
            // Disable button and show loading
            submitBtn.disabled = true;
            submitBtn.textContent = 'Submitting...';
            responseDiv.className = 'loading';
            responseDiv.textContent = 'Uploading your application...';
            responseDiv.style.display = 'block';
            
            try {
                const response = await fetch('/submit', {
                    method: 'POST',
                    body: formData
                });
                
                const result = await response.json();
                
                if (response.ok && result.success) {
                    responseDiv.className = 'success';
                    responseDiv.innerHTML = `✅ ${result.message}<br>Application ID: #${result.submissionId}`;
                    document.getElementById('applicationForm').reset();
                    document.getElementById('fileName').innerHTML = '';
                    
                    // Scroll to response
                    responseDiv.scrollIntoView({ behavior: 'smooth' });
                } else {
                    responseDiv.className = 'error';
                    responseDiv.textContent = result.error || 'Something went wrong. Please try again.';
                }
            } catch (error) {
                responseDiv.className = 'error';
                responseDiv.textContent = 'Network error. Please make sure the server is running and try again.';
                console.error('Error:', error);
            } finally {
                submitBtn.disabled = false;
                submitBtn.textContent = 'Submit Application';
            }
            
            // Auto hide after 10 seconds on success
            if (responseDiv.className === 'success') {
                setTimeout(() => {
                    responseDiv.style.display = 'none';
                }, 10000);
            }
        });