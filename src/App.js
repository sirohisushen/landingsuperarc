import { useEffect, useState } from 'react';
import { db } from './firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

function App() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // Load HTML content
    fetch('/content.html')
      .then(res => res.text())
      .then(html => {
        document.getElementById('root').innerHTML = html;
        setLoaded(true);
        
        // Load script after HTML is ready
        if (!window.superarcLoaded) {
          window.superarcLoaded = true;
          const script = document.createElement('script');
          script.src = '/assets/script.js';
          document.body.appendChild(script);
        }
        
        // Setup Firebase form
        setTimeout(() => {
          const form = document.getElementById('waitlistForm');
          if (form && !form.dataset.firebaseReady) {
            form.dataset.firebaseReady = 'true';
            
            form.addEventListener('submit', async (e) => {
              e.preventDefault();
              
              const fd = new FormData(form);
              const btn = form.querySelector('button[type="submit"]');
              const msg = document.getElementById('formMessage');
              
              btn.disabled = true;
              
              try {
                await addDoc(collection(db, 'waitlist'), {
                  fullName: fd.get('fullName'),
                  email: fd.get('email'),
                  company: fd.get('company') || 'Not provided',
                  role: fd.get('role'),
                  integrations: fd.getAll('integration'),
                  emailVolume: fd.get('emailVolume'),
                  timestamp: serverTimestamp()
                });
                
                msg.textContent = '🎉 Success! You\'re on the list.';
                msg.className = 'form-message success';
                form.reset();
              } catch (error) {
                msg.textContent = '❌ Error: ' + error.message;
                msg.className = 'form-message error';
              } finally {
                btn.disabled = false;
              }
            });
          }
        }, 1000);
      })
      .catch(err => console.error('Error loading content:', err));
  }, []);

  return null;
}

export default App;
