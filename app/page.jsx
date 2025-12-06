export default function Home() {
  return (
    <>
      <nav>
        <div className="container">
          <h2>FitAI Coach</h2>
        </div>
      </nav>

      <div className="hero">
        <div>
          <h1>FitAI Coach</h1>
          <p>Revolutionize your fitness with AI-driven coaching tailored to your unique goals and lifestyle.</p>
          <a href="#contact" className="btn">Get Started</a>
        </div>
      </div>

      <section>
        <div className="container">
          <h2>Features</h2>
          <div className="grid">
            <div className="card"><h3>Custom Fitness Plans</h3><p>AI crafts workouts based on goals, progress, and preferences.</p></div>
        <div className="card"><h3>Smart Nutrition Coach</h3><p>Tailored meal plans aligned with dietary needs and fitness objectives.</p></div>
        <div className="card"><h3>Wearable Integration</h3><p>Sync devices for real-time tracking of activity, sleep, and recovery.</p></div>
        <div className="card"><h3>Virtual AI Trainer</h3><p>Voice-guided workouts with tips to maximize results and minimize injuries.</p></div>
        <div className="card"><h3>Community Challenges</h3><p>Engage in group challenges to stay motivated and connected.</p></div>
        <div className="card"><h3>Mental Wellness Tools</h3><p>Meditation, sleep coaching, and recovery protocols for holistic health.</p></div>
          </div>
        </div>
      </section>

      <section className="services-section">
        <div className="container">
          <h2>Our Services</h2>
          <div className="grid">
            <div className="card"><h3>Personalized Fitness Coaching</h3><p>Tailored workout plans that adapt to your progress and fitness level for optimal results.</p></div>
        <div className="card"><h3>Nutrition Planning</h3><p>Customized meal recommendations to meet your health goals and dietary preferences.</p></div>
        <div className="card"><h3>Performance Analytics</h3><p>Detailed insights to track progress and predict future achievements efficiently.</p></div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <h2>What People Say</h2>
          <div className="grid">
            <div className="card testimonial"><p>"This app helped me stay consistent and achieve my fitness goals faster than ever!"</p><h4>Emma Johnson</h4><span>Fitness Enthusiast</span></div>
        <div className="card testimonial"><p>"The AI adapts to my needs perfectly, optimizing every workout and meal suggestion."</p><h4>Mark Robinson</h4><span>Athlete</span></div>
        <div className="card testimonial"><p>"I’ve never felt more confident starting my fitness journey. This app makes everything easy!"</p><h4>Sophia Lee</h4><span>Beginner User</span></div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="about">
            <h2>About Us</h2>
            <p>FitAI Coach combines cutting-edge AI with user-focused tools to deliver a personalized fitness experience. Whether you’re starting out or optimizing performance, we’ve got you covered.</p>
          </div>
        </div>
      </section>

      <section id="contact">
        <div className="container">
          <div className="cta">
            <h2>Start Your Journey Today</h2>
            <a href="#" className="btn">Contact Us</a>
          </div>
        </div>
      </section>

      <footer>
        <p>&copy; 2024 FitAI Coach. All rights reserved.</p>
      </footer>
    </>
  );
}